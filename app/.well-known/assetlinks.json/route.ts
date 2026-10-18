import { site } from "@/lib/site";

/**
 * Tells Android that wiftly.app links belong to the Wiftly app, so they open
 * it without asking. Set ANDROID_CERT_SHA256 to the SHA-256 fingerprint of the
 * key the Play Store signs the app with (Play Console › Setup › App signing);
 * separate several with commas, e.g. to add your debug key.
 */
export function GET() {
  const fingerprints = (process.env.ANDROID_CERT_SHA256 ?? "")
    .split(",")
    .map((f) => f.trim())
    .filter(Boolean);
  return Response.json([
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: { namespace: "android_app", package_name: site.app.androidPackage, sha256_cert_fingerprints: fingerprints },
    },
  ]);
}
