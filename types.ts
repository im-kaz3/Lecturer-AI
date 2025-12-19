export interface AudioState {
  isPlaying: boolean;
  isLoading: boolean;
  audioUrl: string | null;
  error: string | null;
}

export interface TextState {
  content: string;
  styleInstruction: string;
}

export enum VoiceName {
  Puck = 'Puck',
  Charon = 'Charon',
  Kore = 'Kore',
  Fenrir = 'Fenrir',
  Zephyr = 'Zephyr'
}