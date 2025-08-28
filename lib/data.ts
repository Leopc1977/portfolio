import { IProject } from "@/types";

export const GENERAL_INFO = {
	email: "leophancao@gmail.com",
};

export const SOCIAL_LINKS = [
	{ name: "github", url: "https://github.com/Leopc1977" },
	{ name: "linkedin", url: "https://www.linkedin.com/in/leo-phancao/" },
];

export const MY_STACK = {
	frontend: [
		{
			name: "TypeScript",
			icon: "/logo/ts.png",
		},
		{
			name: "React",
			icon: "/logo/react.png",
		},
		{
			name: "Next.js",
			icon: "/logo/next.png",
		},
		{
			name: "Wasp",
			icon: "/logo/wasp.png",
		},
		{
			name: "Tailwind CSS",
			icon: "/logo/tailwind.png",
		},
		{
			name: "Zustand",
			icon: "/logo/zustand.png",
		},
		{
			name: "MobX",
			icon: "/logo/mobx.png",
		},
	],
	backend: [
		{
			name: "NodeJS",
			icon: "/logo/node.png",
		},
		{
			name: "FastAPI",
			icon: "/logo/fastapi.svg",
		},
		{
			name: "ElysiaJS",
			icon: "/logo/elysiajs.png",
		},
	],
	database: [
		{
			name: "Firebase",
			icon: "/logo/firebase.svg",
		  },
		  {
			name: "SQL",
			icon: "/logo/sql.png",
		  },
		//   {
		// 	name: "Prisma",
		// 	icon: "/logo/prisma.png",
		//   },
	],
	tools: [
		{
			name: "Git",
			icon: "/logo/git.png",
		},
		{
			name: "GitHub Actions",
			icon: "/logo/github.png",
		},
		//   {
		// 	name: "Docker",
		// 	icon: "/logo/docker.svg",
		//   },
		{
			name: "Bash",
			icon: "/logo/bash.png",
		},
	],
	ai: [
		{
		  name: "OpenAI API",
		  icon: "/logo/openai.svg",
		},
		{
		  name: "LLaMA",
		  icon: "/logo/llama.webp",
		},
		{
		  name: "Ollama",
		  icon: "/logo/ollama.png",
		},
		{
		  name: "LM Studio",
		  icon: "/logo/lmstudio.jpg",
		},
		{
		  name: "Prompt Engineering",
		  icon: "/logo/prompt.svg",
		},
	],
	others: [
		{
			name: "Python",
			icon: "/logo/python.png",
		},
	],
};

export const PROJECTS: IProject[] = [
	{
	  title: "Eklesia",
	  slug: "eklesia",
	  techStack: ["TypeScript", "Bun", "AI Orchestration", "Multi-Agent Systems", "LLM"],
	  thumbnail: "/projects/thumbnail/eklesia.png",
	  thumbnailMobile: "/projects/thumbnail/eklesia-mobile.png",
	  images: [
		"/projects/images/eklesia-1.png",
		"/projects/images/eklesia-2.png",
	  ],
	  liveUrl: "",
	  sourceCode: "https://github.com/Leopc1977/Eklesia",
	  year: "2025",
	  description:
		"Eklesia is a TypeScript library for orchestrating interactions between multiple AI agents in simulated environments. It enables developers to create, extend, and manage multi-agent simulations for chat, games, and custom interactions.",
	  role: "Designed and implemented the library with a modular, backend-agnostic Orchestrator layer and documented it using Vitepress.",
	},
	{
	  title: "SubLearn",
	  slug: "sublearn",
	  techStack: ["Wasp", "React", "TypeScript", "ElevenLabs API", "Gemini API"],
	  thumbnail: "/projects/thumbnail/sublearn.png",
	  thumbnailMobile: "/projects/thumbnail/sublearn-mobile.png",
	  images: [
		"/projects/images/sublearn-1.png",
		"/projects/images/sublearn-2.png",
	  ],
	  liveUrl: "https://sublearn.app",
	  sourceCode: "",
	  year: "2025",
	  description:
		"SubLearn.app is a SaaS platform that generates educational texts and converts them to audio for users.",
	  role: "Developed full-stack features with Wasp (React + TypeScript) to ensure real-time UI feedback and a smooth user experience.",
	},
	{
	  title: "NotSpotify",
	  slug: "notspotify",
	  techStack: ["React", "Redux", "Node.js", "Spotify Web API"],
	  thumbnail: "/projects/thumbnail/notspotify.png",
	  thumbnailMobile: "/projects/thumbnail/notspotify-mobile.png",
	  images: [
		"/projects/images/notspotify-1.png",
		"/projects/images/notspotify-2.png",
	  ],
	  liveUrl: "",
	  sourceCode: "",
	  year: "2024",
	  description:
		"NotSpotify is a mock music streaming platform allowing users to create playlists, play songs, and manage accounts.",
	  role: "Integrated Spotify's public API to retrieve real-time song data, album info, and user playlist data while building a clean and intuitive UI.",
	},
	{
	  title: "Facturo",
	  slug: "facturo",
	  techStack: ["React", "Next.js", "TailwindCSS", "Firebase", "Stripe"],
	  thumbnail: "/projects/thumbnail/facturo.png",
	  thumbnailMobile: "/projects/thumbnail/facturo-mobile.png",
	  images: [
		"/projects/images/facturo-1.png",
		"/projects/images/facturo-2.png",
	  ],
	  liveUrl: "",
	  sourceCode: "",
	  year: "2025 - Now",
	  description:
		"Facturo is a SaaS invoicing platform for French self-employed professionals, offering dynamic PDF invoices, AI-assisted invoice scanning, and subscription management.",
	  role: "Built the full platform including financial dashboards, secure authentication, Stripe integration, and dynamic PDF generation.",
	},
	{
	  title: "Operal Dashboard",
	  slug: "operal-dashboard",
	  techStack: ["React", "JavaScript", "MobX", "styled-components", "ECharts", "Python", "Pandas"],
	  thumbnail: "/projects/thumbnail/operal.png",
	  thumbnailMobile: "/projects/thumbnail/operal-mobile.png",
	  images: [
		"/projects/images/operal-1.png",
		"/projects/images/operal-2.png",
	  ],
	  liveUrl: "",
	  sourceCode: "",
	  year: "2024 – 2025",
	  description:
		"Operal is a risk management platform where I developed reusable React components and ECharts dashboards for visual analytics, and optimized large-scale Python data pipelines.",
	  role: "Reduced UI development time by 30%, improved risk anomaly detection speed 2x, and streamlined internal workflows with a Markdown-to-HTML converter.",
	},
  ];
  

export const MY_EXPERIENCE = [
	{
	  title: "Freelance SaaS Full-Stack Developer (Facturo)",
	  company: "Self employed",
	  duration: "Aug 2025 - Present",
	},
	{
	  title: "Freelance Software Engineer (INFOTECHPL)",
	  company: "Self employed",
	  duration: "Jan 2025 - Present",
	},
	{
	  title: "Freelance Software Engineer (Operal – AI solutions for risk management)",
	  company: "Self employed",
	  duration: "Apr 2024 - Jan 2025",
	},
];
