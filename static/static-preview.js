(() => {
  const { assets, cdn, fixtures, routes } = window.staticStorefront;
  const storefrontHosts = new Set(["www.ultrahuman.com", "ultrahuman.com"]);
  const cdnHosts = new Set(["cdn.speedsize.com", "aicdn.speedsize.com"]);

  function findAsset(reference) {
    if (typeof reference !== "string" || !reference) return reference;
    const url = new URL(reference, location.href);
    if (url.protocol !== "http:" && url.protocol !== "https:") return reference;
    const path = url.pathname + url.search;
    const key = url.origin === location.origin || storefrontHosts.has(url.hostname)
      ? path
      : "/__assets/" + url.host + path;
    if (Object.hasOwn(assets, key)) return assets[key];

    if (key.startsWith("/_next/image")) {
      const original = url.searchParams.get("url");
      return original && original !== reference ? findAsset(original) : reference;
    }

    if (key.startsWith("/__assets/")) {
      const pieces = key.split("/", 4);
      if (cdnHosts.has(pieces[2])) {
        const embedded = key.slice(pieces.join("/").length + 1);
        if (/^https?:\/\//.test(embedded)) {
          const original = new URL(embedded);
          const path = original.pathname.replace(/\/(?:w_|h_|f_|q_)[^/?]+(?=\/|$)/g, "").replace(/\/$/, "");
          return cdn[original.host + path] || reference;
        }
      }
    }
    return reference;
  }

  function findSourceSet(value) {
    if (typeof value !== "string" || value.startsWith("data:")) return value;
    return value.replace(/(?:\/__assets\/|\/_next\/image\/?\?|https?:\/\/)[^\s]+/g, (source) => {
      const url = source.replace(/,+$/, "");
      return findAsset(url) + source.slice(url.length);
    });
  }

  const setAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    const attribute = String(name).toLowerCase();
    if (attribute === "srcset" || attribute === "imagesrcset") {
      value = findSourceSet(value);
    } else if (attribute === "src" || attribute === "poster" || (attribute === "href" && this.tagName === "LINK")) {
      value = findAsset(value);
    }
    return setAttribute.call(this, name, value);
  };

  for (const [type, property, rewrite] of [
    [HTMLImageElement, "src", findAsset], [HTMLImageElement, "srcset", findSourceSet],
    [HTMLSourceElement, "src", findAsset], [HTMLSourceElement, "srcset", findSourceSet],
    [HTMLMediaElement, "src", findAsset], [HTMLVideoElement, "poster", findAsset],
    [HTMLLinkElement, "href", findAsset], [HTMLLinkElement, "imageSrcset", findSourceSet],
  ]) {
    const descriptor = Object.getOwnPropertyDescriptor(type.prototype, property);
    if (!descriptor?.set) continue;
    Object.defineProperty(type.prototype, property, {
      ...descriptor,
      set(value) {
        descriptor.set.call(this, rewrite(value));
      },
    });
  }

  const fetchLocal = window.fetch.bind(window);
  window.fetch = (input, options) => {
    const request = input instanceof Request ? input : null;
    const method = (options?.method || request?.method || "GET").toUpperCase();
    const original = new URL(request ? request.url : input, location.href);
    const fixture = fixtures[original.pathname.replace(/\/$/, "")];
    const target = new URL(fixture || findAsset(original.href), location.href);
    const live = original.pathname.startsWith("/api/") && !fixture;
    if (target.origin !== location.origin || live || !["GET", "HEAD"].includes(method)) {
      return Promise.resolve(new Response(null, { status: 503, statusText: "Unavailable in the static preview" }));
    }
    return fetchLocal(request ? new Request(target, request) : target, options);
  };

  document.addEventListener("submit", (event) => event.preventDefault(), true);
  const openLocal = window.open.bind(window);
  window.open = (url, ...args) => {
    if (url && new URL(url, location.href).origin !== location.origin) return null;
    return openLocal(url, ...args);
  };

  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!link) return;
    const url = new URL(link.href, location.href);
    const local = url.origin === location.origin;
    const path = url.pathname.replace(/\/$/, "") + "/";
    const variant = routes[path + url.search];
    const page = variant || routes[path];
    if (link.hasAttribute("data-static-unavailable") || (!local && (!page || !storefrontHosts.has(url.hostname))) || !/^https?:$/.test(url.protocol)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (!page || link.hasAttribute("download") || link.target === "_blank" || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        (local && url.pathname === location.pathname && url.hash)) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    location.assign(page + (variant && url.search ? url.search : "") + url.hash);
  }, true);
})();
