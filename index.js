const express = require("express");
const path = require("path");
const fs = require("fs"); // Importante: para leer archivos

const app = express();
const PORT = process.env.PORT || 3000;

// Servir archivos estáticos (el HTML y la música)
app.use(express.static(path.join(__dirname, "public"))); 
app.use("/music", express.static(path.join(__dirname, "uploads")));

// RUTA NUEVA: Listar canciones
app.get("/api/songs", (req, res) => {
    const musicPath = path.join(__dirname, "uploads");
    
    fs.readdir(musicPath, (err, files) => {
        if (err) return res.status(500).send("Error al leer carpeta");
        
        // Filtramos solo archivos de audio
        const songs = files.filter(file => /\.(mp3|wav|ogg)$/i.test(file));
        res.json(songs);
    });
});

// Enviar el archivo principal
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando en puerto ${PORT}`);
});