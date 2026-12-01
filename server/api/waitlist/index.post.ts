import { z } from 'zod';

const waitlistSchema = z.object({
  service_id: z.number(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional().nullable(),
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

  try {
    const { serverSupabaseClient } = await import('#supabase/server');
    const client: any = await Promise.race([
      serverSupabaseClient(event),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 2000)),
    ]);

    if (client) {
      const { data, error } = await client
        .from('waitlist')
        .insert({
          service_id,
          name,
          email,
          phone: phone || null,
        })
        .select()
        .single();

      if (!error && data) {
        return data;
      }
    }
  } catch (err: any) {
    console.warn('Supabase waitlist insert fallback:', err?.message || err);
  }

  return {
    id: Date.now(),
    service_id,
    name,
    email,
    phone,
    notified: false,
    requested_at: new Date().toISOString(),
  };
});
