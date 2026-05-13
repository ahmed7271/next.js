import Image from "next/image";
import { notFound } from "next/navigation";
import { RecipeDetails } from "@/types/ProductTypes";

export default async function ProductDetails({ id }: { id: string }) {
  const res = await fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${id}`);

  if (!res.ok) {
    notFound();
  }

  const data = await res.json();
  const recipe: RecipeDetails | undefined = data.data.recipe;

  if (!recipe) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-4xl p-6">
      <Image
        src={recipe.image_url}
        alt={recipe.title}
        width={1200}
        height={600}
        className="mb-6 h-96 w-full object-cover"
      />

      <h1 className="mb-3 text-4xl font-bold">{recipe.title}</h1>
      <p className="mb-6 text-lg text-gray-600">Publisher: {recipe.publisher}</p>

      <div className="mb-6 flex gap-6 text-lg font-bold">
        <p>Cooking time: {recipe.cooking_time} min</p>
        <p>Servings: {recipe.servings}</p>
      </div>

      <h2 className="mb-3 text-2xl font-bold">Ingredients</h2>
      <ul className="mb-6 list-disc space-y-2 pl-6">
        {recipe.ingredients.map((ingredient, index) => (
          <li key={`${ingredient.description}-${index}`}>
            {ingredient.quantity ? `${ingredient.quantity} ` : ""}
            {ingredient.unit ? `${ingredient.unit} ` : ""}
            {ingredient.description}
          </li>
        ))}
      </ul>

      <a
        href={recipe.source_url}
        target="_blank"
        rel="noreferrer"
        className="text-blue-600 underline"
      >
        View source recipe
      </a>
    </section>
  );
}
