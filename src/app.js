import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import productsRoutes from "./routes/products.routes.js";

dotenv.config();

const app = express();
const PORT = 3000;

//Middleware para leer JSON
app.use(express.json());

//Conexion a MongoDB
mongoose.connect("mongodb://127.0.0.1:21017/backend2")
.then(() => console.log("Error de conexion", error));

//Middleware temporal para simular usuario logueado
app.use((req, res, next) => {
    req.user = { role: "admin" }; 
    
    next();
});

//Rutas
app.use("/api/productos", productsRoutes);

//Servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});