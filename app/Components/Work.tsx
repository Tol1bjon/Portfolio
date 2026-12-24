import { Info } from "@/app/Info";
import WorkClient from "./WorkClient";

const Work = () => {
  if (Info.projects.length === 0) return null;

  return <WorkClient projects={Info.projects} />;
};

export default Work;
