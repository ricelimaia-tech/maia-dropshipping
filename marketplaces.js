const express = require("express");
const router = express.Router();

router.get("/", (_req, res) => {
  res.json({
    mercadoLivre: {
      status: "aguardando_configuracao",
      message: "A conexão oficial será configurada após o cadastro e a aprovação do aplicativo."
    },
    shopee: {
      status: "planejado",
      message: "A integração será preparada em uma etapa posterior."
    }
  });
});

router.get("/mercadolivre/status", (_req, res) => {
  const configured = Boolean(
    process.env.ML_CLIENT_ID &&
    process.env.ML_CLIENT_SECRET &&
    process.env.ML_REDIRECT_URI
  );

  res.json({
    marketplace: "Mercado Livre",
    credentialsConfigured: configured,
    connected: false,
    message: configured
      ? "Credenciais presentes. O fluxo OAuth ainda precisa ser implementado e autorizado."
      : "Aguardando configuração segura das credenciais no Render."
  });
});

module.exports = router;
