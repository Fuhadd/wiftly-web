# Wiftly website

Built with **Next.js** (React). The home page is the landing page; more pages can be added alongside it.

## Run it on your computer

1. Install **Node.js 20 or newer** (the LTS download from nodejs.org).
2. Open a terminal in this folder and run:

   ```
   npm install
   npm run dev
   ```

3. Open http://localhost:3000. Changes you save show up instantly.

## Where things live

| What | File |
| --- | --- |
| Name, links, draw date | `lib/site.ts` |
| Colours and shared styles | `app/globals.css` |
| The home page (list of sections) | `app/page.tsx` |
| Each landing section | `components/landing/` |
| Header, footer, icons | `components/` |

Each section has a `.tsx` file (content) and a matching `.module.css` file (its styles).

## Settings for launch

| What | Where |
| --- | --- |
| Support email (privacy, accounts) | `supportEmail` in `lib/site.ts` |
| Privacy policy and terms | `app/privacy/page.tsx`, `app/terms/page.tsx` (drafts: have them reviewed) |
| Help & support | `app/support/page.tsx` (the app's Profile → Help & support; use `/support` as the App Store support URL) |
| Monthly draw rules | `app/draw-rules/page.tsx`. Keep it in step with the app's `lib/features/draw/draw_rules_screen.dart` |
| The Wiftly API, for shared wishlists | `WIFTLY_API_URL` environment variable, e.g. `https://api.wiftly.app/api/v1` |
| Android app links | `site.app.androidPackage` in `lib/site.ts`, and the Play signing key's SHA-256 in the `ANDROID_CERT_SHA256` environment variable |
| iOS universal links | `site.app.iosAppId` in `lib/site.ts`: `<Apple Team ID>.<bundle id>` |
| App Store / Google Play links | `site.app.appStore`, `site.app.googlePlay` |

## Add a new page

Create a folder in `app/` with a `page.tsx` inside. The folder name becomes the web address:

```tsx
// app/about/page.tsx  →  yoursite.com/about
export const metadata = { title: "About" };

export default function AboutPage() {
  return <main className="wrap">About Wiftly</main>;
}
```

Pages that change with the address (like one wishlist per person) use a folder in square brackets, e.g. `app/u/[username]/page.tsx` → `yoursite.com/u/amaka`.

## Put it online (free)

1. Put this folder on GitHub.
2. Sign in at vercel.com with GitHub and import the repository. Vercel builds and hosts it, and gives you a link.
3. Add your own domain in Vercel’s project settings when you have one.

## Shared wishlist links

When someone shares a wishlist from the app, the link is `wiftly.app/w/<code>`. That page (`app/w/[token]/`) shows the list. If the app is installed the link opens it directly.

Gifting works on the website too, with no app: visitors create an account or log in (`/register`, `/login`, `/forgot-password`, then `/welcome`), come back to the wishlist, and pay for a wish by bank transfer, the same flow as the app's Send money screen (`components/wishlist/GiftDialog.tsx`). Everything else (making wishlists, friends, chat) sends people to the app.

Signing in is handled by this site's server (`lib/session.ts`, `lib/actions/`): it calls the API for the visitor and keeps their tokens in httpOnly cookies, so scripts on the page never see them.

Set these in Vercel (Project › Settings › Environment Variables):

| Variable | What |
| --- | --- |
| `WIFTLY_API_URL` | The live API, including `/api/v1`, e.g. `https://api.wiftly.app/api/v1` |
| `ANDROID_CERT_SHA256` | The Play Store signing key's SHA-256 fingerprint (Play Console › Setup › App signing) |
| `WIFTLY_WEB_SECRET` | Any long random string (`openssl rand -hex 32`); set the same value as the API's `WEB_PROXY_SECRET`. The site calls the API from its server, and this lets the API's rate limits count each visitor separately. |

Then fill in `app` in `lib/site.ts` (store links, Android package name, Apple Team ID + bundle id). Links only open the app when `wiftly.app` itself serves the page: make `wiftly.app` the primary domain in Vercel, with `www` redirecting to it, not the other way round.
