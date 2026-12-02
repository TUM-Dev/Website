import { ArrowUpRight, Mail, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, Hero, LINKS, Section } from "@/components/site";
import { GithubIcon } from "@/components/ui/github-icon";

const ADDRESSES = [
	{ for: "Allgemein, Mitmachen & Campus App", mail: "app@tum.de" },
	{ for: "NavigaTUM – Räume, Karten, Datenfehler", mail: "navigatum@tum.de" },
	{ for: "TUM.live – Streams & Aufzeichnungen", mail: "live@rbg.tum.de" },
];

function Addresses() {
	return (
		<ul className="grid gap-3">
			{ADDRESSES.map((a, i) => (
				<li key={a.mail}>
					<a
						className={
							i === 0
								? "flex items-center gap-4 rounded-tile bg-accent-hi p-5 text-accent-ink transition-[filter] hover:brightness-105"
								: "flex items-center gap-4 rounded-tile bg-band-2 p-5 text-white transition-colors hover:bg-white/15"
						}
						href={`mailto:${a.mail}`}
					>
						<Mail className="size-5 shrink-0" />
						<span className="min-w-0">
							<span className={i === 0 ? "block text-sm" : "block text-sm text-band-ink"}>
								{a.for}
							</span>
							<span className="num block text-lg font-semibold break-all">{a.mail}</span>
						</span>
					</a>
				</li>
			))}
		</ul>
	);
}

export default function ContactPage() {
	return (
		<>
			<Hero
				aside={<Addresses />}
				label="Kontakt"
				lead="Probleme mit der Campus App, Verbesserungsvorschläge, eine Projektidee oder einfach Hallo sagen – wir freuen uns über jede Nachricht und antworten in der Regel innerhalb weniger Werktage."
				title="Schreib uns."
			/>

			<Section eyebrow="community" title="Lieber gleich mitmachen?">
				<div className="grid gap-3 md:grid-cols-2">
					<Card className="flex flex-col">
						<GithubIcon className="size-6 text-ink" />
						<h3 className="mt-6 text-xl font-bold">Code ansehen und beitragen</h3>
						<p className="mt-2 leading-relaxed text-ink-2">
							Alle Projekte sind öffentlich auf GitHub. Issues und Pull Requests sind
							willkommen.
						</p>
						<a
							className="mt-5 inline-flex items-center gap-1 font-semibold text-brand-ink hover:underline"
							href={LINKS.github}
							rel="noopener noreferrer"
							target="_blank"
						>
							github.com/TUM-Dev <ArrowUpRight className="size-4" />
						</a>
					</Card>
					<Card className="flex flex-col">
						<Users className="size-6 text-ink" />
						<h3 className="mt-6 text-xl font-bold">Mitglied im Verein werden</h3>
						<p className="mt-2 leading-relaxed text-ink-2">
							Unterstütze uns dauerhaft und stimm bei der Mitgliederversammlung mit ab.
						</p>
						<Link
							className="mt-5 inline-flex items-center gap-1 font-semibold text-brand-ink hover:underline"
							to="/verein-beitreten"
						>
							Zur Mitgliedschaft <ArrowUpRight className="size-4" />
						</Link>
					</Card>
				</div>
			</Section>
		</>
	);
}
