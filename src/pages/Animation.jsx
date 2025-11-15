import React, { useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";


 import  Basketball from "../assets/download-hd-basketball-ball-png-704081694878797nkckgheyr0.png"
 import   Football from "../assets/football.jpg"
 import   VolleyBall from "../assets/volleyball.jpg"
 import   Human from "../assets/person.jpg"
 import   Cartoon from "../assets/Doraemon.png"



export default function BallAnimation() {
  const fieldWidth = 600;
  const fieldHeight = 400;
  const ballDiameter = 100;
  const maxX = fieldWidth - ballDiameter - 2;
  const maxY = fieldHeight - ballDiameter - 2;
  const tickMs = 25;

  const [selected, setSelected] = useState("None");
  const [running, setRunning] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const goRight = useRef(true);
  const goDown = useRef(true);
  const vx = useRef(5);
  const vy = useRef(5);

  const imageMap = {
    Basketball,
    Football,
    VolleyBall,
    Human,
    Cartoon,
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (running) {
        setPos((prev) => {
          let { x, y } = prev;
          if (goRight.current) {
            x += vx.current;
            if (x >= maxX) goRight.current = false;
          } else {
            x -= vx.current;
            if (x <= 0) goRight.current = true;
          }
          if (goDown.current) {
            y += vy.current;
            if (y >= maxY) goDown.current = false;
          } else {
            y -= vy.current;
            if (y <= 0) goDown.current = true;
          }
          return { x, y };
        });
      }
    }, tickMs);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100">
      <h2 className="mb-4">ANIMATION PAGE</h2>

      <div
        id="field"
        className="anim-field border border-secondary rounded position-relative"
        style={{ width: `${fieldWidth}px`, height: `${fieldHeight}px` }}
      >
        <div
          id="ball"
          className="anim-ball"
          style={{
            width: `${ballDiameter}px`,
            height: `${ballDiameter}px`,
            left: `${pos.x}px`,
            top: `${pos.y}px`,
            position: "absolute",
            backgroundImage:
              selected !== "None" ? `url(${imageMap[selected]})` : "none",
            backgroundColor: selected === "None" ? "#cccccc" : "transparent",
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: "50%",
          }}
        />
      </div>

      <div className="mt-3">
        {["None", "Basketball", "Football", "VolleyBall", "Human", "Cartoon"].map(
          (name) => (
            <button
              key={name}
              onClick={() => setSelected(name)}
              className={`btn me-2 mb-2 ${
                selected === name ? "btn-primary" : "btn-outline-primary"
              }`}
            >
              {name}
            </button>
          )
        )}

        <button
          id="run"
          onClick={() => setRunning((r) => !r)}
          className={`btn ${running ? "btn-warning" : "btn-success"}`}
        >
          {running ? (
            <>
              <i className="bi bi-pause" /> Pause
            </>
          ) : (
            <>
              <i className="bi bi-play" /> Run
            </>
          )}
        </button>
      </div>
    </div>
  );
}
