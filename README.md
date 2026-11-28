# Sky Guardian

>[!NOTE]
> This project is not finished. Some features might be incomplete, and parts of the UI or behaviour may be rough, inconsistent, or change without notice.

Near-real-time tracker for natural events reported by NASA EONET Browse active wildfires, storms, volcanoes, and other events on a map, filter by category, and inspect the full track of any event on an interactive map.

A side project built to learn Next.js App Router, TypeScript, and modern React patterns, and to serve as a portfolio piece.

**Live demo:** https://sky-guardian-six.vercel.app

## Features

- Browse the last 10 EONET events in past 30 days
- Filter events by category, with category state stored in the URL so links are shareable
- Open any event to see its status, sources, first and last observation, and full track history
- Render the event track on an interactive map with the latest position highlighted
- Switch between light and dark themes; the map follows the theme too
- Attribution and data disclaimer
- Responsive layout down to mobile

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 6 |
| UI | React 19, CSS Modules |
| Map | Leaflet + react-leaflet, MapLibre GL for vector tiles |
| Tiles | Waymorphic (OpenStreetMap data) |
| State | `nuqs` for URL state, `zustand` for toast state |
| Theming | `next-themes` |
| Icons | `lucide-react` |

## Notable implementation details

These are the parts of the project where the interesting problems were, and where the design was not the obvious default.

- **Vector tiles through a Leaflet bridge.** Leaflet is raster-first and cannot consume vector tiles on its own. The map renders Waymorphic styles through `@maplibre/maplibre-gl-leaflet`, which wraps a MapLibre instance as a Leaflet layer. The track polyline and point markers stay as native Leaflet layers on top of the vector canvas.
- **Theme-aware map without a CSS filter.** Light and dark are two separate Waymorphic style URLs selected by `next-themes` `resolvedTheme`, rather than a filter on light tiles.
- **MapLibre worker under Turbopack.** Turbopack cannot resolve the MapLibre worker from `node_modules` at runtime, so the worker file is copied into `public/maplibre/` and registered with `setWorkerUrl`.
- **Server-side fetch with retries.** The event detail page fetches the EONET event URL on the server with a timeout and up to three retries on 5xx and 429 responses, so a transient EONET hiccup does not turn into a dead page.
- **Back-navigation memory.** When the user opens an event and returns, the page scrolls back to the event grid and restores the previous category filter. This is stored in `sessionStorage` with a path validator to prevent open-redirects via a tampered value.

## Getting started

Prerequisites: Node.js 20+, npm.

```bash
git clone https://github.com/rfNeoN/SkyGuardian.git
cd SkyGuardian
npm install
npm run dev
```
No environment variables are required. The app reads live data from the public NASA EONET API and tiles from Waymorphic, neither of which needs a key.

## Credits
- Event data: [NASA EONET](https://eonet.gsfc.nasa.gov/)
- Map tiles: [Waymorphic](https://waymorphic.com/)
- Map data: [OpenStreetMap](https://www.openstreetmap.org/copyright)

## License
[MIT](/LICENSE) 
