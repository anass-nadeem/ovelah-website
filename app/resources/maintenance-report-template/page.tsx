import Guide, { metadataFor } from "@/components/guides/Guide";
import { getGuide } from "@/lib/guides";
const page = getGuide("/resources/maintenance-report-template");
export const metadata = metadataFor(page);
export default function Page() {
  return <Guide page={page} />;
}
