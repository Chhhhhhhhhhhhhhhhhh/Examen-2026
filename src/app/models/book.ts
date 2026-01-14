export interface Book {
  key: string; // ex: "/works/OL17365W"
  title: string;
  edition_count: number;
  cover_id: number;
  first_publish_year: number;
  subtitle: string;
  description: string; // parfois string ou objet côté API "works"
}
