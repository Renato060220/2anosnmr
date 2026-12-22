const CORACAO =
  "M50 88C20 66 6 50 6 32 6 18 17 8 30 8c9 0 16 5 20 13C54 13 61 8 70 8c13 0 24 10 24 24 0 18-14 34-44 56Z";

/** Dois corações entrelaçados, um para cada ano. */
export function ParDeCoracoes() {
  return (
    <svg className="par" viewBox="0 0 170 125" aria-hidden="true">
      <path d={CORACAO} transform="rotate(-12 50 50) translate(4 12)" className="cheio" />
      <path d={CORACAO} transform="translate(66 22) rotate(12 50 50)" className="contorno" />
    </svg>
  );
}

// Posição (%), tamanho (rem) e atraso (s) fixos: a mesma chuva no servidor e no navegador.
const CHUVA = [
  [4, 2, 0], [12, 3.2, 0.5], [21, 1.6, 0.2], [30, 2.6, 0.9], [38, 2, 0.1], [47, 3.4, 0.6],
  [55, 1.8, 0.3], [64, 2.8, 1], [72, 2.2, 0], [80, 3, 0.7], [88, 1.7, 0.4], [94, 2.5, 0.8],
];

export function ChuvaDeCoracoes() {
  return (
    <div className="chuva" aria-hidden="true">
      {CHUVA.map(([x, tamanho, atraso]) => (
        <svg
          key={x}
          viewBox="0 0 100 96"
          style={{ left: `${x}%`, width: `${tamanho}rem`, animationDelay: `${atraso}s` }}
        >
          <path d={CORACAO} />
        </svg>
      ))}
    </div>
  );
}
