// Packages and signs a .pkpass: files + manifest.json (SHA-1) + detached PKCS#7 signature, zipped.
import { createHash } from "node:crypto";
import forge from "node-forge";
import JSZip from "jszip";

export type AppleCerts = {
  cert: string; // Pass Type ID certificate (PEM)
  key: string; // its private key (PEM)
  passphrase?: string; // only if the key is encrypted
  wwdr: string; // Apple WWDR intermediate certificate (PEM)
};

export async function signPass(files: Record<string, Buffer>, certs: AppleCerts): Promise<Buffer> {
  const manifest = Buffer.from(
    JSON.stringify(
      Object.fromEntries(
        Object.entries(files).map(([name, data]) => [name, createHash("sha1").update(data).digest("hex")]),
      ),
    ),
  );

  const signerCert = forge.pki.certificateFromPem(certs.cert);
  const key = certs.passphrase
    ? forge.pki.decryptRsaPrivateKey(certs.key, certs.passphrase)
    : forge.pki.privateKeyFromPem(certs.key);
  if (!key) throw new Error("Could not read the private key. Check the passphrase.");

  const p7 = forge.pkcs7.createSignedData();
  p7.content = forge.util.createBuffer(manifest.toString("binary"));
  p7.addCertificate(forge.pki.certificateFromPem(certs.wwdr));
  p7.addCertificate(signerCert);
  p7.addSigner({
    key: key as forge.pki.rsa.PrivateKey,
    certificate: signerCert,
    digestAlgorithm: forge.pki.oids.sha256,
    authenticatedAttributes: [
      { type: forge.pki.oids.contentType, value: forge.pki.oids.data },
      { type: forge.pki.oids.messageDigest },
      { type: forge.pki.oids.signingTime, value: new Date() as unknown as string },
    ],
  });
  p7.sign({ detached: true });
  const signature = Buffer.from(forge.asn1.toDer(p7.toAsn1()).getBytes(), "binary");

  const zip = new JSZip();
  for (const [name, data] of Object.entries(files)) zip.file(name, data);
  zip.file("manifest.json", manifest);
  zip.file("signature", signature);
  return zip.generateAsync({ type: "nodebuffer" });
}
