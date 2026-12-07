import SectorPage from "@/components/sections/SectorPage";
import { industries } from "@/lib/data/marketing";
import { constructMetadata } from "@/lib/seo";
const content = industries.find(item => item.slug === "mep-contractors")!;
export const metadata = constructMetadata({ title: content.title + " | Ovelah", description: content.description, url: "https://ovelah.com/industries/mep-contractors" });
export default function Page() { return <SectorPage content={content} category="industries" />; }
