import { createHash, timingSafeEqual } from "node:crypto";
import { updateGate } from "@/lib/google-wallet";

const hash = (v: string) => createHash("sha256").update(v).digest();
const valid = (v: unknown): v is string => typeof v === "string" && /^[A-Za-z0-9]{1,5}$/.test(v);
const reply = (message: string, status = 200) => Response.json({ message }, { status });

export async function POST(request: Request) {
  const secret = process.env.GATE_UPDATE_SECRET;
  const issuerId = process.env.GOOGLE_WALLET_ISSUER_ID?.trim();
  const email = process.env.GOOGLE_WALLET_SERVICE_ACCOUNT_EMAIL?.trim();
  const key = process.env.GOOGLE_WALLET_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!secret || secret.length < 12 || !issuerId || !email || !key) {
    return reply("Not set up. Check the environment variables (secret: 12 characters or more).", 503);
  }

  const body = await request.json().catch(() => null);
  if (typeof body?.secret !== "string" || !timingSafeEqual(hash(body.secret), hash(secret))) {
    return reply("Wrong secret.", 401);
  }
  if (!valid(body.terminal) || !valid(body.gate)) {
    return reply("Terminal and gate must be 1 to 5 letters or numbers.", 400);
  }

  try {
    await updateGate(issuerId, email, key, body.terminal, body.gate);
  } catch (e) {
    return reply(e instanceof Error ? e.message : "Update failed", 502);
  }
  return reply(`Updated to terminal ${body.terminal}, gate ${body.gate}.`);
}
