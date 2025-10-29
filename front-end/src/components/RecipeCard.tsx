import { Recipe } from '../types/recipe';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Clock, Users, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface RecipeCardProps {
  recipe: Recipe;
  onClick?: () => void;
}

export default function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={onClick}>
      <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
        <ImageWithFallback
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover"
        />
      </div>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle>{recipe.name}</CardTitle>
          <Badge variant="secondary">{recipe.type}</Badge>
        </div>
        <CardDescription>{recipe.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {recipe.region}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {recipe.prepTime + recipe.cookTime} min
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {recipe.servings}
          </div>
        </div>
      </CardContent>
      {recipe.diets.length > 0 && (
        <CardFooter>
          <div className="flex flex-wrap gap-1">
            {recipe.diets.map((diet) => (
              <Badge key={diet} variant="outline" className="text-xs">
                {diet}
              </Badge>
            ))}
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
