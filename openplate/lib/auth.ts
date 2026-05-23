// Auth helpers placeholder
// Replace with Supabase Auth or Clerk integration

export async function getSession() {
  return null;
}

export async function requireAuth() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
  return session;
}
