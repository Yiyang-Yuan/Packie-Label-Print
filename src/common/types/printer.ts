// Printer type definitions
export interface Printer {
  name: string;
  displayName: string;
  description?: string;
  status: string;
  isDefault: boolean;
}

export interface PrintResult {
  success: boolean;
  error?: string;
  orderId?: string;
  printerName?: string;
}
