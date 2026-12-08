import Link from "next/link";
import { site } from "@/content/site";

const paths = [
  {
    href: "/our-story",
    icon: "🐾",
    title: "Our Story",
    text: "A twelve-week-old pup on Long Sands Beach, a kitchen in Newmarket, and a family business baked with love.",
  },
  {
    href: "/healthy-pawz",
    icon: "🌾",
    title: "Healthy Pawz",
    text: "Why simple, organic ingredients matter, how to read a treat label, and the foods dogs should never have.",
  },
  {
    href: "/bake-your-own",
    icon: "🦴",
    title: "Bake Your Own",
    text: "Our make-your-own Pawz spirit, as a free recipe. Grab a bone-shaped cutter and the kids.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <p className="hero__kicker">Newmarket, NH &middot; since {site.founded}</p>
            <h1>Inspired by unconditional love.</h1>
            <p className="lede">
              Rod&rsquo;s Pawz started with one very good dog and a batch of homemade organic treats. Today it&rsquo;s
              a little corner of the web for loving your dog, feeding them well, and having fun together.
            </p>
            <div className="actions">
              <Link href="/our-story" className="btn">
                Read our story
              </Link>
              <Link href="/bake-your-own" className="btn btn--light">
                Bake some Pawz
              </Link>
            </div>
          </div>
          <figure className="snapshot" style={{ margin: 0 }}>
            <img
              src="/images/rodney-in-leaves.jpg"
              alt="Rodney, a black Lab and Rottweiler mix with a red collar, resting in autumn leaves"
              width={392}
              height={270}
              style={{ width: "100%" }}
            />
            <figcaption>Rodney, our Director of Inspiration</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap cards">
          {paths.map((p) => (
            <Link key={p.href} href={p.href} className="card">
              <span className="card__icon" aria-hidden>
                {p.icon}
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <span className="card__go">Come on in &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--wide">
          <div className="panel tilt-l">
            <blockquote className="quote">
              &ldquo;My wonderful pal Rodney taught me that unconditional love was real.&rdquo;
              <cite>&mdash; Nini, founder of Rod&rsquo;s Pawz</cite>
            </blockquote>
            <p style={{ marginTop: 18 }}>
              <Link href="/legacy-of-rod">Read the Legacy of Rod &rarr;</Link>
            </p>
          </div>
          <div className="center">
            <img src="/images/rp-paw.png" alt="The Rod's Pawz RP paw print" width={246} height={214} style={{ margin: "0 auto", width: 220 }} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <figure className="snapshot snapshot--l" style={{ margin: 0 }}>
            <img
              src="/images/bag-of-pawz.jpg"
              alt="A bag of Rod's Pawz homemade organic dog treats with the RP paw label"
              width={988}
              height={1012}
            />
            <figcaption>The original Bag of Pawz</figcaption>
          </figure>
          <div>
            <h2>What we made</h2>
            <p>
              From 2003, Nini baked organic treats in small batches. They went into burlap bags, gift baskets and
              school fundraisers, and onto shelves from the SPCA in Stratham to Valerio&rsquo;s Kitchen. The shop is
              closed now, but we kept the photos.
            </p>
            <Link href="/what-we-made" className="btn">
              See the collection
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
