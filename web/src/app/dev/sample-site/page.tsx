import { notFound } from "next/navigation";
import { Exporter } from "./Exporter";

// Development only: paints the hero laptop's sample café site and saves it as images in public/sample/.
// Run `npm run dev`, open /dev/sample-site and press Export after editing lib/sampleSite.ts.
export default function SampleSiteExport() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Exporter />;
}
