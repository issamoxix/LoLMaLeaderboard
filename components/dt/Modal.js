import React, { useEffect, useState } from "react";
import styles from "../../styles/dt/Modal.module.css";
import * as gtag from "../../lib/gtag";
import { notifyError, notifySuccess, saveSummoner } from "./notify";

function Modal({ onClose }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleAdd = async (e) => {
    e.preventDefault();
    const name = input.trim();
    if (!name || loading) return;
    if (window.gtag) gtag.event({ action: "Register", value: name });
    setLoading(true);
    const ok = await saveSummoner(name);
    setLoading(false);
    if (!ok) {
      return notifyError("Couldn't add you. Check the name or try again later.");
    }
    notifySuccess(`${name} is on the leaderboard`);
    onClose();
  };

  return (
    <div className={styles.Wrapper} onClick={onClose}>
      <div
        className={styles.Modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.close} onClick={onClose} aria-label="Close">
          <i className="fa fa-times" aria-hidden="true"></i>
        </button>
        <h2 id="register-title">Register</h2>
        <p>Already on the ladder? Registering again updates your rank.</p>
        <form onSubmit={handleAdd}>
          <label htmlFor="summoner">Summoner name</label>
          <input
            id="summoner"
            type="text"
            autoFocus
            autoComplete="off"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button disabled={!input.trim() || loading}>
            {loading ? "Adding…" : "Add me"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Modal;
