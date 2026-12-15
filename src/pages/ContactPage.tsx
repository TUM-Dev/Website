import { Link } from "react-router-dom";
import { LINKS, PageHeader, Section } from "@/components/site";

const ADDRESSES = [
	{ for: "Allgemein, Mitmachen & Campus App", mail: "app@tum.de" },
	{ for: "NavigaTUM: Räume, Karten, Datenfehler", mail: "navigatum@tum.de" },
	{ for: "TUM.live: Streams & Aufzeichnungen", mail: "live@rbg.tum.de" },
];

export default function ContactPage() {
	return (
		<>
			<PageHeader
				lead="Probleme mit der Campus App, Verbesserungsvorschläge, eine Projektidee oder einfach Hallo sagen: wir freuen uns über jede Nachricht und antworten in der Regel innerhalb weniger Werktage."
				title="Kontakt"
			/>

			<Section title="E-Mail">
				<dl className="-mt-3 max-w-3xl">
					{ADDRESSES.map((a) => (
						<div
							className="grid gap-x-6 border-b border-line py-2.5 sm:grid-cols-[minmax(0,1fr)_14rem]"
							key={a.mail}
						>
							<dt className="text-ink-2">{a.for}</dt>
							<dd>
								<a className="font-semibold text-brand-ink underline" href={`mailto:${a.mail}`}>
									{a.mail}
								</a>
							</dd>
						</div>
					))}
				</dl>
			</Section>

			<Section title="Lieber gleich mitmachen?">
				<ul className="-mt-3 max-w-3xl">
					<li className="border-b border-line py-2.5 text-ink-2">
						Alle Projekte sind öffentlich auf{" "}
						<a className="text-brand-ink underline" href={LINKS.github} rel="noopener noreferrer" target="_blank">
							GitHub
						</a>
						. Issues und Pull Requests sind willkommen.
					</li>
					<li className="border-b border-line py-2.5 text-ink-2">
						Wer uns dauerhaft unterstützen will, kann{" "}
						<Link className="text-brand-ink underline" to="/verein-beitreten">
							Mitglied im Verein
						</Link>{" "}
						werden und bei der Mitgliederversammlung mit abstimmen.
					</li>
				</ul>
			</Section>
		</>
	);
}
