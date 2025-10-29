import { Search, Globe, Filter } from 'lucide-react';
import { Button } from './ui/button';
import RecipeCard from './RecipeCard';
import { mockRecipes } from '../data/mockRecipes';
import { Recipe } from '../types/recipe';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { useState } from 'react';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const featuredRecipes = mockRecipes.slice(0, 6);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="mb-6 text-orange-600">
          Découvrez les Saveurs du Monde
        </h1>
        <p className="mb-8 text-gray-600 max-w-2xl mx-auto">
          Explorez notre collection de recettes authentiques provenant de tous les continents. 
          Des entrées aux desserts, trouvez l'inspiration pour vos prochains repas.
        </p>
        <Button size="lg" onClick={() => onNavigate('search')} className="gap-2">
          <Search className="h-5 w-5" />
          Rechercher des recettes
        </Button>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-600 mb-4">
              <Globe className="h-8 w-8" />
            </div>
            <h3 className="mb-2">Cuisines du Monde</h3>
            <p className="text-gray-600">
              Découvrez des recettes authentiques d'Italie, France, Japon, Mexique, Inde, Thaïlande et plus encore
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-600 mb-4">
              <Filter className="h-8 w-8" />
            </div>
            <h3 className="mb-2">Filtres Avancés</h3>
            <p className="text-gray-600">
              Trouvez facilement des recettes végétariennes, sans gluten, ou selon vos préférences alimentaires
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-600 mb-4">
              <Search className="h-8 w-8" />
            </div>
            <h3 className="mb-2">Recherche Intelligente</h3>
            <p className="text-gray-600">
              Recherchez par nom de plat, ingrédient ou région pour trouver exactement ce que vous cherchez
            </p>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="mb-8 text-center">Recettes Populaires</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRecipes.map((recipe) => (
            <RecipeCard 
              key={recipe.id} 
              recipe={recipe} 
              onClick={() => setSelectedRecipe(recipe)}
            />
          ))}
        </div>
      </section>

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
