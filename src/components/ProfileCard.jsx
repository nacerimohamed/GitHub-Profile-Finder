export default function ProfileCard({ user }) {
  return (
    <div>
      <img src={user.avatar_url} width="120" />
      <h2>{user.name}</h2>
      <p>{user.bio}</p>
      <p>📍 {user.location}</p>
      <p>📦 Repos: {user.public_repos}</p>
      <p>👥 Followers: {user.followers}</p>
    </div>
  );
}