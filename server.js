const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// MIDDLEWARES
app.use(express.json());
app.use(cors());

// RUTA PRINCIPAL (para probar)
app.get("/", (req, res) => {
    res.send("API GameStore funcionando 🔥");
});

// CONEXIÓN A MONGO
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("🔥 Conectado a MongoDB"))
.catch(err => console.log("Error Mongo:", err));

// MODELO
const JuegoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    plataforma: { type: String, required: true },
    precio: { type: Number, required: true },
    stock: { type: Number, required: true },
    imagen: { type: String, required: true }
});

const Juego = mongoose.model("Juego", JuegoSchema);

// ===== CRUD =====

// GET TODOS
app.get("/api/juegos", async (req, res) => {
    try {
        const juegos = await Juego.find();
        res.json(juegos);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener datos" });
    }
});

// POST CREAR
app.post("/api/juegos", async (req, res) => {
    try {
        const nuevo = new Juego(req.body);
        await nuevo.save();
        res.json(nuevo);
    } catch (error) {
        res.status(500).json({ error: "Error al guardar" });
    }
});

// PUT EDITAR
app.put("/api/juegos/:id", async (req, res) => {
    try {
        const actualizado = await Juego.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(actualizado);
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar" });
    }
});

// DELETE ELIMINAR
app.delete("/api/juegos/:id", async (req, res) => {
    try {
        await Juego.findByIdAndDelete(req.params.id);
        res.json({ mensaje: "Juego eliminado" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar" });
    }
});

// SERVIDOR
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("🚀 Servidor corriendo en puerto " + PORT);
});