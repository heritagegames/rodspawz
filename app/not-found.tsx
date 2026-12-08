import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section center">
      <div className="narrow">
        <img src="/images/rp-paw.png" alt="" width={246} height={214} style={{ width: 140, margin: "0 auto 20px" }} />
        <h1>Ruh-roh!</h1>
        <p className="lede">Somebody buried this page in the backyard. Let&rsquo;s sniff our way home.</p>
        <div className="actions" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn">
            Go home!
          </Link>
        </div>
      </div>
    </section>
  );
}
