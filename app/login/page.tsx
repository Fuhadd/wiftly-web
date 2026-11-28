import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";
import { safeNext, withNext } from "@/lib/next-path";
import { getSession, isVerified } from "@/lib/session";
import { wishlistFromNext } from "@/lib/wishlist";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

type Props = { searchParams: Promise<{ next?: string | string[] }> };

export default async function LoginPage({ searchParams }: Props) {
  const next = safeNext((await searchParams).next);
  const session = await getSession().catch(() => null);
  if (session) redirect(isVerified(session.user) ? next : withNext("/verify", next));
  const gifting = await wishlistFromNext(next);

  return (
    <AuthShell
      title="Gifts are"
      highlight="surprises"
      text="Log in to see your wishlists, your friends’ wishes and the gifts you’ve picked."
    >
      <LoginForm next={next} gifting={gifting} />
    </AuthShell>
  );
}
