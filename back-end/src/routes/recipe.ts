import { Router } from "express";
import { createRecipe, deleteRecipe, getAllRecipes, getRecipe } from "../model/recipe";
import { isLogged } from "../middleware/auth";

var router = Router();

router.get("/api/getRecipe/:id", getRecipe);
router.get("/api/getRecipes", getAllRecipes);
router.post("/api/createRecipe", isLogged, createRecipe);
router.delete("/api/deleteRecipe", isLogged, deleteRecipe);

export default router;