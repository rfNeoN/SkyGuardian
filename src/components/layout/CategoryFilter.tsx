"use client";

import { useQueryState } from "nuqs";
import Button from "../ui/Button";

export default function CategoryButtons() {
  const [category, setCategory] = useQueryState("category", {
    shallow: false,
  });

  return (
    <>
      <Button onClick={() => setCategory("wildfires")}>Wildfires</Button>
      <Button onClick={() => setCategory("volcanoes")}>Volcanoes</Button>
    </>
  );
}
