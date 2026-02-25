import { useState } from "react";
import styles from "./SearchBar.module.css";

export default function SearchBar({ onSearch }) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    onSearch(username);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
  <input
  type="text"
  placeholder="Search GitHub username..."
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  className={styles.input}
/>
  <button className={styles.button}>Search</button>
</form>
  );
}