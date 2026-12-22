import type { Metadata } from "next";
import { lerAgendamento } from "@/lib/armazenamento";
import { FUSO, dataPorExtenso, fimDe, saudacao } from "@/lib/horario";
import { sessaoValida } from "@/lib/sessao";
import { apagar, sair } from "./actions";
import Entrada from "./entrada";

export const metadata: Metadata = { title: "Admin: massagem da Júlia" };

export default async function Admin() {
  const autorizado = await sessaoValida();
  const agendamento = autorizado ? await lerAgendamento() : null;

  return (
    <main className={`tela admin ${saudacao().periodo}`}>
      <div className="conteudo">
        {!autorizado ? (
          <>
            <h1>Admin</h1>
            <Entrada />
          </>
        ) : (
          <>
            <h1>Massagem da Júlia</h1>
            {agendamento ? (
              <section className="marcado">
                <p className="quando">
                  {dataPorExtenso(agendamento.data)}, das {agendamento.inicio} às{" "}
                  {fimDe(agendamento.inicio)}.
                </p>
                <p>
                  Júlia marcou em{" "}
                  {new Intl.DateTimeFormat("pt-BR", {
                    timeZone: FUSO,
                    dateStyle: "short",
                    timeStyle: "short",
                  }).format(new Date(agendamento.marcadoEm))}
                  .
                </p>
                <form action={apagar}>
                  <button className="secundario">Apagar horário</button>
                </form>
              </section>
            ) : (
              <p className="convite">
                A Júlia ainda não escolheu um horário. Quando ela marcar, ele aparece aqui.
              </p>
            )}
            <form action={sair}>
              <button className="secundario">Sair</button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
