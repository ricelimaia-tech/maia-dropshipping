const express = require("express");
const router = express.Router();

// Esta rota ainda não consulta pedidos reais. Ela deixa a API preparada
// para receber a integração oficial após OAuth e armazenamento seguro.
router.get("/", (_req, res) => {
  res.json({
    items: [],
    connected: false,
    message: "Nenhum pedido real foi importado. Conecte um marketplace para habilitar a consulta."
  });
});

module.exports = router;
