import { Router } from "express";
import { authorizeRole } from "../../middlewares/authorization.middleware.js";

const router = Router();

router.get("/", (req, res) => {
    res.json({ message: "Lista de productos" });
});

router.post("/", authorizeRole("admin"),(req, res) => {
    res.json({ message: "Producto creado" });
});

export default router;