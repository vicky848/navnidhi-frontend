
import React, { useEffect, useState } from "react";
import "./index.css";

const galleryImages = [
  {
    id: 1,
    title: "Classroom Activities",
    category: "Classroom",
    img: "/image/class-room-activities.jpg",
    description: "Learning through interactive classroom activities.",
  },
  {
    id: 2,
    title: "Therapy Sessions",
    category: "Therapy",
    img: "/image/therapy-1.jpeg",
    description: "Supporting every child's individual development.",
  },
  {
    id: 3,
    title: "Art & Craft",
    category: "Activities",
    img: "/image/art.jpg",
    description: "Encouraging creativity and self-expression.",
  },
  {
    id: 4,
    title: "Annual Day Celebration",
    category: "Events",
    img: "/image/annual.jpg",
    description: "Celebrating achievements and special moments.",
  },
  {
    id: 5,
    title: "Sports Activities",
    category: "Sports",
    img: "/image/sports.jpg",
    description: "Building confidence through fun and sports.",
  },
  {
    id: 6,
    title: "Skill Development",
    category: "Activities",
    img: "/image/n13.jpeg",
    description: "Developing essential everyday life skills.",
  },
];

const categories = [
  "All",
  "Classroom",
  "Therapy",
  "Activities",
  "Events",
  "Sports",
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeCategory
        );

  const closeLightbox = () => setSelectedImage(null);

  const showNext = () => {
    const index = filteredImages.findIndex(
      (item) => item.id === selectedImage.id
    );
    setSelectedImage(
      filteredImages[(index + 1) % filteredImages.length]
    );
  };

  const showPrevious = () => {
    const index = filteredImages.findIndex(
      (item) => item.id === selectedImage.id
    );
    setSelectedImage(
      filteredImages[
        (index - 1 + filteredImages.length) %
          filteredImages.length
      ]
    );
  };

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
     // eslint-disable-next-line 
  }, [selectedImage, filteredImages]);

  return (
    <section className="school-gallery">
      <div className="container">

        <div className="gallery-heading text-center">
          <span className="gallery-eyebrow">
            OUR MEMORIES & MOMENTS
          </span>

          <h2>
            Life at <span>Navnidhi</span>
          </h2>

          <p>
            Every moment tells a story of learning, growth,
            happiness and togetherness.
          </p>
        </div>

        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`gallery-filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

            <div className="gallery-grid">
  {filteredImages.map((item, index) => (
    <button
      type="button"
      className="gallery-card"
      key={item.id}
      onClick={() => setSelectedImage(item)}
      aria-label={`View ${item.title}`}
      style={{ "--card-index": index }}
    >
      {item.type === "video" ? (
        <video
          src={item.img}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <img
          src={item.img}
          alt={item.title}
          loading="lazy"
        />
      )}

      <div className="gallery-card-overlay">
        <span className="gallery-category">
          {item.category}
        </span>

        <h3>{item.title}</h3>

        <span className="gallery-view">
          <span aria-hidden="true">
            {item.type === "video" ? "▶" : "↗"}
          </span>
          {item.type === "video" ? "Watch Video" : "View Photo"}
        </span>
      </div>
    </button>
  ))}
</div>

        {filteredImages.length === 0 && (
          <p className="text-center mt-5">
            No images available in this category.
          </p>
        )}

        <div className="gallery-footer text-center">
          <p>
            Every child is special. Every moment is precious.
          </p>
        </div>

      </div>

      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close image"
          >
            &times;
          </button>

          <button
            className="lightbox-nav previous"
            onClick={(e) => {
              e.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
          >
            &#10094;
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.img}
              alt={selectedImage.title}
            />

            <div className="lightbox-caption">
              <span>{selectedImage.category}</span>
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>

          <button
            className="lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
          >
            &#10095;
          </button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
