import express from "express";
import passport from "passport";
import { currentUser } from "../../controllers/auth.controller.js";

const router = express.Router();

router.get(
    "/current",
    passport.authenticate("current", { session: false }),
    currentUser
);

export default router;