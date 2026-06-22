const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());

// CONEXIÓN
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("🔥 Conectado a MongoDB"))
.catch(err => console.log(err));

// MODELO JUEGO
const JuegoSchema = new mongoose.Schema({
    nombre: String,
    plataforma: String,
    precio: Number,
    stock: Number
});

const Juego = mongoose.model("Juego", JuegoSchema);

// GET
app.get("/api/juegos", async (req, res) => {
    const juegos = await Juego.find();
    res.json(juegos);
});

// POST
app.post("/api/juegos", async (req, res) => {
    const nuevo = new Juego(req.body);
    await nuevo.save();
    res.json({ mensaje: "Juego guardado", nuevo });
});

// SERVIDOR
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("🚀 Servidor corriendo en puerto " + PORT);
});