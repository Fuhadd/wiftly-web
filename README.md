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
