import { getUserProfileAction } from "@/application/user-profile-actions";
import { AffordabilityApp } from "@/components/features/AffordabilityApp";

export default async function Home() {
  // In a real app with auth, we'd handle redirect if not logged in.
  // With mock auth, this will return the mock user's profile if it exists, or null.
  // Note: getUserProfileAction throws if not logged in, but our mock always is.
  // We should handle the case where profile doesn't exist yet (returns null).
  let profile = null;
  try {
    profile = await getUserProfileAction();
  } catch (e) {
    // If unauthorized, normally redirect.
    console.error(e);
  }

  return (
    <main className="min-h-screen p-4 md:p-8 bg-slate-50 dark:bg-slate-950">
      <AffordabilityApp initialProfile={profile} />
    </main>
  );
}
