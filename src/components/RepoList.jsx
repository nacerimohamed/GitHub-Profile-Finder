import styles from "./RepoList.module.css";

export default function RepoList({ repos }) {
  return (
    <div className={styles.repoGrid}>
  {repos.map((repo) => (
    <div key={repo.id} className={styles.repoCard}>
      <h4 className={styles.repoName}>{repo.name}</h4>
      <p className={styles.repoDesc}>{repo.description}</p>
      <div className={styles.repoStats}>
        ⭐ {repo.stargazers_count} | 🍴 {repo.forks_count}
      </div>
    </div>
  ))}
</div>
  );
}