import { connection } from "next/server";
import { lerAgendamento } from "@/lib/armazenamento";
import { agoraEmSaoPaulo, saudacao } from "@/lib/horario";
import Marcacao from "./marcacao";

export default async function Pagina() {
  await connection();
  const { periodo, texto } = saudacao();
  const atual = await lerAgendamento();

  return (
    <main className={`tela ${periodo}`}>
      <div className="conteudo">
        <h1>
          {texto},<br />
          Júlia!
        </h1>
        <Marcacao
          atual={atual && { data: atual.data, inicio: atual.inicio }}
          hoje={agoraEmSaoPaulo().data}
        />
      </div>
    </main>
  );
}
