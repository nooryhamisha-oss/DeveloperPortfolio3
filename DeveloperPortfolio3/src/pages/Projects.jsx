import { useState } from "react";
import { Link } from "react-router-dom";

const projectsData = [
  { id: 1, name: "Portfolio", tech: "React" },
  { id: 2, name: "Blog App", tech: "JS" },
  { id: 3, name: "E-commerce", tech: "React" },
];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? projectsData
      : projectsData.filter((p) => p.tech === filter);

  return (
    <div>
      <h1>Projects</h1>

      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("React")}>React</button>
      <button onClick={() => setFilter("JS")}>JS</button>

      {filtered.map((p) => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.tech}</p>
          <Link to={`/projects/${p.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}