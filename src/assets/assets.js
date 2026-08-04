import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot, FaImage, FaFileImage } from 'react-icons/fa';
import { FaImagePortrait, FaImages } from 'react-icons/fa6';

// import profileImg from '../assets/profile.avif';
//  import projectImg1 from '../assets/project1.avif';
// import projectImg2 from '../assets/project2.avif';
// import projectImg3 from '../assets/project3.avif';
// import projectImg4 from '../assets/project4.avif';
// import projectImg5 from '../assets/project5.avif';
// import projectImg6 from '../assets/project6.avif';


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['Next.js', 'React', 'Vite', 'Tailwind']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Node.js', 'Express', 'Mongo', 'Mongoose']
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB', 'MySQL', 'Firebase']
  },
 
];



export const projects = [
  {
    title: "Share Vault-file sharing platform",
    description:
      "A secure file management platform that simplifies uploading, storing, and sharing files with controlled access.",
    image: FaImage,
    tech: ["React.js", "Next.js", "Node.js", "Express", "Firebase", "Clerk"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  {
    title: "InterviewMateAI",
    description:
      "Designed an AI-driven interview companion that helps users solve coding problems, understand concepts, and prepare for technical interviews efficiently.",
    image: FaImage,
    tech: ["Node.js", "React", "JWT", "Gemini API", "MongoDB"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "StayFinder",
    description:
      "Engineered a responsive accommodation booking platform with secure user authentication, cloud image storage, and CRUD operations.",
    image: FaImage,
    tech: ["React", "Node.js", "MongoDB", "Cloudinary", "JWT"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Tic tac toe",
    description:
      "Created a classic Tic Tac Toe game featuring intuitive gameplay, dynamic state management, and responsive design.",
    image: FaImage,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  // {
  //   title: "Train food ordering System",
  //   description: "A website to order food without pnr number.",
  //   image: FaImage,
  //   tech: ["tech1", "tech2", "tech3", "tech4"],
  //   icons: [FaRobot, FaReact, FaCloud],
  //   demo: "#",
  //   code: "#",
  // },
];


