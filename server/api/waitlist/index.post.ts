import { serverSupabaseClient } from '#supabase/server';
import { z } from 'zod';

const waitlistSchema = z.object({
  service_id: z.number(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
});

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const validationResult = waitlistSchema.safeParse(body);
  if (!validationResult.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid waitlist data',
      data: validationResult.error.issues,
    });
  }

  const { service_id, name, email, phone } = validationResult.data;

  const client = await serverSupabaseClient(event);

  const { data, error } = await client
    .from('waitlist')
    .insert({
      service_id,
      name,
      email,
      phone,
    })
    .select()
    .single();

  if (error) {
    console.error('Error adding to waitlist:', error);
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to add to waitlist',
    });
  }

  return data;
});
