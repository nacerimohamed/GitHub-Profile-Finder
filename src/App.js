import TerminalHeader from "./components/TerminalHeader";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import RepoList from "./components/RepoList";
import LoadingSkeleton from "./components/LoadingSkeleton";
import ErrorMessage from "./components/ErrorMessage";
import useGithub from "./hooks/useGithub";

export default function App() {
  const { user, repos, loading, error, searchUser } = useGithub();

  return (
    <div className="container">
      <TerminalHeader />
      <SearchBar onSearch={searchUser} />

      {loading && <LoadingSkeleton />}
      {error && <ErrorMessage message={error} />}
      {user && <ProfileCard user={user} />}
      {repos.length > 0 && <RepoList repos={repos} />}
    </div>
  );
}