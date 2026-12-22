# Massagem da Júlia

- `/`: a Júlia escolhe o dia e uma janela de 2 horas.
- `/admin`: mostra o horário marcado, protegido por senha.

O horário fica em um arquivo privado no Vercel Blob. Rodando localmente, fica em `.dados/`.

## Rodar

    npm install
    ADMIN_PASSWORD=teste npm run dev

## Variáveis na Vercel

- `ADMIN_PASSWORD`: senha do `/admin`.
- As do Blob são criadas ao conectar o armazenamento (privado) ao projeto.
