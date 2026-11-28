import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import VerifyForm from "@/components/auth/VerifyForm";
import { safeNext, withNext } from "@/lib/next-path";
import { getSession, isVerified } from "@/lib/session";

export const metadata: Metadata = { title: "Confirm your email", robots: { index: false } };

type Props = { searchParams: Promise<{ next?: string | string[] }> };

/** After signing up: enter the 6-digit code we emailed, then carry on to `next`. */
export default async function VerifyPage({ searchParams }: Props) {
  const next = safeNext((await searchParams).next);
  const session = await getSession().catch(() => null);
  if (!session) redirect(withNext("/login", withNext("/verify", next)));
  if (isVerified(session.user)) redirect(next);

  return (
    <AuthShell title="Almost" highlight="there" text="Confirm your email so friends can find you and gifts reach you.">
      <VerifyForm email={session.user.email} next={next} />
    </AuthShell>
  );
}
