import {
	ArrowRight,
	ArrowUpRight,
	CircleDot,
	Clock,
	Laptop,
	Mail,
	MapPin,
	Sparkles,
	Star,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Link } from "react-router-dom";
import { EventRow, PersonTile, PhoneShot, Screenshot } from "@/components/blocks";
import { Btn, Card, CtaBand, Eyebrow, Hero, LINKS, Pill, Section } from "@/components/site";
import { PROJECTS, type Project, repoDescription } from "@/data/projects";
import { type Repo, type TeamEvent, useEvents, useRepos } from "@/data/remote";
import { GALLERY, TEAM } from "@/data/team";
import { cn } from "@/lib/utils";

const HERO_PHOTOS = [
	{ alt: "Das Team abends im Park", src: "/events/tunix25.webp" },
	{ alt: "Team beim Aufbau von Servern", src: "/events/server-bau24.webp" },
	{ alt: "Team-Dinner nach dem Treffen", src: "/events/mc-donalds24.webp" },
];

function HeroPhotos() {
	return (
		<div className="relative grid grid-cols-5 gap-3 sm:grid-rows-2">
			<span className="absolute -top-3 left-4 z-10 -rotate-3 rounded-full bg-accent-hi px-4 py-2 font-display text-sm font-extrabold text-accent-ink shadow-lg sm:-top-4 sm:-left-3">
				Einsteiger:innen willkommen
			</span>
			<img
				alt={HERO_PHOTOS[0].alt}
				className="col-span-5 row-span-1 aspect-[16/8] h-full w-full rounded-card object-cover sm:col-span-3 sm:row-span-2 sm:aspect-auto"
				src={HERO_PHOTOS[0].src}
			/>
			{HERO_PHOTOS.slice(1).map((p) => (
				<img
					alt={p.alt}
					className="col-span-5 hidden aspect-[4/3] h-full w-full rounded-tile object-cover sm:col-span-2 sm:block"
					key={p.src}
					src={p.src}
				/>
			))}
		</div>
	);
}

function ProjectCard({ project, repo, wide }: { project: Project; repo?: Repo; wide?: boolean }) {
	const { resolvedTheme } = useTheme();
	const src =
		resolvedTheme === "dark" && project.image.dark ? project.image.dark : project.image.light;
	const phone = project.repo === "campus_flutter";
	return (
		<a
			className={cn(
				"group flex flex-col overflow-hidden rounded-card bg-surface transition-transform hover:-translate-y-0.5",
				wide && "md:col-span-2 md:flex-row",
			)}
			href={repo?.url ?? `https://github.com/TUM-Dev/${project.repo}`}
			rel="noopener noreferrer"
			target="_blank"
		>
			<div
				className={cn(
					"relative m-3 mb-0 overflow-hidden rounded-tile bg-tile",
					wide ? "aspect-[16/11] md:m-3 md:mr-0 md:aspect-auto md:w-[58%]" : "aspect-[16/10]",
				)}
			>
				{phone ? (
					<PhoneShot className="absolute top-6 left-1/2 w-[44%] -translate-x-1/2" />
				) : (
					<div className="absolute inset-x-4 top-4 sm:inset-x-6 sm:top-6">
						<Screenshot alt={project.image.alt} src={src} trimTop={project.image.trimTop} />
					</div>
				)}
			</div>
			<div className={cn("flex flex-1 flex-col p-6 sm:p-7", wide && "md:justify-center md:p-10")}>
				<p className="text-sm font-medium text-ink-3">{project.tagline}</p>
				<h3 className={cn("mt-1 font-extrabold", wide ? "text-3xl sm:text-4xl" : "text-2xl")}>
					{project.name}
				</h3>
				<p className="mt-3 leading-relaxed text-pretty text-ink-2">{project.what}</p>
				<div className="mt-5 flex flex-wrap gap-2">
					{project.stack.map((s) => (
						<Pill key={s}>{s}</Pill>
					))}
				</div>
				<div className="mt-auto flex items-center justify-between gap-4 pt-6">
					{repo ? (
						<span className="num flex gap-4 text-sm text-ink-2">
							<span className="flex items-center gap-1.5">
								<Star className="size-4" /> {repo.stars}
							</span>
							<span className="flex items-center gap-1.5">
								<CircleDot className="size-4" /> {repo.openIssues} Issues
							</span>
						</span>
					) : (
						<span />
					)}
					<span className="flex items-center gap-1 text-sm font-semibold text-brand-ink">
						Code <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
					</span>
				</div>
			</div>
		</a>
	);
}

