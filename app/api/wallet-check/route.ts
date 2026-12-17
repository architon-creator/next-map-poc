import { checkWallet } from "@/lib/google-wallet";

export const dynamic = "force-dynamic";

// Temporary. Remove once the pass saves.
export async function GET() {
  const issuerId = process.env.GOOGLE_WALLET_ISSUER_ID?.trim();
  const email = process.env.GOOGLE_WALLET_SERVICE_ACCOUNT_EMAIL?.trim();
  const key = process.env.GOOGLE_WALLET_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!issuerId || !email || !key) return Response.json({ step: "settings", error: "A value is missing" });

  try {
    const format = {
      issuerIdIsDigitsOnly: /^\d+$/.test(issuerId),
      emailLooksRight: email.endsWith(".iam.gserviceaccount.com"),
      keyStartsRight: key.startsWith("-----BEGIN PRIVATE KEY-----"),
    };
    return Response.json({ format, result: await checkWallet(issuerId, email, key) });
  } catch (e) {
    return Response.json({ step: "signing", error: e instanceof Error ? e.message : "unknown" });
  }
}
