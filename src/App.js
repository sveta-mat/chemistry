import React from "react";
import "./App.css";


const videos = [
  {
    title: "Փարավոնի օձ",
    src: "/Video/Pharaoh_s_Snake_Chemical_Experiment_Animation.mp4",
    titl1: "Ca(C₆H₁₁O₇)₂ → CaO + 11C + CO₂ + 11H₂O"
  },
  {
    title: "Քիմիական հրաբուխ",
    src: "/Video/Chemical_Volcano_Animation_Ready.mp4",
    titl1: "(NH₄)₂Cr₂O₇ → Cr₂O₃ + N₂ + 4H₂O"
  },
 
  {
    title: "Նամակ կրակով",
    src: "/Video/Chemistry_Experiment_Animation_Ready.mp4",
    titl1: "2KNO₃ → 2KNO₂ + O₂"
  },
  {
    title: "Մետաղի այրում",
    src: "/Video/Steel_Wool_Burning_Science_Animation.mp4",
    titl1: "4Fe + 3O₂ → 2Fe₂O₃"
  },
  {
    title: "Քիմիական ծիածան",
    src: "/Video/f_d_b_f_f_mp_.mp4"
    
  },
  {
    title: "Մետաղների մարտ",
    src: "/Video/A_high_quality_educational_D.mp4",
    titl1: "2Al + 3CuSO₄ → Al₂(SO₄)₃ + 3Cu",
  },
];

export default function App() {
  return (
    <div className="app">
      {/* Background */}
      <div className="bg-glow"></div>

      {/* Header */}
      <header className="header">
        <h1>⚛ Քիմիական ռեակցիաներ</h1>
        <p>հետաքրքիր գիտական փորձեր </p>
        <p>հեղինակ՝ Ս․ Մատինյան</p>
      </header>

      {/* Grid */}
      <div className="grid">
        {videos.map((v, i) => (
          <div className="card" key={i}>
            <h2>{v.title}</h2>
<h3>{v.titl1}</h3>
            <video
              className="video"
              src={v.src}
              controls
              muted
              loop
            />

            <p className="desc">
              Սեղմիր play՝ դիտելու քիմիական փորձը
            </p>
             
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="footer">
        © 2026 Քիմիա Լաբորատորիա
      </footer>
    </div>
  );
}