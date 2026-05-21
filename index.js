const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());

app.get("/", (req, res) => {
  res.send("Servidor funcionando no Render!");
});

app.get("/api", (req, res) => {
  res.json({
    mensagem: "Grêmio maior que o Flamengo!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor rodando");
});
