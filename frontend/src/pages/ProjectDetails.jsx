import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";

export default function ProjectDetails() {
  const { id } = useParams();

  const [tasks, setTasks] = useState([]);
  const [plan, setPlan] = useState(null);
  const [simulation, setSimulation] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: 1,
    estimatedHours: 1,
    status: "Pending",
    dependencies: [],
    resourceTag: "",
  });

  const fetchTasks = async () => {
    const res = await API.get(`/tasks/${id}`);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, [id]);

  const createTask = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    await API.post("/tasks", {
      ...form,
      projectId: id,
    });

    setForm({
      title: "",
      description: "",
      priority: 1,
      estimatedHours: 1,
      status: "Pending",
      dependencies: [],
      resourceTag: "",
    });

    fetchTasks();
  };

  const updateStatus = async (task, status) => {
    await API.put(`/tasks/${task._id}`, {
      ...task,
      status,
    });

    fetchTasks();
  };

  const deleteTask = async (taskId) => {
    await API.delete(`/tasks/${taskId}`);
    fetchTasks();
  };

  const computeExecution = async () => {
    const res = await API.post(`/projects/${id}/compute-execution`);
    setPlan(res.data);
  };

  const runSimulation = async () => {
    const res = await API.post(`/projects/${id}/simulate`, {
      availableHours: 8,
    });
    setSimulation(res.data);
  };

  const handleDependencyChange = (taskId) => {
    if (form.dependencies.includes(taskId)) {
      setForm({
        ...form,
        dependencies: form.dependencies.filter((dep) => dep !== taskId),
      });
    } else {
      setForm({
        ...form,
        dependencies: [...form.dependencies, taskId],
      });
    }
  };

  return (
    <div className="page">
      <Link to="/dashboard" className="back-link">
        ← Back to Dashboard
      </Link>

      <section className="hero">
        <h1>Workflow Tasks</h1>
        <p>
          Create tasks, add priority, track status and define basic dependencies.
        </p>
      </section>

      <form className="task-form" onSubmit={createTask}>
        <input
          placeholder="Task title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="number"
          min="1"
          max="5"
          placeholder="Priority"
          value={form.priority}
          onChange={(e) =>
            setForm({ ...form, priority: Number(e.target.value) })
          }
        />

        <input
          type="number"
          min="1"
          placeholder="Estimated hours"
          value={form.estimatedHours}
          onChange={(e) =>
            setForm({ ...form, estimatedHours: Number(e.target.value) })
          }
        />

        <input
          placeholder="Resource tag"
          value={form.resourceTag}
          onChange={(e) => setForm({ ...form, resourceTag: e.target.value })}
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option>Pending</option>
          <option>Running</option>
          <option>Completed</option>
          <option>Failed</option>
          <option>Blocked</option>
        </select>

        <div className="dependency-box">
          <strong>Dependencies</strong>
          {tasks.length === 0 && <p>No tasks available yet.</p>}

          {tasks.map((task) => (
            <label key={task._id}>
              <input
                type="checkbox"
                checked={form.dependencies.includes(task._id)}
                onChange={() => handleDependencyChange(task._id)}
              />
              {task.title}
            </label>
          ))}
        </div>

        <button>Create Task</button>
      </form>

      <div className="actions">
        <button onClick={computeExecution}>Compute Execution Plan</button>
        <button onClick={runSimulation}>Run Daily Simulation</button>
      </div>

      <div className="table-card">
        <h2>Tasks</h2>

        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Priority</th>
              <th>Hours</th>
              <th>Status</th>
              <th>Resource</th>
              <th>Version</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task._id}>
                <td>{task.title}</td>
                <td>
                  <span className="badge">P{task.priority}</span>
                </td>
                <td>{task.estimatedHours}</td>
                <td>
                  <select
                    value={task.status}
                    onChange={(e) => updateStatus(task, e.target.value)}
                  >
                    <option>Pending</option>
                    <option>Running</option>
                    <option>Completed</option>
                    <option>Failed</option>
                    <option>Blocked</option>
                  </select>
                </td>
                <td>{task.resourceTag || "-"}</td>
                <td>v{task.versionNumber}</td>
                <td>
                  <button className="danger" onClick={() => deleteTask(task._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {plan && (
        <div className="result-card">
          <h2>Execution Plan</h2>
          <p>{plan.note}</p>
          <strong>Order:</strong>
          <ol>
            {plan.executionOrder.map((title, index) => (
              <li key={index}>{title}</li>
            ))}
          </ol>
        </div>
      )}

      {simulation && (
        <div className="result-card">
          <h2>Daily Simulation</h2>
          <p>{simulation.note}</p>
          <p>Total Priority Score: {simulation.totalPriorityScore}</p>
          <strong>Selected Tasks:</strong>
          <ol>
            {simulation.executionOrder.map((title, index) => (
              <li key={index}>{title}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}