"use client";

import "leaflet/dist/leaflet.css";
import "maplibre-gl/dist/maplibre-gl.css";
import "@maplibre/maplibre-gl-leaflet";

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
import { setWorkerUrl } from "maplibre-gl";
import type { EonetEvent, Geometry } from "@lib/eonet.types";
import styles from "@styles/EventMap.module.css";

type LatLngTuple = [number, number];

type TrackPoint = {
   position: LatLngTuple;
   observationIndex: number;
   date: string;
   magnitudeValue?: number | null;
   magnitudeUnit?: string;
};

const TRACK_COLOR = "#38bdf8";
const LATEST_COLOR = "#f59e0b";

const STYLE_LIGHT = "https://tiles.waymorphic.com/styles/positron";
const STYLE_DARK = "https://tiles.waymorphic.com/styles/dark";

setWorkerUrl(
   new URL(
      "maplibre-gl/dist/maplibre-gl-worker.mjs",
      import.meta.url,
   ).toString(),
);

function extractTrack(geometries: Geometry[]): TrackPoint[] {
   const points: TrackPoint[] = [];

   geometries.forEach((geo, observationIndex) => {
      const push = (lng: number, lat: number) => {
         points.push({
            position: [lat, lng],
            observationIndex,
            date: geo.date,
            magnitudeValue: geo.magnitudeValue,
            magnitudeUnit: geo.magnitudeUnit,
         });
      };

      const coords = geo.coordinates;

      if (geo.type === "Point") {
         const [lng, lat] = coords as number[];
         push(lng, lat);
      } else if (geo.type === "LineString") {
         for (const [lng, lat] of coords as number[][]) push(lng, lat);
      } else if (geo.type === "Polygon") {
         const ring = (coords as number[][][])[0] ?? [];
         for (const [lng, lat] of ring) push(lng, lat);
      }
   });

   return points;
}

function formatMapDate(date: string) {
   return new Date(date).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
   });
}

function formatMagnitude(point: TrackPoint) {
   if (point.magnitudeValue == null) return null;
   return point.magnitudeUnit
      ? `${point.magnitudeValue} ${point.magnitudeUnit}`
      : String(point.magnitudeValue);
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
   const positions = track.map((p) => p.position);
   const totalObservations = event.geometry.length;
   const isSingle = track.length === 1;

   const viewProps: MapContainerProps = isSingle
      ? { center: positions[0], zoom: 3 }
      : { bounds: positions, boundsOptions: { padding: [40, 40] } };

   return (
      <MapContainer
         key={event.id}
         {...viewProps}
         scrollWheelZoom
         className={styles.map}
      >
         <MapLibreLayer styleUrl={isDark ? STYLE_DARK : STYLE_LIGHT} />

         {positions.length > 1 && (
            <Polyline
               positions={positions}
               pathOptions={{ color: TRACK_COLOR, weight: 2 }}
            />
         )}

         {track.slice(0, -1).map((point, index) => (
            <CircleMarker
               key={index}
               center={point.position}
               radius={4}
               pathOptions={{
                  color: TRACK_COLOR,
                  fillColor: TRACK_COLOR,
                  fillOpacity: 1,
                  weight: 1,
               }}
            >
               <Popup>
                  <PointPopup
                     point={point}
                     total={totalObservations}
                     latest={false}
                  />
               </Popup>
            </CircleMarker>
         ))}

         <CircleMarker
            center={latest.position}
            radius={7}
            pathOptions={{
               color: LATEST_COLOR,
               fillColor: LATEST_COLOR,
               fillOpacity: 0.9,
               weight: 2,
            }}
         >
            <Popup>
               <PointPopup point={latest} total={totalObservations} latest />
            </Popup>
         </CircleMarker>
      </MapContainer>
   );
}

function PointPopup({
   point,
   total,
   latest,
}: {
   point: TrackPoint;
   total: number;
   latest: boolean;
}) {
   const magnitude = formatMagnitude(point);

   return (
      <div className={styles.popup}>
         <span className={styles.popup_label}>
            {latest ? "Latest" : "Observation"} {point.observationIndex + 1} of{" "}
            {total}
         </span>
         <span className={styles.popup_date}>{formatMapDate(point.date)}</span>
         {magnitude && (
            <span className={styles.popup_magnitude}>{magnitude}</span>
         )}
      </div>
   );
}
