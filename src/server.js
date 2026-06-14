const express = require("express");
const cors = require("cors");
const { calculate, getRandomIdea } = require("./calculator");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// POST /calculate
// Body: { "item": "Построить Звезду Смерти" }
app.post("/calculate", (req, res) => {
  const { item } = req.body;

  if (!item || typeof item !== "string" || item.trim() === "") {
    return res.status(400).json({ error: "Поле 'item' обязательно и не может быть пустым." });
  }

  const result = calculate(item.trim());
  res.json(result);
});

// GET /random
// Возвращает случайную идею и её стоимость
app.get("/random", (req, res) => {
  const idea = getRandomIdea();
  const result = calculate(idea);
  res.json(result);
});

// GET /
app.get("/", (req, res) => {
  res.json({
    name: "Armenia Price Calculator API",
    description: "Сколько бы это стоило в Армении?",
    slogan: "Everything has a price. Even this.",
    endpoints: {
      "POST /calculate": "Рассчитать стоимость. Body: { item: string }",
      "GET /random": "Случайная идея с расчётом",
    },
    currency: "AMD (֏)",
  });
});

app.listen(PORT, () => {
  console.log(`Armenia Price API запущен на http://localhost:${PORT}`);
});
