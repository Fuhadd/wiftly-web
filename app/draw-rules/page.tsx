import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

// The same rules as the app's Draw rules screen
// (lib/features/draw/draw_rules_screen.dart): keep the two in step. A
// starting draft: have it reviewed by someone qualified before launch.

export const metadata: Metadata = {
  title: "Monthly draw rules",
  description: `The official rules for the ${site.name} Monthly Draw. Free to enter.`,
};

const email = site.supportEmail;

export default function DrawRulesPage() {
  return (
    <LegalPage title="Monthly draw: official rules">
      <h2>No purchase or payment necessary</h2>
      <p>
        Entering the {site.name} Monthly Draw is free. You don’t have to give a gift, pay anyone or buy anything to
        enter or to win.
      </p>

      <h2>Who runs it</h2>
      <p>
        The draw is run by {site.company}. Questions go to <a href={`mailto:${email}`}>{email}</a>.
      </p>

      <h2>Who can enter</h2>
      <p>
        Anyone with a {site.name} account in good standing who has at least one open wish on one of their wishlists,
        since the prize is one of those wishes. Suspended accounts can’t enter or win.
      </p>

      <h2>When</h2>
      <p>
        Each month’s draw opens at 00:00 on the 1st and closes at 20:00 on the last day of the month, Lagos time (WAT).
      </p>

      <h2>How to enter</h2>
      <p>
        Open the Draw screen in the app and tap “Enter for free”. That gives you one entry. You can enter once a month.
      </p>

      <h2>Extra entries</h2>
      <p>
        You get one extra entry for every gift you give while the draw is open, counted once the person who received it
        confirms it, for example when they confirm money you sent arrived. Extra entries are a thank-you for gifting,
        not a way to buy entries, and you can win with just your free entry.
      </p>

      <h2>Picking the winner</h2>
      <p>
        After the draw closes, we pick one winner at random with a secure random number generator. Each entry is one
        chance, so more entries mean better odds. Your odds depend on how many people enter and how many entries they
        have.
      </p>

      <h2>The prize</h2>
      <p>
        We grant one open wish from the winner’s wishlists: we choose it, order it and deliver it to the winner’s
        delivery address, at no cost to them. The prize can’t be swapped for cash. If the wish can’t be bought or
        delivered, we’ll offer another wish from their list instead.
      </p>

      <h2>Telling the winner</h2>
      <p>We tell the winner in the app. Their name is shown on the Draw screen as last month’s winner.</p>

      <h2>Fair play</h2>
      <p>
        We may remove entries or prizes won by breaking our <a href={site.links.terms}>terms of use</a>, for example by
        recording gifts that weren’t really given. If something outside our control stops a draw running fairly, we may
        cancel or change it, and we’ll say so in the app.
      </p>

      <h2>Apple and Google</h2>
      <p>
        Apple Inc. and Google LLC are not sponsors of, and are not involved in any way with, this draw. Apple and Google
        are not responsible for the draw or its prizes.
      </p>
    </LegalPage>
  );
}
