const express = require('express');
const app = express();

app.use(express.json());

let restaurante = [
  {nome: 'restaurante japones',
    categoria: 'japonesa',
    tempoEntrega: '40',
    retirada: 'true'
  }
]

app.post("/restaurante", (req,res)=>{
  const {tempoEntrega,retirada,categoria} = req.body;
  const novoRestaurante ={
    nome: restaurante.length + 1,
    tempoEntrega,
    retirada,
    categoria
  };
  restaurante.push(novoRestaurante);
  res.status(201).json({sucesso: true,
    mensagem: 'restaurante cadastrado com sucesso'})
})

if (!nome) return res.status(400).json({erro:"o campo de nome é obrigatório"});

if(!categoria) return res.status(400).json({erro:"o campo de categoria é obrigatório"});

if(tempoEntrega < 0) return res.status(400).json({erro:"o tempo de esntrega tem que ser maior que zero"})

app.listen(3000, () => {
  console.log("Servidor rodando...");
});