import { NextRequest, NextResponse } from 'next/server';
import { unopagoClient } from '@/lib/unopago';

export interface DonationRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  nationalId?: string;
  amount: string;
  currency: 'USD' | 'VES';
  message?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: DonationRequest = await request.json();
    
    // Validation
    if (!body.firstName || !body.lastName || !body.email || !body.amount) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Missing required fields: firstName, lastName, email, and amount are required' 
        },
        { status: 400 }
      );
    }

    // Validate amount
    const amount = parseFloat(body.amount);
    if (isNaN(amount) || amount <= 0) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Invalid amount. Please enter a positive number.' 
        },
        { status: 400 }
      );
    }

    // Validate currency
    if (!['USD', 'VES'].includes(body.currency)) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Invalid currency. Must be USD or VES.' 
        },
        { status: 400 }
      );
    }

    console.log('Processing donation:', {
      name: `${body.firstName} ${body.lastName}`,
      email: body.email,
      amount: `${amount} ${body.currency}`
    });

    // Step 1: Create customer in Unopago
    console.log('Creating customer in Unopago...');
    const customer = await unopagoClient.createCustomer({
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phoneNumber: body.phoneNumber,
      nationalId: body.nationalId,
    });

    console.log('Customer created:', customer.id);

    // Step 2: Create invoice (donation) in Unopago
    console.log('Creating invoice in Unopago...');
    const invoice = await unopagoClient.createInvoice({
      customerId: customer.id,
      currency: body.currency,
      items: [
        {
          description: body.message 
            ? `Donation - ${body.message.substring(0, 100)}` 
            : 'Donation to Alumni Fund',
          amount: amount,
          quantity: 1,
        },
      ],
    });

    console.log('Invoice created:', invoice.id);

    // Check if payment link exists
    if (!invoice.paymentLink) {
      console.error('No payment link in invoice response:', invoice);
      return NextResponse.json(
        { 
          success: false,
          error: 'Payment link not available. Please contact support.' 
        },
        { status: 500 }
      );
    }

    // Return success with payment link
    return NextResponse.json({
      success: true,
      paymentLink: invoice.paymentLink,
      invoiceId: invoice.id,
      customerId: customer.id,
      amount: invoice.total,
      currency: invoice.currency,
    });

  } catch (error: any) {
    console.error('Donation processing error:', error);
    
    // Return a user-friendly error message
    return NextResponse.json(
      { 
        success: false,
        error: error.message || 'Failed to process donation. Please try again or contact support.',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint to test if API is working
export async function GET() {
  return NextResponse.json({ 
    status: 'ok',
    message: 'Donation API is running',
    timestamp: new Date().toISOString()
  });
}

