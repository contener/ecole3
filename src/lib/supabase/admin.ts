import "server-only";

// Admin Service Role client stub (protected with server-only)
export function createAdminClient() {
  return {
    from: () => ({
      select: async () => ({ data: [], error: null }),
    }),
  };
}
