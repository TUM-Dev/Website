import { useTheme } from "next-themes";
import type { ReactNode } from "react";
import { PhoneShot, Screenshot } from "@/components/blocks";
import { Link } from "react-router-dom";
import { Closing, PageHeader, Section, SectionHead } from "@/components/site";

const TIMELINE = [
	{
		body: "Im Android-Praktikum unter der Betreuung von Nils Kannengießer entsteht die erste App für den Campus.",
		year: "2011",
	},
	{
		body: "NavigaTUM ersetzt den in die Jahre gekommenen Roomfinder durch eine moderne Lösung.",
		year: "2021",
	},
	{
		body: "Campus App, NavigaTUM, TUM.live und mehr, mit über 20.000 aktiven Nutzer:innen. Alles ehrenamtlich.",
		year: "Heute",
	},
];

function ProjectStory({
	title,
	meta,
	children,
	image,
	contact,
}: {
	title: string;
	meta: string;
	children: ReactNode;
	image: ReactNode;
	contact: string;
}) {
	return (
		<article className="mt-12 first:mt-0">
			<SectionHead
				action={<span className="text-sm text-ink-3">{meta}</span>}
				as="h3"
				title={title}
			/>
			<div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
				<div className="space-y-3 text-pretty text-ink-2">
					{children}
					<p>
						Fragen &amp; Support:{" "}
						<a className="text-brand-ink underline" href={`mailto:${contact}`}>
							{contact}
						</a>
					</p>
				</div>
				{image}
			</div>
		</article>
	);
}

export default function AboutPage() {
	const { resolvedTheme } = useTheme();
	const theme = resolvedTheme === "dark" ? "dark" : "light";

	return (
		<>
			<PageHeader
				aside={
					<img
						alt="Zwei aus dem Team an unserem Stand auf der Student Club Fair"
						className="aspect-[3/2] w-full rounded-ui object-cover"
						src="/events/student-club-fair25.webp"
					/>
				}
				lead="Was 2011 als App-Projekt in einem Praktikum begann, ist heute eine Gruppe aus Freiwilligen, Studierenden und Mitarbeitenden, die mehrere Dienste für die ganze TUM betreibt."
				title="Über uns"
			/>

			<Section title="Wie alles anfing">
				<div className="grid items-start gap-x-12 gap-y-10 lg:grid-cols-2">
					<div className="space-y-4 text-pretty text-ink-2">
						<p>
							Das Open Source @ TUM Developer Team (TUM-Dev) besteht aus Freiwilligen,
							Studierenden und Mitarbeitenden. In unserer Freizeit arbeiten wir an Projekten,
							die teilweise schon seit 2011 bestehen.
						</p>
						<p>
							Die erste Idee: eine App, die den Alltag an einer Universität mit über 40.000
							Studierenden und 10.000 Mitarbeitenden leichter macht. Heute ist die Campus App
							mit über 20.000 aktiven Nutzer:innen eine der erfolgreichsten Apps an deutschen
							Universitäten, und viele weitere Ideen sind dazugekommen.
						</p>
						<div className="flex items-center gap-4 border-t border-line pt-4">
							<img
								alt="Dr.-Ing. Alexander Braun"
								className="size-14 shrink-0 rounded-full object-cover"
								height={56}
								loading="lazy"
								src="/avatars/braun.webp"
								width={56}
							/>
							<p>
								Danke an <span className="font-semibold text-ink">CIO Dr.-Ing. Alexander Braun</span>,
								der uns finanziell und organisatorisch unterstützt.
							</p>
						</div>
					</div>
					<dl className="border-t-[1.5px] border-rule">
						{TIMELINE.map((t) => (
							<div className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 border-b border-line py-2.5" key={t.year}>
								<dt className="num font-semibold text-ink">{t.year}</dt>
								<dd className="text-ink-2">{t.body}</dd>
							</div>
						))}
					</dl>
				</div>
			</Section>

			<Section caption="Drei Projekte, die du wahrscheinlich schon benutzt hast." title="Was wir betreiben">
				<ProjectStory
					contact="app@tum.de"
					image={<PhoneShot className="mx-auto w-full max-w-[220px]" />}
					meta="Campus App, seit 2011"
					title="Vom Infoportal zur Campus-Plattform"
				>
					<p>
						Anfangs eine reine Informationsquelle für Campus-Daten, hat sich die App, auf
						Android wie iOS, mehrmals neu erfunden: neue Richtlinien, bessere Usability, neue
						Funktionen, und manche alte auch wieder raus.
					</p>
					<p>
						Heute: digitaler Studentenausweis, Mensa, News, Lernräume, Noten und Vorlesungen.
					</p>
				</ProjectStory>
				<ProjectStory
					contact="navigatum@tum.de"
					image={
						<Screenshot
							alt="NavigaTUM zeigt eine Route über den Campus"
							src={`/screenshots/navigatum-nav-${theme}.webp`}
							trimTop={6.2}
						/>
					}
					meta="NavigaTUM, seit 2021"
					title="Räume finden, ohne zu suchen"
				>
					<p>
						Interaktive Campus-Karten mit schneller, tippfehlertoleranter Raumsuche,
						Unterstützung für verschiedene Raumcode-Formate und Turn-by-Turn-Navigation. Alle
						Funktionen gibt es auch über eine offene API.
					</p>
					<p>
						Gerade arbeiten wir an einem einfacheren Weg für Feedback und Datenkorrekturen
						sowie an automatisch erzeugten Karten aus CAD-Daten.
					</p>
				</ProjectStory>
				<ProjectStory
					contact="live@rbg.tum.de"
					image={
						<Screenshot
							alt="TUM.live Startseite mit Vorlesungen"
							src={`/screenshots/tum-live-landing-page-${theme}.webp`}
						/>
					}
					meta="TUM.live"
					title="Vorlesungen live und on demand"
				>
					<p>
						Der Streaming-Dienst der School of Computation, Information and Technology
						zeichnet Vorlesungen in ausgestatteten Räumen automatisch auf, darunter MW0001,
						MW2001, MI HS 1 bis 3 und das Audimax.
					</p>
					<p>
						Lehrende stellen vor dem Semester ihre Präferenzen ein, den Rest erledigt das
						System. An anderen Orten kann direkt per OBS oder Zoom gestreamt werden.
					</p>
				</ProjectStory>
			</Section>

			<Closing
				body={
					<>
						Alle drei Projekte suchen Leute, die mitbauen: an der App, an den Karten, an den
						Streaming-Servern. Komm zur{" "}
						<Link className="text-brand-ink underline" to="/#termine">
							nächsten Coding Night
						</Link>{" "}
						oder such dir ein{" "}
						<Link className="text-brand-ink underline" to="/mitmachen">
							offenes Issue
						</Link>
						.
					</>
				}
				title="Mitbauen"
			/>
		</>
	);
}
