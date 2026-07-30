// Server Components / Server Actions Supabase client stub
export function createServerClient() {
  return {
    from: () => ({
      select: async () => ({ data: [], error: null }),
    }),
  };
}
