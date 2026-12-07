import SectorPage from "@/components/sections/SectorPage";
import { solutions } from "@/lib/data/marketing";
import { constructMetadata } from "@/lib/seo";
const content = solutions.find(item => item.slug === "quotation-billing")!;
export const metadata = constructMetadata({ title: content.title + " | Ovelah", description: content.description, url: "https://ovelah.com/solutions/quotation-billing" });
export default function Page() { return <SectorPage content={content} category="solutions" />; }
