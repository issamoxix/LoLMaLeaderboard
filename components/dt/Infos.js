import React from "react";
import styles from "../../styles/dt/Home.module.css";

const SOCIALS = [
  ["GitHub", "fa-github", "https://github.com/issamoxix/LoLMaLeaderboard"],
  ["Facebook", "fa-facebook", "https://web.facebook.com/issam.haidaoui/"],
  ["Twitter", "fa-twitter", "https://twitter.com/issamoxix"],
];

function Infos() {
  return (
    <footer className={styles.infos}>
      <div>
        <h2>LoLMaLeaderboard v0.0.2</h2>
        <p>
          I'm still making this website better. If you find any problems or have
          suggestions, let me know on my socials or add me on Discord at
          @shodowinthemini. If you want to help, check out the GitHub repo!
        </p>
      </div>
      <div className={styles.Socials}>
        {SOCIALS.map(([name, icon, href]) => (
          <a key={name} href={href} aria-label={name}>
            <i className={`fa ${icon}`} aria-hidden="true"></i>
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Infos;
