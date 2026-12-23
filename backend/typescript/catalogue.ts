export type Genre = "drama" | "scifi" | "mystery" | "adventure";
export interface Film {
  id: string;
  title: string;
  genre: Genre;
  synopsis?: string;
  rating?: number;
}
export interface FilmSearch {
  query?: string;
  genre?: Genre | "all";
}