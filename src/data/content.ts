export const services = [
  { title: "Video Production", text: "Edits, reels, promos and motion graphics that hold attention." },
  { title: "Graphic Design & Branding", text: "Logos, identities and campaign visuals with a clear point of view." },
  { title: "Social Media Management", text: "Strategy, content and community, planned and run end to end." },
  { title: "Web Development", text: "Fast, responsive websites and web apps built to convert." },
];

export type Project = {
  title: string;
  category: string;
  text: string;
  img?: string;
  href?: string;
  sample: boolean;
  span: string;
  ratio: string;
};

export const projects: Project[] = [
  {
    title: "EthioExam Prep",
    category: "Web Development",
    text: "Exam practice platform for Ethiopian Grade 12 students: timed exams, progress tracking and an admin portal.",
    href: "https://ethioexam-prep.vercel.app/",
    sample: false,
    span: "md:col-span-7",
    ratio: "aspect-[4/3]",
  },
  {
    title: "Good Food, Great Stay",
    category: "Graphic Design",
    text: "Poster for a restaurant and hotel.",
    img: "/work/good-food.jpg",
    sample: true,
    span: "md:col-span-5",
    ratio: "aspect-square",
  },
  {
    title: "Good Coffee for Good Morning",
    category: "Graphic Design",
    text: "Social graphic for a coffee brand.",
    img: "/work/good-coffee.jpg",
    sample: true,
    span: "md:col-span-4",
    ratio: "aspect-square",
  },
  {
    title: "Sunday Coffee",
    category: "Graphic Design",
    text: "Typographic poster for a coffee brand.",
    img: "/work/sunday-coffee.jpg",
    sample: true,
    span: "md:col-span-4",
    ratio: "aspect-[3/4]",
  },
  {
    title: "Fitness Brand Mark",
    category: "Branding",
    text: "Logo concept for a fitness brand.",
    img: "/work/fitness.jpg",
    sample: true,
    span: "md:col-span-4",
    ratio: "aspect-[3/4]",
  },
];

export const steps = [
  { title: "Discover", text: "We learn your business, audience and goals." },
  { title: "Strategize", text: "We set the creative direction and plan." },
  { title: "Create", text: "We produce the designs, videos, content or site." },
  { title: "Refine", text: "We review, improve and polish together." },
  { title: "Deliver", text: "We hand over the work and support the launch." },
];
