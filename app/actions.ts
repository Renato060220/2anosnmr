"use server";

import { revalidatePath } from "next/cache";
import { salvarAgendamento } from "@/lib/armazenamento";
import { validar } from "@/lib/horario";

export type Resultado = { erro?: string; salvo?: { data: string; inicio: string } };

export async function marcar(_anterior: Resultado, form: FormData): Promise<Resultado> {
  const data = String(form.get("data") ?? "");
  const inicio = String(form.get("inicio") ?? "");
  const erro = validar(data, inicio);
  if (erro) return { erro };
  try {
    await salvarAgendamento({ data, inicio, marcadoEm: new Date().toISOString() });
  } catch (e) {
    console.error("Falha ao salvar agendamento", e);
    return { erro: "O horário não foi salvo. Tente de novo em um minuto." };
  }
  revalidatePath("/");
  return { salvo: { data, inicio } };
}
