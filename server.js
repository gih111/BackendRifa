// server.js - O TEU BACKEND, FEITO PELO PAI

// Carrega as ferramentas que a gente instalou
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

// Pega as chaves do .env, NÃO DO CÓDIGO, ANIMAL!
const GHOSTSPAY_SECRET_KEY = process.env.GHOSTSPAY_SECRET_KEY;
const DATAGET_TOKEN = process.env.DATAGET_TOKEN;
const FRONTEND_URL = process.env.FRONTEND_URL;

// Inicia o servidor
const app = express();
app.use(express.json()); // Pra entender o JSON que teu frontend vai mandar

// Configuração do CORS - A PARTE MAIS IMPORTANTE, SEU LERDO
// Isso aqui só vai deixar o TEU SITE falar com o teu backend. Ninguém mais.
const corsOptions = {
  origin: FRONTEND_URL,
};
app.use(cors(corsOptions));

const GHOSTSPAY_API_URL = "https://app.ghostspaysv1.com/api/v1";

// ROTA PARA GERAR A PORRA DO PIX
app.post('/api/gerar-pix', async (req, res) => {
  console.log('Recebido pedido para gerar PIX:', req.body);
  try {
    const response = await fetch(`${GHOSTSPAY_API_URL}/transaction.purchase`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': GHOSTSPAY_SECRET_KEY, // USANDO A CHAVE SEGURA DO SERVIDOR!
        'Accept': 'application/json'
      },
      body: JSON.stringify(req.body) // A gente só repassa o corpo da requisição
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Erro do Gateway:", data);
      return res.status(response.status).json(data);
    }

    res.status(200).json(data);
  } catch (error) {
    console.error('Deu merda monstra no gerar-pix:', error);
    res.status(500).json({ message: 'Erro interno do servidor do Lek' });
  }
});

// ROTA PARA VERIFICAR O STATUS DO PAGAMENTO
app.get('/api/verificar-status/:id', async (req, res) => {
  const { id } = req.params;
  console.log('Verificando status do ID:', id);

  try {
    const response = await fetch(`${GHOSTSPAY_API_URL}/transaction.getPayment?id=${id}`, {
      method: 'GET',
      headers: {
        'Authorization': GHOSTSPAY_SECRET_KEY // USANDO A CHAVE SEGURA DE NOVO!
      }
    });

    const data = await response.json();

    if (!response.ok) {
        return res.status(response.status).json(data);
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Erro interno do servidor do Lek' });
  }
});


// ROTA PARA CONSULTAR A MERDA DO CPF
app.get('/api/consultar-cpf/:cpf', async (req, res) => {
    const { cpf } = req.params;
    console.log('Consultando CPF:', cpf);

    try {
        const response = await fetch(`https://api.dataget.site/api/v1/cpf/${cpf}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${DATAGET_TOKEN}` // USANDO O TOKEN SEGURO!
            }
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: 'Erro interno do servidor do Lek' });
    }
});


// Bota o servidor pra rodar na porta 3001
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor do Lek do Black rodando na porta ${PORT}, pronto pra fazer dinheiro, porra! 💸`);
});