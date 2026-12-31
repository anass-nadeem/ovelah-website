import Guide, { metadataFor } from "@/components/guides/Guide";
import { getGuide } from "@/lib/guides";
const page = getGuide("/solutions/mobile-job-sheets");
export const metadata = metadataFor(page);
export default function Page() {
  return <Guide page={page} />;
}
