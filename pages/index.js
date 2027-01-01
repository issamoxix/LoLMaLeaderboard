import Head from "next/head";
import Router, { useRouter } from "next/router";
import nProgress from "nprogress";
import React, { useCallback, useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import Infos from "../components/dt/Infos";
import MobileNav from "../components/dt/MobileNav";
import Modal from "../components/dt/Modal";
import SideBody from "../components/dt/SideBody";
import SideFooter from "../components/dt/SideFooter";
import SideHeader from "../components/dt/SideHeader";
import ChampLadder from "../components/dt/pages/ChampLadder";
import Champions from "../components/dt/pages/Champions";
import HomeComp from "../components/dt/pages/Home";
import LeaderBoard from "../components/dt/pages/LeaderBoard";
import Loading from "../components/dt/pages/Loading";
import styles from "../styles/dt/Home.module.css";
import { MetaHeads } from "../util/meta/MetaHead";

Router.onRouteChangeStart = () => {
  nProgress.start();
};

Router.onRouteChangeComplete = () => nProgress.done();

const PAGES = {
  H: { Page: HomeComp, label: "Home" },
  L: { Page: LeaderBoard, label: "Leaderboard" },
  C: { Page: Champions, label: "Champions" },
  CL: { Page: ChampLadder, label: "Champions" },
};
const LOADING = { Page: Loading, label: "Loading…" };

function App() {
  const { query, isReady } = useRouter();
  const [registering, setRegistering] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeModal = useCallback(() => setRegistering(false), []);

  // The query string is only known in the browser
  const page = isReady ? (PAGES[query.page] ? query.page : "H") : null;
  const { Page, label } = PAGES[page] || LOADING;

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const openRegister = () => {
    setMenuOpen(false);
    setRegistering(true);
  };

  return (
    <div className={styles.container}>
      <Head>
        {MetaHeads.map((meta, i) => (
          <meta key={i} name={meta.name} content={meta.content} />
        ))}
        <meta charSet="UTF-8" />
        <link
          rel="stylesheet"
          href="https://stackpath.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css"
          integrity="sha384-wvfXpqpZZVQGK6TAh5PVlGOfQNHSoD2xbE+QkPxCAFlNEevoEH3Sl0sibVcOQVnN"
          crossOrigin="anonymous"
        />

        <link rel="icon" href="https://lolma.vercel.app/logo/logo3.png" />
        {/* nprogress files */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/nprogress/0.2.0/nprogress.min.css"
          integrity="sha512-42kB9yDlYiCEfx2xVwq0q7hT4uf26FUgSIZBK8uiaEnTdShXjwr8Ip1V4xGJMg3mHkUt9nNuTDxunHF0/EgxLQ=="
          crossOrigin="anonymous"
        />
        <script
          data-ad-client="ca-pub-7223878406940983"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
        ></script>
      </Head>
      <MobileNav
        open={menuOpen}
        onToggle={() => setMenuOpen(!menuOpen)}
        label={label}
      />
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className={styles.backdrop}
        ></div>
      )}
      <aside className={`${styles.sideBar} ${menuOpen ? styles.open : ""}`}>
        <SideHeader />
        <SideBody page={page} onNavigate={() => setMenuOpen(false)} />
        <SideFooter>
          <button onClick={openRegister} className={styles.regBtn}>
            Register
          </button>
        </SideFooter>
      </aside>
      <main className={styles.Main}>
        <Page onRegister={openRegister} />
        <Infos />
      </main>
      {registering && <Modal onClose={closeModal} />}
      <Toaster />
    </div>
  );
}

export default App;
