import { site } from "@/lib/site";

/**
 * Tells iPhones that wiftly.app/w/… links belong to the Wiftly app, so they
 * open it when it's installed. Apple fetches this once when the app installs.
 * site.app.iosAppId must be "<Apple Team ID>.<bundle id>".
 */
export function GET() {
  return Response.json({
    applinks: {
      details: [{ appIDs: [site.app.iosAppId], components: [{ "/": "/w/*" }] }],
    },
  });
}
