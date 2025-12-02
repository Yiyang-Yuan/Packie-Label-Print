// Order type definitions
export interface Order {
  id: number;
  orderNumber: string;
  createdAt: string;
  labelUrl: string;
  labelLocalPath?: string;
  isPrinted: boolean;
  printedAt?: string;
  printerName?: string;
}

export interface OrderResponse {
  success: boolean;
  orders: Order[];
  error?: string;
}