function MoreRepos({ repos }: { repos: Repo[] }) {
	return (
		<div className="flex flex-col rounded-card bg-surface p-6 sm:p-8 md:col-span-2">
			<div className="flex flex-wrap items-end justify-between gap-4">
				<div>
					<p className="text-sm font-medium text-ink-3">Kleiner, aber genauso offen</p>
					<h3 className="mt-1 text-2xl font-extrabold">Und noch mehr</h3>
				</div>
				<Link className="flex items-center gap-1 text-sm font-semibold text-brand-ink hover:underline" to="/mitmachen">
					Alle mit offenen Issues <ArrowRight className="size-4" />
				</Link>
			</div>
			<ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
				{(repos.length ? repos : Array.from({ length: 6 }, () => null)).slice(0, 6).map((r, i) =>
					r ? (
						<li key={r.name}>
							<a
								className="group flex h-full flex-col rounded-tile bg-tile p-4 transition-colors hover:bg-brand-soft"
								href={r.url}
								rel="noopener noreferrer"
								target="_blank"
							>
								<span className="flex items-center justify-between gap-2">
									<span className="truncate font-display font-bold text-ink">{r.name}</span>
									{r.language && <span className="num shrink-0 text-xs text-ink-3">{r.language}</span>}
								</span>
								<span className="mt-1 text-sm text-ink-2">{repoDescription(r.name, r.description)}</span>
							</a>
						</li>
					) : (
						// biome-ignore lint/suspicious/noArrayIndexKey: static skeletons
						<li className="h-20 animate-pulse rounded-tile bg-tile" key={i} />
					),
				)}
			</ul>
		</div>
	);
}

const STEPS = [
	{
		body: "Bei der Coding Night sitzen wir zusammen, bauen an unseren Projekten und helfen uns gegenseitig. Einsteiger:innen sind ausdrücklich willkommen.",
		title: "Komm vorbei",
	},
	{
		body: "Alles liegt offen auf GitHub. Wir suchen mit dir ein erstes Issue, das zu dir passt – egal ob Rust, Go, Flutter oder Web.",
		title: "Such dir ein Issue",
	},
	{
		body: "Nach dem Review landet dein Code in Apps, die Studierende jeden Tag benutzen. Mehr Praxis bekommst du in keiner Vorlesung.",
		title: "Bring es live",
	},
];

const CODING_NIGHT_FACTS = [
	{ icon: Clock, text: "Abends, meist 19–22 Uhr" },
	{ icon: MapPin, text: "Karlstraße 45, 5. Stock" },
	{ icon: Laptop, text: "Laptop mitbringen – Projekt, Bug oder Idee" },
	{ icon: Sparkles, text: "Keine Agenda, keine Anmeldung, Einsteiger:innen willkommen" },
];

function Events() {
	const events = useEvents();
	const now = Date.now();
	const list: TeamEvent[] = events.status === "ok" ? events.data : [];
	const upcoming = list.filter((e) => e.endTimestamp >= now);
	const past = list.filter((e) => e.endTimestamp < now).reverse().slice(0, 3);
	return (
		<div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_1fr] lg:gap-6">
			<Card className="min-w-0">
				<Eyebrow>{upcoming.length > 0 ? "als nächstes" : "coding night"}</Eyebrow>
				{upcoming.length > 0 && (
					<div className="mt-5 space-y-3">
						{upcoming.slice(0, 2).map((e) => (
							<EventRow event={e} key={e.title + e.startTimestamp} upcoming />
						))}
					</div>
				)}
				<h3 className="mt-5 text-2xl font-bold">
					{upcoming.length > 0 ? "So läuft eine Coding Night" : "Einfach vorbeikommen"}
				</h3>
				<ul className="mt-5 grid gap-2 sm:grid-cols-2">
					{CODING_NIGHT_FACTS.map((f) => (
						<li className="flex items-start gap-3 rounded-tile bg-tile p-4" key={f.text}>
							<f.icon className="mt-0.5 size-5 shrink-0 text-ink-2" strokeWidth={1.75} />
							<span className="text-[15px] leading-snug text-ink">{f.text}</span>
						</li>
					))}
				</ul>
				<p className="mt-6 leading-relaxed text-ink-2">
					{upcoming.length > 0
						? "Weitere Termine kündigen wir über den Newsletter an."
						: "Der nächste Termin steht noch nicht fest – wir kündigen ihn über den Newsletter an."}
				</p>
				<div className="mt-4 grid gap-3 sm:flex sm:flex-wrap">
					<Btn href={LINKS.newsletter}>Newsletter abonnieren</Btn>
					<Btn href={LINKS.mail} variant="secondary">
						<Mail /> app@tum.de
					</Btn>
				</div>
			</Card>
			<Card className="min-w-0">
				<Eyebrow>zuletzt</Eyebrow>
				<div className="mt-5 space-y-3">
					{events.status === "loading" &&
						["a", "b", "c"].map((k) => (
							<div className="h-24 animate-pulse rounded-tile bg-tile" key={k} />
						))}
					{events.status !== "loading" &&
						(past.length > 0 ? (
							past.map((e) => <EventRow event={e} key={e.title + e.startTimestamp} />)
						) : (
							<p className="text-ink-3">Termine konnten gerade nicht geladen werden.</p>
						))}
				</div>
			</Card>
		</div>
	);
}

