import { Info } from "@/app/Info";
import StackClient from "./StackClient";

const Stack = () => {
  if (Info.stack.length === 0) return null;

  return <StackClient items={Info.stack} />;
};

export default Stack;
