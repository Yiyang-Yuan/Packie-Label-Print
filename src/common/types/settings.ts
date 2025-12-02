// Settings type definitions
export interface AppSettings {
  apiUrl: string;
  pollingInterval: number; // seconds
  autoPrint: boolean;
  defaultPrinter?: string;
  autoStart: boolean;
  rememberCredentials: boolean;
}

export const DEFAULT_SETTINGS: AppSettings = {
  apiUrl: 'https://www.packie.co.nz/api',
  pollingInterval: 10,
  autoPrint: true,
  autoStart: false,
  rememberCredentials: true,
};
