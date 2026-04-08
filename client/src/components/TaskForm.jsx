import { useEffect, useState } from "react";

function TaskForm({ onAdd }) {
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("low");

    const handleSubmit = () => {
        if (!title) return;

        onAdd({ title, priority });

        setTitle("");
        setPriority("low");
    };

    return (
        <div className="d-flex gap-2 mb-3">
            <input
                className="form-control"
                placeholder="Enter task"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <select
                className="form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <button className="btn btn-primary" onClick={handleSubmit}>ADD</button>
        </div>
    );
}

export default TaskForm;