import { Suspense } from "react";
import Section1 from "./Components/Section1";
import Section2 from "./Components/Section2";
import Work from "./Components/Work";
import Stack from "./Components/Stack";
import GitHubContributions from "./Components/GitHubContributions";

const Page = () => {
  return (
    <div className="space-y-16">
      <Suspense
        fallback={
          <div className="h-36 animate-pulse rounded-xl bg-border/40" />
        }
      >
        <Section1 />
      </Suspense>

      <Suspense
        fallback={
          <div className="h-48 animate-pulse rounded-xl bg-border/40" />
        }
      >
        <Section2 />
      </Suspense>

      <Suspense
        fallback={
          <div className="h-64 animate-pulse rounded-xl bg-border/40" />
        }
      >
        <Work />
      </Suspense>

      <Suspense
        fallback={
          <div className="h-64 animate-pulse rounded-xl bg-border/40" />
        }
      >
        <Stack />
      </Suspense>

      <Suspense
        fallback={
          <div className="h-44 animate-pulse rounded-xl bg-border/40" />
        }
      >
        <GitHubContributions />
      </Suspense>
    </div>
  );
};

export default Page;
