import { useState } from "react";

function StepCounter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div className="card">
      <h2>Part A - Step Counter</h2>

      <div className="counter-value">{count}</div>

      <label>Step Size</label>

      <input
        type="number"
        min="1"
        step="1"
        value={step}
        onChange={e =>
          setStep(Math.max(1, Math.floor(Number(e.target.value) || 1)))
        }
      />

      <div className="button-row">

        <button
          onClick={() => setCount(c => c + step)}
        >
          Increment
        </button>

        <button
          className="danger"
          disabled={count - step < 0}
          onClick={() => setCount(c => Math.max(0, c - step))}
        >
          Decrement
        </button>

        <button
          className="secondary"
          onClick={() => setCount(0)}
        >
          Reset
        </button>

      </div>
    </div>
  );
}

export default StepCounter;
