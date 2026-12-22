"use client";

import { useActionState, useState } from "react";
import { ABRE, DURACAO, FECHA, dataPorExtenso, fimDe, formatarHora } from "@/lib/horario";
import { ChuvaDeCoracoes } from "./coracoes";
import { marcar, type Resultado } from "./actions";

type Horario = { data: string; inicio: string };

export default function Marcacao({ atual, hoje }: { atual: Horario | null; hoje: string }) {
  const [editando, setEditando] = useState(!atual);
  const [data, setData] = useState(atual && atual.data >= hoje ? atual.data : "");
  const [horas, setHoras] = useState(() => {
    if (!atual) return 14;
    const [h, m] = atual.inicio.split(":").map(Number);
    return h + m / 60;
  });
  const [resultado, enviar, enviando] = useActionState(
    async (anterior: Resultado, form: FormData) => {
      const novo = await marcar(anterior, form);
      if (novo.salvo) setEditando(false);
      return novo;
    },
    {},
  );

  const marcado = resultado.salvo ?? atual;
  const inicio = formatarHora(horas);

  if (marcado && !editando) {
    return (
      <section className="marcado" role="status">
        {resultado.salvo && <ChuvaDeCoracoes />}
        <p>Sua massagem está marcada para</p>
        <p className="quando">
          {dataPorExtenso(marcado.data)}, das {marcado.inicio} às {fimDe(marcado.inicio)}.
        </p>
        <button type="button" className="secundario" onClick={() => setEditando(true)}>
          Mudar horário
        </button>
      </section>
    );
  }

  return (
    <form action={enviar}>
      <p className="convite">Seu presente é uma massagem de 2 horas. Quando você está livre?</p>

      <div className="campo">
        <label htmlFor="data">Dia</label>
        <input
          id="data"
          name="data"
          type="date"
          min={hoje}
          required
          value={data}
          onChange={(e) => setData(e.target.value)}
        />
      </div>

      <div className="campo">
        <label htmlFor="horas">Horário</label>
        <output htmlFor="horas" className="intervalo">
          {inicio} às {fimDe(inicio)}
        </output>
        <input
          id="horas"
          type="range"
          min={ABRE}
          max={FECHA - DURACAO}
          step={0.5}
          value={horas}
          onChange={(e) => setHoras(Number(e.target.value))}
          aria-valuetext={`das ${inicio} às ${fimDe(inicio)}`}
          aria-describedby="dica"
        />
        <div className="escala" aria-hidden="true">
          {[7, 10, 13, 16, 19, 22].map((h) => (
            <span key={h}>{h}h</span>
          ))}
        </div>
        <p id="dica" className="dica">
          Arraste o coração até o seu horário.
        </p>
        <input type="hidden" name="inicio" value={inicio} />
      </div>

      {resultado.erro && (
        <p className="erro" role="alert">
          {resultado.erro}
        </p>
      )}
      <button type="submit" disabled={enviando}>
        {enviando ? "Marcando…" : "Marcar massagem"}
      </button>
    </form>
  );
}
