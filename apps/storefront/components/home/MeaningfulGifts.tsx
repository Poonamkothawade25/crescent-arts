import Image from "next/image";

const keepsakes = [
  {
    image: "keepsake-bottle-01.jpg",
    alt: "Miniature love message bottle with crystals and preserved leaves",
  },
  {
    image: "keepsake-bottle-02.jpg",
    alt: "Miniature love message bottle with an orange flower",
  },
  {
    image: "keepsake-bottle-03.jpg",
    alt: "Miniature love message bottle with pink flowers",
  },
];

export default function MeaningfulGifts() {
  return (
    <section
      id="gifts"
      className="editorial-section gifts-section"
    >
      <div className="container">
        <div className="editorial-heading">
          <span className="eyebrow">
            MADE FOR SOMEONE SPECIAL
          </span>

          <h2>Love, in little things.</h2>

          <p>
            Because sometimes the smallest gifts
            carry the biggest feelings.
          </p>
        </div>

        <div className="gifts-editorial-grid">
          {keepsakes.map((item, index) => (
            <figure
              className="editorial-figure"
              key={item.image}
            >
              <div className="editorial-photo">
                <Image
                  src={`/images/editorial/${item.image}`}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 760px) 33vw, 30vw"
                />
              </div>

              <figcaption>
                <span className="gift-number">
                  0{index + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="gifts-bottom-copy">
          <h3>Little messages. Lasting memories.</h3>
          <p>
            Preserved flowers, handwritten sentiments
            and tiny treasures, thoughtfully put together.
          </p>
        </div>
      </div>
    </section>
  );
}