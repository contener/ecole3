// Browser Supabase client placeholder for future database connectivity
export function createClient() {
  return {
    from: () => ({
      select: async () => ({ data: [], error: null }),
    }),
  };
}
