import { ArrowUpRight, Check } from "lucide-react";
import { Btn, Card, CtaBand, Hero, LINKS, Pill, Section } from "@/components/site";

const MEMBERSHIP_APPLICATION_URL =
	"https://web.meinverein.de/profile/94918/member-request-application";

const WITHOUT = [
	"Bei Team-Meetings und Events vorbeischauen",
	"Auf der Mailingliste mitlesen",
	"Auf GitHub zu allen Projekten beitragen",
];

const BENEFITS = [
	{
		body: "Du hast Stimmrecht bei der Mitgliederversammlung und entscheidest mit, wie sich der Verein entwickelt.",
		title: "Mitbestimmen",
	},
	{
		body: "Dein Beitrag hilft, Server, Hardware und Veranstaltungen für unsere Projekte zu finanzieren.",
		title: "Vereinsarbeit finanzieren",
	},
	{
		body: "Du wirst offiziell Teil der Hochschulgruppe, die sich langfristig für Open Source an der TUM einsetzt.",
		title: "Community stärken",
	},
];

export default function MembershipPage() {
	return (
		<>
			<Hero
				actions={
					<>
						<Btn href={MEMBERSHIP_APPLICATION_URL}>
							Mitgliedsantrag <ArrowUpRight />
						</Btn>
						<Btn to="/#einstieg" variant="white">
							Erstmal reinschnuppern
						</Btn>
					</>
				}
				aside={
					<img
						alt="Das Team beim gemeinsamen Abendessen"
						className="aspect-[4/3] w-full rounded-card object-cover"
						src="/events/mc-donalds24.webp"
					/>
				}
				label="Open Source @ TUM e.V."
				lead="Wir sind als eingetragener Verein organisiert. Treffen, Events und Projekte stehen allen offen – wer uns dauerhaft unterstützen möchte, kann zusätzlich Mitglied werden."
				title="Werde Teil des Vereins."
			/>

			<Section eyebrow="gut zu wissen" title="Mitmachen geht auch ohne Mitgliedschaft">
				<div className="grid items-start gap-4 lg:grid-cols-2">
					<Card>
						<Pill className="bg-tile">Ohne Mitgliedschaft</Pill>
						<ul className="mt-6 space-y-3">
							{WITHOUT.map((w) => (
								<li className="flex items-start gap-3 rounded-tile bg-tile p-4" key={w}>
									<Check className="mt-0.5 size-5 shrink-0 text-ink" />
									<span className="text-ink">{w}</span>
								</li>
							))}
						</ul>
					</Card>
					<Card className="flex flex-col">
						<Pill className="self-start" tone="band">
							Als Mitglied zusätzlich
						</Pill>
						<ul className="mt-6 space-y-3">
							{BENEFITS.map((b) => (
								<li className="rounded-tile bg-tile p-4" key={b.title}>
									<p className="font-display font-bold text-ink">{b.title}</p>
									<p className="mt-1 text-[15px] leading-relaxed text-ink-2">{b.body}</p>
								</li>
							))}
						</ul>
					</Card>
				</div>
			</Section>

			<CtaBand
				actions={
					<>
						<Btn href={MEMBERSHIP_APPLICATION_URL}>
							Jetzt Mitglied werden <ArrowUpRight />
						</Btn>
						<Btn href={LINKS.newsletter} variant="white">
							Newsletter
						</Btn>
					</>
				}
				body="Der Antrag ist in wenigen Minuten ausgefüllt. Noch unsicher? Komm erstmal unverbindlich zu einem unserer Treffen."
				eyebrow="bereit?"
				image={{ alt: "Selbstgebaute Photobox mit Leuten davor", position: "50% 35%", src: "/events/photobox25.webp" }}
				title="In ein paar Minuten dabei."
			/>
		</>
	);
}
