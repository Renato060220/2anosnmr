# 2 anos

Página que a Júlia abre pelo QR code: o voucher de presente e as instruções do spa.

O repositório é público, então a imagem do voucher fica criptografada em `voucher.enc`.
A chave é a variável `VOUCHER_KEY`, configurada na Vercel.

Para trocar o voucher: `VOUCHER_KEY=<chave> node scripts/criptografar.mjs voucher.png`
