export interface Testimonial {
  id: string;
  name: string;
  role: string;
  project: string;
  content: string;
  rating: number;
  image: string;
  successMetric: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "t1",
    name: "Senthil Kumar",
    role: "Business Owner",
    project: "Independent Luxury Villa, Madipakkam",
    content: "VVM Construction completed my independent villa exactly 3 weeks ahead of schedule. The quality of the concrete finishing, marble placement, and continuous communication throughout the project was outstanding.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    successMetric: "Delivered 21 Days Early"
  },
  {
    id: "t2",
    name: "Dr. Ananya Raghavan",
    role: "Consultant Cardiologist",
    project: "Architectural Planning & Residential Project, ECR",
    content: "As a busy professional, I needed a team I could trust completely. VVM handled everything—from layout approval to structural planning and interior styling. Their transparency regarding material costs was a breath of fresh air.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    successMetric: "100% Budget Adherence"
  },
  {
    id: "t3",
    name: "Ramanathan Subramanian",
    role: "Director, Horizon Ventures",
    project: "VVM Horizon Commercial Center, Tambaram",
    content: "Building a commercial space requires precise compliance and robust structural planning. VVM delivered a gorgeous building that exceeded all fire safety and space optimization standards.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    successMetric: "Zero Safety Incidents"
  }
];
