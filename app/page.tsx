import { connection } from "next/server";
import { lerAgendamento } from "@/lib/armazenamento";
import { agoraEmSaoPaulo, saudacao } from "@/lib/horario";
import { ParDeCoracoes } from "./coracoes";
import Marcacao from "./marcacao";

export default async function Pagina() {
  await connection();
  const { periodo, texto } = saudacao();
  const atual = await lerAgendamento();

  return (
    <main className={`tela namoro ${periodo}`}>
      <div className="conteudo">
        <h1>
          {texto},<br />
          Júlia!
        </h1>
        <ParDeCoracoes />
        <p className="parabens">Parabéns pelos nossos 2&nbsp;anos de namoro!</p>
        <Marcacao
          atual={atual && { data: atual.data, inicio: atual.inicio }}
          hoje={agoraEmSaoPaulo().data}
        />
      </div>
    </main>
  );
}
