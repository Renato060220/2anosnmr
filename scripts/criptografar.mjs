// Uso: VOUCHER_KEY=<64 hex> node scripts/criptografar.mjs voucher.png
// O repositório é público, então a imagem do voucher só entra nele criptografada.
import { createCipheriv, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const iv = randomBytes(12);
const cifra = createCipheriv("aes-256-gcm", Buffer.from(process.env.VOUCHER_KEY, "hex"), iv);
const dados = Buffer.concat([cifra.update(readFileSync(process.argv[2])), cifra.final()]);
writeFileSync("voucher.enc", Buffer.concat([iv, cifra.getAuthTag(), dados]));
