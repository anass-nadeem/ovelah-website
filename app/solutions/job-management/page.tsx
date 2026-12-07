import SectorPage from "@/components/sections/SectorPage";
import { solutions } from "@/lib/data/marketing";
import { constructMetadata } from "@/lib/seo";
const content = solutions.find(item => item.slug === "job-management")!;
export const metadata = constructMetadata({ title: content.title + " | Ovelah", description: content.description, url: "https://ovelah.com/solutions/job-management" });
export default function Page() { return <SectorPage content={content} category="solutions" />; }
