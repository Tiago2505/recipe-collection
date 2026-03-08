export interface Steps{
  id: string;
  name: string;
  category: string;
  country: string;
  instructions: string;
  img: string;
  video: string;
  ingredients: (string | null)[];
  measures: (string | null)[];
}
