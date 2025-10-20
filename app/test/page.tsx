'use client';

import { useState } from 'react';

export default function TestPage() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testAPIConnection = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      const response = await fetch('/api/donate');
      const data = await response.json();
      setResult({
        success: true,
        status: response.status,
        data
      });
    } catch (error: any) {
      setResult({
        success: false,
        error: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const testDonation = async () => {
    setLoading(true);
    setResult(null);
    
    try {
      const response = await fetch('/api/donate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: 'Test',
          lastName: 'Donor',
          email: 'test@example.com',
          phoneNumber: '04141234567', // Valid Venezuela phone format
          amount: '50.00',
          currency: 'USD',
          message: 'Test donation'
        })
      });

      const data = await response.json();
      setResult({
        success: response.ok,
        status: response.status,
        data
      });
    } catch (error: any) {
      setResult({
        success: false,
        error: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">API Test Page</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test API Connection</h2>
          <p className="text-gray-600 mb-4">
            This will test if the API endpoint is responding.
          </p>
          <button
            onClick={testAPIConnection}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? 'Testing...' : 'Test Connection (GET)'}
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Donation Flow</h2>
          <p className="text-gray-600 mb-4">
            This will test the complete donation flow with Unopago API.
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded p-4 mb-4">
            <p className="text-sm text-yellow-800">
              <strong>⚠️ Note:</strong> Make sure you've set your UNOPAGO_API_KEY in .env.local
            </p>
            <p className="text-sm text-yellow-800 mt-2">
              <strong>Test Data:</strong> Creates customer "Test Donor" with email test@example.com and a $50 USD invoice
            </p>
          </div>
          <button
            onClick={testDonation}
            disabled={loading}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
          >
            {loading ? 'Testing...' : 'Test Donation (POST)'}
          </button>
        </div>

        {result && (
          <div className={`rounded-lg shadow p-6 ${
            result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
          }`}>
            <h2 className="text-xl font-semibold mb-4">
              {result.success ? '✓ Success' : '✗ Error'}
            </h2>
            <div className="bg-white rounded p-4 overflow-auto">
              <pre className="text-sm">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
            
            {result.data?.paymentLink && (
              <div className="mt-4">
                <p className="font-semibold mb-2">Payment Link Generated:</p>
                <a 
                  href={result.data.paymentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  {result.data.paymentLink}
                </a>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 bg-gray-100 rounded-lg p-6">
          <h3 className="font-semibold mb-2">Environment Check:</h3>
          <p className="text-sm text-gray-600 mb-2">
            Environment variables are checked server-side during API calls.
          </p>
          <ul className="text-sm space-y-1">
            <li>• Test the API connection to verify configuration</li>
            <li>• API URL: https://api.unopago.com</li>
            <li>• Environment: Development</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

