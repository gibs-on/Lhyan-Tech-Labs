import { serverSupabaseClient } from '#supabase/server';

export default defineEventHandler(async (event) => {
  const serviceId = getRouterParam(event, 'id');

  if (!serviceId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Service ID is required',
    });
  }

  const client = await serverSupabaseClient(event);
  const { data, error } = await client
    .from('services')
    .select('*')
    .eq('id', serviceId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') { // No rows found
      throw createError({
        statusCode: 404,
        statusMessage: 'Service not found',
      });
    }
    console.error(`Error fetching service with ID ${serviceId}:`, error);
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
    });
  }

  return data;
});
