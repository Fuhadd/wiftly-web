import type { Metadata } from "next";
import { redirect } from "next/navigation";
import RegisterForm from "@/components/auth/RegisterForm";
import { safeNext, withNext } from "@/lib/next-path";
import { getSession, isVerified } from "@/lib/session";
import { wishlistFromNext } from "@/lib/wishlist";

export const metadata: Metadata = { title: "Create your account", robots: { index: false } };

type Props = { searchParams: Promise<{ next?: string | string[] }> };

export default async function RegisterPage({ searchParams }: Props) {
  const next = safeNext((await searchParams).next);
  const session = await getSession().catch(() => null);
  if (session) redirect(isVerified(session.user) ? next : withNext("/verify", next));
  return <RegisterForm next={next} gifting={await wishlistFromNext(next)} />;
}
