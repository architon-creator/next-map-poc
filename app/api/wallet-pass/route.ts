import { walletSaveUrl } from "@/lib/google-wallet";

export const dynamic = "force-dynamic";

export function GET() {
  const issuerId = process.env.GOOGLE_WALLET_ISSUER_ID?.trim();
  const email = process.env.GOOGLE_WALLET_SERVICE_ACCOUNT_EMAIL?.trim();
  const key = process.env.GOOGLE_WALLET_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!issuerId || !email || !key) {
    return new Response("Google Wallet is not set up yet. Add the three environment variables.", { status: 503 });
  }
  return Response.redirect(walletSaveUrl(issuerId, email, key), 302);
}
