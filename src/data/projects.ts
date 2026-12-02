export interface Project {
	name: string;
	repo: string; // name in github_repos.json
	tagline: string;
	what: string;
	stack: string[];
	image: { light: string; dark?: string; alt: string; trimTop?: number };
}

/** Flagship projects, in the order they are shown. Facts mirror the About and Apps pages. */
export const PROJECTS: Project[] = [
	{
		image: {
			alt: "NavigaTUM zeigt eine Route über den Campus",
			dark: "/screenshots/navigatum-nav-dark.webp",
			light: "/screenshots/navigatum-nav-light.webp",
			trimTop: 6.2, // hides the app header bar (it has a blurred patch)
		},
		name: "NavigaTUM",
		repo: "NavigaTUM",
		stack: ["Rust", "API", "Karten"],
		tagline: "Räume finden & über den Campus navigieren",
		what: "Interaktive Campus-Karten, Raumsuche und Turn-by-Turn-Navigation – mit offener API.",
	},
	{
		image: {
			alt: "TUM.live Startseite mit Vorlesungen",
			dark: "/screenshots/tum-live-landing-page-dark.webp",
			light: "/screenshots/tum-live-landing-page-light.webp",
		},
		name: "TUM.live",
		repo: "gocast",
		stack: ["Go", "Streaming"],
		tagline: "Vorlesungen live und on demand",
		what: "Zeichnet Vorlesungen in den Hörsälen automatisch auf und streamt sie – inklusive Server, die wir selbst aufbauen.",
	},
	{
		image: { alt: "Startbildschirm der TUM Campus App", light: "/screenshots/android_1.webp" },
		name: "Campus App",
		repo: "campus_flutter",
		stack: ["Flutter", "Go", "iOS", "Android"],
		tagline: "Das Studium in einer App",
		what: "Studentenausweis, Mensa, Abfahrtszeiten, Noten und Vorlesungen – für iOS und Android.",
	},
	{
		image: { alt: "TUM.sexy Linksammlung", light: "/screenshots/sexy_1.webp" },
		name: "TUM.sexy",
		repo: "TUM.sexy",
		stack: ["PHP"],
		tagline: "Kurze Links für alles an der TUM",
		what: "Redirects und Links rund ums Studium – info1.tum.sexy statt URL-Bandwurm.",
	},
];

/** German one-liners for repos (GitHub descriptions are English); falls back to GitHub's. */
const REPO_DESCRIPTIONS_DE: Record<string, string> = {
	"Campus-Backend": "Das neue Backend der Campus App – in Go, mit gRPC als API.",
	CalendarProxy: "Proxy für den iCal-Export der TUM, der unnötigen Ballast herausfiltert.",
	campus_flutter: "Die plattformübergreifende TUM Campus App in Flutter – von und für Studierende.",
	gocast: "Der Vorlesungs-Streaming-Dienst hinter TUM.live.",
	"gocast-voice-service": "Microservice, der Untertitel für TUM.live erzeugt.",
	LectureMix: "Open-Source-Streaming-Stack zum Aufzeichnen und Streamen von Vorlesungen.",
	NavigaTUM: "Räume, Gebäude und Wege an der TUM finden – als Website und API.",
	"TUM.sexy": "Links, Redirects und Tools rund ums Studium an der TUM.",
	TUMenu: "Statische Next.js-Seite mit den Tagesgerichten studentischer Mensen in München.",
	Website: "Genau diese Website.",
};
export const repoDescription = (name: string, fallback: string | null) =>
	REPO_DESCRIPTIONS_DE[name] ?? fallback ?? "";
