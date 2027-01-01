import React from "react";
import styles from "../../../styles/dt/Home.module.css";

function Loading() {
  return (
    <div className={styles.LoadingContainer} role="status">
      <i className="fa fa-circle-o-notch fa-spin" aria-hidden="true"></i>
      <span>Loading…</span>
    </div>
  );
}

export default Loading;
