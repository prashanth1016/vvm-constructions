import { Home, Building2, Building, Zap, Paintbrush, Hammer, Ruler, Layers, Briefcase, FileCheck } from "lucide-react";
import { ReactNode } from "react";

export interface Service {
  id: string;
  title: string;
  iconName: string; // Used to look up the component dynamically or mapping
  description: string;
  features: string[];
}

export const servicesData: Service[] = [
  {
    id: "residential-construction",
    title: "Residential Construction",
    iconName: "Home",
    description: "End-to-end luxury residential construction from conceptual design to structural foundation, brickwork, and premium quality finishing.",
    features: ["Custom floor layouts", "Grade-A concrete structure", "Waterproofing guarantee", "Premium finishing material sourcing"]
  },
  {
    id: "commercial-construction",
    title: "Commercial Construction",
    iconName: "Building2",
    description: "High-performance commercial spaces, corporate complexes, and retail storefronts optimized for modern space planning, safety standards, and efficiency.",
    features: ["Structural steel columns", "Integrated HVAC planning", "Glass curtain wall systems", "Fire and safety regulations compliance"]
  },
  {
    id: "villa-construction",
    title: "Villa Construction",
    iconName: "Building",
    description: "Bespoke custom villas crafted to architectural perfection. We blend grand double-height entrance columns, luxury marble spaces, and sustainable green structures.",
    features: ["Custom swimming pool integrations", "Double-height lounges", "Imported marble laying", "Landscaped courtyard execution"]
  },
  {
    id: "turnkey-projects",
    title: "Turnkey Projects",
    iconName: "Zap",
    description: "Zero-stress construction handover. We manage everything including design, municipal approvals, materials procurement, contracting, and final site cleaning.",
    features: ["Single point of accountability", "Fixed timelines & budgets", "Transparent material schedules", "Strict weekly updates"]
  },
  {
    id: "interior-works",
    title: "Interior Works",
    iconName: "Paintbrush",
    description: "Bespoke luxury modular kitchens, structural false ceiling designs, custom wardrobes, and ambient indirect warm lighting setups.",
    features: ["3D interior visualization", "Premium wood veneer work", "Automated smart lighting", "Acoustic room paneling"]
  },
  {
    id: "renovation-restoration",
    title: "Renovation & Restoration",
    iconName: "Hammer",
    description: "Upgrading existing structures to modern premium standards. We optimize structural durability, improve space layouts, and update visual elements.",
    features: ["Structural strength testing", "Modern facade upgrades", "Re-piping and re-wiring", "Expansion planning"]
  },
  {
    id: "structural-design",
    title: "Structural Design",
    iconName: "Layers",
    description: "Precision load-bearing design, foundation planning, and seismic calculations ensuring maximum architectural safety for high-rise buildings.",
    features: ["Soil analysis validation", "Bending moment calculations", "Reinforced concrete detailing", "Earthquake resistant structures"]
  },
  {
    id: "architectural-planning",
    title: "Architectural Planning",
    iconName: "Ruler",
    description: "Combining artistic geometry, flow, and modern luxury design principles to create structures that inspire and elevate everyday living.",
    features: ["Functional space zoning", "Passive cooling structures", "Premium elevation designs", "Detailed blueprint drawings"]
  },
  {
    id: "project-management",
    title: "Project Management",
    iconName: "Briefcase",
    description: "Strict supervision, cost-engineering, material inspection, and timeline tracking to ensure projects are delivered exactly as promised.",
    features: ["Real-time timeline tracking", "Material quality testing", "Vendor negotiations", "Safety audits"]
  },
  {
    id: "civil-consultancy",
    title: "Civil Consultancy",
    iconName: "FileCheck",
    description: "Professional structural audits, construction feasibility studies, and regulatory valuation for premium Chennai properties.",
    features: ["Detailed cost estimations", "Building stability certifications", "Vastu compliance consulting", "Legal approval advisory"]
  }
];

export const iconMap: Record<string, any> = {
  Home,
  Building2,
  Building,
  Zap,
  Paintbrush,
  Hammer,
  Layers,
  Ruler,
  Briefcase,
  FileCheck
};
