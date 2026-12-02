import { ArrowUpRight, Mail } from "lucide-react";
import { useTheme } from "next-themes";
import type { ReactNode } from "react";
import { Btn, Card, CtaBand, Eyebrow, Hero, LINKS, Pill, Section } from "@/components/site";
import { PhoneShot, Screenshot } from "@/components/blocks";
import { cn } from "@/lib/utils";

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
		body: "Campus App, NavigaTUM, TUM.live und mehr – über 20.000 aktive Nutzer:innen, ehrenamtlich entwickelt.",
		year: "Heute",
	},
];

function ProjectStory({
	eyebrow,
	title,
	children,
	image,
	contact,
	reverse,
}: {
	eyebrow: string;
	title: string;
	children: ReactNode;
	image: ReactNode;
	contact: string;
	reverse?: boolean;
}) {
	return (
		<article className="grid items-center gap-6 rounded-card bg-surface p-3 lg:grid-cols-2 lg:gap-0">
			<div
				className={cn(
					"overflow-hidden rounded-tile bg-tile",
					reverse && "lg:order-2",
				)}
			>
				{image}
			</div>
			<div className="px-4 pb-6 sm:px-6 lg:px-12 lg:py-10">
				<Eyebrow>{eyebrow}</Eyebrow>
				<h3 className="mt-3 text-3xl font-extrabold">{title}</h3>
				<div className="mt-4 space-y-3 leading-relaxed text-pretty text-ink-2">{children}</div>
				<a
					className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"
					href={`mailto:${contact}`}
				>
					<Mail className="size-4" /> Fragen &amp; Support: {contact}
				</a>
			</div>
		</article>
	);
}

