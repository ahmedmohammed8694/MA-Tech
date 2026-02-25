/**
 * Verification script for Razorpay HMAC signature logic.
 * Ensures that verifyRazorpaySignature works as intended with known test data.
 */

const { verifyRazorpaySignature } = require('./src/lib/razorpay');

// Mock environment
process.env.RAZORPAY_KEY_SECRET = 'test_secret';

const testData = {
    orderId: 'order_123',
    paymentId: 'pay_456',
    secret: 'test_secret'
};

// Calculate manual signature
const crypto = require('crypto');
const body = `${testData.orderId}|${testData.paymentId}`;
const expectedSignature = crypto
    .createHmac('sha256', testData.secret)
    .update(body)
    .digest('hex');

console.log('--- Razorpay Signature Verification Test ---');
console.log('Order ID:', testData.orderId);
console.log('Payment ID:', testData.paymentId);
console.log('Generated Signature:', expectedSignature);

try {
    const isValid = verifyRazorpaySignature(testData.orderId, testData.paymentId, expectedSignature);
    console.log('Verification Result:', isValid ? 'PASS ✅' : 'FAIL ❌');

    const invalidResult = verifyRazorpaySignature(testData.orderId, testData.paymentId, 'wrong_sig');
    console.log('Tamper Check:', !invalidResult ? 'PASS ✅' : 'FAIL ❌');

    if (isValid && !invalidResult) {
        console.log('\nResult: HMAC logic is working correctly.');
    } else {
        process.exit(1);
    }
} catch (error) {
    console.error('Test Error:', error.message);
    process.exit(1);
}
