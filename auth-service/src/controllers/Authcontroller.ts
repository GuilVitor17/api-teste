import { Request, Response } from "express";
import * as authService from "./service";

export async function register(req: Request, res: Response) {
  try {
    const user = await authService.register(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: "Erro ao registrar" });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const data = await authService.login(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: "Erro no login" });
  }
}