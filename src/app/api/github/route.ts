import { NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolio";

export const revalidate = 3600; // Cache for 1 hour

export async function GET() {
  const username = portfolioData.personal.github;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers: { "User-Agent": "portfolio-app" },
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100`, {
        headers: { "User-Agent": "portfolio-app" },
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok) {
      throw new Error(`GitHub API returned ${userRes.status}`);
    }

    const user = await userRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];

    const totalStars = Array.isArray(repos)
      ? repos.reduce((sum: number, repo: { stargazers_count: number }) => sum + (repo.stargazers_count || 0), 0)
      : 0;

    return NextResponse.json({
      publicRepos: user.public_repos || 0,
      followers: user.followers || 0,
      following: user.following || 0,
      stars: totalStars,
      bio: user.bio || "",
      location: user.location || "",
    });
  } catch (error) {
    console.error("GitHub API error:", error);
    return NextResponse.json(
      { publicRepos: 0, followers: 0, following: 0, stars: 0 },
      { status: 200 }
    );
  }
}
