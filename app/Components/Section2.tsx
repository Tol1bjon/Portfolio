import axios from "axios";
import type { ExperienceItem } from "@/app/Info";
import Section2Client from "./Section2Client";

const Section2 = async () => {
  let experience: ExperienceItem[] = [];

  try {
    const { data } = await axios.get<{ experience?: ExperienceItem[] }>(
      "http://localhost:3000/API/Info"
    );
    experience = data.experience ?? [];
  } catch (error) {
    console.error(error);
  }

  if (experience.length === 0) return null;

  return <Section2Client items={experience} />;
};

export default Section2;
