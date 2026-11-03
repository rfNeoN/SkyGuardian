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
   { id: "drought",        title: "Drought",             icon: Sun },
   { id: "dustHaze",       title: "Dust and Haze",       icon: Haze },
   { id: "earthquakes",    title: "Earthquakes",         icon: Activity },
   { id: "floods",         title: "Floods",              icon: Waves },
   { id: "landslides",     title: "Landslides",          icon: Mountain },
   { id: "manmade",        title: "Manmade",             icon: Factory },
   { id: "seaLakeIce",     title: "Sea and Lake Ice",    icon: Snowflake },
   { id: "severeStorms",   title: "Severe Storms",       icon: CloudLightning },
   { id: "snow",           title: "Snow",                icon: CloudSnow },
   { id: "tempExtremes",   title: "Temperature Extremes",icon: Thermometer },
   { id: "volcanoes",      title: "Volcanoes",           icon: Flame },
   { id: "waterColor",     title: "Water Color",         icon: Palette },
   { id: "wildfires",      title: "Wildfires",           icon: Flame },
   { id: null,             title: "All",                 icon: LayoutGrid },
];
