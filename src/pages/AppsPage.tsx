import {
	BusFront,
	CreditCard,
	GraduationCap,
	Newspaper,
	School,
	UtensilsCrossed,
} from "lucide-react";
import { PhoneShot } from "@/components/blocks";
import { Btn, Card, CtaBand, Hero, LINKS, Pill, Section } from "@/components/site";
import { GithubIcon } from "@/components/ui/github-icon";

const APP_STORE_URL = "https://apps.apple.com/de/app/tum-campus-app/id1557123392";
const PLAY_STORE_URL =
	"https://play.google.com/store/apps/details?id=de.tum.in.tumcampus&hl=de";
const REPO_URL = "https://github.com/TUM-Dev/campus_flutter";

const FEATURES = [
	{ body: "Zugang zu Bibliothek, Mensa oder StudiTUM.", icon: CreditCard, title: "Digitaler Studentenausweis" },
	{ body: "Wissen, was es gibt – ohne hinzugehen.", icon: UtensilsCrossed, title: "Mensa" },
	{ body: "Abfahrtszeiten des Nahverkehrs in Echtzeit.", icon: BusFront, title: "Abfahrten" },
	{ body: "Neues von Student Clubs, Fachschaften und der Uni.", icon: Newspaper, title: "News & Campus" },
	{ body: "Freie Lernräume finden.", icon: School, title: "Lernräume" },
	{ body: "Noten und Vorlesungen im Blick, ab dem ersten Semester.", icon: GraduationCap, title: "Noten & Vorlesungen" },
];

export default function AppsPage() {

	return (
		<>
			<Hero
				actions={
					<>
						<Btn href={APP_STORE_URL}>
							App Store
						</Btn>
						<Btn href={PLAY_STORE_URL}>
							Google Play
						</Btn>
						<Btn href={REPO_URL} variant="white">
							<GithubIcon /> Mitentwickeln
						</Btn>
					</>
				}
				aside={<PhoneShot className="mx-auto w-full max-w-[260px] bg-band-2 lg:mr-8" />}
				label="TUM Campus App"
				lead="Studentenausweis, Mensa, Abfahrtszeiten und News – die Campus App begleitet über 20.000 aktive Nutzer:innen durchs Studium. Gebaut von Studierenden, Open Source."
				title="Dein Studium in einer App."
			/>

			<Section eyebrow="funktionen" title="Was die App kann">
				<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{FEATURES.map((f) => (
						<Card className="p-6" key={f.title}>
							<f.icon className="size-6 text-ink" strokeWidth={1.75} />
							<h3 className="mt-5 text-lg font-bold">{f.title}</h3>
							<p className="mt-1.5 leading-relaxed text-ink-2">{f.body}</p>
						</Card>
					))}
				</div>
			</Section>

			<Section
				caption="Die App ist komplett Open Source. Wenn dir etwas fehlt, kannst du es selbst einbauen – wir helfen beim Einstieg."
				className="bg-surface"
				eyebrow="mitentwickeln"
				title="Bau die App mit"
			>
				<div className="grid gap-3 md:grid-cols-2">
					<a
						className="group rounded-card bg-tile p-6 transition-colors hover:bg-brand-soft sm:p-8"
						href={REPO_URL}
						rel="noopener noreferrer"
						target="_blank"
					>
						<p className="num text-sm text-ink-3">TUM-Dev/campus_flutter</p>
						<h3 className="mt-2 text-2xl font-extrabold">App (Flutter)</h3>
						<p className="mt-2 leading-relaxed text-ink-2">
							Die plattformübergreifende App für iOS und Android.
						</p>
						<div className="mt-5 flex flex-wrap gap-2">
							<Pill className="bg-surface">Flutter</Pill>
							<Pill className="bg-surface">Dart</Pill>
						</div>
					</a>
					<a
						className="group rounded-card bg-tile p-6 transition-colors hover:bg-brand-soft sm:p-8"
						href="https://github.com/TUM-Dev/Campus-Backend"
						rel="noopener noreferrer"
						target="_blank"
					>
						<p className="num text-sm text-ink-3">TUM-Dev/Campus-Backend</p>
						<h3 className="mt-2 text-2xl font-extrabold">Backend (Go)</h3>
						<p className="mt-2 leading-relaxed text-ink-2">
							Das Backend hinter der App – in Go, mit gRPC als API.
						</p>
						<div className="mt-5 flex flex-wrap gap-2">
							<Pill className="bg-surface">Go</Pill>
							<Pill className="bg-surface">gRPC</Pill>
						</div>
					</a>
				</div>
			</Section>

			<CtaBand
				actions={
					<>
						<Btn href={LINKS.mail}>
							Feedback senden
						</Btn>
						<Btn to="/mitmachen" variant="white">
							Offene Issues
						</Btn>
					</>
				}
				body="Fehler gefunden oder eine Idee für ein Feature? Schreib uns – oder bau es gleich selbst."
				eyebrow="feedback"
				image={{ alt: "Team beim gemeinsamen Server-Aufbau", src: "/events/server-bau24.webp" }}
				title="Was fehlt dir in der App?"
			/>
		</>
	);
}
