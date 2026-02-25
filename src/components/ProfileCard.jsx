import styles from "./ProfileCard.module.css";


export default function ProfileCard({ user }) {
  return (
    <div className={styles.card}>
  <img
  src={user.avatar_url}
  alt={`${user.login} avatar`}
  className={styles.avatar}
/>
  <h2>{user.name}</h2>
  <p className={styles.bio}>{user.bio}</p>

  <div className={styles.stats}>
    <span>📦 {user.public_repos}</span>
    <span>👥 {user.followers}</span>
    <span>➡ {user.following}</span>
  </div>
</div>
  );
}