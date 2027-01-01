import React from "react";
import styles from "../../../styles/dt/Table.module.css";
import TableStatus from "../TableStatus";
import { formatNumber, profileIcon } from "../../../util/display";

function ChampLadderTable({ data, refresh, firstRank = 1, loading, error }) {
  return (
    <table className={`${styles.Table} ${styles.champTable}`}>
      <thead>
        <tr>
          <th className={styles.rank}>#</th>
          <th>Summoner</th>
          <th className={styles.number}>Mastery points</th>
          <th className={styles.number}>Mastery level</th>
        </tr>
      </thead>
      <tbody>
        <TableStatus
          loading={loading}
          error={error}
          empty={data && data.length === 0}
          columns={4}
          emptyText="Nobody has registered for this champion yet. Add your name above."
          onRetry={refresh}
        />
        {!loading &&
          data &&
          data.map((d, key) => (
            <tr key={d._id || d.name}>
              <td className={styles.rank}>{firstRank + key}</td>
              <td>
                <div className={styles.player}>
                  <img src={profileIcon(d.icon)} alt="" loading="lazy" />
                  <span className={styles.name}>{d.name}</span>
                </div>
              </td>
              <td className={styles.number}>
                <b>{formatNumber(d.championPoints)}</b>
              </td>
              <td className={styles.number}>{formatNumber(d.championLevel)}</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}

export default ChampLadderTable;