function Gallery() {
	// first photo is large; the rest fill a tight grid
	return (
		<div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
			{GALLERY.slice(0, 8).map((p, i) => (
				<figure
					className={cn(
						"group relative overflow-hidden rounded-tile bg-tile",
						i === 0 && "col-span-2 row-span-2",
						i === 3 && "md:col-span-2",
					)}
					key={p.src}
				>
					<img
						alt={p.alt}
						className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
						loading="lazy"
						src={p.src}
					/>
					<figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pt-16 pb-3.5 text-sm leading-snug font-semibold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.6)]">
						{p.caption}
					</figcaption>
				</figure>
			))}
		</div>
	);
}

export default function HomePage() {
	const repos = useRepos();
	const repoList = repos.status === "ok" ? repos.data.repos : [];
	const byName = new Map(repoList.map((r) => [r.name, r]));
	const openIssues = repoList.reduce((n, r) => n + r.openIssues, 0);
	const pending = repos.status === "loading" ? "…" : "–";

	return (
		<>
			<Hero
				actions={
					<>
						<Btn to="/#einstieg">
							Mitmachen <ArrowRight />
						</Btn>
						<Btn to="/mitmachen" variant="white">
							Projekte ansehen
						</Btn>
					</>
				}
				aside={<HeroPhotos />}
				figures={[
					{ label: "aktive Nutzer:innen", value: "20k+" },
					{ label: "Projektstart der App", value: "2011" },
					{ label: "aktive Repositories", value: repoList.length || pending },
					{ label: "offene Issues", value: openIssues || pending },
				]}
				label="Hochschulgruppe an der TUM"
				lead={
					<>
						Wir sind Studierende, die NavigaTUM, TUM.live und die Campus App
						entwickeln – Open Source, in unserer Freizeit. Du willst mitbauen? Dann
						bist du hier richtig.
					</>
				}
				title={
					<>
						Bau mit uns an Software für die ganze&nbsp;TUM.
					</>
				}
			/>

			<Section
				action={
					<Btn to="/mitmachen" variant="secondary">
						Alle Projekte <ArrowRight />
					</Btn>
				}
				caption="Echte Produkte mit echten Nutzer:innen – und alle Open Source."
				eyebrow="Projekte"
				id="projekte"
				title="Woran wir bauen"
			>
				<div className="grid gap-4 md:grid-cols-2 lg:gap-5">
					{PROJECTS.slice(0, 3).map((p, i) => (
						<ProjectCard key={p.name} project={p} repo={byName.get(p.repo)} wide={i === 0} />
					))}
					<MoreRepos
						repos={repoList.filter((r) => !PROJECTS.slice(0, 3).some((p) => p.repo === r.name))}
					/>
				</div>
			</Section>

			<Section
				caption="Du brauchst keine Erfahrung mit unseren Projekten – nur Lust, etwas zu bauen. Design, Hardware und Events zählen genauso wie Code."
				className="bg-surface"
				eyebrow="Mitmachen"
				id="einstieg"
				title="So steigst du ein"
			>
				<ol className="grid gap-4 md:grid-cols-3">
					{STEPS.map((s, i) => (
						<li className="rounded-card bg-tile p-6 sm:p-7" key={s.title}>
							<span className="num inline-flex size-12 items-center justify-center rounded-full bg-accent-hi text-lg font-semibold text-accent-ink">
								0{i + 1}
							</span>
							<h3 className="mt-6 text-xl font-bold">{s.title}</h3>
							<p className="mt-2 leading-relaxed text-pretty text-ink-2">{s.body}</p>
						</li>
					))}
				</ol>
				<div className="mt-6 grid gap-3 sm:flex">
					<Btn to="/#termine" variant="secondary">
						So läuft eine Coding Night <ArrowRight />
					</Btn>
				</div>
			</Section>

			<Section
				caption="Coding Nights, Hacking Days und Team-Events – meistens in der Karlstraße 45 oder in Garching."
				eyebrow="Termine"
				id="termine"
				title="Wann wir uns treffen"
			>
				<Events />
			</Section>

			<Section
				caption="Jedes Projekt hat einen Lead – sprich uns bei der Coding Night einfach an."
				className="bg-surface"
				eyebrow="Team"
				id="team"
				title="Die Leute dahinter"
			>
				<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{TEAM.map((p) => (
						<PersonTile key={p.name} person={p} />
					))}
				</div>
			</Section>

			<Section
				caption="Server aufbauen, Livestreams betreuen, auf Konferenzen gehen – und danach zusammen essen."
				eyebrow="Einblicke"
				title="Nicht nur Code"
			>
				<Gallery />
			</Section>

			<CtaBand
				actions={
					<>
						<Btn href={LINKS.mail}>
							<Mail /> Schreib uns
						</Btn>
						<Btn to="/verein-beitreten" variant="white">
							Mitglied werden
						</Btn>
					</>
				}
				body="Schreib uns kurz, wer du bist und worauf du Lust hast – wir melden uns und nehmen dich zur nächsten Coding Night mit."
				eyebrow="lust bekommen?"
				image={{ alt: "Campus-App-Sticker mit dem Spruch „Zumindest die ist exzellent“", position: "70% 85%", src: "/events/sticker.webp" }}
				title="Komm einfach vorbei."
			/>
		</>
	);
}

