// IPC channel definitions (shared between main and renderer processes)
export const IPC_CHANNELS = {
  // Authentication
  AUTH_LOGIN: 'auth:login',
  AUTH_LOGOUT: 'auth:logout',
  AUTH_GET_CREDENTIALS: 'auth:get-credentials',

  // Orders
  ORDER_GET_ALL: 'order:get-all',
  ORDER_GET_UNPRINTED: 'order:get-unprinted',
  ORDER_REFRESH: 'order:refresh',

  // Printing
  PRINT_LABEL: 'print:label',
  PRINT_GET_PRINTERS: 'print:get-printers',
  PRINT_SET_DEFAULT: 'print:set-default',

  // Settings
  SETTINGS_GET: 'settings:get',
  SETTINGS_SET: 'settings:set',

  // Logs
  LOG_GET: 'log:get',
  LOG_EXPORT: 'log:export',

  // Events (sent from main process to renderer process)
  EVENT_ORDER_RECEIVED: 'event:order-received',
  EVENT_PRINT_COMPLETE: 'event:print-complete',
  EVENT_PRINT_FAILED: 'event:print-failed',
  EVENT_CONNECTION_STATUS: 'event:connection-status',
} as const;

export type IpcChannel = typeof IPC_CHANNELS[keyof typeof IPC_CHANNELS];
