const UNOPAGO_API_URL = process.env.UNOPAGO_API_URL || 'https://api.unopago.com';
const UNOPAGO_API_KEY = process.env.UNOPAGO_API_KEY;

export interface Customer {
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber?: string;
  nationalId?: string;
  address?: string;
}

export interface InvoiceItem {
  description: string;
  amount: number;
  quantity: number;
}

export interface Invoice {
  customerId: string;
  currency: 'USD' | 'VES';
  items: InvoiceItem[];
  issueDate?: string;
  dueDate?: string;
}

export interface UnopagoCustomerResponse {
  id: string;
  accountId: string;
  externalId: string | null;
  nationalId: string | null;
  firstName: string;
  lastName: string;
  email: string | null;
  phoneNumber: string | null;
  address: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UnopagoInvoiceResponse {
  id: string;
  accountId: string;
  customerId: string;
  currency: string;
  status: string;
  total: number;
  balance: number;
  paymentLink?: string;
  issueDate: string;
  createdAt: string;
  updatedAt: string;
}

export class UnopagoClient {
  private headers: HeadersInit;

  constructor() {
    if (!UNOPAGO_API_KEY) {
      throw new Error('UNOPAGO_API_KEY is not configured');
    }

    this.headers = {
      'Authorization': `Bearer ${UNOPAGO_API_KEY}`,
      'Content-Type': 'application/json',
    };
  }

  /**
   * Create a new customer in Unopago
   */
  async createCustomer(customer: Customer): Promise<UnopagoCustomerResponse> {
    try {
      // Only send fields that have values to avoid validation errors
      const payload: any = {
        firstName: customer.firstName,
        lastName: customer.lastName,
      };

      // Add optional fields only if they have values
      if (customer.email) payload.email = customer.email;
      if (customer.phoneNumber) payload.phoneNumber = customer.phoneNumber;
      if (customer.nationalId) payload.nationalId = customer.nationalId;
      if (customer.address) payload.address = customer.address;

      const response = await fetch(`${UNOPAGO_API_URL}/v1/customers`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Unopago customer creation error:', {
          status: response.status,
          error: errorData,
          payload,
        });
        throw new Error(
          `Failed to create customer: ${response.status} - ${errorData.message || errorData.error || response.statusText}`
        );
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating customer:', error);
      throw error;
    }
  }

  /**
   * Create an invoice (donation) and get payment link
   */
  async createInvoice(invoice: Invoice): Promise<UnopagoInvoiceResponse> {
    try {
      const response = await fetch(`${UNOPAGO_API_URL}/v1/invoices`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(invoice),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          `Failed to create invoice: ${response.status} - ${errorData.message || response.statusText}`
        );
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating invoice:', error);
      throw error;
    }
  }

  /**
   * Get customer by ID
   */
  async getCustomer(customerId: string): Promise<UnopagoCustomerResponse> {
    try {
      const response = await fetch(`${UNOPAGO_API_URL}/v1/customers/${customerId}`, {
        method: 'GET',
        headers: this.headers,
      });

      if (!response.ok) {
        throw new Error(`Failed to get customer: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting customer:', error);
      throw error;
    }
  }

  /**
   * Get invoice by ID
   */
  async getInvoice(invoiceId: string): Promise<UnopagoInvoiceResponse> {
    try {
      const response = await fetch(`${UNOPAGO_API_URL}/v1/invoices/${invoiceId}`, {
        method: 'GET',
        headers: this.headers,
      });

      if (!response.ok) {
        throw new Error(`Failed to get invoice: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting invoice:', error);
      throw error;
    }
  }
}

// Export a singleton instance for server-side use
export const unopagoClient = new UnopagoClient();

