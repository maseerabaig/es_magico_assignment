import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Dashboard() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const fetchProjects = async () => {
    const res = await API.get("/projects");
    setProjects(res.data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const createProject = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) return;

    await API.post("/projects", form);
    setForm({ name: "", description: "" });
    fetchProjects();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="page">
      <nav className="navbar">
        <div>
          <h2>ES Magico Workflow</h2>
          <p>Collaborative task orchestration MVP</p>
        </div>
        <button className="secondary-btn" onClick={logout}>
          Logout
        </button>
      </nav>

      <section className="hero">
        <h1>Project Dashboard</h1>
        <p>
          Manage workflow projects, create tasks, define dependencies and run
          basic execution planning.
        </p>
      </section>

      <form className="project-form" onSubmit={createProject}>
        <input
          placeholder="Project name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Short description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <button>Create Project</button>
      </form>

      <div className="grid">
        {projects.map((project) => (
          <Link to={`/projects/${project._id}`} className="card" key={project._id}>
            <h3>{project.name}</h3>
            <p>{project.description || "No description added"}</p>
            <span>Open workflow →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}