shopee: {
      status: "planejado"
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
    connected: false
  });
});

module.exports = router;
