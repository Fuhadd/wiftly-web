import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import ForgotForm from "@/components/auth/ForgotForm";
import { safeNext } from "@/lib/next-path";

export const metadata: Metadata = { title: "Forgot password", robots: { index: false } };

type Props = { searchParams: Promise<{ next?: string | string[] }> };

export default async function ForgotPasswordPage({ searchParams }: Props) {
  const next = safeNext((await searchParams).next);
  return (
    <AuthShell title="Let’s get you" highlight="back in" text="It happens to everyone. We’ll email you a code.">
      <ForgotForm next={next} />
    </AuthShell>
  );
}
