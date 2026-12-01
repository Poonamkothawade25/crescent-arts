import Image from "next/image";

export default function MiniatureArt() {
  return (
    <section
      id="miniature-art"
      className="editorial-section miniature-section"
    >
      <div className="container">
        <div className="editorial-heading">
          <span className="eyebrow">
            LITTLE WORLDS
          </span>

          <h2>
            Small canvases.
            <br />
            Endless imagination.
          </h2>

          <p>
            Hand-painted moments, made to brighten
            your favourite corners.
          </p>
        </div>

        <div className="miniature-editorial-grid">
          <figure className="editorial-figure landscape-art">
            <div className="editorial-photo">
              <Image
                src="/images/editorial/miniature-landscape.jpg"
                alt="Miniature circular painting of a sunset over a flower field"
                fill
                sizes="(max-width: 760px) 100vw, 45vw"
              />
            </div>

            <figcaption>
              <h3>Chasing sunsets</h3>
              <p>A little landscape, a lasting moment.</p>
            </figcaption>
          </figure>

          <figure className="editorial-figure moonlight-art">
            <div className="editorial-photo">
              <Image
                src="/images/editorial/moonlight-painting.jpg"
                alt="Miniature moonlight painting with pink blossoms on a wooden easel"
                fill
                sizes="(max-width: 760px) 100vw, 45vw"
              />
            </div>

            <figcaption>
              <h3>Under the moonlight</h3>
              <p>A little escape into a dreamy night.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}