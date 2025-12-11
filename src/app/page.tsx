import Image from "next/image";
import { UserComments } from "./UI/UserComments";
import { Productivy } from "./UI/Productivy";

export default function Home() {
  return (
    <div>
      <Productivy />
      <UserComments />
    </div>
  );
}
