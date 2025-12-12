import { FeaturesSection } from "./UI/FeaturesSection";
import { Productivity } from "./UI/Productivy";
import { Sections } from "./UI/Sections";
import { UserComments } from "./UI/UserComments";

export default function Home() {
  return (
    <div className="bg-[#ecfeff]">
      <Productivity />
      <UserComments />
      <FeaturesSection/>
      <Sections/>
    </div>
  );
}
