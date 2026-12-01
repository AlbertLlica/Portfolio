import Home from "@/components/Home";
import { getGithubStats, yearsOfExperience } from "@/lib/github";

// regenerate the page (and its GitHub numbers) at most once a day
export const revalidate = 86400;

export default async function Page() {
  const github = await getGithubStats();
  return <Home stats={{ years: yearsOfExperience(), ...github }} />;
}
