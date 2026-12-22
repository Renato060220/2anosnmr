"use server";

import { redirect } from "next/navigation";
import { apagarAgendamento } from "@/lib/armazenamento";
import { abrirSessao, fecharSessao, senhaCorreta, sessaoValida } from "@/lib/sessao";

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

export async function apagar() {
  if (await sessaoValida()) await apagarAgendamento();
  redirect("/admin");
}
