import axios from "axios";
import type { ProjectItem } from "@/app/Info";
import WorkClient from "./WorkClient";

const Work = async () => {
  let projects: ProjectItem[] = [];

  try {
    const { data } = await axios.get<{ projects?: ProjectItem[] }>(
      "http://localhost:3000/API/Info"
    );
    projects = data.projects ?? [];
  } catch (error) {
    console.error(error);
  }

  if (projects.length === 0) return null;

  return <WorkClient projects={projects} />;
};

export default Work;
