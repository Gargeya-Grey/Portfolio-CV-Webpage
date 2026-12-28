import { Download } from "lucide-react";
import { SITE } from "@/lib/site";

/** The ready-made file, not the print dialog: the same PDF from every browser and phone. scripts/pdf.py makes it. */
export default function PdfLink() {
  return (
    <a href={SITE.pdf} download className="pdf-link">
      <Download size={16} aria-hidden="true" />
      Download PDF
    </a>
  );
}
