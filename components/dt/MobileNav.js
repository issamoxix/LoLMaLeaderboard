import React from "react";
import styles from "../../styles/dt/Home.module.css";

function MobileNav({ open, onToggle, label }) {
  return (
    <header className={styles.mobileNav}>
      <img src="/logo/logo3.png" alt="" />
      <span>{label}</span>
      <button onClick={onToggle} aria-expanded={open} aria-label="Open menu">
        <i className="fa fa-bars" aria-hidden="true"></i>
      </button>
    </header>
  );
}

export default MobileNav;
