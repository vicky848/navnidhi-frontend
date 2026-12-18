
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MdPlayCircle, MdClose } from "react-icons/md";
import "./index.css";

const galleryData = {
  sports: {
    title: "Sports & Fitness",
    media: [
      { type: "image", src: "/gallery/sports/photo1.jpg" },
      { type: "image", src: "/gallery/sports/photo2.jpg" },
      { type: "video", src: "/gallery/sports/video1.mp4" },
      { type: "image", src: "/gallery/sports/photo3.jpg" },
      { type: "image", src: "/gallery/sports/photo4.jpg" },
    ],
  },

  "art-craft": {
    title: "Art & Craft",
    media: [
      { type: "image", src: "/gallery/art-craft/photo1.jpg" },
      { type: "image", src: "/gallery/art-craft/photo2.jpg" },
      { type: "video", src: "/gallery/art-craft/video1.mp4" },
      { type: "image", src: "/gallery/art-craft/photo3.jpg" },
    ],
  },

  "dance-music": {
    title: "Dance & Music",
    media: [
      { type: "image", src: "/gallery/dance-music/photo1.jpg" },
      { type: "video", src: "/gallery/dance-music/video1.mp4" },
      { type: "image", src: "/gallery/dance-music/photo2.jpg" },
    ],
  },

  "smart-classes": {
    title: "Smart Classes",
    media: [
      { type: "image", src: "/gallery/smart-classes/photo1.jpg" },
      { type: "image", src: "/gallery/smart-classes/photo2.jpg" },
      { type: "video", src: "/gallery/smart-classes/video1.mp4" },
    ],
  },

  events: {
    title: "School Events",
    media: [
      { type: "image", src: "/gallery/events/photo1.jpg" },
      { type: "image", src: "/gallery/events/photo2.jpg" },
      { type: "video", src: "/gallery/events/video1.mp4" },
      { type: "image", src: "/gallery/events/photo3.jpg" },
    ],
  },
};

const categories = [
  { label: "Sports & Fitness", slug: "sports" },
  { label: "Art & Craft", slug: "art-craft" },
  { label: "Dance & Music", slug: "dance-music" },
  { label: "Smart Classes", slug: "smart-classes" },
  { label: "School Events", slug: "events" },
];

const StudentLifeGallery = () => {
  const { slug } = useParams();
  const [selected, setSelected] = useState(null);

  const gallery = galleryData[slug];

  if (!gallery) {
    return (
      <div className="slg-empty">
        <h2>Gallery Not Found</h2>
        <Link to="/gallery">Back to Gallery</Link>
      </div>
    );
  }

  return (
    <main className="slg-page">

      {/* GALLERY HEADER */}
      <section className="slg-hero">
        <div className="slg-container">
          <span className="slg-eyebrow">LIFE AT NAVNIDHI</span>
          <h1>{gallery.title}</h1>
          <div className="slg-line"></div>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="slg-gallery-section">
        <div className="slg-container">

          <div className="slg-categories">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/gallery/${category.slug}`}
                className={
                  slug === category.slug ? "slg-category active" : "slg-category"
                }
              >
                {category.label}
              </Link>
            ))}
          </div>

          {/* PHOTOS AND VIDEOS */}
          <div className="slg-grid">
            {gallery.media.map((item, index) => (
              <button
                type="button"
                className={`slg-item slg-item-${index % 6}`}
                key={`${item.src}-${index}`}
                onClick={() => setSelected(item)}
                aria-label={`Open ${item.type} ${index + 1}`}
              >
                {item.type === "image" ? (
                  <img src={item.src} alt={`${gallery.title} ${index + 1}`} />
                ) : (
                  <>
                    <video src={item.src} muted preload="metadata" />
                    <span className="slg-play">
                      <MdPlayCircle />
                    </span>
                  </>
                )}

                <span className="slg-item-overlay">
                  {item.type === "video" ? "Watch Video" : "View Photo"}
                </span>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* FULL SCREEN PREVIEW */}
      {selected && (
        <div className="slg-lightbox" onClick={() => setSelected(null)}>
          <button
            type="button"
            className="slg-close"
            onClick={() => setSelected(null)}
            aria-label="Close preview"
          >
            <MdClose />
          </button>

          <div
            className="slg-preview"
            onClick={(event) => event.stopPropagation()}
          >
            {selected.type === "image" ? (
              <img src={selected.src} alt="Gallery preview" />
            ) : (
              <video src={selected.src} controls autoPlay />
            )}
          </div>
        </div>
      )}

    </main>
  );
};

export default StudentLifeGallery;
