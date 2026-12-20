/**
 * Sample laboratory reports shown on the site to illustrate how stones are
 * certified. These are reports for specific stones, used as examples — they
 * are not attached to any listing in `products.ts`.
 */
export interface SampleCertificate {
  image: string;
  lab: string;
  title: string;
  reportNo: string;
  summary: string;
}

export const certifyingLab = {
  name: "Gemmological Institute of Colombo",
  short: "GIC",
  url: "https://www.gicolombo.com",
};

export const sampleCertificates: SampleCertificate[] = [
  {
    image: "/certificates/gic-report-a003821.jpg",
    lab: "GIC",
    title: "Gemstone Report",
    reportNo: "A003821",
    summary: "Natural, unheated yellow sapphire · 6.09 ct oval",
  },
  {
    image: "/certificates/gic-report-a003822.jpg",
    lab: "GIC",
    title: "Gemstone Report",
    reportNo: "A003822",
    summary: "Natural, unheated yellow sapphire · 1.21 ct oval",
  },
  {
    image: "/certificates/gic-certificate-sawe0066.jpg",
    lab: "GIC",
    title: "Certificate of Gem Identification",
    reportNo: "SaWe0066",
    summary: "Natural, unheated yellow sapphire · 1.05 ct oval, full tested data",
  },
];
