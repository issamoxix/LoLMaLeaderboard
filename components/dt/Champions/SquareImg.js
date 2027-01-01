import { useRouter } from "next/router";
import React from "react";
import styles from "../../../styles/Chamions/Choose.module.css";

function SquareImg({ name, id, image }) {
  const router = useRouter();
  return (
    <button
      className={styles.champion}
      onClick={() =>
        router.push(`/?page=CL&chId=${id}`, undefined, { shallow: true })
      }
    >
      <img src={image} alt="" loading="lazy" />
      <span>{name}</span>
    </button>
  );
}

export default SquareImg;
