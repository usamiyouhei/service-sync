"use client";

import { useState } from "react";
import styles from "./page.module.css";
import type { CallType } from "@/types/call";

export default function Home() {
  const [call, setCall] = useState<CallType | null>(null);
  const [count, setCount] = useState<number>(0);

  const handleCall = (type: CallType) => {
    setCall(type);
    setCount((prev) => prev + 1);
  };

  const handleReset = () => {
    setCall(null);
    setCount(0);
  };

  return (
    <main className={styles.container}>
      <h1>Dessert Fire</h1>

      <p>service notification</p>

      <div className={styles.buttons}>
        <button
          className={styles.specialite}
          onClick={() => handleCall("specialite")}
        >
          NOW SPECIALITÉ
        </button>

        <button
          className={styles.dessert}
          onClick={() => handleCall("dessert")}
        >
          DESSERT FIRE
        </button>
      </div>

      <div className={styles.status}>
        <span>SELECTED CALL</span>

        <h2>
          {call === "specialite"
            ? "NOW SPECIALITE"
            : call === "dessert"
              ? "FIRE DESSERT"
              : "READY"}
        </h2>

        <button className={styles.reset} onClick={handleReset}>
          RESET
        </button>
      </div>

      <div className={styles.totalCall}>
        <p className={styles.totalCalls}>Total Calls: {count}</p>
      </div>
    </main>
  );
}
