// Importa o módulo express
/* Importar o móudlo expres */
const express = require("express");

// Criar uma instância do Express, que representa o aplicativo web
const app = express();

//Define o número da porta onde o servidor vai escutar requisições
const PORT = 8082;

// Inicia o servidor, que fica "escutando" na porta definida
// SEMPRE a última linha do código
app.listen(PORT, ()=>{
    console.log(`Servidor rodando na porta ${PORT}`);
});