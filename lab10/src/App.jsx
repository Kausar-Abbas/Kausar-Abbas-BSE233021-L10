import { useState } from "react";
import Task1 from "./components/Task1/Task1";
import Task2 from "./components/Task2/Task2";
import Task3 from "./components/Task3/Task3";
import "./App.css";

function App() {
  const [activeTask, setActiveTask] = useState("task1");

  const taskContent = {
    task1: {
      number: "01",
      category: "Hooks & interaction",
      title: "Interactive Counters",
      component: <Task1 />
    },
    task2: {
      number: "02",
      category: "State & filtering",
      title: "Product Catalogue",
      component: <Task2 />
    },
    task3: {
      number: "03",
      category: "Routing & authentication",
      title: "Student Portal",
      component: <Task3 />
    }
  };

  const activeContent = taskContent[activeTask];

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="CUST Lab 10 home">
          <span className="brand-mark">C</span>
          <span>
            <strong>CUST</strong>
            <small>Web Engineering / Lab 10</small>
          </span>
        </a>

        <nav className="task-navigation" aria-label="Lab tasks" role="tablist">
          <button type="button" role="tab" aria-selected={activeTask === "task1"} className={activeTask === "task1" ? "active" : ""} onClick={() => setActiveTask("task1")}>Task 1 <span>Interactive Counters</span></button>
          <button type="button" role="tab" aria-selected={activeTask === "task2"} className={activeTask === "task2" ? "active" : ""} onClick={() => setActiveTask("task2")}>Task 2 <span>Product Catalogue</span></button>
          <button type="button" role="tab" aria-selected={activeTask === "task3"} className={activeTask === "task3" ? "active" : ""} onClick={() => setActiveTask("task3")}>Task 3 <span>Student Portal</span></button>
        </nav>

        <div className="student-summary">
          <div>
            <strong>Kausar Abbas</strong>
            <small>BSE233021</small>
          </div>
          <span className="avatar-small" aria-hidden="true">KA</span>
        </div>
      </header>

      <main className="lab-container" id="top">
        <section className="task-section" id={activeTask} role="tabpanel">
          <div className="task-heading">
            <div><span>{activeContent.number}</span><p>{activeContent.category}</p></div>
            <h1>{activeContent.title}</h1>
          </div>
          {activeContent.component}
        </section>

        <footer className="lab-footer">Web Engineering Lab 10 · Kausar Abbas · BSE233021</footer>
      </main>
    </div>
  );
}

export default App;
