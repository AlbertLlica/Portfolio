// Server-only helpers that read public stats from the GitHub API.
// Responses are cached for a day (ISR), so the API is not hit on every visit.

export const GITHUB_USER = "AlbertLlica";
// first role: Am Digital, January 2023 (month is 1-based)
export const CAREER_START = { year: 2023, month: 1 };

const REVALIDATE = 60 * 60 * 24; // 1 day
const API = "https://api.github.com";
// Optional GITHUB_TOKEN (read-only, no scopes needed) raises the rate limit
// from 60 to 5000 requests/hour; without it the public API is used anonymously.
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-stats",
  ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
};

const getJson = async (url) => {
  const res = await fetch(url, { headers, next: { revalidate: REVALIDATE } });
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${url}`);
  return res.json();
};

// Own public repositories (forks excluded)
const countOwnRepos = async () => {
  let total = 0;
  for (let page = 1; page <= 5; page++) {
    const repos = await getJson(
      `${API}/users/${GITHUB_USER}/repos?type=owner&per_page=100&page=${page}`
    );
    total += repos.filter((repo) => !repo.fork).length;
    if (repos.length < 100) break;
  }
  return total;
};

// Public commits authored by the user (default branches of public repos)
const countPublicCommits = async () => {
  const data = await getJson(`${API}/search/commits?q=author:${GITHUB_USER}&per_page=1`);
  return data.total_count;
};

// Full years since CAREER_START, e.g. Jan 2023 -> Nov 2026 = 3.
// Compares year/month numbers directly to avoid timezone shifts of date strings.
export const yearsOfExperience = (now = new Date()) => {
  const months =
    (now.getFullYear() - CAREER_START.year) * 12 + (now.getMonth() + 1 - CAREER_START.month);
  return Math.max(Math.floor(months / 12), 0);
};

// Each value is null when GitHub can't be reached; the UI then falls back to
// the numbers stored in the locale files.
export async function getGithubStats() {
  const [repos, commits] = await Promise.allSettled([countOwnRepos(), countPublicCommits()]);
  return {
    repos: repos.status === "fulfilled" ? repos.value : null,
    commits: commits.status === "fulfilled" ? commits.value : null,
  };
}
