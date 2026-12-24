import axios from "axios";
import GitHubContributionsClient, {
  type ContributionDay,
} from "./GitHubContributionsClient";

type ContributionsResponse = {
  total?: {
    lastYear?: number;
  };
  contributions?: ContributionDay[];
};

const GitHubContributions = async () => {
  let contributions: ContributionDay[] = [];
  let total = 0;

  try {
    const { data } = await axios.get<ContributionsResponse>(
      "https://github-contributions-api.jogruber.de/v4/Tol1bjon?y=last"
    );
    contributions = data.contributions ?? [];
    total = data.total?.lastYear ?? 0;
  } catch (error) {
    console.error(error);
  }

  if (contributions.length === 0) return null;

  return (
    <GitHubContributionsClient
      contributions={contributions}
      total={total}
    />
  );
};

export default GitHubContributions;
