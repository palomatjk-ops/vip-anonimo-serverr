import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Configuração
const BASE_URL = process.env.BASE_URL || "https://api.syncpayments.com.br";
// endpoint usado para criar cobrança/pix — se sua conta usa outro, ajuste aqui
const CASHIN_PATH = process.env.CASHIN_PATH || "/api/partner/v1/cash-in";
const CLIENT_ID = process.env.CLIENT_ID || "";
const CLIENT_SECRET = process.env.CLIENT_SECRET || "";

function buildHeaders() {
  // Se o client secret começar com sk_ supomos que é um token Bearer
  if (CLIENT_SECRET && CLIENT_SECRET.startsWith("sk_")) {
    return {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "Authorization": `Bearer ${CLIENT_SECRET}`
    };
  }
  // Senão enviamos client-id e client-secret nos headers (algumas integrações usam isso)
  return {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "client-id": CLIENT_ID,
    "client-secret": CLIENT_SECRET
  };
}

async function createPix(amount, description, clientInfo = {}) {
  const url = BASE_URL + CASHIN_PATH;
  const body = {
    amount: amount,
    description: description,
    client: clientInfo
  };

  const res = await fetch(url, {
    method: "POST",
    headers: buildHeaders(),
    body: JSON.stringify(body)
  });

  const text = await res.text();
  try { return { status: res.status, data: JSON.parse(text) }; } catch(e) { return { status: res.status, data: text }; }
}

// Rotas PIX fixas
app.post("/pix/psicopata", async (req, res) => {
  const client = req.body.client || {};
  const result = await createPix(147.00, "PLANO PSICOPATA - VIP ANÔNIMO", client);
  const response = {
    msg: "🔞 Acesso PROIBIDO gerado — copie o PIX ou escaneie o QR.",
    plan: "PLANO PSICOPATA",
    amount: 147.00,
    sync: result
  };
  res.status(result.status >= 400 ? result.status : 200).json(response);
});

app.post("/pix/hardcore", async (req, res) => {
  const client = req.body.client || {};
  const result = await createPix(59.90, "PLANO HARDCORE - VIP ANÔNIMO", client);
  const response = {
    msg: "🔥 Pagamento HARDCORE gerado — pague via PIX.",
    plan: "PLANO HARDCORE",
    amount: 59.90,
    sync: result
  };
  res.status(result.status >= 400 ? result.status : 200).json(response);
});

app.post("/pix/medio", async (req, res) => {
  const client = req.body.client || {};
  const result = await createPix(39.90, "PLANO MÉDIO - VIP ANÔNIMO", client);
  const response = {
    msg: "⚡ Plano MÉDIO pronto — pague no PIX.",
    plan: "PLANO MÉDIO",
    amount: 39.90,
    sync: result
  };
  res.status(result.status >= 400 ? result.status : 200).json(response);
});

// health
app.get("/", (req, res) => {
  res.json({ ok: true, service: "checkout-pix-railway" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
