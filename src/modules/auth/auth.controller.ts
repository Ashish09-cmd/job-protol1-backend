import type { Request, Response } from "express";
import { ApiError } from "../../middleware/error-handlers/ApiError.js";
import { AuthService } from "./auth.service.js";

export class AuthController {
  static async registerSeeker(req: Request, res: Response) {
    const data = await AuthService.registerSeeker(req.body);
    res.status(201).json({ success: true, message: "Account created", data });
  }

  static async login(req: Request, res: Response) {
    const data = await AuthService.login(req.body);
    res.json({ success: true, message: "Login successful", data });
  }

  static async refresh(req: Request, res: Response) {
    const data = await AuthService.refresh(req.body.refreshToken);
    res.json({ success: true, message: "Token refreshed", data });
  }

  static async me(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const data = await AuthService.me(req.user.id);
    res.json({ success: true, message: "Profile fetched", data });
  }
}
