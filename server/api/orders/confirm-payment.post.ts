import { z } from 'zod';

/**
 * Confirm payment endpoint.
 * Client submits their payment reference code, method, and receipt email.
 * Returns a receipt object with a unique reference number.
 */

const confirmPaymentSchema = z.object({
  service_name: z.string().min(1),
  service_slug: z.string().min(1),
  client_name: z.string().min(1),
  client_email: z.string().email(),
  client_phone: z.string().min(7),
  receipt_email: z.string().email(),
  payment_method: z.enum(['mpesa', 'crypto', 'bank']),
  payment_reference: z.string().min(3, 'Payment reference is required'),
  total_amount_kes: z.number().positive(),
  deposit_amount_kes: z.number().positive(),
  project_details: z.string().optional(),
});

function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const prefix = 'LTL';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${prefix}-${code}`;
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const validationResult = confirmPaymentSchema.safeParse(body);
  if (!validationResult.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid payment confirmation data',
      data: validationResult.error.issues,
    });
  }

  const data = validationResult.data;
  const orderReference = generateReferenceCode();
  const confirmedAt = new Date().toISOString();

  // Build receipt object
  const receipt = {
    orderReference,
    status: 'pending_review',
    statusLabel: 'Payment Submitted — Under Review',
    service: data.service_name,
    clientName: data.client_name,
    clientEmail: data.client_email,
    clientPhone: data.client_phone,
    receiptEmail: data.receipt_email,
    paymentMethod: data.payment_method,
    paymentReference: data.payment_reference,
    totalAmount: data.total_amount_kes,
    depositAmount: data.deposit_amount_kes,
    projectDetails: data.project_details || '',
    confirmedAt,
    message: `Your payment reference (${data.payment_reference}) has been received. Our team will verify and confirm within 1-2 hours during business hours. A receipt and invoice will be sent to ${data.receipt_email}.`,
  };

  // In production, you would:
  // 1. Save to Supabase orders table
  // 2. Send email receipt via a transactional email service
  // 3. Notify admin via webhook / Slack / WhatsApp
  console.log('[Payment Confirmation]', JSON.stringify(receipt, null, 2));

  return receipt;
});
