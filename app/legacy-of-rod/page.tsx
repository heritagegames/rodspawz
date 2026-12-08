import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Legacy of Rod",
  description: "Rodney, 1988–2001. The good dog who inspired Rod's Pawz.",
};

export default function Legacy() {
  return (
    <section className="section legacy">
      <div className="narrow">
        <h1>The Legacy of Rod&rsquo;s Pawz</h1>
        <p className="legacy__dates">Rodney &middot; 1988&ndash;2001</p>

        <figure className="snapshot" style={{ margin: "28px auto 44px", maxWidth: 560 }}>
          <img
            src="/images/rodney-in-leaves.jpg"
            alt="Rodney resting in a bed of autumn leaves"
            width={392}
            height={270}
            style={{ width: "100%" }}
          />
          <figcaption>Don&rsquo;t forget the Pawz!</figcaption>
        </figure>

        <div className="panel tilt-l">
          <div className="legacy__letter">
            <p>
              My wonderful pal Rodney taught me that unconditional love was real. I gave the same back, and lots of
              special treats along the way. We were fortunate to have each other for thirteen awesome years!
            </p>
            <p>I still think of him every day, particularly as I bake a batch of treats.</p>
            <p>Do you think they have good treats in doggie heaven? I sure hope so.</p>
            <p>Love your dog every chance you get, and don&rsquo;t forget the Pawz!</p>
          </div>
          <p className="hand" style={{ fontSize: "1.4rem", color: "var(--plum-soft)", marginTop: 12 }}>
            &mdash; Nini
          </p>
        </div>

        <img
          src="/images/rp-paw.png"
          alt=""
          width={246}
          height={214}
          style={{ width: 110, margin: "48px auto 0" }}
        />
      </div>
    </section>
  );
}
