export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
  stats: { label: string; value: string }[];
  status: "Completed" | "Ongoing";
}

export const projectsData: Project[] = [
  {
    id: "luxe-villa-madipakkam",
    title: "The Golden Crest Villas",
    category: "Luxury Houses",
    location: "Madipakkam, Chennai",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    description: "A premium private villa residential project designed with modern architectural lines, premium marble styling, integrated automated lighting, and bespoke structural cantilevered balconies.",
    stats: [
      { label: "Built-up Area", value: "4,200 Sq.Ft." },
      { label: "Project Value", value: "₹2.8 Crore" },
      { label: "Completion Time", value: "11 Months" }
    ],
    status: "Completed"
  },
  {
    id: "vvm-heights-commercial",
    title: "VVM Horizon Commercial Center",
    category: "Commercial Buildings",
    location: "Tambaram, Chennai",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    description: "A state-of-the-art office building showcasing glass facade architecture, structural steel columns, green rooftop gardens, and premium executive workspace layouts.",
    stats: [
      { label: "Built-up Area", value: "18,500 Sq.Ft." },
      { label: "Project Value", value: "₹9.5 Crore" },
      { label: "Completion Time", value: "18 Months" }
    ],
    status: "Completed"
  },
  {
    id: "private-residence-kasi",
    title: "The Visalakshi Manor",
    category: "Independent Villas",
    location: "Kasi Visalakshipuram, Chennai",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    description: "Elegant independent bungalow featuring concrete texture facades, premium warm lighting elements, grand double-height entrance lobby, and high-performance sustainable engineering.",
    stats: [
      { label: "Built-up Area", value: "5,800 Sq.Ft." },
      { label: "Project Value", value: "₹4.1 Crore" },
      { label: "Completion Time", value: "14 Months" }
    ],
    status: "Completed"
  },
  {
    id: "vvm-regency-apartments",
    title: "VVM Aura Premium Apartments",
    category: "Apartment Projects",
    location: "Madipakkam, Chennai",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    description: "A luxury multi-family high-rise residential complex featuring structural concrete columns, luxury infinity pools, premium landscaping, and high-grade safety inspection compliance.",
    stats: [
      { label: "Built-up Area", value: "32,000 Sq.Ft." },
      { label: "Total Units", value: "16 Premium Units" },
      { label: "Status", value: "Execution Stage" }
    ],
    status: "Ongoing"
  },
  {
    id: "modern-minimal-villa",
    title: "Minimalist Marble Villa",
    category: "Independent Villas",
    location: "Ecr Road, Chennai",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    description: "A bespoke coastal sanctuary crafted for modern living. Uses architectural geometry, warm lighting integrations, concrete textures, and steel columns to withstand coastal Chennai weather.",
    stats: [
      { label: "Built-up Area", value: "6,500 Sq.Ft." },
      { label: "Project Value", value: "₹5.5 Crore" },
      { label: "Completion Time", value: "16 Months" }
    ],
    status: "Completed"
  }
];
