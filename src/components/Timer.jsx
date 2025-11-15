import { useState, useEffect, useRef } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isActive]);

  const formatTime = (totalSeconds) => {
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    const pad = (num) => String(num).padStart(2, "0");
    return `${days} : ${pad(hours)} : ${pad(minutes)} : ${pad(secs)}`;
  };

  const handleToggle = () => setIsActive(!isActive);
  const handleReset = () => {
    setIsActive(false);
    setSeconds(0);
  };

  return (
    <div
      className="border border-dark rounded-3 shadow-sm p-4 my-4 mx-auto text-center"
      style={{ maxWidth: "600px" }}
    >

      <h2 className="fw-bold text-primary mb-4">TIMER</h2>

      <div className="bg-light border rounded py-3 px-4 mb-4 mx-auto" style={{ maxWidth: "400px" }}>
        <h3 className="mb-0">{formatTime(seconds)}</h3>
      </div>

     
      <div className="d-flex justify-content-center gap-3">
        <button
          onClick={handleReset}
          className="btn btn-danger d-flex align-items-center gap-2"
        >
          <i className="bi bi-arrow-counterclockwise"></i>
          Reset
        </button>

        <button
          onClick={handleToggle}
          className={`btn ${
            isActive ? "btn-warning" : "btn-success"
          } d-flex align-items-center gap-2`}
        >
          {isActive ? (
            <>
              <i className="bi bi-pause"></i> Pause
            </>
          ) : (
            <>
              <i className="bi bi-play"></i> Run
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Timer;

