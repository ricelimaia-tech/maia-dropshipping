require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const healthRoutes = require("./routes/health");
const marketplaceRoutes = require("./routes/marketplaces");
const orderRoutes = require("./routes/orders");

const app = express();
const PORT = Number(process.env.PORT || 3000);
const allowedOrigin = process.env.FRONTEND_ORIGIN;

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin: allowedOrigin ? allowedOrigin.split(",").map(v => v.trim()) : false,
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: "100kb" }));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));

app.get("/", (_req, res) => {
  res.json({
    name: "Maia Dropshipping API",
    status: "online",
    message: "Servidor inicial ativo. Integrações ainda precisam ser configuradas."
  });
});

app.use("/api/health", healthRoutes);
app.use("/api/marketplaces", marketplaceRoutes);
app.use("/api/pedidos", orderRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Rota não encontrada." });
});

app.use((err, _req, res, _next) => {
  console.error("Erro interno:", err.message);
  res.status(500).json({ error: "Ocorreu um erro interno no servidor." });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Maia Dropshipping API ouvindo na porta ${PORT}`);
});
