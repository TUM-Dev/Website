export interface Person {
	name: string;
	role: string;
	avatar?: string;
	project?: string;
	github?: string;
	linkedin?: string;
}

/** Core team first (they lead a project), then active members. */
export const TEAM: Person[] = [
	{
		avatar: "/avatars/jakob.webp",
		github: "jakobkoerber",
		linkedin: "jakobkoerber",
		name: "Jakob Körber",
		project: "Campus App",
		role: "Mobile Lead",
	},
	{
		avatar: "/avatars/joscha.webp",
		github: "joschahenningsen",
		linkedin: "joscha-henningsen-27728417b",
		name: "Joscha Henningsen",
		project: "TUM.live & TUM.sexy",
		role: "Backend Developer",
	},
	{
		avatar: "/avatars/frank.webp",
		github: "CommanderStorm",
		linkedin: "frankelsinga",
		name: "Frank Elsinga",
		project: "NavigaTUM",
		role: "GeoInformatics Lead",
	},
	{
		avatar: "/avatars/florian.webp",
		github: "FlorianDev",
		linkedin: "florian-schmidt-1965721b2",
		name: "Florian Schmidt",
		project: "Vorstand",
		role: "Communication Lead",
	},
	{
		avatar: "/avatars/fabian.webp",
		github: "com8",
		name: "Fabian Sauter",
		project: "Thesis-Template",
		role: "LaTeX Expert",
	},
	{
		avatar: "/avatars/gabriel.webp",
		github: "Friendly-Banana",
		name: "Gabriel",
		project: "Eat-API",
		role: "Backend Developer",
	},
	{
		avatar: "/avatars/kordian.webp",
		github: "kordianbruck",
		linkedin: "kordianbruck",
		name: "Kordian Bruck",
		role: "Lead & Sponsor",
	},
	{
		avatar: "/avatars/benjamin.webp",
		github: "Bentipa",
		linkedin: "benjamin-pabst",
		name: "Benjamin Pabst",
		role: "Campus App",
	},
	{ name: "Rishab Garg", role: "Backend Developer" },
];

export interface Photo {
	src: string;
	alt: string;
	caption: string;
}

export const GALLERY: Photo[] = [
	{
		alt: "Das Team abends auf Liegestühlen im Park",
		caption: "Einmal im Monat: Team-Meeting mit Ideen, Problemen und Fortschritt",
		src: "/events/tunix25.webp",
	},
	{
		alt: "Team beim Aufbau von Servern",
		caption: "Hands-on: neue Live-Streaming-Server aufbauen",
		src: "/events/server-bau24.webp",
	},
	{
		alt: "Selbstgebaute Photobox mit Leuten davor",
		caption: "Die Photobox für die Unity, selbst gebaut",
		src: "/events/photobox25.webp",
	},
	{
		alt: "Livestream-Setup bei einer Veranstaltung",
		caption: "Livestreams für andere Hochschulgruppen, z. B. den BayStuRa",
		src: "/events/live-stream-baystura24.webp",
	},
	{
		alt: "Präsentation mit dem CIO der TUM",
		caption: "Projekte vorstellen, hier mit dem CIO beim iPraktikum",
		src: "/events/ipraktikum23.webp",
	},
	{
		alt: "Stand auf der Student Club Fair",
		caption: "Unser Stand auf der Student Club Fair",
		src: "/events/student-club-fair25.webp",
	},
	{
		alt: "Team-Event beim GARNIX",
		caption: "Und manchmal einfach zusammen draußen sitzen, hier beim GARNIX",
		src: "/events/garnix25.webp",
	},
	{ alt: "Sticker von Open Source @ TUM", caption: "Und natürlich: Sticker", src: "/events/stickers2.webp" },
];
