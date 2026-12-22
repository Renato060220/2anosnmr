import "server-only";
import { del, get, put } from "@vercel/blob";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import type { Agendamento } from "./horario";

const ARQUIVO = "agendamento.json";
// Fora da Vercel, sem Blob configurado, grava em disco para dar para testar.
const local = !process.env.VERCEL && !process.env.BLOB_STORE_ID && !process.env.BLOB_READ_WRITE_TOKEN;

export async function lerAgendamento(): Promise<Agendamento | null> {
  if (local) {
    try {
      return JSON.parse(await readFile(`.dados/${ARQUIVO}`, "utf8"));
    } catch (erro) {
      if ((erro as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw erro;
    }
  }
  const resultado = await get(ARQUIVO, { access: "private", useCache: false });
  if (!resultado?.stream) return null;
  return new Response(resultado.stream).json();
}

export async function salvarAgendamento(agendamento: Agendamento) {
  const conteudo = JSON.stringify(agendamento);
  if (local) {
    await mkdir(".dados", { recursive: true });
    await writeFile(`.dados/${ARQUIVO}`, conteudo);
    return;
  }
  await put(ARQUIVO, conteudo, {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
  });
}

export async function apagarAgendamento() {
  if (local) {
    await rm(`.dados/${ARQUIVO}`, { force: true });
    return;
  }
  await del(ARQUIVO);
}
