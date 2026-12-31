import Guide, { metadataFor } from "@/components/guides/Guide";
import { getGuide } from "@/lib/guides";
const page = getGuide("/alternatives/servicem8");
export const metadata = metadataFor(page);
export default function Page() {
  return <Guide page={page} />;
}
