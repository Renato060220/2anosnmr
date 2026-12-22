import { connection } from "next/server";
import { saudacao } from "@/lib/saudacao";
import { ChuvaDeCoracoes } from "./coracoes";

export default async function Pagina() {
  await connection();

  return (
    <main>
      <ChuvaDeCoracoes />
      <header>
        <h1>{saudacao()}, Júlia!</h1>
        <p className="parabens">Parabéns pelos nossos 2&nbsp;anos de namoro!</p>
      </header>

      <div className="voucher">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/voucher"
          width={1250}
          height={1750}
          fetchPriority="high"
          alt="Voucher presente do Natuzen Spa Deluxe para Júlia: Spa Day com massagem relaxante de 50 minutos. Válido até 22/01/2027."
        />
        <a className="botao" href="/voucher" download="voucher-julia.png">
          Salvar voucher
        </a>
      </div>

      <section className="instrucoes">
        <h2>Seu atendimento foi finalizado! ✅💚</h2>
        <ul>
          <li>
            Temos uma tolerância de até 10 minutos após o horário agendado. Após, seu agendamento
            será desmarcado automaticamente.
          </li>
          <li>
            Vestimentas: venha como se sentir mais confortável. Biquíni, peça íntima, sunga ou
            shorts. Durante o atendimento são disponibilizadas toalhas.
          </li>
          <li>
            Possuímos cerca de 50 vagas de estacionamento: frente, lateral e atrás da galeria.
          </li>
        </ul>

        <p className="aviso">
          🚨 Um dia antes te enviaremos uma confirmação do atendimento.{" "}
          <strong>É necessário que você confirme.</strong>
        </p>

        <p>Prezados(as),</p>
        <p>
          Em caso de cancelamento após a confirmação da compra, o reembolso realizado será de 50% do
          valor pago, conforme nossa política interna.
        </p>
        <p>
          Agradecemos pela compreensão e seguimos à disposição para ajudar da melhor forma possível.
          ✨
        </p>
      </section>
    </main>
  );
}
