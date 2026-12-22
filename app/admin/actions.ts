"use server";

import { redirect } from "next/navigation";
import { abrirSessao, fecharSessao, senhaCorreta } from "@/lib/sessao";

export async function entrar(_anterior: { erro?: string }, form: FormData): Promise<{ erro?: string }> {
  if (!senhaCorreta(String(form.get("senha") ?? ""))) {
    await new Promise((r) => setTimeout(r, 1000));
    return { erro: "Senha incorreta. Confira e tente de novo." };
  }
  await abrirSessao();
  redirect("/admin");
}

export async function sair() {
  await fecharSessao();
  redirect("/admin");
}
