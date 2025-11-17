import React from "react";
import "./HomePage.css";

const posters = [
  "src/download (12).jpg",
  "https://i.imgur.com/zxgP5Ix.jpeg",
  "https://i.imgur.com/8R7t7mo.jpeg",
  "https://i.imgur.com/ZH7iLvF.jpeg",
  "https://i.imgur.com/T2uYFhK.jpeg",
  "https://i.imgur.com/r3d1C5i.jpeg",
  "https://i.imgur.com/ZfZf8q2.jpeg",
];

const Sidebar = () => (
  <div className="sidebar">
    <span className="logo">N</span>
    <div className="side-icons">
      <i className="icon">🔍</i>
      <i className="icon active">🏠</i>
      <i className="icon">📺</i>
      <i className="icon">🎬</i>
      <i className="icon">🔥</i>
      <i className="icon">➕</i>
      <i className="icon">⚙️</i>
    </div>
  </div>
);

const Hero = () => (
  <div className="hero">
    <div className="hero-content">
      <h3 className="nseries">N SERIES</h3>

      <h1 className="hero-title">MONEY <span className="red">HEIST</span></h1>
      <h3 className="hero-part">PART 4</h3>

      <div className="details">
        <span className="imdb">IMDb ⭐ 8.8/10</span>
        <span className="streams">2B+ Streams</span>
      </div>

      <div className="btns">
        <button className="btn play">▶ Play</button>
        <button className="btn trailer">Watch Trailer</button>
      </div>
    </div>
  </div>
);

const Row = ({ title }) => (
  <div className="row">
    <h2>{title}</h2>
    <div className="row-posters">
      {posters.map((p, i) => (
        <img key={i} src={p} className="poster" alt="" />
      ))}
    </div>
  </div>
);

export default function HomePage() {
  return (
    <div className="home-container">
      <Sidebar />
      <div className="content">
        <Hero />
        <Row title="New this week" />
        <Row title="Trending Now" />
      </div>
    </div>
  );
}
