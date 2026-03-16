// types/error.types.ts
export interface ApiError {
  message: string;
  code?: number;        // HTTP status code (404, 500, etc.)
  success?: boolean;    // API success/failure flag
}

export interface ErrorMessageConfig {
  [code: number]: {
    title: string;
    message: string;
    icon?: IconType;
  };
}

export type IconType = 'fileX' | 'serverOff' | 'wifiOff' | 'alert' | 'lock' | 'ban';