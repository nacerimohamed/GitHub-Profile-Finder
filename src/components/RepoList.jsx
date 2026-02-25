export default function RepoList({ repos }) {
  return (
    <div>
      {repos.map((repo) => (
        <div key={repo.id}>
          <h4>{repo.name}</h4>
          <p>{repo.description}</p>
          ⭐ {repo.stargazers_count}
        </div>
      ))}
    </div>
  );
}