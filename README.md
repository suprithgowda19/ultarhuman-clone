# Ultrahuman India homepage snapshot

Run this command from the project folder with Python 3.

```powershell
python serve.py
```

Open [the local homepage](http://127.0.0.1:8766/in/). Use `--port` to choose another port.

The snapshot replays the public homepage HTML, Next.js browser bundles, stylesheets, fonts, images, responsive video, and globe textures. `assets/manifest.json` maps each original resource URL to its local file.

The archive covers the India homepage. Links to other pages can open the live Ultrahuman site. Shopping, checkout, accounts, chat, and live data updates depend on the original services. The sleep counter uses captured data. Third-party tracking is blocked in the local preview.
