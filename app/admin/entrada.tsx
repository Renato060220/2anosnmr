"use client";

import { useActionState } from "react";
import { entrar } from "./actions";

export default function Entrada() {
  const [estado, enviar, enviando] = useActionState(entrar, {});
  return (
    <form action={enviar}>
      <div className="campo">
        <label htmlFor="senha">Senha</label>
        <input id="senha" name="senha" type="password" autoComplete="current-password" required />
      </div>
      {estado.erro && (
        <p className="erro" role="alert">
          {estado.erro}
        </p>
      )}
      <button disabled={enviando}>{enviando ? "Entrando…" : "Entrar"}</button>
    </form>
  );
}
