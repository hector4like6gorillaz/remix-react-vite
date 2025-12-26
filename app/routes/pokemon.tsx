import type { Route } from "./+types/pokemon";
import PokemonModule from "~/pages/pokemon/PokemonModule";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pokemon" },
    { name: "Soy un pikachu", content: "Welcome to pokemon!" },
  ];
}

export default function Pokemon() {
  return <PokemonModule />;
}
