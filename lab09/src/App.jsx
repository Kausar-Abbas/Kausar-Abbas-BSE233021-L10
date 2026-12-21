import Task1 from "./components/Task1/Task1";
import Task2 from "./components/Task2/Task2";
import Task3 from "./components/Task3/Task3";
import "./App.css";

function App() {
  return (
    <main className="lab-container">

      <header className="lab-header">
        <p>Capital University of Science & Technology</p>
        <h1>Web Engineering - Lab 09</h1>
        <p>React.js I - Components, JSX, Import/Export and Props</p>
        <p>Kausar Abbas | BSE233021</p>
      </header>

      {/* TASK 1 */}

      <section className="task-section">
        <div className="task-heading">
          <span>01</span>
          <h1>Task 1: Reusable Profile Card</h1>
        </div>

        <Task1 />
      </section>

      {/* TASK 2 */}

      <section className="task-section">
        <div className="task-heading">
          <span>02</span>
          <h1>Task 2: Mini UI Component Kit</h1>
        </div>

        <Task2 />
      </section>

      {/* TASK 3 */}

      <section className="task-section">
        <div className="task-heading">
          <span>03</span>
          <h1>Task 3: Static Product Catalogue</h1>
        </div>

        <Task3 />
      </section>

    </main>
  );
}

export default App;
