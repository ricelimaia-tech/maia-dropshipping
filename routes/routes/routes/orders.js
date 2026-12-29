const express = require("express");
const router = express.Router();

router.get("/", (_req, res) => {
  res.json({
    items: [],
    connected: false,
    message: "Aguardando conexão com o marketplace."
  });
});

module.exports = router;
