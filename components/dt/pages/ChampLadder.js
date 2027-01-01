import Head from "next/head";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import ChampLadderTable from "../Champions/ChampLadderTable";
import Mcom from "../Mcom";
import Pagnition from "../Pagnition";
import { notifyError, notifySuccess } from "../notify";
import pageStyles from "../../../styles/dt/Com.module.css";
import styles from "../../../styles/Chamions/Choose.module.css";
import {
  CHAMPIONS,
  PAGE_SIZE,
  pageCount,
  parsePage,
  splashUrl,
} from "../../../util/display";
import useLadder from "../../../util/useLadder";

function ChampLadder({ champion }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const active = parsePage(router.query.index);
  const skip = (active - 1) * PAGE_SIZE;
  const { data, total, loading, error, refresh } = useLadder(
    `/api/Champ?Cid=${champion.id}&code=0&skip=${skip}&limite=${PAGE_SIZE}`
  );

  const handleAdd = async (e) => {
    e.preventDefault();
    const summoner = name.trim();
    if (!summoner || saving) return;
    setSaving(true);
    let ok = false;
    try {
      const res = await fetch(
        `/api/Champ?name=${encodeURIComponent(summoner)}&ckey=${
          champion.id
        }&code=1`
      );
      ok = res.ok && !(await res.json()).error;
    } catch (err) {
      // reported below
    }
    setSaving(false);
    if (!ok) {
      return notifyError("Couldn't add you. Check the name or try again later.");
    }
    notifySuccess(`${summoner} updated for ${champion.name}`);
    setName("");
    refresh();
  };

  const title = `Top ${champion.name} Moroccan Players`;
  const art = splashUrl(champion.key);
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="image" content={art} />
        <meta property="og:title" content={title} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://lolma.vercel.app/" />
        <meta property="og:image" content={art} />
        <meta name="twitter:image" content={art} />
      </Head>
      <section
        className={`${pageStyles.hero} ${pageStyles.champHero}`}
        style={{ "--art": `url("${art}")` }}
      >
        <h1>{champion.name}</h1>
        <p>Morocco's top {champion.name} players by mastery points.</p>
        <form className={styles.addForm} onSubmit={handleAdd}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Summoner name"
            aria-label="Summoner name"
            autoComplete="off"
          />
          <button
            className={pageStyles.primary}
            disabled={!name.trim() || saving}
          >
            {saving ? "Saving…" : "Add or update"}
          </button>
        </form>
      </section>
      <Mcom>
        <ChampLadderTable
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
          router.push(`/?page=CL&chId=${champion.id}&index=${p}`, undefined, {
            shallow: true,
          })
        }
      />
    </>
  );
}

// Sends links without a valid champion back to the list.
function ChampLadderPage() {
  const router = useRouter();
  const champion = CHAMPIONS.find((c) => String(c.id) === router.query.chId);
  useEffect(() => {
    if (!champion) router.replace("/?page=C", undefined, { shallow: true });
  }, [champion]);
  return champion ? <ChampLadder key={champion.id} champion={champion} /> : null;
}

export default ChampLadderPage;
