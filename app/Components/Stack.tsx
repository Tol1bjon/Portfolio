import axios from "axios";
import StackClient from "./StackClient";

const Stack = async () => {
  let stack: string[] = [];

  try {
    const { data } = await axios.get<{ stack?: string[] }>(
      "http://localhost:3000/API/Info"
    );
    stack = data.stack ?? [];
  } catch (error) {
    console.error(error);
  }

  if (stack.length === 0) return null;

  return <StackClient items={stack} />;
};

export default Stack;
