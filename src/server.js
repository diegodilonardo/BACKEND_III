import app from "./app.js";

const PORT = process.env.PORT || 8080;

const ready = async () => {
  console.log(`✅ Servidor Express escuchando en http://localhost:${PORT}`);
};
app.listen(PORT, ready);
