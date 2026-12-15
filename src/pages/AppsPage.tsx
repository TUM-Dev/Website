import { PhoneShot } from "@/components/blocks";
import { Btn, Closing, LINKS, PageHeader, Section } from "@/components/site";

const APP_STORE_URL = "https://apps.apple.com/de/app/tum-campus-app/id1557123392";
const PLAY_STORE_URL =
	"https://play.google.com/store/apps/details?id=de.tum.in.tumcampus&hl=de";
const REPO_URL = "https://github.com/TUM-Dev/campus_flutter";

const FEATURES = [
	{ body: "Zugang zu Bibliothek, Mensa oder StudiTUM.", title: "Studentenausweis" },
	{ body: "Wissen, was es gibt, ohne hinzugehen.", title: "Mensa" },
	{ body: "Abfahrtszeiten des Nahverkehrs in Echtzeit.", title: "Abfahrten" },
	{ body: "Neues von Student Clubs, Fachschaften und der Uni.", title: "News" },
	{ body: "Freie Lernräume finden.", title: "Lernräume" },
	{ body: "Noten und Vorlesungen im Blick, ab dem ersten Semester.", title: "Noten & Vorlesungen" },
];

const REPOS = [
	{ body: "Die plattformübergreifende App für iOS und Android.", name: "TUM-Dev/campus_flutter", stack: "Flutter, Dart", url: REPO_URL },
	{ body: "Das Backend hinter der App, mit gRPC als API.", name: "TUM-Dev/Campus-Backend", stack: "Go, gRPC", url: "https://github.com/TUM-Dev/Campus-Backend" },
];

export default function AppsPage() {
	return (
		<>
			<PageHeader
				actions={
					<p className="text-ink-2">
						Kostenlos im{" "}
						<a className="font-semibold text-brand-ink underline" href={APP_STORE_URL} rel="noopener noreferrer" target="_blank">
							App Store
						</a>{" "}
						und bei{" "}
						<a className="font-semibold text-brand-ink underline" href={PLAY_STORE_URL} rel="noopener noreferrer" target="_blank">
							Google Play
						</a>
						.
					</p>
				}
				aside={<PhoneShot className="mx-auto w-full max-w-[300px]" />}
				lead="Studentenausweis, Mensa, Abfahrtszeiten und News in einer App, für über 20.000 aktive Nutzer:innen. Gebaut von Studierenden, Open Source."
				title="TUM Campus App"
			/>

			<Section title="Was die App kann">
				<dl className="grid gap-x-8 md:grid-cols-2">
					{FEATURES.map((f) => (
						<div
							className="grid grid-cols-[10rem_minmax(0,1fr)] gap-4 border-b border-line py-2.5"
							key={f.title}
						>
							<dt className="font-semibold text-ink">{f.title}</dt>
							<dd className="text-ink-2">{f.body}</dd>
						</div>
					))}
				</dl>
			</Section>

			<Section
				caption="Die App ist komplett Open Source. Wenn dir etwas fehlt, kannst du es selbst einbauen. Wir helfen beim Einstieg."
				title="Mitentwickeln"
			>
				<ul className="grid gap-x-8 md:grid-cols-2">
					{REPOS.map((r) => (
						<li className="border-b border-line" key={r.name}>
							<a className="group block py-2.5" href={r.url} rel="noopener noreferrer" target="_blank">
								<span className="font-mono text-[14.5px] font-semibold text-ink group-hover:text-brand-ink group-hover:underline">
									{r.name}
								</span>
								<span className="ml-2 text-xs text-ink-3">{r.stack}</span>
								<span className="block text-sm text-ink-2">{r.body}</span>
							</a>
						</li>
					))}
				</ul>
			</Section>

			<Closing
				actions={<Btn href={LINKS.mail}>Feedback an app@tum.de</Btn>}
				body="Fehler gefunden oder eine Idee für ein Feature? Schreib uns, oder bau es gleich selbst."
				title="Was fehlt dir in der App?"
			/>
		</>
	);
}
