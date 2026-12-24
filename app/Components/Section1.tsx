import axios from "axios";
import Section1Client, { type InfoData } from "./Section1Client";

const Section1 = async () => {
  let info: InfoData | null = null;

  try {
    const { data } = await axios.get<InfoData>("http://localhost:3000/API/Info");
    info = data;
  } catch (error) {
    console.error(error);
  }

  if (!info) {
    return (
      <p className="text-sm text-muted">Не удалось загрузить информацию.</p>
    );
  }

  return <Section1Client info={info} />;
};

export default Section1;
