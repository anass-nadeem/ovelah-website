import SectorPage from "@/components/sections/SectorPage";
import { industries } from "@/lib/data/marketing";
import { constructMetadata } from "@/lib/seo";
const content = industries.find(item => item.slug === "engineering-maintenance")!;
export const metadata = constructMetadata({ title: content.title + " | Ovelah", description: content.description, url: "https://ovelah.com/industries/engineering-maintenance" });
export default function Page() { return <SectorPage content={content} category="industries" />; }
