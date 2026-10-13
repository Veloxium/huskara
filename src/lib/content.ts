import { Leaf, ShieldCheck, Zap, type LucideIcon } from "lucide-react";
import { placeholder } from "./placeholder";

/* ------------------------------------------------------------------ */
/*  All copy and placeholder data lives here, so edits are in one place */
/* ------------------------------------------------------------------ */

export const company = {
  name: "PT Huskara Agro Global",
  // ---- PLACEHOLDERS: replace with real details ----
  nib: "incoming", // Nomor Induk Berusaha (NIB) - Indonesia Business Identification Number
  address:
    "Jl. Raya Tapir, RT.001 / RW.001, Desa Tapir, Kecamatan Seteluk, Kabupaten Sumbawa Barat, Nusa Tenggara Barat (NTB), Indonesia 84454.",
  email: "huskaraglobal@gmail.com",
  phone: "+62 858-7806-8752",
  whatsapp: "6285878068752", // international format, no + or spaces
  linkedin: "incoming", // e.g. "company/huskara-agro-global"
  instagram: "https://www.instagram.com/huskara_global",
  // -------------------------------------------------
  hours: [
    { days: "Monday - Friday", time: "08:00 AM - 05:00 PM (GMT+7)" },
    {
      days: "Saturday - Sunday",
      time: "Closed (Inquiries via Email / WhatsApp open)",
    },
  ],
  footerDescription:
    "PT Huskara Agro Global is a dedicated supplier of processed rice husk and agricultural biomass, bridging Indonesia's rich agri-resources with global green industry demand.",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Excellence", href: "#excellence" },
  { label: "Gallery", href: "#gallery" },
  { label: "Product", href: "#product" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  // headline: "Pemasok Utama Sekam Padi & Biomassa Pertanian Terpercaya",
  headline: "Leading Supplier of Trusted Rice Husk & Agricultural Biomass",
  // subline:
  //   "PT Huskara Agro Global menyediakan produk sekam padi olahan berkualitas tinggi dari sentra pertanian Indonesia untuk memenuhi kebutuhan industri dan energi hijau di pasar global.",
  subline: "PT Huskara Agro Global provides high- quality processed rice husk products from Indonesia's agricultural hubs to meet the needs of industries and green energy in the global market.",
  tagline: "Illuminating Value from Agricultural Residues",
  taglineId: "Cahaya Keberlanjutan dari Hasil Bumi",
  // image: placeholder("Hero Photo Placeholder", 1000, 1200, "dark"),
  image: "/hero.webp",
};

export const about = {
  eyebrow: "About Us",
  title: "Dedicated Processed Rice Husk Supplier in Indonesia",
  description:
    "Rice husk is one of the most versatile forms of agricultural residue, serving as a vital raw material for sustainable biomass fuel, industrial applications, and eco-friendly products. At PT Huskara Agro Global, we specialize in supplying high-quality processed rice husks sourced directly from Indonesia's rich agricultural hubs, especially on the island of Sumbawa. Through dedicated processing and strict quality standards, we deliver reliable biomass solutions tailored to meet the growing demands of global industries.",
  // image: placeholder("About Photo Placeholder", 1000, 1100, "green"),
  image: "/about.webp",
  highlights: [
    { value: "Sumbawa", label: "Primary sourcing hub" },
    { value: "Processed", label: "Strict quality standards" },
    { value: "Global", label: "Industry & green energy" },
  ],
};

export type Excellence = { icon: LucideIcon; title: string; description: string };

// Content is placeholder: edit the titles and descriptions yourself.
export const excellence: { eyebrow: string; title: string; items: Excellence[] } = {
  eyebrow: "Our Excellence",
  title: "Why Partners Choose Huskara",
  items: [
    {
      icon: Leaf,
      title: "Direct Agri-Sourcing",
      description:
        "Sourced directly from local rice milling hubs in Sumbawa, Indonesia, ensuring 100% pure, natural, and fresh agricultural husk residue.",
    },
    {
      icon: ShieldCheck,
      title: "On-Site Material Control",
      description:
        "We inspect and select our raw husks directly at the origin mills to ensure dry, clean, and consistent material standards for processing.",
    },
    {
      icon: Zap,
      title: "Abundant Supply Capacity",
      description:
        "Located in one of Indonesia's prime agricultural regions, we leverage abundant local grain husks to support steady biomass supply needs.",
    },
  ],
};

export const gallery = {
  eyebrow: "Gallery",
  title: "From Field to Shipment",
  description: "A look at our sourcing, processing and handling operations.",
  // Replace `src` with real photos, e.g. "/images/gallery-1.webp"
  items: [
    { src: placeholder("Rice Field Sumbawa", 1600, 1000, "green"), alt: "Rice fields in Sumbawa", width: 1600, height: 1000, className: "col-span-2 row-span-2" },
    { src: placeholder("Harvest", 800, 800, "yellow"), alt: "Harvest", width: 800, height: 800, className: "" },
    { src: placeholder("Raw Husk", 800, 800, "dark"), alt: "Raw rice husk", width: 800, height: 800, className: "" },
    { src: placeholder("Processing Facility", 1600, 800, "green"), alt: "Processing facility", width: 1600, height: 800, className: "col-span-2" },
    { src: placeholder("Quality Check", 800, 800, "yellow"), alt: "Quality inspection", width: 800, height: 800, className: "" },
    { src: placeholder("Packing", 800, 800, "dark"), alt: "Packing", width: 800, height: 800, className: "" },
    { src: placeholder("Loading and Shipment", 1600, 800, "green"), alt: "Loading and shipment", width: 1600, height: 800, className: "col-span-2" },
  ],
};

export const product = {
  eyebrow: "Our Product",
  title: "Processed Rice Husk",
  description:
    "Clean, consistent and ready for industrial use: a renewable biomass feedstock for energy, industry and eco-friendly products.",
  // image: placeholder("Product Photo Placeholder", 1000, 800, "yellow"),
  image: "/product.webp",
  // PLACEHOLDER values: replace with your lab-tested figures.
  specs: [
    { spec: "Product", value: "Processed Rice Husk" },
    { spec: "Origin", value: "Sumbawa, Indonesia" },
    { spec: "Material Type", value: "100% Natural Rice Husk (Agri-Residue)" },
    { spec: "Color", value: "Natural Golden Brown" },
    { spec: "Moisture Content", value: "Low Moisture / Sun-Dried Standards" },
    { spec: "Purity", value: "Clean, Free from Foreign Contaminants" },
    { spec: "Supply Form", value: "Bulk / Loose or Standard Packing" },
    { spec: "Application", value: "Biomass Fuel, Boiler Energy, Industrial Raw Material" },
    { spec: "Availability", value: "Steady Supply / Direct Sourcing" },
  ],
};

export const banner = {
  title: "Your Reliable Partner for Sustainable Agricultural Biomass",
  description: "Contact Us for Inquiries & Supply Availability.",
  // Optional: set a real photo, e.g. "/images/banner.webp"
  // image: placeholder("Banner Photo Placeholder", 2000, 1200, "dark"),
  image: "/banner.webp",
};

export const leadership = {
  eyebrow: "Our Leadership",
  title: "Driven by a strong commitment to connecting Indonesia's agricultural potential with global market demand.",
  name: "Ramadhan Hidayat",
  role: "Founder & Managing Director",
  // photo: placeholder("Portrait Placeholder", 800, 1000, "green"),
  photo: "/lead.webp",
};
