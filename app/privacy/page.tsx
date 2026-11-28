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
        {site.name} (“we”, “us”) runs the {site.name} app for Android and iOS and the website at wiftly.app,
        including shared wishlist pages and gifting on the web. This policy explains what we collect when you use them,
        why, who we share it with, and the choices you have. If you have a question, email{" "}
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
          information our servers receive with each request (such as your IP address, and the app version and whether
          you use Android or iOS).
        </li>
        <li>
          <strong>Photos you choose:</strong> the app asks for access to your photos only when you pick one, such as a
          picture of a wish, a profile photo or a payment receipt. We only get the photos you pick.
        </li>
        <li>
          <strong>A shared link on your clipboard:</strong> the first time you open the app after installing it, it
          checks your clipboard once for a {site.name} wishlist link, so it can open the wishlist you were looking at
          on the website. Nothing else on your clipboard is kept or sent to us, and it doesn’t check again.
        </li>
        <li>
          <strong>On the website:</strong> if you log in or create an account on wiftly.app, we keep you signed in with
          cookies (see Cookies below). Viewing a shared wishlist without logging in is recorded only as an anonymous
          view.
        </li>
      </ul>
      <p>We don’t collect your location or contacts, and we don’t use analytics or advertising tools.</p>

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
          <strong>Public wishlists</strong> can be seen by anyone with the link, even without an account, and by people
          on {site.name}. A shared wishlist page shows your name, profile photo, the wishlist’s title and date, and
          your wishes with their photos, prices and how much has been covered. Private wishlists are only visible to
          you.
        </li>
        <li>
          <strong>Your name and profile photo</strong> can be seen by other {site.name} users, for example in search,
          on the top gifters leaderboard (with how many gifts you’ve given) and if you win the monthly draw.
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
          <strong>Payments</strong> are visible to the sender and the recipient, including the sender’s name, the
          amount, the message and any receipt. Others see only how much of a wish is covered.
        </li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We share information with these service providers only so they can do their job for us:</p>
      <ul>
        <li>Google Cloud, which runs our servers.</li>
        <li>Neon, which hosts our database.</li>
        <li>Vercel, which runs this website.</li>
        <li>Cloudinary, which stores the photos and receipts you upload.</li>
        <li>Google Firebase Cloud Messaging, which delivers push notifications.</li>
        <li>Our email provider, which sends password reset codes.</li>
      </ul>
      <p>
        We may also share information if the law requires it (for example, a valid request from the police or a
        court), to protect people’s safety or our rights, or with whoever takes over {site.name} if the business is
        sold or merged, who must then follow this policy. Apart from that, we don’t share your information with
        anyone.
      </p>
      <p>
        Some of these providers process data outside your country, including in the United States and the European
        Union. Where they do, they’re bound by contract to protect it.
      </p>

      <h2>Cookies</h2>
      <p>
        The website only uses cookies to keep you logged in after you sign in on wiftly.app. They can’t be read by
        scripts on the page, and they’re removed when you log out. We don’t use advertising or tracking cookies. The
        app doesn’t use cookies.
      </p>

      <h2>Keeping it safe</h2>
      <p>
        Everything you send to {site.name} travels over encrypted connections (HTTPS). Passwords are stored only as
        secure hashes, never as the password itself, and only our team can access the database. No system is
        perfectly secure, but if something goes wrong that puts your information at risk, we’ll tell you and the
        authorities as the law requires.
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
        <li>Log out of the website at any time, which removes its sign-in cookies.</li>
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
