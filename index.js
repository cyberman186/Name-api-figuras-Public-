const express = require("express");
const app = express();

app.use(express.json());

// CUADRADO
app.post("/cuadrado", (req, res) => {
  const { lado } = req.body;

  const area = lado * lado;
  const perimetro = lado * 4;

  res.json({ area, perimetro });
});

// TRIANGULO
app.post("/triangulo", (req, res) => {
  const { base, altura, lado1, lado2, lado3 } = req.body;

  const area = (base * altura) / 2;
  const perimetro = lado1 + lado2 + lado3;

  res.json({ area, perimetro });
});

// CIRCULO
app.post("/circulo", (req, res) => {
  const { radio } = req.body;

  const area = Math.PI * radio * radio;
  const perimetro = 2 * Math.PI * radio;

  res.json({ area, perimetro });
});

// 🔴 ESTA PARTE ES LA QUE FALTABA
const PORT = 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});