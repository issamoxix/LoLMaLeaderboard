import { useRouter } from "next/router";
import React from "react";
import styles from "../../styles/dt/Com.module.css";

function Landing({ onRegister }) {
  const router = useRouter();
  return (
    <section
      className={styles.hero}
      style={{ "--art": 'url("/images/hero.jpg")' }}
    >
      <h1>League of Legends Moroccan Leaderboard</h1>
      <p>
        See where you stand against the best Solo Q players in Morocco. Add your
        summoner name to join the ladder.
      </p>
      <div className={styles.actions}>
        <button className={styles.primary} onClick={onRegister}>
          Register
        </button>
        <button
          className={styles.secondary}
          onClick={() => router.push("/?page=L", undefined, { shallow: true })}
        >
          View leaderboard
        </button>
      </div>
    </section>
  );
}

export default Landing;
