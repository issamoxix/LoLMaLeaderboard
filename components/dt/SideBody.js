import { useRouter } from "next/router";
import React from "react";
import styles from "../../styles/dt/Home.module.css";

const LINKS = [
  ["H", "Home", "fa-home"],
  ["L", "Leaderboard", "fa-trophy"],
  ["C", "Champions", "fa-th-large"],
];

function SideBody({ page, onNavigate }) {
  const router = useRouter();
  // A champion's ladder lives under Champions
  const current = page === "CL" ? "C" : page;

  return (
    <nav className={styles.SideBody}>
      {LINKS.map(([key, label, icon]) => (
        <button
          key={key}
          className={styles.ListNav}
          aria-current={current === key ? "page" : undefined}
          onClick={() => {
            router.push(`/?page=${key}`, undefined, { shallow: true });
            onNavigate();
          }}
        >
          <i className={`fa ${icon}`} aria-hidden="true"></i>
          {label}
        </button>
      ))}
    </nav>
  );
}

export default SideBody;
