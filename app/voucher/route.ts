import { createDecipheriv } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { connection } from "next/server";

// voucher.enc = iv (12 bytes) + autenticação (16 bytes) + PNG criptografado
export async function GET() {
  await connection();
  const chave = process.env.VOUCHER_KEY;
  if (!chave) throw new Error("VOUCHER_KEY não está configurada.");
  const arquivo = await readFile(join(process.cwd(), "voucher.enc"));
  const decifra = createDecipheriv("aes-256-gcm", Buffer.from(chave, "hex"), arquivo.subarray(0, 12));
  decifra.setAuthTag(arquivo.subarray(12, 28));
  const png = Buffer.concat([decifra.update(arquivo.subarray(28)), decifra.final()]);
  return new Response(png, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "private, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}
