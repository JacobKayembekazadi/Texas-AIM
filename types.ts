
export interface Book {
  id: number;
  title: string;
  author: string;
  format: string;
  type: string;
  subject: string;
  description: string;
  coverImage: string;
}

export interface User {
  email: string;
  name: string;
  role: string;
}

export enum PlayerState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
}
