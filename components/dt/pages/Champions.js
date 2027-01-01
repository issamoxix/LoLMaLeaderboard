import Head from "next/head";
import React, { useState } from "react";
import SquareImg from "../Champions/SquareImg";
import pageStyles from "../../../styles/dt/Com.module.css";
import styles from "../../../styles/Chamions/Choose.module.css";
import { CHAMPIONS } from "../../../util/display";

// So "kaisa" finds "Kai Sa"
const normalize = (s) => s.toLowerCase().replace(/[^a-z]/g, "");

function Champions() {
  const [query, setQuery] = useState("");
  const results = CHAMPIONS.filter((c) =>
    normalize(c.name).includes(normalize(query))
  );

  return (
    <>
      <Head>
        <title>Champions</title>
      </Head>
      <div className={pageStyles.heading}>
        <h1>Champions</h1>
        <div className={styles.search}>
          <i className="fa fa-search" aria-hidden="true"></i>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search champions"
            aria-label="Search champions"
          />
        </div>
      </div>
      {results.length > 0 ? (
        <div className={styles.grid}>
          {results.map((c) => (
            <SquareImg key={c.id} {...c} />
          ))}
        </div>
      ) : (
        <p className={styles.noResults}>No champion matches "{query}".</p>
      )}
    </>
  );
}

export default Champions;
