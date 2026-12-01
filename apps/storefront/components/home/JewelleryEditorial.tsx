import Image from "next/image";

const photographs = [
  {
    src: "blue-floral-earrings.jpg",
    title: "Floral earrings",
    description: "A little colour, a little nature.",
    className: "jewellery-first",
  },
  {
    src: "botanical-statement-ring.jpg",
    title: "Botanical details",
    description: "Nature preserved in time.",
    className: "jewellery-second",
  },
  {
    src: "minimal-floral-ring.jpg",
    title: "Everyday beauty",
    description: "Small details that feel special.",
    className: "jewellery-third",
  },
];

export default function JewelleryEditorial() {
  return (
    <section
      id="jewellery"
      className="editorial-section jewellery-section"
    >
      <div className="container">
        <div className="editorial-heading">
          <span className="eyebrow">
            NATURE, MADE WEARABLE
          </span>

          <h2>Bloom in your own way.</h2>

          <p>
            Delicate flowers, intricate details and little
            pieces of nature to carry with you.
          </p>
        </div>

        <div className="jewellery-editorial-grid">
          {photographs.map((photo) => (
            <figure
              key={photo.src}
              className={`editorial-figure ${photo.className}`}
            >
              <div className="editorial-photo">
                <Image
                  src={`/images/editorial/${photo.src}`}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 760px) 100vw, 40vw"
                />
              </div>

              <figcaption>
                <h3>{photo.title}</h3>
                <p>{photo.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}