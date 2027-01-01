import React, { useState } from "react";
import styles from "../../styles/dt/Table.module.css";
import TableStatus from "./TableStatus";
import { notifyError, notifySuccess, saveSummoner } from "./notify";
import {
  formatNumber,
  profileIcon,
  tierColor,
  tierLabel,
  winRate,
} from "../../util/display";

function WinRate({ player }) {
  const rate = winRate(player);
  if (rate === null) return <span className={styles.muted}>–</span>;
  return (
    <div className={styles.winRate}>
      <b>{rate}%</b>
      <span className={styles.bar} aria-hidden="true">
        <span
          className={rate >= 50 ? styles.positive : undefined}
          style={{ width: `${rate}%` }}
        ></span>
      </span>
      <small>
        {player.W}W {player.L}L
      </small>
    </div>
  );
}

function Table({ data, refresh, firstRank = 1, loading, error }) {
  const [updating, setUpdating] = useState(null);

  const handleUpdate = async (name) => {
    setUpdating(name);
    const ok = await saveSummoner(name);
    setUpdating(null);
    if (!ok) return notifyError(`Couldn't update ${name}`);
    notifySuccess(`${name} updated`);
    refresh();
  };

  return (
    <table className={styles.Table}>
      <thead>
        <tr>
          <th className={styles.rank}>#</th>
          <th>Summoner</th>
          <th>Tier</th>
          <th className={styles.number}>LP</th>
          <th className={styles.number}>Level</th>
          <th className={styles.rateCol}>Win rate</th>
        </tr>
      </thead>
      <tbody>
        <TableStatus
          loading={loading}
          error={error}
          empty={data && data.length === 0}
          columns={6}
          emptyText="No players here yet. Register to be the first."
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
                  <button
                    className={styles.update}
                    onClick={() => handleUpdate(d.name)}
                    disabled={updating !== null}
                    aria-label={`Update ${d.name}`}
                    title="Update from Riot"
                  >
                    <i
                      className={`fa fa-refresh ${
                        updating === d.name ? "fa-spin" : ""
                      }`}
                      aria-hidden="true"
                    ></i>
                  </button>
                </div>
              </td>
              <td>
                <div
                  className={styles.tier}
                  style={{ color: tierColor(d.tier) }}
                >
                  <img src={`/tier/${d.tier || "Unranked"}.png`} alt="" />
                  <span>
                    {tierLabel(d)}
                    <small>{formatNumber(d.lp)} LP</small>
                  </span>
                </div>
              </td>
              <td className={styles.number}>{formatNumber(d.lp)}</td>
              <td className={styles.number}>{formatNumber(d.level)}</td>
              <td className={styles.rateCol}>
                <WinRate player={d} />
              </td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}

export default Table;
