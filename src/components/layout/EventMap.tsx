"use client";

import "leaflet/dist/leaflet.css";
import "maplibre-gl/dist/maplibre-gl.css";
import "@maplibre/maplibre-gl-leaflet";
import { setWorkerUrl } from "maplibre-gl";

import { useTheme } from "next-themes";
import {
   CircleMarker,
   MapContainer,
   Polyline,
   Popup,
   useMap,
   type MapContainerProps,
} from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import type { EonetEvent, Geometry } from "@lib/eonet.types";
import styles from "@styles/EventMap.module.css";

type LatLngTuple = [number, number];

const TRACK_COLOR = "#38bdf8";
const LATEST_COLOR = "#f59e0b";

const STYLE_LIGHT = "https://tiles.waymorphic.com/styles/positron";
const STYLE_DARK = "https://tiles.waymorphic.com/styles/dark";

setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");

function extractTrack(geometries: Geometry[]): LatLngTuple[] {
   const points: LatLngTuple[] = [];

   for (const geo of geometries) {
      const coords = geo.coordinates;

      if (geo.type === "Point") {
         const [lng, lat] = coords as number[];
         points.push([lat, lng]);
      } else if (geo.type === "LineString") {
         for (const [lng, lat] of coords as number[][]) {
            points.push([lat, lng]);
         }
      } else if (geo.type === "Polygon") {
         const ring = (coords as number[][][])[0] ?? [];
         for (const [lng, lat] of ring) {
            points.push([lat, lng]);
         }
      }
   }

   return points;
}

function MapLibreLayer({ styleUrl }: { styleUrl: string }) {
   const map = useMap();

   useEffect(() => {
      const gl = L.maplibreGL({ style: styleUrl }).addTo(map);
      return () => {
         map.removeLayer(gl);
      };
   }, [map, styleUrl]);

   return null;
}

export default function EventMap({ event }: { event: EonetEvent }) {
   const { resolvedTheme } = useTheme();
   const isDark = resolvedTheme === "dark";

   const track = extractTrack(event.geometry);

   if (track.length === 0) return null;

   const latest = track[track.length - 1];
   const isSingle = track.length === 1;

   const viewProps: MapContainerProps = isSingle
      ? { center: track[0], zoom: 3 }
      : { bounds: track, boundsOptions: { padding: [40, 40] } };

   return (
      <MapContainer
         key={event.id}
         {...viewProps}
         scrollWheelZoom
         className={styles.map}
      >
         <MapLibreLayer styleUrl={isDark ? STYLE_DARK : STYLE_LIGHT} />

         {track.length > 1 && (
            <Polyline
               positions={track}
               pathOptions={{ color: TRACK_COLOR, weight: 2 }}
            />
         )}

         {track.map((point, index) => (
            <CircleMarker
               key={index}
               center={point}
               radius={4}
               pathOptions={{
                  color: TRACK_COLOR,
                  fillColor: TRACK_COLOR,
                  fillOpacity: 1,
                  weight: 1,
               }}
            >
               <Popup>
                  Observation {index + 1} of {track.length}
               </Popup>
            </CircleMarker>
         ))}

         <CircleMarker
            center={latest}
            radius={9}
            pathOptions={{
               color: LATEST_COLOR,
               fillColor: LATEST_COLOR,
               fillOpacity: 0.9,
               weight: 2,
            }}
         >
            <Popup>Latest position</Popup>
         </CircleMarker>
      </MapContainer>
   );
}
