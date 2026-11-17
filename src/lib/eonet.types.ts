export interface Category {
   id: string;
   title: string;
}

export interface Source {
   id: string;
   url: string;
}

export interface Geometry {
   magnitudeValue?: number;
   magnitudeUnit?: string;
   date: string;
   type: string;
   coordinates: number[] | number[][] | number[][][];
}

export interface EonetEvent {
   id: string;
   title: string;
   link: string;
   description: string | null;
   closed: string | null;
   categories: Category[];
   sources: Source[];
   geometry: Geometry[];
}

export interface EonetResponse {
   title: string;
   description: string;
   link: string;
   events: EonetEvent[];
}
