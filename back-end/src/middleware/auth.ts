import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

export const isLogged = (req: Request, res: Response, NextFunction: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env["JWT_KEY"] || "Default");
            (req as any).user = decoded;
            NextFunction();
        } catch(e) {
            console.log(e);
            res.status(400).send({error: "Utilisateur non connecté"})
        }
    }
}