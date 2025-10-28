const express = require('express');
const app = express();
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

app.use(cors());
app.use(bodyParser.json());
require('dotenv').config();

// Configuração do pool de conexões
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '@MA_2006k', //coloar senha do seu MySQL
  database: process.env.DB_NAME || 'gestao_escolar',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Testar a conexão
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Erro ao conectar:', err.message);
    console.log('Verifique:');
    console.log('- Serviço MySQL está rodando?');
    console.log('- Credenciais no .env estão corretas?');
    console.log('- Usuário tem permissões?');
    return;
  }
  console.log('✅ Conectado ao MySQL!');
  connection.release();
});

// Importar rotas
require('./alunos')(app, pool); // Note que agora passamos o pool
require('./professores')(app, pool);
require('./funcionarios')(app, pool);
require('./cursos')(app, pool);
require('./responsaveis')(app, pool);
require('./turma')(app, pool);

app.listen(3000, () => {
  console.log("🚀 Servidor rodando em http://localhost:3000");
});