import Image from "next/image";

export default function LightAndShadow() {
  return (
    <section
      id="resin-art"
      className="editorial-section light-section"
    >
      <div className="container light-editorial-grid">
        <figure className="editorial-figure">
          <div className="editorial-photo suncatcher-photo">
            <Image
              src="/images/editorial/crescent-suncatcher.jpg"
              alt="Crescent suncatcher casting colourful shadows in sunlight"
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </div>
          <figcaption>
            Crescent suncatcher
          </figcaption>
        </figure>

        <div className="light-editorial-content">
          <span className="eyebrow">
            A PLAY OF LIGHT
          </span>

          <h2>
            Catch a little
            <br />
            sunshine.
          </h2>

          <p>
            A touch of sunlight changes everything.
            Discover handcrafted pieces that come alive
            with reflections, colours and shadows.
          </p>

          <figure className="editorial-figure resin-dish">
            <div className="editorial-photo">
              <Image
                src="/images/editorial/iridescent-resin-dish.jpg"
                alt="Iridescent resin dish reflecting rainbow colours"
                fill
                sizes="(max-width: 760px) 100vw, 35vw"
              />
            </div>

            <figcaption>
              Iridescent resin art
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}