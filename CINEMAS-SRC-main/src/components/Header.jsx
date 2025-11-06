import React from "react";
import "./Header.css";

export default function Header({ theme }) {
  return (
    <section className={`header ${theme}`}>
      <div className="video-container">
        <video
          key={theme}
          className="header-video"
          autoPlay
          loop
          muted
          playsInline
        >
          {/**
           * User-provided light theme video (place file at: public/videos/download.mp4)
           * Served at runtime as /videos/download.mp4
           */}
          {theme === "light" && (
            <source src={"/videos/download.mp4"} type="video/mp4" />
          )}
          {/**
           * Preferred 3D hero video sources (place files in Vite public directory):
           *   public/videos/hero_3d_dark.mp4
           *   public/videos/hero_3d_light.mp4
           * These will be available at runtime as /videos/hero_3d_*.mp4
           * If unavailable, the browser will fall back to the standard video source below.
           */}
          <source
            src={
              theme === "dark"
                ? "/videos/hero_3d_dark.mp4"
                : "/videos/hero_3d_light.mp4"
            }
            type="video/mp4"
          />
          {/**
           * User-provided 3D video (copy the file into: public/videos/4788-180289892_small.mp4)
           * It will be served at /videos/4788-180289892_small.mp4
           */}
          <source
            src={"/videos/4788-180289892_small.mp4"}
            type="video/mp4"
          />
          <source
            src={
              theme === "dark"
                ? "./assets/hero_dark_video.mp4"
                : "./assets/hero_light_video.mp4"
            }
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}


