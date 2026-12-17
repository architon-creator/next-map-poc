import { buildApplePass } from "@/lib/apple-pass";
import { icons } from "@/lib/apple-icons";
import { signPass } from "@/lib/apple-sign";

export const dynamic = "force-dynamic";

const pem = (v?: string) => v?.replace(/\\n/g, "\n").trim();

export async function GET() {
  const passTypeIdentifier = process.env.APPLE_PASS_TYPE_ID?.trim();
  const teamIdentifier = process.env.APPLE_TEAM_ID?.trim();
  const cert = pem(process.env.APPLE_PASS_CERT);
  const key = pem(process.env.APPLE_PASS_KEY);
  const wwdr = pem(process.env.APPLE_WWDR_CERT);

  if (!passTypeIdentifier || !teamIdentifier || !cert || !key || !wwdr) {
    return new Response("Apple Wallet is not set up yet. It needs an Apple Pass Type ID certificate.", { status: 503 });
  }

  const passJson = { ...buildApplePass(), passTypeIdentifier, teamIdentifier };
  const files: Record<string, Buffer> = { "pass.json": Buffer.from(JSON.stringify(passJson)) };
  for (const [name, data] of Object.entries(icons)) files[name] = Buffer.from(data, "base64");

  try {
    const pkpass = await signPass(files, { cert, key, wwdr, passphrase: process.env.APPLE_PASS_KEY_PASSPHRASE });
    return new Response(new Uint8Array(pkpass), {
      headers: {
        "Content-Type": "application/vnd.apple.pkpass",
        "Content-Disposition": 'attachment; filename="boarding-pass.pkpass"',
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("apple-pass signing failed", err);
    return new Response("Could not sign the pass. Check the certificate settings.", { status: 500 });
  }
}
