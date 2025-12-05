import { serverSupabaseClient } from '#supabase/server';
import { z } from 'zod'; // Assuming zod is available for validation, or I'll add it.

const orderSchema = z.object({
  service_id: z.number(),
  client_name: z.string().min(1, 'Client name is required'),
  client_email: z.string().email('Invalid email address'),
  client_phone: z.string().min(10, 'Phone number is required and should be at least 10 digits'),
  details: z.record(z.any()).optional(), // Service-specific dynamic fields
  attachments: z.array(z.string().url()).optional(), // Array of attachment URLs
  total_amount_kes: z.number().positive('Total amount must be positive'),
});

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // Validate input
  const validationResult = orderSchema.safeParse(body);
  if (!validationResult.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid order data',
      data: validationResult.error.issues,
    });
  }

  const {
    service_id,
    client_name,
    client_email,
    client_phone,
    details,
    attachments,
    total_amount_kes,
  } = validationResult.data;

  // Calculate 50% deposit
  const deposit_amount_kes = total_amount_kes * 0.5;

  const client = await serverSupabaseClient(event);
  const user = await client.auth.getUser(); // Get current authenticated user

  const { data: orderData, error } = await client
    .from('orders')
    .insert({
      service_id,
      client_id: user.data.user?.id || null, // Link to authenticated user if available
      client_name,
      client_email,
      client_phone,
      details,
      attachments,
      status: 'pending_payment',
      total_amount_kes,
      deposit_amount_kes,
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating order:', error);
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to create order',
    });
  }

  return orderData;
});
