"use client";

import { menuSections } from "@/data/translations";
import SignatureCoffee from "./Menu/SignatureCoffee";
import FreshPastry from "./Menu/FreshPastry";
import ComfortFood from "./Menu/ComfortFood";

export default function MenuSection() {
  const coffee = menuSections.find((s) => s.id === "coffee");
  const pastry = menuSections.find((s) => s.id === "pastry");
  const food = menuSections.find((s) => s.id === "food");

  return (
    <>
      {coffee && <SignatureCoffee section={coffee} />}
      {pastry && <FreshPastry section={pastry} />}
      {food && <ComfortFood section={food} />}
    </>
  );
}
