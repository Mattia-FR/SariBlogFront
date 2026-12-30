import { useId } from "react";
import { Link } from "react-router-dom";
import type { Image } from "../../types/image";
import "./Hero.css";

function Hero({ image }: { image: Image | null }) {
  const titleId = useId();

  return (
    <section className="hero-section" aria-labelledby={titleId}>
      <div className="hero-content">
        <div className="hero-copy">
          <p className="hero-overline">Bienvenue sur mon site</p>
          <h1 id={titleId} className="hero-artist-name">
            <span>Sari</span>
            <span className="hero-artist-surname">Eliott</span>
          </h1>
          <p className="hero-artist-tagline">Illustratrice</p>
        </div>
        <div className="hero-cta-group">
          <Link to="/gallery" className="hero-link">
            Voir la galerie
          </Link>
          <Link to="/blog" className="hero-link hero-link-secondary">
            Lire le blog
          </Link>
        </div>
      </div>

      <div className="hero-visual">
        {/* TEMP: image hero forcée — retirer pour revenir à image.imageUrl */}
        <img
          className="hero-image"
          src="http://localhost:4242/uploads/images/creatures-hybrides.jpg"
          alt={image?.alt_descr || image?.title || "Forêt enchantée"}
          fetchPriority="high"
        />
      </div>
    </section>
  );
}

export default Hero;
