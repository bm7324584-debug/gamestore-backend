const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// MIDDLEWARES
app.use(express.json());
app.use(cors());

// =======================
// CONEXIÓN A MONGODB
// =======================
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("🔥 Conectado a MongoDB"))
.catch(err => console.log("❌ Error MongoDB:", err));

// =======================
// MODELO
// =======================
const JuegoSchema = new mongoose.Schema({
    nombre: String,
    plataforma: String,
    precio: Number,
    stock: Number
});

const Juego = mongoose.model("Juego", JuegoSchema);

// =======================
// RUTA PRINCIPAL (IMPORTANTE)
// =======================
app.get("/", (req, res) => {
    res.send("API GameStore funcionando 🔥");
});

// =======================
// RUTAS API
// =======================

// GET - Obtener juegos
app.get("/api/juegos", async (req, res) => {
    try {
        const juegos = await Juego.find();
        res.json(juegos);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener juegos" });
    }
});

// POST - Guardar juego
app.post("/api/juegos", async (req, res) => {
    try {
        const nuevo = new Juego(req.body);
        await nuevo.save();
        res.json({ mensaje: "Juego guardado", nuevo });
    } catch (error) {
        res.status(500).json({ error: "Error al guardar juego" });
    }
});

// =======================
// SERVIDOR
// =======================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("🚀 Servidor corriendo en puerto " + PORT);
});