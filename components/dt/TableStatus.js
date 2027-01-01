import React from "react";
import styles from "../../styles/dt/Table.module.css";

// Skeleton rows, error and empty states shared by both ladders.
function TableStatus({ loading, error, empty, columns, emptyText, onRetry }) {
  if (loading) {
    return Array.from({ length: 10 }, (_, i) => (
      <tr key={i} className={styles.skeleton} aria-hidden="true">
        <td colSpan={columns}>
          <div></div>
        </td>
      </tr>
    ));
  }
  if (!error && !empty) return null;
  return (
    <tr>
      <td colSpan={columns} className={styles.status}>
        <p>{error ? "We couldn't load the ladder." : emptyText}</p>
        {error && <button onClick={onRetry}>Try again</button>}
      </td>
    </tr>
  );
}

export default TableStatus;
