import { Btn, LINKS, PageHeader, Section, SectionHead } from "@/components/site";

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
			<PageHeader
				actions={
					<>
						<Btn href={MEMBERSHIP_APPLICATION_URL}>Mitgliedsantrag</Btn>
						<Btn href={LINKS.newsletter} variant="secondary">
							Newsletter
						</Btn>
					</>
				}
				aside={
					<img
						alt="Das Team beim gemeinsamen Abendessen"
						className="aspect-[3/2] w-full rounded-ui object-cover"
						src="/events/mc-donalds24.webp"
					/>
				}
				lead="Wir sind als eingetragener Verein organisiert. Treffen, Events und Projekte stehen allen offen. Wer uns dauerhaft unterstützen möchte, kann zusätzlich Mitglied werden. Der Antrag dauert ein paar Minuten."
				title="Verein"
			/>

			<Section
				caption="Noch unsicher? Komm erstmal unverbindlich zu einem unserer Treffen."
				title="Mitmachen geht auch ohne Mitgliedschaft"
			>
				<div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
					<div>
						<SectionHead as="h3" title="Ohne Mitgliedschaft" />
						<ul className="-mt-6">
							{WITHOUT.map((w) => (
								<li className="border-b border-line py-2.5 text-ink" key={w}>
									{w}
								</li>
							))}
						</ul>
					</div>
					<div>
						<SectionHead as="h3" title="Als Mitglied zusätzlich" />
						<dl className="-mt-6">
							{BENEFITS.map((b) => (
								<div className="border-b border-line py-2.5" key={b.title}>
									<dt className="font-semibold text-ink">{b.title}</dt>
									<dd className="text-ink-2">{b.body}</dd>
								</div>
							))}
						</dl>
					</div>
				</div>
			</Section>
		</>
	);
}
