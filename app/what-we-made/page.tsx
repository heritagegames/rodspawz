import type { Metadata } from "next";
import Link from "next/link";
import { made } from "@/content/gallery";

export const metadata: Metadata = {
  title: "What We Made",
  description:
    "A look back at the Rod's Pawz line, 2003–2008: Bag of Pawz organic dog treats, Rod's Rewards, Make Your Own Pawz Mix, gift baskets, bandanas and more.",
};

export default function WhatWeMade() {
  return (
    <>
      <section className="section">
        <div className="narrow">
          <h1>What We Made</h1>
          <p className="lede">
            From 2003, Rod&rsquo;s Pawz baked homemade organic dog treats &amp; fun stuff in Newmarket, NH. The
            shop is closed and nothing here is for sale. It&rsquo;s a scrapbook of the things that carried
            Rodney&rsquo;s spirit to a lot of happy dogs.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap gallery">
          {made.map((m) => (
            <article key={m.name} className="made">
              {m.image ? (
                <img
                  className={`made__img${m.image.includes("bandana") || m.image.includes("label") ? " made__img--contain" : ""}`}
                  src={`/images/${m.image}`}
                  alt={m.imageAlt ?? m.name}
                  loading="lazy"
                />
              ) : (
                <div className="made__ph" aria-hidden>
                  <img src="/images/rp-paw.png" alt="" />
                </div>
              )}
              <div className="made__body">
                <h3>{m.name}</h3>
                <p>{m.blurb}</p>
                {m.details ? (
                  <ul className="paws">
                    {m.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <figure className="snapshot" style={{ margin: 0 }}>
            <img src="/images/ad-2008.jpg" alt="Rod's Pawz 2008 print advertisement with the RP paw logo and a bag of treats" width={881} height={450} />
            <figcaption>Our 2008 ad: &ldquo;Inspired by Unconditional Love&rdquo;</figcaption>
          </figure>
          <div>
            <h2>Miss the treats?</h2>
            <p>
              You can still make them. The Make Your Own Pawz idea lives on as a free recipe, with the same simple
              organic ingredients.
            </p>
            <Link href="/bake-your-own" className="btn">
              Get the recipe
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
