export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  technologies: string[];
  repoFrontend?: string;
  repoBackend?: string;
  downloadApk?: string;
}
