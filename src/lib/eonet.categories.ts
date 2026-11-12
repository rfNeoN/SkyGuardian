import {
   Activity,
   CloudLightning,
   CloudSnow,
   Factory,
   Flame,
   Haze,
   LayoutGrid,
   Mountain,
   Palette,
   Snowflake,
   Sun,
   Thermometer,
   Waves,
   type LucideIcon,
} from "lucide-react";

type CategoryType = {
   id:      string | null;
   title:   string;
   icon:    LucideIcon;
};

export const EONET_CATEGORIES: CategoryType[] = [
   { id: null,             title: "All",                 icon: LayoutGrid },
   { id: "wildfires",      title: "Wildfires",           icon: Flame },
   { id: "waterColor",     title: "Water Color",         icon: Palette },
   { id: "volcanoes",      title: "Volcanoes",           icon: Flame },
   { id: "tempExtremes",   title: "Temperature Extremes",icon: Thermometer },
   { id: "snow",           title: "Snow",                icon: CloudSnow },
   { id: "severeStorms",   title: "Severe Storms",       icon: CloudLightning },
   { id: "seaLakeIce",     title: "Sea and Lake Ice",    icon: Snowflake },
   { id: "manmade",        title: "Manmade",             icon: Factory },
   { id: "landslides",     title: "Landslides",          icon: Mountain },
   { id: "floods",         title: "Floods",              icon: Waves },
   { id: "earthquakes",    title: "Earthquakes",         icon: Activity },
   { id: "dustHaze",       title: "Dust and Haze",       icon: Haze },
   { id: "drought",        title: "Drought",             icon: Sun },
];
