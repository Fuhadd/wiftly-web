import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

// A starting draft written from what the app actually does. Have it reviewed
// by someone qualified before launch, and set the governing law below.

export const metadata: Metadata = {
  title: "Terms of use",
  description: `The rules for using ${site.name}.`,
};

const email = site.supportEmail;

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <p>
        These terms are an agreement between you and {site.name} about using the {site.name} app and website. By
        creating an account, you agree to them. If you don’t agree, please don’t use {site.name}.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>You must be at least 13 years old to use {site.name}.</li>
        <li>Give accurate information, keep your password private, and tell us if you think someone else is using your account.</li>
        <li>You’re responsible for what happens on your account.</li>
        <li>You can delete your account at any time from Profile → Delete account.</li>
      </ul>

      <h2>Money between friends</h2>
      <p>
        <strong>{site.name} doesn’t take, hold or send money.</strong> When you pay for someone’s wish or send them cash,
        you transfer it yourself from your bank to theirs, using the details they’ve shared. {site.name} only records
        what you tell us, such as “I’ve sent it” and any receipt you attach, and lets the recipient confirm whether it
        arrived.
      </p>
      <ul>
        <li>Check the account details before you send money. We can’t reverse, refund or recover a transfer.</li>
        <li>
          Only record a payment you’ve actually made, and only confirm a payment that actually arrived. Don’t upload
          fake receipts.
        </li>
        <li>
          Wish prices are estimates set by the wishlist owner. What the recipient does with money they receive is up to
          them.
        </li>
        <li>
          Any problem with a transfer, such as money that didn’t arrive, is between you, the other person and your
          banks. We’ll help where we can, but we’re not responsible for it.
        </li>
      </ul>

      <h2>The monthly draw and Gift someone</h2>
      <p>
        The draw is free to enter. Winners are picked at random as described in the{" "}
        <a href={site.links.drawRules}>draw rules</a>, which form part of these terms.
      </p>

      <h2>Be kind and lawful</h2>
      <p>Don’t use {site.name} to:</p>
      <ul>
        <li>harass, threaten, impersonate or deceive anyone, including asking for money under false pretences;</li>
        <li>share anything illegal, hateful, sexually explicit, or that you don’t have the right to share;</li>
        <li>spam people, or collect other users’ information;</li>
        <li>break, overload or get around the security of {site.name}.</li>
      </ul>
      <p>
        You can block and report people, messages and wishes in the app (see <a href={site.links.support}>Help &amp;
        support</a>), or email <a href={`mailto:${email}`}>{email}</a>. We review reports and may remove content or
        suspend accounts that break these terms.
      </p>

      <h2>Your content</h2>
      <p>
        You own what you add to {site.name}, such as wishlists, photos and messages. You let us store and show it to the
        people you choose, only to run {site.name}. Our <a href={site.links.privacy}>privacy policy</a> explains how we
        handle your information.
      </p>

      <h2>Ending things</h2>
      <p>
        We may suspend or close an account that breaks these terms or puts others at risk. You can stop using{" "}
        {site.name} and delete your account at any time.
      </p>

      <h2>No guarantees</h2>
      <p>
        We work hard to keep {site.name} running well, but we provide it “as is”, without promises that it will always be
        available or error-free. As far as the law allows, we’re not liable for indirect losses, or for losses from
        transfers between users. Nothing in these terms limits rights you have by law that can’t be limited.
      </p>

      <h2>Changes</h2>
      <p>
        If we change these terms, we’ll update the date at the top and tell you in the app if the change is significant.
        Using {site.name} after a change means you accept the new terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </LegalPage>
  );
}
