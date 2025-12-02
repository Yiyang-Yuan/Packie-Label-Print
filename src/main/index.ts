import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { IPC_CHANNELS } from '../common/types/ipc-channels';

let mainWindow: BrowserWindow | null = null;

// Create main window
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    title: 'Packie Label Print',
  });

  // Load Vite dev server in development, load bundled file in production
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// App ready
app.whenReady().then(() => {
  createWindow();

  // Register IPC handlers
  registerIpcHandlers();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Register IPC handlers
function registerIpcHandlers() {
  // Authentication
  ipcMain.handle(IPC_CHANNELS.AUTH_LOGIN, async (_event, username, password) => {
    console.log('Login attempt:', username);
    // TODO: Implement actual login logic
    return { success: true, message: 'Login successful' };
  });

  ipcMain.handle(IPC_CHANNELS.AUTH_LOGOUT, async () => {
    console.log('Logout');
    // TODO: Implement logout logic
    return { success: true };
  });

  // Orders
  ipcMain.handle(IPC_CHANNELS.ORDER_GET_ALL, async () => {
    console.log('Get all orders');
    // TODO: Get all orders from database
    return [];
  });

  ipcMain.handle(IPC_CHANNELS.ORDER_GET_UNPRINTED, async () => {
    console.log('Get unprinted orders');
    // TODO: Get unprinted orders from database
    return [];
  });

  // Printing
  ipcMain.handle(IPC_CHANNELS.PRINT_LABEL, async (_event, orderId) => {
    console.log('Print label for order:', orderId);
    // TODO: Implement printing logic
    return { success: true };
  });

  ipcMain.handle(IPC_CHANNELS.PRINT_GET_PRINTERS, async () => {
    console.log('Get printers');
    // TODO: Get system printer list
    return [];
  });

  // Settings
  ipcMain.handle(IPC_CHANNELS.SETTINGS_GET, async () => {
    console.log('Get settings');
    // TODO: Read settings from config file
    return {
      apiUrl: 'https://www.packie.co.nz/api',
      pollingInterval: 10,
      autoPrint: true,
      autoStart: false,
      rememberCredentials: true,
    };
  });

  ipcMain.handle(IPC_CHANNELS.SETTINGS_SET, async (_event, settings) => {
    console.log('Set settings:', settings);
    // TODO: Save settings to config file
    return { success: true };
  });

  // Logs
  ipcMain.handle(IPC_CHANNELS.LOG_GET, async () => {
    console.log('Get logs');
    // TODO: Read log files
    return [];
  });

  ipcMain.handle(IPC_CHANNELS.LOG_EXPORT, async () => {
    console.log('Export logs');
    // TODO: Export log files
    return { success: true };
  });
}

// Helper function to send events to renderer process
export function sendToRenderer(channel: string, data: any) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send(channel, data);
  }
}
