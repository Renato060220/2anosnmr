import test from "node:test";
import assert from "node:assert/strict";
import { saudacao } from "../lib/saudacao.ts";

test("saudação segue o horário de Brasília", () => {
  for (const [hora, texto] of [
    ["04:59", "Boa noite"], ["05:00", "Bom dia"], ["11:59", "Bom dia"],
    ["12:00", "Boa tarde"], ["17:59", "Boa tarde"], ["18:00", "Boa noite"], ["00:00", "Boa noite"],
  ]) assert.equal(saudacao(new Date(`2026-12-22T${hora}:00-03:00`)), texto, hora);
});
