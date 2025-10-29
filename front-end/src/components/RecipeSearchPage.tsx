import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import RecipeCard from './RecipeCard';
import { mockRecipes } from '../data/mockRecipes';
import { Recipe, RecipeType, DietType } from '../types/recipe';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

export default function RecipeSearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<RecipeType[]>([]);
  const [selectedDiets, setSelectedDiets] = useState<DietType[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const recipeTypes: RecipeType[] = ['entrée', 'plat', 'dessert'];
  const dietTypes: DietType[] = ['végétarien', 'végétalien', 'sans gluten', 'sans lactose'];

  const filteredRecipes = useMemo(() => {
    return mockRecipes.filter((recipe) => {
      // Search filter
      const matchesSearch = 
        recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase())) ||
        recipe.description.toLowerCase().includes(searchTerm.toLowerCase());

      if (!matchesSearch) return false;

      // Type filter
      if (selectedTypes.length > 0 && !selectedTypes.includes(recipe.type)) {
        return false;
      }

      // Diet filter
      if (selectedDiets.length > 0) {
        const hasAllDiets = selectedDiets.every(diet => recipe.diets.includes(diet));
        if (!hasAllDiets) return false;
      }

      return true;
    });
  }, [searchTerm, selectedTypes, selectedDiets]);

  const toggleType = (type: RecipeType) => {
    setSelectedTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const toggleDiet = (diet: DietType) => {
    setSelectedDiets(prev =>
      prev.includes(diet) ? prev.filter(d => d !== diet) : [...prev, diet]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 sticky top-24">
              <h2 className="mb-6">Filtres</h2>

              {/* Search Input */}
              <div className="mb-6">
                <Label htmlFor="search" className="mb-2 block">Rechercher</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    type="text"
                    placeholder="Nom, ingrédient, région..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <Separator className="mb-6" />

              {/* Type Filter */}
              <div className="mb-6">
                <Label className="mb-3 block">Type de plat</Label>
                <div className="space-y-3">
                  {recipeTypes.map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={`type-${type}`}
                        checked={selectedTypes.includes(type)}
                        onCheckedChange={() => toggleType(type)}
                      />
                      <label
                        htmlFor={`type-${type}`}
                        className="text-sm cursor-pointer capitalize"
                      >
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator className="mb-6" />

              {/* Diet Filter */}
              <div>
                <Label className="mb-3 block">Régime alimentaire</Label>
                <div className="space-y-3">
                  {dietTypes.map((diet) => (
                    <div key={diet} className="flex items-center space-x-2">
                      <Checkbox
                        id={`diet-${diet}`}
                        checked={selectedDiets.includes(diet)}
                        onCheckedChange={() => toggleDiet(diet)}
                      />
                      <label
                        htmlFor={`diet-${diet}`}
                        className="text-sm cursor-pointer capitalize"
                      >
                        {diet}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Results */}
          <main className="lg:col-span-3">
            <div className="mb-6">
              <h1>Rechercher des Recettes</h1>
              <p className="text-gray-600">
                {filteredRecipes.length} recette{filteredRecipes.length > 1 ? 's' : ''} trouvée{filteredRecipes.length > 1 ? 's' : ''}
              </p>
            </div>

            {filteredRecipes.length === 0 ? (
              <div className="bg-white rounded-lg p-12 text-center">
                <p className="text-gray-600">
                  Aucune recette trouvée. Essayez d'ajuster vos filtres.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredRecipes.map((recipe) => (
                  <RecipeCard 
                    key={recipe.id} 
                    recipe={recipe}
                    onClick={() => setSelectedRecipe(recipe)}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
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
