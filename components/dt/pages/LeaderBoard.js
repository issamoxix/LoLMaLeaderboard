import Head from "next/head";
import { useRouter } from "next/router";
import React from "react";
import Mcom from "../Mcom";
import Pagnition from "../Pagnition";
import Table from "../Table";
import styles from "../../../styles/dt/Com.module.css";
import {
  PAGE_SIZE,
  formatNumber,
  pageCount,
  parsePage,
} from "../../../util/display";
import useLadder from "../../../util/useLadder";

function LeaderBoard() {
  const router = useRouter();
  const active = parsePage(router.query.index);
  const skip = (active - 1) * PAGE_SIZE;
  const { data, total, loading, error, refresh } = useLadder(
    `/api/hello?skip=${skip}&limit=${PAGE_SIZE}`
  );

  return (
    <>
      <Head>
        <title>Moroccan Leaderboard</title>
      </Head>
      <div className={styles.heading}>
        <h1>Leaderboard</h1>
        {total > 0 && <p>{formatNumber(total)} players</p>}
      </div>
      <Mcom>
        <Table
          data={data}
          refresh={refresh}
          firstRank={skip + 1}
          loading={loading}
          error={error}
        />
      </Mcom>
      <Pagnition
        pages={pageCount(total)}
        active={active}
        onChange={(p) =>
          router.push(`/?page=L&index=${p}`, undefined, { shallow: true })
        }
      />
    </>
  );
}

export default LeaderBoard;
