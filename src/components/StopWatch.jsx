import { useState } from "react";

function StopWatch() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [timerId, setTimerId] = useState(null);

  function timerFunction(actionId) {
    if (actionId === "startTimer") {
      if (timerId) return; // prevent multiple intervals

      const id = setInterval(() => {
        setSeconds((prev) => {
          if (prev < 59) return prev + 1;

          setMinutes((m) => {
            if (m < 59) return m + 1;

            setHours((h) => h + 1);
            return 0;
          });

          return 0;
        });
      }, 1000);

      setTimerId(id);
    } else if (actionId === "endTimer") {
      clearInterval(timerId);
      setTimerId(null);
    } else if (actionId === "resetTimer") {
      clearInterval(timerId);
      setTimerId(null);
      setHours(0);
      setMinutes(0);
      setSeconds(0);
    }
  }

  return (
    <div className="text-center align-items-center justify-content-center bg-secondary p-3 border border-2 rounded">
      <h1>Stop Watch</h1>
      <h2>{`${hours}:${minutes}:${seconds}`}</h2>

      <button
        id="startTimer"
        onClick={(e) => timerFunction(e.target.id)}
        className="bg-success mx-2 px-2"
      >
        Start
      </button>
      <button
        id="resetTimer"
        onClick={(e) => timerFunction(e.target.id)}
        className="bg-danger mx-2 px-2"
      >
        Reset
      </button>
      <button
        id="endTimer"
        onClick={(e) => timerFunction(e.target.id)}
        className="bg-warning mx-2 px-2"
      >
        Stop
      </button>
    </div>
  );
}

export default StopWatch;
