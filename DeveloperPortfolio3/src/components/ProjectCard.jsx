import { Link } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import TechBadge from "./TechBadge";

export default function ProjectCard({ project }) {
  const { favorites, toggleFavorite } = useContext(AppContext);

  const isFavorite = favorites.some((p) => p.id === project.id);

  return (
    <div className="project-card">

      {/* Title */}
      <h3>{project.name}</h3>

      {/* Tech badges */}
      <div className="tech-container">
        {project.techs?.map((tech, index) => (
          <TechBadge key={index} tech={tech} />
        ))}
      </div>

      {/* Favorite button */}
      <button
        className="fav-btn"
        onClick={() => toggleFavorite(project)}
      >
        {isFavorite ? "⭐ Favorited" : "☆ Add Favorite"}
      </button>

      {/* View details */}
      <div style={{ marginTop: "10px" }}>
        <Link to={`/projects/${project.id}`}>
          View Details
        </Link>
      </div>

    </div>
  );
}