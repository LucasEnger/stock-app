const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Caminho para o arquivo do banco
const dbPath = path.resolve(__dirname, "estoque.db");

// Conecta (ou cria) o arquivo do banco
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Erro ao conectar ao banco:", err.message);
  } else {
    console.log("Banco conectado com sucesso.");
  }
});

// Cria a tabela de ingredientes se não existir
db.run(`
  CREATE TABLE IF NOT EXISTS ingredientes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    unidade TEXT NOT NULL,
    quantidade REAL NOT NULL DEFAULT 0,
    custo_por_unidade REAL NOT NULL DEFAULT 0
  )
`);

module.exports = db;