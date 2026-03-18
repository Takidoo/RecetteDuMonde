import { Router } from "express";
import { login, register } from "../model/user";

var router = Router();

router.post("/api/login", login);
router.post("/api/register", register);

export default router;