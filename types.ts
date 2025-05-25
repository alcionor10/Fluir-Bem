
export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon?: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
}

export interface PainEntry {
  id: string;
  date: string; // ISO string
  level: number; // 0-10
  notes?: string;
  location?: string; // e.g., 'Lower Back', 'Neck'
}

export enum Theme {
  Light = 'light',
  Dark = 'dark',
}

export interface User {
  name: string;
  email: string;
  // other user properties
}

export interface EducationalTip {
  id: string;
  title: string;
  content: string;
  category: string;
}

export interface VideoExercise {
  id: string;
  title: string;
  description: string;
  videoUrl: string; // typically a placeholder or link to actual video
  thumbnailUrl: string;
  category: string;
}

export interface AudioTrack {
  id: string;
  title: string;
  duration: string; // e.g., "5:30"
  audioUrl: string; // placeholder
  artist?: string;
  youtubeVideoId?: string; // Optional YouTube video ID
}
