import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Extender la interfaz Request para agregar "user"
export interface AuthRequest extends Request {
  user?: any; // puedes tipar más estrictamente si quieres { IdUsuario: number; nombre: string }
}

export const authenticateJWT = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token no proporcionado" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const secret = process.env.JWT_SECRET || "clave_secreta";
    const decoded = jwt.verify(token, secret);
    req.user = decoded; // agregamos info del usuario al request
    next();
  } catch (error) {
    return res.status(403).json({ error: "Token inválido o expirado" });
  }
};
