import { Info } from "@/app/Info";
import Section2Client from "./Section2Client";

const Section2 = () => {
  if (Info.experience.length === 0) return null;

  return <Section2Client items={Info.experience} />;
};

export default Section2;
