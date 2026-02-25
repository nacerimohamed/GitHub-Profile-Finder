import styles from "./LoadingSkeleton.module.css";

export default function LoadingSkeleton() {
  return (
    <div className={styles.card}>
      <div className={styles.avatar}></div>
      <div className={styles.line}></div>
      <div className={styles.lineSmall}></div>
    </div>
  );
}