import express from "express";

const router = express.Router();

//Ruta de prueba
router.get("/", (req, res) => {
    res.json({ mensage: "Tickets funcionando" });
});

export default router;