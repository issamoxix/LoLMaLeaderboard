import Head from "next/head";
import { useRouter } from "next/router";
import React from "react";
import Landing from "../Landing";
import Mcom from "../Mcom";
import Podium from "../Podium";
import Table from "../Table";
import styles from "../../../styles/dt/Com.module.css";
import useLadder from "../../../util/useLadder";

function HomeComp({ onRegister }) {
  const router = useRouter();
  const { data, loading, error, refresh } = useLadder(
    "/api/hello?skip=0&limit=10"
  );
  const hasPodium = !loading && data && data.length >= 3;

  return (
    <>
      <Head>
        <title>LoLma Leaderboard</title>
      </Head>
      <Landing onRegister={onRegister} />
      <div className={styles.heading}>
        <h2>Top 10 in Solo Q</h2>
        <button
          className={styles.secondary}
          onClick={() => router.push("/?page=L", undefined, { shallow: true })}
        >
          Show all
        </button>
      </div>
      {hasPodium && <Podium players={data.slice(0, 3)} />}
      {!(hasPodium && data.length === 3) && (
        <Mcom>
          <Table
            data={hasPodium ? data.slice(3) : data}
            firstRank={hasPodium ? 4 : 1}
            refresh={refresh}
            loading={loading}
            error={error}
          />
        </Mcom>
      )}
    </>
  );
}

export default HomeComp;
