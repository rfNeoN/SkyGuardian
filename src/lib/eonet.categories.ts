import {
   Activity,
   CloudLightning,
   Flame,
   LayoutGrid,
   Palette,
   Snowflake,
   type LucideIcon,
} from "lucide-react";

type CategoryType = {
   id: string | null;
   title: string;
   icon: LucideIcon;
};

export const EONET_CATEGORIES: CategoryType[] = [
   { id: null,                title: "All",                 icon: LayoutGrid },
   { id: "wildfires",         title: "Wildfires",           icon: Flame },
   { id: "severeStorms",      title: "Severe Storms",       icon: CloudLightning },
   { id: "seaLakeIce",        title: "Sea and Lake Ice",    icon: Snowflake },
   { id: "volcanoes",         title: "Volcanoes",           icon: Flame },
   { id: "earthquakes",       title: "Earthquakes",         icon: Activity },
   { id: "waterColor",        title: "Water Color",         icon: Palette },
   // { id: "landslides",     title: "Landslides",          icon: Mountain },
   // { id: "tempExtremes",   title: "Temperature Extremes",icon: Thermometer },
   // { id: "snow",           title: "Snow",                icon: CloudSnow },
   // { id: "manmade",        title: "Manmade",             icon: Factory },
   // { id: "floods",         title: "Floods",              icon: Waves },
   // { id: "dustHaze",       title: "Dust and Haze",       icon: Haze },
   // { id: "drought",        title: "Drought",             icon: Sun },
];
