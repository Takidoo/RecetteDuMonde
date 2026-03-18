import { RecipeWhereInput } from "../../generated/prisma/models";
import { prisma } from "../../prisma/prisma";
import { Request, Response } from "express";

export const getAllRecipes = async (req: Request, res: Response) => {

    const {search, diet} = req.query;
    var where: RecipeWhereInput = {};

    if (search) {
        where.OR = [
            {name: {contains: search as string}},
            {description: {contains: search as string}}
        ]
    }

    if (diet) {
        where.dietId = Number(diet);
    }

    try {
        const recipes = await prisma.recipe.findMany({
            where: where,
            select: {
                id: true,
                name: true,
                description: true,
                type: true,
                diet: {select: {name: true}},
                country: {select: {name: true}},
                serving: true,
                prepTime: true,
                image: true,
                ingredients: true,
                instructions: true,
                author: {select: {username: true}}
            }
        });
        return res.status(200).json(recipes);
    } catch (e) {
        return res.status(500).json({error: "Internal server error"});
    }
    

}

export const getRecipe = async (req: Request, res: Response) => {
    const {id} = req.params;

    try {
        const recipe = await prisma.recipe.findUnique({
            where: {id: Number((id as string))},
            include: {
                country: {select: {name: true}},
                diet: {select: {name: true}},
                author: {select: {username: true}}
            }
        });
        res.status(200).json(recipe);
    } catch {
        res.status(500).json({error: "Internal server error"});
    }
}

export const createRecipe = async (req: Request, res: Response) => {
    var {data} = req.body;
    data.authorId = (req as any).user.id;
    try {
        const recipe = await prisma.recipe.create({
            data: data
        });
        res.status(200).json(recipe.id);
    } catch(e) {
        console.log(e);
        res.status(500).json({error: "Internal server error"});
    }
}

export const deleteRecipe = async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const {recipeId} = req.body;

    try {
        await prisma.recipe.deleteMany({where: {
            id: Number(recipeId),
            authorId: userId
        }});
        return res.status(200);
    } catch {
        return res.status(500).json({error: "Internal server error"});
    }
}

export const editRecipe = async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const {recipeId, data} = req.body;
    try {
        await prisma.recipe.update({
                where: {id: recipeId, authorId: userId},
            data: data
        });
        return res.status(200);
    } catch {
        return res.status(500).json({error: "Internal server error"});
    }
}
