# Testing Guide - Stage 1

## Stage 1: Project Setup & API Integration

### What We've Built
✅ Next.js project with TypeScript and Tailwind CSS
✅ Unopago API client library (`lib/unopago.ts`)
✅ Donation API endpoint (`app/api/donate/route.ts`)
✅ Test page to verify everything works

### Setup Instructions

1. **Configure Environment Variables**
   
   Open `.env.local` and replace `your_unopago_api_key_here` with your actual Unopago API key:
   ```bash
   UNOPAGO_API_KEY=your_actual_api_key
   ```

2. **Start Development Server**
   
   The server should already be running. If not:
   ```bash
   npm run dev
   ```

3. **Access the Test Page**
   
   Open your browser and go to: http://localhost:3000/test

### Testing Steps

#### Test 1: API Connection
1. Click the "Test Connection (GET)" button
2. You should see a success response with:
   ```json
   {
     "success": true,
     "status": 200,
     "data": {
       "status": "ok",
       "message": "Donation API is running",
       "timestamp": "..."
     }
   }
   ```

#### Test 2: Full Donation Flow
1. Click the "Test Donation (POST)" button
2. This will:
   - Create a test customer in Unopago (Test Donor)
   - Create an invoice for $50 USD
   - Return a payment link
3. Expected response:
   ```json
   {
     "success": true,
     "status": 200,
     "data": {
       "success": true,
       "paymentLink": "https://...",
       "invoiceId": "...",
       "customerId": "...",
       "amount": 50,
       "currency": "USD"
     }
   }
   ```

4. **IMPORTANT**: Click the payment link to verify it redirects to Unopago's payment page

### Important Notes

**Phone Number Format:**
Unopago requires specific phone number formats:
- Venezuela: `04141234567` or `0414-1234567`
- International: `+584141234567` (country code + number)
- Pattern: `^(([0|1])|(\+\d{1,3}))\d{3}-?\d{7}$`

**Valid examples:**
- ✅ `04141234567`
- ✅ `0414-1234567`
- ✅ `+584141234567`
- ❌ `+1234567890` (doesn't match pattern)
- ❌ `555-1234` (too short)

For testing, you can omit the phone number entirely (it's optional).

### Troubleshooting

**Hydration Error (React DOM mismatch)**
- ✅ Fixed: We removed client-side access to environment variables
- The page should now load without console errors
- Note: You might see a warning about `data-google-analytics-opt-out` - this is harmless and from browser extensions

**Error: "UNOPAGO_API_KEY is not configured"**
- Make sure you've set the API key in `.env.local`
- Restart the dev server after changing `.env.local`

**Error: "Input validation failed" (phone number)**
- Use a valid phone number format (see above)
- Or omit the phone number field entirely

**Error: "Failed to create customer: 401"**
- Your API key is invalid or expired
- Check that you copied the full key correctly

**Error: "Failed to create customer: 403"**
- Your API key doesn't have the required permissions
- Contact Unopago to verify your account access

**Error: "No payment link in invoice response"**
- The invoice was created but didn't include a payment link
- Check your Unopago dashboard to verify the invoice exists
- This might be a configuration issue in your Unopago account

### What to Check in Unopago Dashboard

After successful tests, log into unopago.com and verify:
1. **Customers**: A new customer "Test Donor" should appear
2. **Invoices**: A new $50 USD invoice should be created
3. **Payment Status**: Invoice should be in "UNPAID" status

### Next Steps

Once all tests pass:
- ✅ API connection works
- ✅ Customer creation works
- ✅ Invoice creation works
- ✅ Payment link is generated
- ✅ Payment link opens Unopago payment page

We'll move to Stage 2: Building the user-facing donation form.

---

## Current Status: STAGE 1 - TESTING REQUIRED

Please test the above and let me know:
1. Did both tests pass?
2. Does the payment link work?
3. Can you see the customer and invoice in Unopago dashboard?

