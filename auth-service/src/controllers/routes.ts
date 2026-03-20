import { Router } from "express";
import * as controller from "./Authcontroller";

const router = Router();

router.post("/register", controller.register);
router.post("/login", controller.login);

export default router;