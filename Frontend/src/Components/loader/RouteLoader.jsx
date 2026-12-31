import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import gdg_long from "../../assets/logos/gdg_long.png";
import "./route-loader.css";

const LOADER_DURATION_MS = 800;

export default function RouteLoader() {
  const location = useLocation();
  const routeKey = `${location.pathname}${location.search}`;

  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [cycle, setCycle] = useState(0);

  const isFirstRender = useRef(true);
  const hideTimerRef = useRef(null);
  const fadeTimerRef = useRef(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
    }

    window.clearTimeout(hideTimerRef.current);
    window.clearTimeout(fadeTimerRef.current);

    setVisible(true);
    setFading(false);
    setCycle((c) => c + 1);

    // Mandatory 1.5s fill duration, then short fade-out
    fadeTimerRef.current = window.setTimeout(() => {
      setFading(true);
    }, LOADER_DURATION_MS);

    hideTimerRef.current = window.setTimeout(() => {
      setVisible(false);
      setFading(false);
    }, LOADER_DURATION_MS + 220);

    return () => {
      window.clearTimeout(hideTimerRef.current);
      window.clearTimeout(fadeTimerRef.current);
    };
  }, [routeKey]);

  if (!visible) return null;

  return (
    <div
      className={`gdg-route-loader ${fading ? "is-fading" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="gdg-route-loader__card">
        {/* Keyed by cycle so CSS fill animation restarts cleanly on every URL change */}
        <div key={cycle} className="gdg-logo-fill">
          {/* Base authentic logo (unfilled / muted) */}
          <img
            src={gdg_long}
            alt="GDG on Campus"
            className="gdg-logo-fill__base"
          />

          {/* Authentic logo swept in with full colors */}
          <div className="gdg-logo-fill__reveal" aria-hidden="true">
            <img
              src={gdg_long}
              alt=""
              className="gdg-logo-fill__color"
            />
          </div>
        </div>

        {/* Subtle Google 4-color progress bar synced to 1.5s */}
        <div className="gdg-route-loader__track" aria-hidden="true">
          <div key={`bar-${cycle}`} className="gdg-route-loader__bar" />
        </div>
      </div>
    </div>
  );
}