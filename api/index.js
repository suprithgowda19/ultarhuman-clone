const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const ORIGIN = "https://www.ultrahuman.com";
const LOCAL_PAGE = path.join(ROOT, "index.html");
const ASSETS = JSON.parse(
  fs.readFileSync(path.join(ROOT, "assets", "manifest.json"), "utf8")
).assets;

const htmlContent = fs.readFileSync(LOCAL_PAGE, "utf8");
const LINKS = new Set();
const hrefRegex = /<a\b[^>]*?\bhref="([^"]+)"/g;
let hrefMatch;
while ((hrefMatch = hrefRegex.exec(htmlContent)) !== null) {
  const link = hrefMatch[1];
  if (link.startsWith("/") && !link.startsWith("//")) {
    try {
      LINKS.add(new URL(link, ORIGIN).pathname);
    } catch {
      // ignore malformed
    }
  }
}

const RANGES = /^bytes=(\d*)-(\d*)$/;
const CDN_RESOURCE = /^\/__assets\/cdn\.speedsize\.com\/[^/]+\/(https?:\/\/.+)$/;

function safeDecode(str) {
  try {
    return decodeURIComponent(str);
  } catch {
    return str;
  }
}

function restoreDoubleSlash(str) {
  return str.replace(/\/(https?):\/(?!\/)/g, "/$1://");
}

function findAsset(rawUrl, pathname) {
  const normUrl = restoreDoubleSlash(rawUrl);
  const normPath = restoreDoubleSlash(pathname);

  if (ASSETS[rawUrl]) return ASSETS[rawUrl];
  if (ASSETS[normUrl]) return ASSETS[normUrl];
  if (ASSETS[pathname]) return ASSETS[pathname];
  if (ASSETS[normPath]) return ASSETS[normPath];

  const match = CDN_RESOURCE.exec(safeDecode(normUrl));
  if (!match) return null;

  let origin;
  try {
    origin = new URL(match[1]);
  } catch {
    return null;
  }

  const normalizedPath = origin.pathname
    .replace(/\/(?:w_|h_|f_|q_)[^/?]+(?:\/|$)/g, "/")
    .replace(/\/+$/, "");

  const direct = ASSETS[`/__assets/${origin.host}${normalizedPath}`];
  if (direct) return direct;

  for (const [candidate, entry] of Object.entries(ASSETS)) {
    const candidateMatch = CDN_RESOURCE.exec(safeDecode(candidate));
    if (candidateMatch) {
      try {
        const source = new URL(candidateMatch[1]);
        if (source.host === origin.host && source.pathname === normalizedPath) {
          return entry;
        }
      } catch {
        // ignore
      }
    }
  }
  return null;
}

module.exports = (req, res) => {
  const rawUrl = req.url || "/";
  let pathname = "/";
  try {
    pathname = new URL(rawUrl, "http://localhost").pathname;
  } catch {
    pathname = rawUrl.split("?")[0] || "/";
  }

  let filename;
  let contentType;

  if (
    pathname === "/" ||
    pathname === "/in" ||
    pathname === "/in/" ||
    pathname === "/index.html"
  ) {
    filename = LOCAL_PAGE;
    contentType = "text/html; charset=utf-8";
  } else if (pathname.startsWith("/_vercel/")) {
    res.statusCode = 204;
    res.end();
    return;
  } else {
    const asset = findAsset(rawUrl, pathname);
    if (asset) {
      filename = path.join(ROOT, asset.file);
      contentType = asset.type || "application/octet-stream";
    } else if (
      LINKS.has(pathname) &&
      req.headers["sec-fetch-mode"] === "navigate"
    ) {
      res.statusCode = 302;
      res.setHeader("Location", ORIGIN + rawUrl);
      res.end();
      return;
    } else {
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.end("Resource is outside the local snapshot");
      return;
    }
  }

  let stat;
  try {
    stat = fs.statSync(filename);
  } catch {
    res.statusCode = 404;
    res.end("Not found");
    return;
  }

  const total = stat.size;
  let start = 0;
  let end = total - 1;
  let status = 200;

  const rangeHeader = req.headers.range;
  if (rangeHeader) {
    const requested = RANGES.exec(rangeHeader);
    if (requested && (requested[1] || requested[2])) {
      const first = requested[1];
      const last = requested[2];
      if (first) {
        start = parseInt(first, 10);
        end = last ? Math.min(parseInt(last, 10), end) : end;
      } else {
        start = Math.max(total - parseInt(last, 10), 0);
      }
      if (start > end || start >= total) {
        res.statusCode = 416;
        res.setHeader("Content-Range", `bytes */${total}`);
        res.end();
        return;
      }
      status = 206;
    } else {
      res.statusCode = 416;
      res.setHeader("Content-Range", `bytes */${total}`);
      res.end();
      return;
    }
  }

  const length = end - start + 1;
  res.statusCode = status;
  res.setHeader("Content-Type", contentType);
  res.setHeader("Content-Length", String(length));
  res.setHeader("Accept-Ranges", "bytes");
  res.setHeader("Referrer-Policy", "no-referrer");
  if (pathname.startsWith("/_next/") || pathname.startsWith("/__assets/")) {
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  }
  if (status === 206) {
    res.setHeader("Content-Range", `bytes ${start}-${end}/${total}`);
  }

  if (req.method === "HEAD") {
    res.end();
    return;
  }

  const stream = fs.createReadStream(filename, { start, end });
  stream.on("error", () => {
    if (!res.headersSent) res.statusCode = 500;
    res.end();
  });
  stream.pipe(res);
};
