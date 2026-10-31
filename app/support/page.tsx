import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

// The app's Profile → Help & support opens this page. App Store Connect also
// needs a support URL: use this one.

export const metadata: Metadata = {
  title: "Help & support",
  description: `Get help with ${site.name}, report a problem, or contact us.`,
};

const email = site.supportEmail;

export default function SupportPage() {
  return (
    <LegalPage title="Help & support">
      <p>
        Need a hand with {site.name}? Email <a href={`mailto:${email}`}>{email}</a> and a real person will get back to
        you. Tell us your username and what happened, and add a screenshot if you can.
      </p>

      <h2>Report someone or something</h2>
      <p>If someone is bothering you, or you see something that shouldn’t be on {site.name}, report it in the app:</p>
      <ul>
        <li>
          <strong>A message:</strong> press and hold it in the chat, then tap Report message.
        </li>
        <li>
          <strong>A person:</strong> in a chat or on their wishlists, tap ⋮ then Report.
        </li>
        <li>
          <strong>A wish:</strong> open it and tap the flag at the top.
        </li>
      </ul>
      <p>
        They won’t know you reported them. You can block them in the same step, so they can’t message you. Our team
        reviews every report and removes content or suspends accounts that break our{" "}
        <a href={site.links.terms}>terms of use</a>. If you can’t use the app, email us instead.
      </p>
      <p>If you’re in danger, contact your local emergency services first.</p>

      <h2>Money and payments</h2>
      <p>
        {site.name} never takes, holds or sends money. Payments are bank transfers you make yourself, so we can’t
        reverse or refund them. If a payment didn’t arrive, check the details with the other person and your bank. If
        you think someone is scamming people, report them.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>
          <strong>Forgot your password?</strong> Tap “Forgot password?” on the sign-in screen and we’ll email you a code.
        </li>
        <li>
          <strong>Delete your account:</strong> Profile → Delete account. Our{" "}
          <a href={site.links.privacy}>privacy policy</a> explains what’s deleted.
        </li>
      </ul>

      <h2>The monthly draw</h2>
      <p>
        It’s free to enter. Read the <a href={site.links.drawRules}>draw rules</a> for how winners are picked and what
        they win.
      </p>
    </LegalPage>
  );
}
