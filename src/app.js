// src/app.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import mocksRouter from "./routes/mocks.router.js";
import usersRouter from "./routes/users.router.js";
import petsRouter from "./routes/pets.router.js";

const app = express();

// 🧠 Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 📦 Rutas
app.use("/api/mocks", mocksRouter);
app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);

// 🧱 Conexión a MongoDB
const MONGO_URI =
  "mongodb+srv://diegodilonardo:Nutelo1980!@bdbe2.8srwbfu.mongodb.net/ADOPT_ME";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch((err) => console.error("❌ Error al conectar a MongoDB:", err));

// 🚦 Ruta base de prueba
app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente 🚀");
});

export default app;
