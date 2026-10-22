"use client";

import { useQueryState } from "nuqs";
import Button from "../ui/Button";

export default function CategoryButtons() {
   const [category, setCategory] = useQueryState("category", {
      shallow: false,
   });

   const EONET_CATEGORIES = [
      { id: "drought", title: "Drought" },
      { id: "dustHaze", title: "Dust and Haze" },
      { id: "earthquakes", title: "Earthquakes" },
      { id: "floods", title: "Floods" },
      { id: "landslides", title: "Landslides" },
      { id: "manmade", title: "Manmade" },
      { id: "seaLakeIce", title: "Sea and Lake Ice" },
      { id: "severeStorms", title: "Severe Storms" },
      { id: "snow", title: "Snow" },
      { id: "tempExtremes", title: "Temperature Extremes" },
      { id: "volcanoes", title: "Volcanoes" },
      { id: "waterColor", title: "Water Color" },
      { id: "wildfires", title: "Wildfires" },
      { id: null, title: "All" },
   ] as const;

   return (
      <>
         {EONET_CATEGORIES.map(({ id, title }) => (
            <Button key={id} onClick={() => setCategory(id)}>
               {title}
            </Button>
         ))}
      </>
   );
}
