import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Healthy Pawz: Organic Ingredients & Pet Health",
  description:
    "Why simple, organic ingredients matter for dogs, how to read a treat label, which human foods to keep away from your dog, and how treats fit a healthy diet.",
};

const lookFor = [
  "A short ingredient list you can read out loud, made of foods you recognize.",
  "Whole grains like rolled oats, real eggs, and named proteins (“chicken broth,” not “animal by-products”).",
  "The USDA Organic seal: ingredients grown without synthetic pesticides or fertilizers.",
  "A guaranteed analysis (protein, fat, fiber, moisture) printed on the bag.",
  "Where it was made, and by whom. Small, local and traceable is a good sign.",
];

const skip = [
  "Vague by-products and “meat meal” from unnamed sources.",
  "Artificial colors. Your dog doesn’t care if the bone is red.",
  "Added sugars, corn syrup and lots of salt.",
  "Chemical preservatives like BHA, BHT and ethoxyquin.",
];

const never = [
  { food: "Chocolate, coffee & caffeine", why: "Theobromine and caffeine are toxic to dogs. Darker chocolate is worse." },
  { food: "Grapes & raisins", why: "Even small amounts can cause kidney failure in some dogs." },
  { food: "Onions, garlic, leeks & chives", why: "Raw, cooked or powdered, they can damage red blood cells." },
  { food: "Xylitol", why: "A sweetener found in some peanut butters, gum and baked goods. It’s dangerous even in tiny amounts, so check the label." },
  { food: "Macadamia nuts", why: "They can cause weakness, tremors and fever." },
  { food: "Alcohol & raw yeast dough", why: "Both are toxic, and dough can expand in the stomach." },
  { food: "Cooked bones", why: "They splinter. Stick to treats made to be chewed." },
];

export default function HealthyPawz() {
  return (
    <>
      <section className="section">
        <div className="narrow">
          <h1>Healthy Pawz</h1>
          <p className="lede">
            Rod&rsquo;s Pawz began because store-bought treats made Rodney sick. Years of itchy skin and vet visits
            came down to beef by-products and additives. That&rsquo;s why we care about ingredients.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div className="panel">
            <h2>Why organic, why simple</h2>
            <p>
              Every Rod&rsquo;s Pawz recipe started from the same idea: if you can&rsquo;t pronounce it, your dog
              probably doesn&rsquo;t need it. Our treats were made with organic rolled oats, organic flours,
              cage-free eggs, dry milk and spring water. The Chicken &amp; Rice Pawz used organic free-range chicken
              broth, and nothing else came along for the ride.
            </p>
            <p>
              Fewer ingredients make it easier to spot what agrees with your dog and what doesn&rsquo;t. That matters
              a lot for dogs with allergies or sensitive skin, like Rodney.
            </p>
          </div>
          <div className="panel tilt-r">
            <h3>When you read a treat label, look for</h3>
            <ul className="paws">
              {lookFor.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h3>And think twice about</h3>
            <ul className="paws">
              {skip.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="narrow">
          <h2>Kitchen foods to keep away from your dog</h2>
          <p>
            Sharing is how we show love, but some everyday foods are genuinely dangerous for dogs. Keep these off the
            menu:
          </p>
          <div className="panel">
            <ul className="no-list">
              {never.map((n) => (
                <li key={n.food}>
                  <strong>{n.food}.</strong> {n.why}
                </li>
              ))}
            </ul>
          </div>
          <div className="note" style={{ marginTop: 20 }}>
            <p>
              <strong>If your dog eats something it shouldn&rsquo;t,</strong> call your vet right away, or the ASPCA
              Animal Poison Control Center at (888) 426-4435. Don&rsquo;t wait for symptoms.
            </p>
          </div>
          <p style={{ marginTop: 20 }}>
            A note on our own history: the original Rewards and Garlic &amp; Oat Pawz used a little organic garlic
            powder, as many dog treats did then. Today vets advise skipping garlic for dogs, so our{" "}
            <Link href="/bake-your-own">bake-at-home recipe</Link> leaves it out.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="panel tilt-l">
            <h2>Treats are treats</h2>
            <p>
              Our old labels said it best. Treats are for rewards, or just to show your dog how much you love them.
              They aren&rsquo;t a substitute for a complete, balanced diet.
            </p>
            <ul className="paws">
              <li>Keep treats to about 10% of your dog&rsquo;s daily calories.</li>
              <li>Break treats into small pieces for training. Dogs care about the &ldquo;yes!&rdquo;, not the size.</li>
              <li>Always keep fresh, clean water out.</li>
              <li>Keep up with regular vet visits, and ask your vet about any allergies or special diets.</li>
              <li>Homemade treats have no preservatives. Refrigerate them to keep them fresh.</li>
            </ul>
          </div>
          <div>
            <h2>Good for them, good for us</h2>
            <p>
              Research keeps confirming what dog people already know. Petting a dog can lower your heart rate and
              blood pressure and ease stress. Dog owners get out and walk more. Kids who grow up with pets tend to be
              more sociable and self-reliant.
            </p>
            <p>
              A dog at your side also starts conversations with strangers. And few things beat being welcomed home
              by a wagging tail after a long day.
            </p>
            <p className="hand" style={{ fontSize: "1.5rem", color: "var(--plum)" }}>
              So go ahead: an extra helping of affection is always on the menu.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