export default function AboutPage() {
	const { resolvedTheme } = useTheme();
	const theme = resolvedTheme === "dark" ? "dark" : "light";

	return (
		<>
			<Hero
				aside={
					<img
						alt="Zwei aus dem Team an unserem Stand auf der Student Club Fair"
						className="aspect-[4/3] w-full rounded-card object-cover"
						src="/events/student-club-fair25.webp"
					/>
				}
				label="Über uns"
				lead="Was als App-Projekt in einem Praktikum begann, ist heute eine Gruppe aus Freiwilligen, Studierenden und Mitarbeitenden, die mehrere Dienste für die ganze TUM betreibt."
				title="Seit 2011 von Studierenden für Studierende."
			/>

			<Section eyebrow="geschichte" title="Wie alles anfing">
				<div className="grid items-start gap-4 lg:grid-cols-[1.2fr_1fr] lg:gap-6">
					<div className="grid gap-4 lg:gap-6">
					<Card className="space-y-4 text-[17px] leading-relaxed text-pretty text-ink-2">
						<p>
							Das Open Source @ TUM Developer Team (TUM-Dev) besteht aus Freiwilligen,
							Studierenden und Mitarbeitenden. In unserer Freizeit arbeiten wir an
							Projekten, die teilweise schon seit 2011 bestehen.
						</p>
						<p>
							Die erste Idee: eine App, die den Alltag an einer Universität mit über
							40.000 Studierenden und 10.000 Mitarbeitenden leichter macht. Heute ist
							die Campus App mit über 20.000 aktiven Nutzer:innen eine der
							erfolgreichsten Apps an deutschen Universitäten – und viele weitere Ideen
							sind dazugekommen.
						</p>
					</Card>
						<Card className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
							<img
								alt="Dr.-Ing. Alexander Braun"
								className="size-24 shrink-0 rounded-full object-cover"
								height={96}
								loading="lazy"
								src="/avatars/braun.webp"
								width={96}
							/>
							<div>
								<Eyebrow>danke</Eyebrow>
								<h3 className="mt-2 text-xl font-bold">CIO Dr.-Ing. Alexander Braun</h3>
								<p className="mt-2 max-w-2xl leading-relaxed text-ink-2">
									Unterstützt uns finanziell und organisatorisch – und ermöglicht so, dass
									wir unsere Projekte kontinuierlich weiterentwickeln können.
								</p>
							</div>
						</Card>
					</div>
					<Card>
						<ol className="space-y-3">
							{TIMELINE.map((t) => (
								<li className="flex gap-4 rounded-tile bg-tile p-4" key={t.year}>
									<span className="num w-14 shrink-0 text-lg font-semibold text-ink">
										{t.year}
									</span>
									<span className="leading-relaxed text-ink-2">{t.body}</span>
								</li>
							))}
						</ol>
					</Card>
				</div>
			</Section>

			<Section
				caption="Drei Projekte, die du wahrscheinlich schon benutzt hast."
				className="bg-surface"
				eyebrow="projekte"
				title="Was wir betreiben"
			>
				<div className="space-y-4 [&>article]:bg-tile [&>article>div:first-child]:bg-surface">
					<ProjectStory
						contact="app@tum.de"
						eyebrow="Campus App"
						image={
							<div className="relative aspect-[4/3]">
								<PhoneShot className="absolute top-8 left-1/2 w-[40%] -translate-x-1/2" />
							</div>
						}
						title="Vom Infoportal zur Campus-Plattform"
					>
						<p>
							Anfangs eine reine Informationsquelle für Campus-Daten, hat sich die App –
							auf Android wie iOS – mehrmals neu erfunden: neue Richtlinien, bessere
							Usability, neue Funktionen, und manche alte auch wieder raus.
						</p>
						<div className="flex flex-wrap gap-2 pt-1">
							{["Digitaler Studentenausweis", "Mensa", "News & Campus", "Lernräume", "Noten", "Vorlesungen"].map(
								(f) => (
									<Pill className="bg-surface" key={f}>
										{f}
									</Pill>
								),
							)}
						</div>
					</ProjectStory>
					<ProjectStory
						contact="navigatum@tum.de"
						eyebrow="NavigaTUM · seit 2021"
						image={
							<div className="relative aspect-[4/3]">
								<div className="absolute inset-x-5 top-5 sm:inset-x-8 sm:top-8">
									<Screenshot
										alt="NavigaTUM zeigt eine Route über den Campus"
										src={`/screenshots/navigatum-nav-${theme}.webp`}
										trimTop={6.2}
									/>
								</div>
							</div>
						}
						reverse
						title="Räume finden, ohne zu suchen"
					>
						<p>
							Interaktive Campus-Karten mit schneller, tippfehlertoleranter Raumsuche,
							Unterstützung für verschiedene Raumcode-Formate und Turn-by-Turn-Navigation.
							Alle Funktionen gibt es auch über eine offene API.
						</p>
						<p>
							Gerade arbeiten wir an einem einfacheren Weg für Feedback und
							Datenkorrekturen sowie an automatisch erzeugten Karten aus CAD-Daten.
						</p>
					</ProjectStory>
					<ProjectStory
						contact="live@rbg.tum.de"
						eyebrow="TUM.live"
						image={
							<div className="relative aspect-[4/3]">
								<div className="absolute inset-x-5 top-5 sm:inset-x-8 sm:top-8">
									<Screenshot
										alt="TUM.live Startseite mit Vorlesungen"
										src={`/screenshots/tum-live-landing-page-${theme}.webp`}
									/>
								</div>
							</div>
						}
						title="Vorlesungen live und on demand"
					>
						<p>
							Der Streaming-Dienst der School of Computation, Information and
							Technology zeichnet Vorlesungen in ausgestatteten Räumen automatisch auf –
							darunter MW0001, MW2001, MI HS 1–3 und das Audimax.
						</p>
						<p>
							Lehrende stellen vor dem Semester ihre Präferenzen ein, den Rest erledigt
							das System. An anderen Orten kann direkt per OBS oder Zoom gestreamt
							werden.
						</p>
					</ProjectStory>
				</div>
			</Section>

			<CtaBand
				actions={
					<>
						<Btn to="/#einstieg">
							Mitmachen
						</Btn>
						<Btn href={LINKS.newsletter} variant="white">
							Newsletter <ArrowUpRight />
						</Btn>
					</>
				}
				body="Wir wollen die digitale Transformation der Universität weiter mitgestalten – und suchen Leute, die mitbauen."
				eyebrow="unsere zukunft"
				image={{ alt: "Das Team draußen beim GARNIX", src: "/events/garnix25.webp" }}
				title="Gestalte die digitale TUM mit."
			/>
		</>
	);
}
