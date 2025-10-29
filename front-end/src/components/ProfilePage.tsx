import { User as UserIcon, Mail, Heart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { User } from '../types/recipe';
import { mockRecipes } from '../data/mockRecipes';
import RecipeCard from './RecipeCard';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Recipe } from '../types/recipe';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface ProfilePageProps {
  user: User;
}

export default function ProfilePage({ user }: ProfilePageProps) {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  
  // Get user's favorite recipes
  const favoriteRecipes = mockRecipes.filter(recipe => 
    user.favoriteRecipes.includes(recipe.id)
  );

  const initials = user.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="bg-orange-600 text-white text-2xl">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="mb-2">{user.name}</h1>
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Heart className="h-4 w-4" />
                  <span>{favoriteRecipes.length} recette{favoriteRecipes.length > 1 ? 's' : ''} favorite{favoriteRecipes.length > 1 ? 's' : ''}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Recettes Favorites</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-orange-600">{favoriteRecipes.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Cuisines Explorées</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-orange-600">
                {new Set(favoriteRecipes.map(r => r.region)).size}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Types de Plats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-orange-600">
                {new Set(favoriteRecipes.map(r => r.type)).size}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Favorite Recipes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-orange-600" />
              Mes Recettes Favorites
            </CardTitle>
            <CardDescription>
              Retrouvez toutes vos recettes préférées en un seul endroit
            </CardDescription>
          </CardHeader>
          <CardContent>
            {favoriteRecipes.length === 0 ? (
              <div className="text-center py-12 text-gray-600">
                <Heart className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>Vous n'avez pas encore de recettes favorites.</p>
                <p className="text-sm mt-2">Explorez notre collection et ajoutez vos plats préférés !</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteRecipes.map((recipe) => (
                  <RecipeCard 
                    key={recipe.id} 
                    recipe={recipe}
                    onClick={() => setSelectedRecipe(recipe)}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recipe Detail Dialog */}
      <Dialog open={!!selectedRecipe} onOpenChange={() => setSelectedRecipe(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedRecipe && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedRecipe.name}</DialogTitle>
                <DialogDescription>{selectedRecipe.description}</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                <div className="relative h-64 w-full overflow-hidden rounded-lg">
                  <img
                    src={selectedRecipe.image}
                    alt={selectedRecipe.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{selectedRecipe.type}</Badge>
                  <Badge variant="outline">{selectedRecipe.region}</Badge>
                  {selectedRecipe.diets.map((diet) => (
                    <Badge key={diet} variant="outline">{diet}</Badge>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-gray-600">Préparation</div>
                    <div>{selectedRecipe.prepTime} min</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Cuisson</div>
                    <div>{selectedRecipe.cookTime} min</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Portions</div>
                    <div>{selectedRecipe.servings}</div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-3">Ingrédients</h3>
                  <ul className="space-y-2">
                    {selectedRecipe.ingredients.map((ingredient, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-orange-600">•</span>
                        <span>{ingredient}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-3">Instructions</h3>
                  <ol className="space-y-3">
                    {selectedRecipe.instructions.map((instruction, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-600 text-white flex items-center justify-center text-sm">
                          {index + 1}
                        </span>
                        <span className="pt-0.5">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {selectedRecipe.author && (
                  <div className="text-sm text-gray-600">
                    Par {selectedRecipe.author}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
