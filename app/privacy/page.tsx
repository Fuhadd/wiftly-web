import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

// A starting draft written from what the app actually does. Have it reviewed
// by someone qualified (e.g. for the NDPA in Nigeria and UK GDPR) before launch.

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `What ${site.name} collects, why, who it’s shared with, and how to delete it.`,
};

const email = site.supportEmail;

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        {site.name} (“we”, “us”) runs the {site.name} app and this website. This policy explains what we collect when
        you use them, why, who we share it with, and the choices you have. If you have a question, email{" "}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Your account:</strong> email address, username, password (stored only as a secure hash), and, if you
          add them, your name, phone number, birthday and profile photo.
        </li>
        <li>
          <strong>Wishlists:</strong> the wishlists and wishes you create, including photos, notes, store links and
          prices.
        </li>
        <li>
          <strong>Bank details:</strong> the account details you add so friends can send you money (bank name, account
          holder name, account number and any extra details such as a sort code).
        </li>
        <li>
          <strong>Delivery address:</strong> if you add one.
        </li>
        <li>
          <strong>Payments between friends:</strong> when someone records that they’ve sent you money, or you record
          sending money: the amount, currency, message, the wish it was for, the receipt or screenshot they attach, and
          whether it was confirmed. {site.name} doesn’t take or hold the money; transfers happen between your banks.
        </li>
        <li>
          <strong>Friends and activity:</strong> your friends and friend requests, chat messages, gifts in the monthly
          draw and Gift someone, and who viewed your shared wishlists.
        </li>
        <li>
          <strong>Your device:</strong> a push notification token so we can send you notifications, and basic technical
          information our servers receive with each request (such as your IP address).
        </li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To run your account and show your wishlists to the people you choose.</li>
        <li>
          To let friends pay for your wishes and send you money: we show your bank details to friends, or to everyone,
          depending on your setting, and track which payments you’ve confirmed.
        </li>
        <li>To send notifications, such as birthday reminders and payments waiting for you to confirm.</li>
        <li>To email you a code if you forget your password.</li>
        <li>
          To keep {site.name} safe, for example by limiting repeated sign-in attempts, letting you block people, and
          reviewing reports. When you report someone, we keep your report, who you are, and a copy of the message or
          wish you reported, so our team can look into it. The person you report isn’t told who reported them.
        </li>
      </ul>
      <p>We don’t sell your information, and we don’t use it for advertising.</p>

      <h2>Who can see what</h2>
      <ul>
        <li>
          <strong>Public wishlists</strong> can be seen by anyone with the link, and by people on {site.name}. Private
          wishlists are only visible to you.
        </li>
        <li>
          <strong>Your bank details</strong> are visible to your friends, or to everyone on {site.name}, as you choose
          in the app.
        </li>
        <li>
          <strong>Your birthday</strong> is only shown to your friends.
        </li>
        <li>
          <strong>Your delivery address</strong> is never shown to other users.
        </li>
        <li>
          <strong>Payments</strong> are visible to the sender and the recipient. Others see only how much of a wish is
          covered.
        </li>
      </ul>

      <h2>Services we use</h2>
      <p>We share information with these providers only so they can do their job for us:</p>
      <ul>
        <li>Our hosting provider, which runs our servers and database.</li>
        <li>Cloudinary, which stores the photos and receipts you upload.</li>
        <li>Google Firebase, which delivers push notifications.</li>
        <li>Our email provider, which sends password reset codes.</li>
      </ul>
      <p>
        Some of these providers may process data outside your country. Where they do, they’re bound to protect it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your information while you have an account. When you delete your account, we delete your profile
        details, bank details, delivery address, friends, notifications and wishlists straight away. Payments and
        messages you’ve exchanged with other people stay in their history, shown as from “Deleted user”, because
        they’re part of their records too.
      </p>

      <h2>Your choices and rights</h2>
      <ul>
        <li>Edit your profile, bank details and address in the app at any time.</li>
        <li>Choose who can see your bank details, and make wishlists private.</li>
        <li>Turn off notifications in your phone’s settings.</li>
        <li>
          Delete your account in the app: Profile → Delete account. Or email <a href={`mailto:${email}`}>{email}</a> and
          we’ll do it for you.
        </li>
        <li>
          Ask us for a copy of your information, or to correct it, by emailing{" "}
          <a href={`mailto:${email}`}>{email}</a>. Depending on where you live, you may also have the right to complain
          to your data protection authority.
        </li>
      </ul>

      <h2>Children</h2>
      <p>
        {site.name} isn’t for children under 13, and we don’t knowingly collect their information. If you think a child
        has an account, email us and we’ll delete it.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy, we’ll update the date at the top, and tell you in the app if the change is
        significant.
      </p>
    </LegalPage>
  );
}
