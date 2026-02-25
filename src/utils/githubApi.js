export const fetchUser = async (username) => {
  const res = await fetch(`https://api.github.com/users/${username}`);

  if (!res.ok) {
    if (res.status === 404) throw new Error("User not found");
    throw new Error("API Error");
  }

  return res.json();
};

export const fetchRepos = async (username) => {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=30&sort=updated&direction=desc`
  );

  if (!res.ok) throw new Error("Error fetching repos");

  return res.json();
};