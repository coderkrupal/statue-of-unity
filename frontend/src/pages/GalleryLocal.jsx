// src/pages/GalleryLocal.jsx
import React from "react";
import "./GalleryLocal.css";

const imageFiles = [
  "statue1.jpg",
  "statue2.jpg",
  "statue3.jpg",
  "statue4.jpg",
  "dam1.jpg",
  "view1.jpg"
  // add the filenames you put into public/gallery
];

export default function GalleryLocal() {
  return (
    <div className="gl-container">
      <h2 className="gl-title">Gallery</h2>

      <div className="gl-grid">
        {imageFiles.map((name, i) => {
          const src = `/gallery/${name}`; // public folder is served at root
          return (
            <div key={i} className="gl-card">
              <img
                src={src}
                alt={name}
                className="gl-img"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/600x400?text=Image+not+found";
                }}
              />
            </div>
          );
        })}
      </div>

      <p className="gl-note">
        Tip: add/remove image filenames in <code>imageFiles</code> to control shown images.
      </p>
    </div>
  );
}
