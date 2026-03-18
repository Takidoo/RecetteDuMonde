import { Request, Response } from "express";
import jwt from 'jsonwebtoken';
import { prisma } from "../../prisma/prisma";
import bcrypt from 'bcrypt';
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";

function assignToken(userId: String, res: Response) {
    const token = jwt.sign({id: userId}, process.env["JWT_KEY"] || "Default");
    res.status(200).json({token: token});
}

export const login = async (req: Request, res: Response) => {
    const {usernameOrMail, password} = req.body;
    try {
        const user = await prisma.user.findFirst({
            where: {OR: [{username: usernameOrMail}, {email: usernameOrMail}]}
        })
        if (!user) {
            return res.status(400).json({error: "Nom d'utilisateur/mail ou mot de passe invalide"});
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({error: "Nom d'utilisateur/mail ou mot de passe invalide"});
        }
        assignToken(user.id, res);
    } catch {
        return res.status(500).json({error: "Internal server error"});
    }
}

export const register = async (req: Request, res: Response) => {
    const {data} = req.body;

    try {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const user = await prisma.user.create({
            data: {
                email: (data.email as string).toLowerCase(),
                password: hashedPassword,
                username: (data.username as string).toLowerCase(),
            }
        });
        console.log(user);
        assignToken(user.id, res);
    } catch(e) {
        if (e instanceof PrismaClientKnownRequestError && e.code == "P2002") {
            return res.status(400).json({error: "Nom d'utilisateur ou email déjà utilisé"});
        }
        console.log(e);
        return res.status(500).json({error: "Internal server error"});
    }
}