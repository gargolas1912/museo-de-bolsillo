export interface Obra {
  id: number;
  title: string;
  date_display: string | null;
  artist_id: number | null;
  artist_title: string | null;
  style_title: string | null;
  image_id: string;
}

export interface Artista {
  id: number;
  title: string;
  birth_date: number | null;
  death_date: number | null;
  description: string | null;
}

export interface MuseoData {
  obras: Obra[];
  artistas: Artista[];
}