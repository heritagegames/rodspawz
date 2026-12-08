import type { Metadata } from "next";
import Link from "next/link";
import { recipe } from "@/content/recipe";

export const metadata: Metadata = {
  title: "Bake Your Own Organic Dog Treats",
  description:
    "A free, simple recipe for homemade organic peanut butter dog treats, inspired by the Rod's Pawz Make Your Own Pawz Mix.",
};

const recipeJsonLd = {
  "@context": "https://schema.org",
  "@type": "Recipe",
  name: "Homemade Organic Peanut Butter Dog Treats (Make Your Own Pawz)",
  author: { "@type": "Organization", name: "Rod's Pawz" },
  description: recipe.intro,
  recipeYield: recipe.makes,
  prepTime: "PT15M",
  cookTime: "PT25M",
  recipeCategory: "Dog treat",
  recipeIngredient: recipe.ingredients,
  recipeInstructions: recipe.steps.map((text) => ({ "@type": "HowToStep", text })),
};

export default function BakeYourOwn() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd) }} />
      <section className="section">
        <div className="narrow">
          <h1>{recipe.name}!</h1>
          <p className="lede">{recipe.intro}</p>
          <div className="facts">
            <span className="fact">{recipe.makes}</span>
            <span className="fact">{recipe.time}</span>
            <span className="fact">Oven {recipe.oven}</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap recipe">
          <div className="panel tilt-l">
            <h2>You&rsquo;ll need</h2>
            <ul className="paws">
              {recipe.ingredients.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p className="hand" style={{ fontSize: "1.3rem", color: "var(--plum)" }}>
              Plus a bone-shaped cookie cutter and a very patient taste tester.
            </p>
          </div>
          <div className="panel">
            <h2>Let&rsquo;s bake</h2>
            <ol className="steps">
              {recipe.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="center">Try the other Pawz flavors</h2>
          <div className="cards">
            {recipe.swaps.map((s) => (
              <div key={s.name} className="card">
                <h3>{s.name}</h3>
                <p>{s.how}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="narrow">
          <div className="note">
            <p>
              <strong>A few good-dog rules.</strong> Treats should be about 10% of your dog&rsquo;s daily calories.
              Introduce new foods slowly, and check with your vet if your pup has allergies or a special diet. Never
              use peanut butter with xylitol. See <Link href="/healthy-pawz">Healthy Pawz</Link> for the full list
              of kitchen foods dogs shouldn&rsquo;t have.
            </p>
          </div>
          <p className="center hand" style={{ fontSize: "1.6rem", color: "var(--plum)", marginTop: 30 }}>
            Baking with kids? Rod&rsquo;s Pawz mixes were a school-fundraiser favorite. Bake a batch for your local
            shelter dogs too.
          </p>
        </div>
      </section>
    </>
  );
}
