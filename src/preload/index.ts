import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS } from '../common/types/ipc-channels';
import type { AppSettings } from '../common/types/settings';
import type { Order } from '../common/types/order';
import type { Printer } from '../common/types/printer';

// Safely expose APIs to renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Authentication
  login: (username: string, password: string) =>
    ipcRenderer.invoke(IPC_CHANNELS.AUTH_LOGIN, username, password),

  logout: () =>
    ipcRenderer.invoke(IPC_CHANNELS.AUTH_LOGOUT),

  getCredentials: () =>
    ipcRenderer.invoke(IPC_CHANNELS.AUTH_GET_CREDENTIALS),

  // Orders
  getAllOrders: (): Promise<Order[]> =>
    ipcRenderer.invoke(IPC_CHANNELS.ORDER_GET_ALL),

  getUnprintedOrders: (): Promise<Order[]> =>
    ipcRenderer.invoke(IPC_CHANNELS.ORDER_GET_UNPRINTED),

  refreshOrders: () =>
    ipcRenderer.invoke(IPC_CHANNELS.ORDER_REFRESH),

  // Printing
  printLabel: (orderId: string) =>
    ipcRenderer.invoke(IPC_CHANNELS.PRINT_LABEL, orderId),

  getPrinters: (): Promise<Printer[]> =>
    ipcRenderer.invoke(IPC_CHANNELS.PRINT_GET_PRINTERS),

  setDefaultPrinter: (printerName: string) =>
    ipcRenderer.invoke(IPC_CHANNELS.PRINT_SET_DEFAULT, printerName),

  // Settings
  getSettings: (): Promise<AppSettings> =>
    ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_GET),

  setSettings: (settings: Partial<AppSettings>) =>
    ipcRenderer.invoke(IPC_CHANNELS.SETTINGS_SET, settings),

  // Logs
  getLogs: () =>
    ipcRenderer.invoke(IPC_CHANNELS.LOG_GET),

  exportLogs: () =>
    ipcRenderer.invoke(IPC_CHANNELS.LOG_EXPORT),

  // Event listeners
  onOrderReceived: (callback: (order: Order) => void) => {
    const listener = (_event: any, data: Order) => callback(data);
    ipcRenderer.on(IPC_CHANNELS.EVENT_ORDER_RECEIVED, listener);
    return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENT_ORDER_RECEIVED, listener);
  },

  onPrintComplete: (callback: (data: any) => void) => {
    const listener = (_event: any, data: any) => callback(data);
    ipcRenderer.on(IPC_CHANNELS.EVENT_PRINT_COMPLETE, listener);
    return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENT_PRINT_COMPLETE, listener);
  },

  onPrintFailed: (callback: (data: any) => void) => {
    const listener = (_event: any, data: any) => callback(data);
    ipcRenderer.on(IPC_CHANNELS.EVENT_PRINT_FAILED, listener);
    return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENT_PRINT_FAILED, listener);
  },

  onConnectionStatus: (callback: (status: string) => void) => {
    const listener = (_event: any, status: string) => callback(status);
    ipcRenderer.on(IPC_CHANNELS.EVENT_CONNECTION_STATUS, listener);
    return () => ipcRenderer.removeListener(IPC_CHANNELS.EVENT_CONNECTION_STATUS, listener);
  },
});

// TypeScript type declarations
declare global {
  interface Window {
    electronAPI: {
      login: (username: string, password: string) => Promise<any>;
      logout: () => Promise<void>;
      getCredentials: () => Promise<any>;
      getAllOrders: () => Promise<Order[]>;
      getUnprintedOrders: () => Promise<Order[]>;
      refreshOrders: () => Promise<void>;
      printLabel: (orderId: string) => Promise<any>;
      getPrinters: () => Promise<Printer[]>;
      setDefaultPrinter: (printerName: string) => Promise<void>;
      getSettings: () => Promise<AppSettings>;
      setSettings: (settings: Partial<AppSettings>) => Promise<void>;
      getLogs: () => Promise<any>;
      exportLogs: () => Promise<any>;
      onOrderReceived: (callback: (order: Order) => void) => () => void;
      onPrintComplete: (callback: (data: any) => void) => () => void;
      onPrintFailed: (callback: (data: any) => void) => () => void;
      onConnectionStatus: (callback: (status: string) => void) => () => void;
    };
  }
}
