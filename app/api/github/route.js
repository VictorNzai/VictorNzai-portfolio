import { config } from '@/config';

// Visitors read this cached list instead of calling GitHub themselves, so the
// unauthenticated limit (60 requests/hour per IP) is shared by the server only,
// at most once an hour. An optional GITHUB_TOKEN (no scopes needed) raises it to 5,000/hour.
export const revalidate = 3600;

const headers = {
    Accept: 'application/vnd.github+json',
    ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
};

// Shown when GitHub can't be reached or refuses (e.g. rate limited): the card still links to the repo.
const fallbackRepo = (fullName) => ({
    id: fullName,
    name: fullName.split('/')[1],
    html_url: `https://github.com/${fullName}`,
    description: 'View this repository on GitHub',
    topics: [],
    language: null,
    stargazers_count: 0,
    forks_count: 0,
});

const fetchRepo = async (fullName) => {
    try {
        const res = await fetch(`https://api.github.com/repos/${fullName}`, { headers, next: { revalidate } });
        if (res.status === 404) return null; // deleted, renamed or made private
        if (!res.ok) return fallbackRepo(fullName);
        return await res.json();
    } catch {
        return fallbackRepo(fullName);
    }
};

export async function GET() {
    const repos = (await Promise.all(config.githubRepos.map(fetchRepo))).filter(Boolean);
    return Response.json(repos);
}
