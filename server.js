const express = require("express");
const app = express();
const port = 3000;

const db = require("./database/database");


// Permite que o Express leia JSON no corpo das requisições
app.use(express.json());

// Deixa a pasta "public" acessível pelo navegador
app.use(express.static("public"));

// Rota inicial
app.get("/", (req, res) => {
  res.send("Servidor funcionando!");
});

// ===============================
// 1. Rota GET - Listar ingredientes
// ===============================
app.get("/ingredientes", (req, res) => {
  db.all("SELECT * FROM ingredientes", (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Erro ao buscar ingredientes" });
    }
    res.json(rows);
  });
});

// ===============================
// 2. Rota POST - Adicionar ingrediente
// ===============================
app.post("/ingredientes", (req, res) => {
  const { nome, unidade, quantidade, preco } = req.body;

  // Validação simples
  if (!nome || !unidade || quantidade == null || preco == null) {
    return res.status(400).json({ error: "Preencha todos os campos!" });
  }

  const query = `
    INSERT INTO ingredientes (nome, unidade, quantidade, preco)
    VALUES (?, ?, ?, ?)
  `;

  db.run(query, [nome, unidade, quantidade, preco], function (err) {
    if (err) {
      return res.status(500).json({ error: "Erro ao cadastrar ingrediente" });
    }

    // this.lastID -> ID gerado pelo AUTOINCREMENT
    res.json({
      id: this.lastID,
      nome,
      unidade,
      quantidade,
      preco
    });
  });
});

// Inicia o servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});