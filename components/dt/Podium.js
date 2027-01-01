import React from "react";
import styles from "../../styles/dt/Com.module.css";
import {
  formatNumber,
  profileIcon,
  tierColor,
  tierLabel,
  winRate,
} from "../../util/display";

function Podium({ players }) {
  return (
    <ol className={styles.podium}>
      {players.map((p, i) => {
        const rate = winRate(p);
        return (
          <li key={p._id || p.name} style={{ "--tier": tierColor(p.tier) }}>
            <span className={styles.place}>{i + 1}</span>
            <img
              className={styles.emblem}
              src={`/tier/${p.tier || "Unranked"}.png`}
              alt=""
            />
            <div className={styles.podiumPlayer}>
              <img src={profileIcon(p.icon)} alt="" />
              <div>
                <h3>{p.name}</h3>
                <p>{tierLabel(p)}</p>
              </div>
            </div>
            <p className={styles.podiumStats}>
              <b>{formatNumber(p.lp)}</b> LP
              {rate !== null && (
                <>
                  <b>{rate}%</b> win rate
                </>
              )}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

export default Podium;
