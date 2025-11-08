# checkout-pix-railway

Projeto backend para criar pagamentos PIX via SyncPayments.

## Deploy no Railway

1. Crie um projeto no Railway (https://railway.app) e escolha "Deploy from ZIP" ou importe pelo Git.
2. Faça upload deste pacote `server-railway.zip`.
3. Nas **Environment Variables** adicione:

   - CLIENT_ID
   - CLIENT_SECRET
   - BASE_URL (opcional, padrão https://api.syncpayments.com.br)
   - CASHIN_PATH (opcional, padrão /api/partner/v1/cash-in)

4. Start command: `npm start`

### Endpoints disponíveis

- `POST /pix/psicopata` -> cria PIX R$147
- `POST /pix/hardcore` -> cria PIX R$59.90
- `POST /pix/medio`    -> cria PIX R$39.90

Corpo (opcional):

```json
{ "client": { "name": "Nome do cliente", "email": "email@exemplo.com" } }
```

A resposta inclui um campo `sync` com o retorno bruto da SyncPayments e uma `msg` estilizada.

**Importante:** nunca coloque `CLIENT_SECRET` em repositórios públicos. Use as variáveis de ambiente do Railway.
