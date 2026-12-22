import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "admin";
const DIAS = 30;

function assinar(texto: string) {
  const senha = process.env.ADMIN_PASSWORD;
  if (!senha) throw new Error("ADMIN_PASSWORD não está configurada.");
  return createHmac("sha256", senha).update(texto).digest("hex");
}

function iguais(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function senhaCorreta(tentativa: string) {
  // Compara os HMACs, que têm sempre o mesmo tamanho.
  return iguais(assinar(`senha:${tentativa}`), assinar(`senha:${process.env.ADMIN_PASSWORD}`));
}

export async function abrirSessao() {
  const expira = String(Date.now() + DIAS * 864e5);
  (await cookies()).set(COOKIE, `${expira}.${assinar(`sessao:${expira}`)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: DIAS * 86400,
  });
}

export async function fecharSessao() {
  (await cookies()).set(COOKIE, "", { path: "/admin", maxAge: 0 });
}

export async function sessaoValida() {
  const [expira, assinatura] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!expira || !assinatura) return false;
  return Number(expira) > Date.now() && iguais(assinatura, assinar(`sessao:${expira}`));
}
