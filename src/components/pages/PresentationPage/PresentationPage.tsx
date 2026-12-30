import { useId } from "react";
import { useLoaderData } from "react-router-dom";
import type { PresentationLoaderData } from "./presentationTypes";
import "./PresentationPage.css";

function PresentationPage() {
  const { user } = useLoaderData<PresentationLoaderData>();
  const titleId = useId();

  return (
    <section className="presentation-page" aria-labelledby={titleId}>
      <div className="presentation-hero">
        <div className="presentation-visual">
          <img
            className="presentation-image"
            src={user.avatarUrl ?? "/placeholder.png"}
            alt={user.avatarUrl ? user.username : "Avatar par défaut"}
          />
        </div>
        <div className="presentation-content">
          <div className="presentation-copy">
            <p className="presentation-overline">À propos</p>
            <h1 id={titleId} className="presentation-name">
              <span>Sari</span>
              <span className="presentation-surname">Eliott</span>
            </h1>
            <p className="presentation-tagline">Illustratrice</p>
          </div>
          <p className="presentation-bio">{user.bio ?? "Biographie à venir"}</p>
        </div>
      </div>
    </section>
  );
}

export default PresentationPage;
