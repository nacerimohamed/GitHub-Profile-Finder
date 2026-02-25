import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import RepoList from "./components/RepoList";
import ErrorMessage from "./components/ErrorMessage";
import useGithub from "./hooks/useGithub";

export default function App() {
  const { user, repos, loading, error, searchUser } = useGithub();

  return (
    <div>
      <h1>GitHub Profile Finder</h1>

      <SearchBar onSearch={searchUser} />

      {loading && <p>Loading...</p>}
      {error && <ErrorMessage message={error} />}
      {user && <ProfileCard user={user} />}
      {repos.length > 0 && <RepoList repos={repos} />}
    </div>
  );
}