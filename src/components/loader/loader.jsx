import { useEffect, useState } from "react";
import "../loader/loader.css";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let value = 0;
    let finishTimeout;

    const interval = setInterval(() => {
      value += 2;
      setProgress(Math.min(value, 100));

      if (value >= 100) {
        clearInterval(interval);

        finishTimeout = setTimeout(() => {
          setFinished(true);
        }, 450);
      }
    }, 25);

    return () => {
      clearInterval(interval);
      clearTimeout(finishTimeout);
    };
  }, []);

  return (
    <div className={`loader-screen ${finished ? "loader-hide" : ""}`}>
      <div className="loader-center">
        <div className="logo-animation">
          <svg
            className="logo-o"
            viewBox="0 0 130 180"
            fill="none"
            aria-label="O"
          >
            <rect
              x="24"
              y="22"
              width="82"
              height="136"
              rx="41"
              stroke="currentColor"
              strokeWidth="26"
            />
          </svg>
          <span className="logo-dot"></span>
        </div>

        <div className="loader-bottom">
          <span>CREATIVE DEVELOPER</span>
          <span>{String(progress).padStart(2, "0")}%</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}