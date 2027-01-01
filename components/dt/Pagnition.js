import React from "react";
import styles from "../../styles/dt/Table.module.css";

// First page, last page, and the pages around the active one.
function visiblePages(active, pages) {
  const list = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - active) <= 1) list.push(i);
    else if (list[list.length - 1] !== "gap") list.push("gap");
  }
  return list;
}

function Pagnition({ pages, active, onChange }) {
  if (!(pages > 1)) return null;
  return (
    <nav className={styles.pag} aria-label="Pagination">
      <button
        onClick={() => onChange(active - 1)}
        disabled={active <= 1}
        aria-label="Previous page"
      >
        <i className="fa fa-angle-left" aria-hidden="true"></i>
      </button>
      {visiblePages(active, pages).map((p, i) =>
        p === "gap" ? (
          <span key={`gap-${i}`}>…</span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            aria-current={p === active ? "page" : undefined}
          >
            {p}
          </button>
        )
      )}
      <button
        onClick={() => onChange(active + 1)}
        disabled={active >= pages}
        aria-label="Next page"
      >
        <i className="fa fa-angle-right" aria-hidden="true"></i>
      </button>
    </nav>
  );
}

export default Pagnition;
