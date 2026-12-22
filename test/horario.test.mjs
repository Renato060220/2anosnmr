import test from "node:test";
import assert from "node:assert/strict";
import { saudacao, validar, fimDe, dataPorExtenso } from "../lib/horario.ts";

const sp = (hora) => new Date(`2026-12-22T${hora}:00-03:00`);

test("saudação segue o horário de São Paulo", () => {
  for (const [hora, texto] of [
    ["04:59", "Boa noite"], ["05:00", "Bom dia"], ["11:59", "Bom dia"],
    ["12:00", "Boa tarde"], ["17:59", "Boa tarde"], ["18:00", "Boa noite"], ["00:00", "Boa noite"],
  ]) assert.equal(saudacao(sp(hora)).texto, texto, hora);
});

test("a massagem dura 2 horas", () => {
  assert.equal(fimDe("14:30"), "16:30");
  assert.equal(fimDe("20:00"), "22:00");
});

test("valida data e horário", () => {
  const agora = sp("15:00");
  assert.equal(validar("2026-12-22", "15:30", agora), null);
  assert.equal(validar("2026-12-23", "07:00", agora), null);
  assert.match(validar("2026-12-22", "15:00", agora), /já passou/);
  assert.match(validar("2026-12-21", "18:00", agora), /já passou/);
  assert.match(validar("2027-02-30", "10:00", agora), /dia/);
  assert.match(validar("", "10:00", agora), /dia/);
  assert.match(validar("2026-12-23", "20:30", agora), /entre/);
  assert.match(validar("2026-12-23", "10:15", agora), /horário/);
});

test("data por extenso não muda de dia por causa do fuso", () => {
  assert.equal(dataPorExtenso("2026-12-26"), "sábado, 26 de dezembro");
});
