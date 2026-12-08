import type { Metadata } from "next";
import Link from "next/link";
import { press } from "@/content/press";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How a black Lab mix named Rodney inspired Rod's Pawz, a family business baking homemade organic dog treats in Newmarket, NH from 2003.",
};

export default function OurStory() {
  return (
    <>
      <section className="section">
        <div className="narrow">
          <h1>Our Story</h1>
          <p className="lede">It all started back in 1988, on the way home from a weekend in York Beach, Maine.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split split--wide">
          <div className="panel">
            <h2>A big-pawed pup named Moses</h2>
            <p>
              On Long Sands Beach, Nini stumbled across a huge-pawed, twelve-week-old Black Labrador and Rottweiler
              mix. His name at the time was Moses, for the white marking on his chest shaped like a cross. Maybe his
              first family already knew he had angelic qualities.
            </p>
            <p>
              It didn&rsquo;t take long to fall madly in love with that beautiful black beast nipping at her toes
              along the shoreline. Within minutes she was hooked, for life. Before long he was riding home in her
              arms like a baby.
            </p>
            <p>
              He just didn&rsquo;t look like a Moses. He looked like a <strong>Rodney</strong>, and he became
              Rodney Matthew, after a favorite uncle. So began thirteen years of unconditional love. &ldquo;Even
              then I knew I would never have another dog like my Rodney.&rdquo;
            </p>
          </div>
          <figure className="snapshot" style={{ margin: 0 }}>
            <img src="/images/rodney-beach.jpg" alt="Rodney walking along a wet sandy beach" width={900} height={1324} />
            <figcaption>Rodney on the beach</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="narrow">
          <div className="panel tilt-r">
            <h2>A gentleman and everyone&rsquo;s buddy</h2>
            <p>
              Rodney volunteered as a bocce ball coach, cheering on both teams by running up and down the field after
              every throw. He listened politely to guests talk about everything from property values to chocolate
              chip cookies, and he opened presents like a kid getting a first gold star.
            </p>
            <p>
              He also had a chronic skin problem. After years of vet visits, the culprit turned out to be the beef
              by-products and additives in store-bought treats. That stuck with Nini.
            </p>
            <p>
              We lost Rodney on October 10, 2001. He died in Nini&rsquo;s arms at the ripe old age of thirteen.
              Although he isn&rsquo;t with us physically, his spirit has never left us.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="narrow">
          <h2>From the kitchen in Newmarket</h2>
          <p>
            In 2003, Nini&rsquo;s mom came home from a craft fair with an idea: why not make dog biscuits? Nini was
            home raising two little girls, Erin and Kelly. She spent her days with them and her nights researching.
            Could a simple, additive-free recipe be the answer to what Rodney went through?
          </p>
          <p>
            So she tied on an apron and started experimenting with organic rolled oats, organic flours, cage-free eggs
            and dry milk. Neighborhood noses started twitching. Bella and Addy, two chocolate Labs, and Bridgette and
            Oliver, a pair of pugs, lined up outside as volunteer taste testers. Spencer, the family&rsquo;s young
            black Lab, insisted on first dibs.
          </p>
          <p>
            In August 2003, <strong>Rod&rsquo;s Pawz</strong> opened as a husband-and-wife, family-affair business.
            Nini&rsquo;s sister designed the paw-print logo, and friend Glenn Reid drew the illustrations. Mike built
            the website (his title was CTO <em>and</em> CFO). The girls helped roll out the doggie dough. &ldquo;I
            call Rodney my Director of Inspiration,&rdquo; Nini says. Having fun was the mantra.
          </p>
          <p>
            Rod&rsquo;s Pawz treats were sold through the SPCA in Stratham, with part of the proceeds going back to
            help homeless pets. They also turned up at Valerio&rsquo;s Kitchen, local stores and plenty of school
            fundraisers. His gentle spirit was sewn into every bandana and baked into every treat.
          </p>
          <div className="actions">
            <Link href="/legacy-of-rod" className="btn">
              The Legacy of Rod
            </Link>
            <Link href="/what-we-made" className="btn btn--light">
              What we made
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="press">
        <div className="wrap">
          <h2 className="center">RP in the press</h2>
          <ul className="press">
            {press.map((p) => (
              <li key={p.outlet + p.when}>
                <strong>{p.outlet}</strong>
                <span>{p.note}</span>
                <em>{p.when}</em>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
