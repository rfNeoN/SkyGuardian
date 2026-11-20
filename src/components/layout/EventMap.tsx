"use client";

import "leaflet/dist/leaflet.css";

import {
   CircleMarker,
   MapContainer,
   Polyline,
   Popup,
   TileLayer,
   type MapContainerProps,
} from "react-leaflet";
import type { EonetEvent, Geometry } from "@lib/eonet.types";
import styles from "@styles/EventMap.module.css";

type LatLngTuple = [number, number];

const TRACK_COLOR = "#38bdf8";
const LATEST_COLOR = "#f59e0b";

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

export default function EventMap({ event }: { event: EonetEvent }) {
   const track = extractTrack(event.geometry);

   if (track.length === 0) return null;

   const latest = track[track.length - 1];
   const isSingle = track.length === 1;

   const viewProps: MapContainerProps = isSingle
      ? { center: track[0], zoom: 5 }
      : { bounds: track, boundsOptions: { padding: [24, 24] } };

   return (
      <MapContainer
         key={event.id}
         {...viewProps}
         scrollWheelZoom
         className={styles.map}
      >
         <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
         />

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
