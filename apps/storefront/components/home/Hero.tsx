import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="editorial-hero">
      <div className="editorial-hero-copy">
        <span className="eyebrow">
          HANDCRAFTED · INSPIRED BY NATURE
        </span>

        <h1>
          Little things.
          <br />
          <em>A little magic.</em>
        </h1>

        <p>
          Handcrafted jewellery, art and keepsakes inspired
          by nature, little moments and everything beautiful
          in between.
        </p>

        <Link href="#jewellery" className="button">
          Explore our creations
          <ArrowUpRight size={18} />
        </Link>

        <span className="hero-note">
          Thoughtfully made. Beautifully unique.
        </span>
      </div>

      <div className="editorial-hero-visual">
        <Image
          src="/images/editorial/crescent-sky.jpg"
          alt="Handcrafted iridescent crescent with preserved flowers against a blue sky"
          fill
          priority
          sizes="(max-width: 760px) 100vw, 50vw"
        />

        <div className="hero-image-caption">
          A little piece of the sky.
        </div>
      </div>
    </section>
  );
}