export interface Course {
  id: number;
  title: string;
  institution: string;
  date: string;
  description: string;
  technologies?: string[];
  imageUrl?: string;
  badgeLink?: string;
}
