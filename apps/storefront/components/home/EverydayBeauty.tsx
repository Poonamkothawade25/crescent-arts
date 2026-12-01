import Image from "next/image";

export default function EverydayBeauty() {
  return (
    <section
      id="everyday-beauty"
      className="editorial-section everyday-section"
    >
      <div className="container">
        <div className="editorial-heading">
          <span className="eyebrow">
            THE ART OF EVERYDAY LIVING
          </span>

          <h2>Beauty in the everyday.</h2>
        </div>

        <div className="everyday-editorial-grid">
          <figure className="editorial-figure">
            <div className="editorial-photo bookmark-photo">
              <Image
                src="/images/editorial/botanical-bookmarks.jpg"
                alt="Pressed flower resin bookmarks styled with books and green leaves"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>

            <figcaption>
              <span className="eyebrow">
                FOR THE BOOK LOVERS
              </span>
              <h3>Between the pages.</h3>
              <p>
                A little piece of nature to accompany
                every story.
              </p>
            </figcaption>
          </figure>

          <figure className="editorial-figure everyday-ring">
            <div className="editorial-photo">
              <Image
                src="/images/editorial/purple-floral-ring.jpg"
                alt="Purple floral ring styled on white fabric with dried flowers"
                fill
                sizes="(max-width: 760px) 100vw, 35vw"
              />
            </div>

            <figcaption>
              <span className="eyebrow">
                FOR THE LITTLE MOMENTS
              </span>
              <h3>It's all in the details.</h3>
              <p>
                Delicate pieces that make an ordinary
                day feel a little more special.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}