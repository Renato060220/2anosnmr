export const FUSO = "America/Sao_Paulo";
export const ABRE = 7;
export const FECHA = 22;
export const DURACAO = 2;

export type Periodo = "manha" | "tarde" | "noite";
export type Agendamento = { data: string; inicio: string; marcadoEm: string };

/** Data (AAAA-MM-DD) e hora (HH:MM) em São Paulo. */
export function agoraEmSaoPaulo(agora = new Date()) {
  const partes = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: FUSO,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(agora)
      .map((p) => [p.type, p.value]),
  );
  return {
    data: `${partes.year}-${partes.month}-${partes.day}`,
    hora: `${partes.hour}:${partes.minute}`,
  };
}

export function saudacao(agora = new Date()): { periodo: Periodo; texto: string } {
  const hora = Number(agoraEmSaoPaulo(agora).hora.slice(0, 2));
  if (hora >= 5 && hora < 12) return { periodo: "manha", texto: "Bom dia" };
  if (hora >= 12 && hora < 18) return { periodo: "tarde", texto: "Boa tarde" };
  return { periodo: "noite", texto: "Boa noite" };
}

/** 14.5 -> "14:30" */
export function formatarHora(horas: number) {
  const minutos = Math.round(horas * 60);
  return `${String(Math.floor(minutos / 60)).padStart(2, "0")}:${String(minutos % 60).padStart(2, "0")}`;
}

export function fimDe(inicio: string) {
  const [h, m] = inicio.split(":").map(Number);
  return formatarHora(h + m / 60 + DURACAO);
}

export function dataPorExtenso(data: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(`${data}T12:00:00Z`));
}

/** Devolve a mensagem de erro, ou null se o horário vale. */
export function validar(data: string, inicio: string, agora = new Date()): string | null {
  const dia = new Date(`${data}T12:00:00Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(data) ||
    Number.isNaN(dia.getTime()) ||
    dia.toISOString().slice(0, 10) !== data
  ) {
    return "Escolha o dia da massagem.";
  }
  if (!/^([01]\d|2[0-3]):(00|30)$/.test(inicio)) return "Escolha o horário de início.";
  const [h, m] = inicio.split(":").map(Number);
  const horas = h + m / 60;
  if (horas < ABRE || horas > FECHA - DURACAO) {
    return `Escolha um início entre ${formatarHora(ABRE)} e ${formatarHora(FECHA - DURACAO)}.`;
  }
  const hoje = agoraEmSaoPaulo(agora);
  if (`${data}T${inicio}` <= `${hoje.data}T${hoje.hora}`) {
    return "Esse horário já passou. Escolha outro dia ou um horário mais tarde.";
  }
  return null;
}
