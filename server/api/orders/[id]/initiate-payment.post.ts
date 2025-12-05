import { serverSupabaseClient } from '#supabase/server';
import { z } from 'zod';

const initiatePaymentSchema = z.object({
  phone_number: z.string().regex(/^\+254\d{9}$/, 'Invalid Kenyan phone number format. Must be +254xxxxxxxxx'),
});

interface OrderUpdate {
  status: string;
  tx_ref: string;
  checkoutRequestID: string;
  payment_gateway: string;
}

export default defineEventHandler(async (event) => {
  const orderId = getRouterParam(event, 'id');
  
  if (!orderId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Order ID is required',
    });
  }

  const body = await readBody(event);

  // Validate input
  const validationResult = initiatePaymentSchema.safeParse(body);
  if (!validationResult.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid payment initiation data',
      data: validationResult.error.issues,
    });
  }

  const { phone_number } = validationResult.data;

  const client = await serverSupabaseClient(event);

  // 1. Fetch order details to get deposit amount
  const { data: order, error: orderError } = await client
    .from('orders')
    .select('id, deposit_amount_kes, status')
    .eq('id', orderId)
    .single() as { data: { id: string; deposit_amount_kes: number; status: string } | null; error: any };

  if (orderError || !order) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Order not found',
    });
  }

  if (order.status !== 'pending_payment') {
    throw createError({
      statusCode: 400,
      statusMessage: `Payment already initiated or completed for order ${orderId}. Current status: ${order.status}`,
    });
  }

  // TODO: Implement M-Pesa STK Push logic here
  // This would involve:
  // 1. Generating a unique transaction reference (tx_ref)
  // 2. Obtaining a Daraja API access token
  // 3. Constructing the STK Push payload
  // 4. Update order status to indicate payment initiation
  const simulatedTxRef = `TXN-${Date.now()}`;
  const simulatedCheckoutRequestID = `CHK-${Date.now()}`;
  
  const updatePayload: OrderUpdate = {
    status: 'payment_initiated',
    tx_ref: simulatedTxRef,
    checkoutRequestID: simulatedCheckoutRequestID,
    payment_gateway: 'M-Pesa',
  };

  const { error: updateError } = await client
    .from('orders')
    .update(updatePayload)
    .eq('id', orderId);

  if (updateError) {
    console.error(`Error updating order ${orderId} status after payment initiation:`, updateError);
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to update order status after payment initiation',
    });
  }

  return {
    message: 'M-Pesa STK Push initiated (simulated)',
    orderId: order.id,
    amount: order.deposit_amount_kes,
    phoneNumber: phone_number,
    txRef: simulatedTxRef,
    checkoutRequestID: simulatedCheckoutRequestID,
    // In a real scenario, you would return specific instructions for the user to complete the STK push
  };
});
