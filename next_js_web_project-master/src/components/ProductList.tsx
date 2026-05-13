import Image from "next/image";
import Link from "next/link";
import { Recipe } from "@/types/ProductTypes";

export default async function ProductList({
  filter,
}: {
  filter: string;
}) {
  const searchTerm = filter === "all" ? "pizza" : filter;
  const res = await fetch(
    `https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchTerm}`,
  );
  const data = await res.json();
  const recipes: Recipe[] = data.data.recipes;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {recipes.map((recipe) => (
        <Link
          href={`/products/${recipe.id}`}
          key={recipe.id}
          className="border border-gray-200 p-4"
        >
          <h3 className="text-lg font-bold">{recipe.title}</h3>
          <Image
            src={recipe.image_url}
            alt={recipe.title}
            width={500}
            height={300}
            className="h-60 w-full object-cover"
          />
        </Link>
      ))}
    </div>
  );
}
