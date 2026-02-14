import express from "express";

const router = express.Router();

// ruta de prueba
router.get("/", (req, res) => {
    res.json({ message: "Carts funcionando" });
});

export default router;
