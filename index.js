const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Servir carpeta uploads como pública
app.use("/music", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.send("Servidor de música activo 🎵");
});

app.listen(PORT, () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});
