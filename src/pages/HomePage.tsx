import { useTheme } from "next-themes";
import { Link } from "react-router-dom";
import { EventRow, PersonRow, PhoneShot } from "@/components/blocks";
import {
	Btn,
	Closing,
	LINKS,
	PageHeader,
	Section,
	SectionHead,
	TextLink,
} from "@/components/site";
import { PROJECTS, type Project, repoDescription } from "@/data/projects";
import { type Repo, type TeamEvent, useEvents, useRepos } from "@/data/remote";
import { GALLERY, TEAM } from "@/data/team";

const HERO_PHOTO = "/events/tunix25.webp";

function ProjectEntry({ project, repo }: { project: Project; repo?: Repo }) {
	const { resolvedTheme } = useTheme();
	const src =
		resolvedTheme === "dark" && project.image.dark ? project.image.dark : project.image.light;
	const phone = project.repo === "campus_flutter";
	const url = repo?.url ?? `https://github.com/TUM-Dev/${project.repo}`;
	return (
		<article className="flex flex-col">
			<a
				className="block aspect-[16/10] overflow-hidden rounded-ui border border-line bg-surface"
				href={url}
				rel="noopener noreferrer"
				tabIndex={-1}
				target="_blank"
			>
				{phone ? (
					<PhoneShot className="mx-auto mt-5 w-[38%]" />
				) : (
					<img
						alt={project.image.alt}
						className="shot block w-full"
						loading="lazy"
						src={src}
						style={{
							marginTop: project.image.trimTop ? `-${project.image.trimTop}%` : undefined,
						}}
					/>
				)}
			</a>
			<h3 className="mt-4 text-xl font-bold">
				<a
					className="hover:text-brand-ink hover:underline"
					href={url}
					rel="noopener noreferrer"
					target="_blank"
				>
					{project.name}
				</a>
			</h3>
			<p className="mt-1 text-ink-2">{project.what}</p>
			<p className="mt-2 text-sm text-ink-3">{project.stack.join(", ")}</p>
			{repo && (
				<p className="num text-sm text-ink-3">
					{repo.stars} Sterne,{" "}
					<a
						className="text-brand-ink underline"
						href={`${repo.url}/issues`}
						rel="noopener noreferrer"
						target="_blank"
					>
						{repo.openIssues} offene Issues
					</a>
				</p>
			)}
		</article>
	);
}

function MoreRepos({ repos }: { repos: Repo[] }) {
	if (repos.length === 0) return null;
	return (
		<div className="mt-12">
			<SectionHead
				action={<TextLink to="/mitmachen">Alle Repositories</TextLink>}
				as="h3"
				title="Weitere Repositories"
			/>
			<ul className="-mt-6 columns-1 gap-8 md:columns-2">
				{repos.slice(0, 6).map((r) => (
					<li className="break-inside-avoid border-b border-line" key={r.name}>
						<a
							className="group block py-2"
							href={r.url}
							rel="noopener noreferrer"
							target="_blank"
						>
							<span className="font-mono text-[14.5px] font-semibold text-ink group-hover:text-brand-ink group-hover:underline">
								{r.name}
							</span>
							{r.language && <span className="ml-2 text-xs text-ink-3">{r.language}</span>}
							<span className="block text-sm text-ink-2">
								{repoDescription(r.name, r.description)}
							</span>
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}

const CODING_NIGHT = [
	{ label: "Wann", text: "Abends, meist 19 bis 22 Uhr" },
	{ label: "Wo", text: "Karlstraße 45, 5. Stock" },
	{ label: "Mitbringen", text: "Laptop und ein Projekt, einen Bug oder eine Idee" },
	{ label: "Anmeldung", text: "Keine. Einfach vorbeikommen." },
];

function Events() {
	const events = useEvents();
	const now = Date.now();
	const list: TeamEvent[] = events.status === "ok" ? events.data : [];
	const upcoming = list.filter((e) => e.endTimestamp >= now);
	const past = list
		.filter((e) => e.endTimestamp < now)
		.reverse()
		.slice(0, 3);
	return (
		<div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
			<div>
				<SectionHead as="h3" title="Als Nächstes" />
				<div className="-mt-6">
					{upcoming.slice(0, 2).map((e) => (
						<EventRow event={e} key={e.title + e.startTimestamp} upcoming />
					))}
					{events.status !== "loading" && upcoming.length === 0 && (
						<p className="border-b border-line py-3 text-ink-2">
							Der nächste Termin steht noch nicht fest.
						</p>
					)}
				</div>
				<dl className="mt-8 grid grid-cols-[7rem_minmax(0,1fr)] gap-y-2 text-[15px]">
					{CODING_NIGHT.map((f) => (
						<div className="contents" key={f.label}>
							<dt className="text-ink-3">{f.label}</dt>
							<dd className="text-ink">{f.text}</dd>
						</div>
					))}
				</dl>
				<p className="mt-6 text-ink-2">Neue Termine kündigen wir über den Newsletter an.</p>
				<div className="mt-4 flex flex-wrap gap-2">
					<Btn href={LINKS.newsletter}>Newsletter abonnieren</Btn>
					<Btn href={LINKS.mail} variant="secondary">
						app@tum.de
					</Btn>
				</div>
			</div>
			<div>
				<SectionHead as="h3" title="Zuletzt" />
				<div className="-mt-6">
					{events.status === "loading" && <p className="py-3 text-ink-3">Lädt...</p>}
					{events.status !== "loading" &&
						(past.length > 0 ? (
							past.map((e) => <EventRow event={e} key={e.title + e.startTimestamp} />)
						) : (
							<p className="py-3 text-ink-3">Termine konnten gerade nicht geladen werden.</p>
						))}
				</div>
			</div>
		</div>
	);
}

function Gallery() {
	return (
		<ul className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
			{GALLERY.filter((p) => p.src !== HERO_PHOTO).slice(0, 6).map((p) => (
				<li key={p.src}>
					<figure>
						<img
							alt={p.alt}
							className="aspect-[4/3] w-full rounded-ui bg-surface object-cover"
							loading="lazy"
							src={p.src}
						/>
						<figcaption className="mt-2 text-sm text-ink-2">{p.caption}</figcaption>
					</figure>
				</li>
			))}
		</ul>
	);
}

export default function HomePage() {
	const repos = useRepos();
	const repoList = repos.status === "ok" ? repos.data.repos : [];
	const byName = new Map(repoList.map((r) => [r.name, r]));
	const openIssues = repoList.reduce((n, r) => n + r.openIssues, 0);
	const featured = PROJECTS.slice(0, 3);

	return (
		<>
			<PageHeader
				actions={
					<>
						<Btn to="/#einstieg">Mitmachen</Btn>
						<Btn to="/mitmachen" variant="secondary">
							Projekte ansehen
						</Btn>
					</>
				}
				aside={
					<figure>
						<div className="relative">
							<img
								alt="Das Team abends auf Liegestühlen im Park"
								className="aspect-[3/2] w-full rounded-ui object-cover"
								src={HERO_PHOTO}
							/>
							<p className="absolute top-3 left-3 rounded-ui bg-brand px-2.5 py-1 text-sm font-semibold text-white">
								Offen für alle Studiengänge
							</p>
						</div>
						<figcaption className="mt-2 text-sm text-ink-3">
							Einmal im Monat: Team-Meeting mit Ideen, Problemen und Fortschritt
						</figcaption>
					</figure>
				}
				lead="Wir sind Studierende und bauen NavigaTUM, TUM.live und die Campus App. Open Source, in unserer Freizeit."
				title="Bau mit uns an Software für die ganze TUM"
			/>

			<Section
				action={<TextLink to="/mitmachen">Alle Projekte</TextLink>}
				caption={
					repos.status === "ok"
						? `Echte Produkte, allein die Campus App nutzen seit 2011 über 20.000 Leute. ${repoList.length} aktive Repositories, ${openIssues} offene Issues.`
						: "Echte Produkte, allein die Campus App nutzen seit 2011 über 20.000 Leute."
				}
				id="projekte"
				title="Woran wir bauen"
			>
				<div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
					{featured.map((p) => (
						<ProjectEntry key={p.name} project={p} repo={byName.get(p.repo)} />
					))}
				</div>
				<MoreRepos repos={repoList.filter((r) => !featured.some((p) => p.repo === r.name))} />
			</Section>

			<Section id="einstieg" narrow title="So steigst du ein">
				<p className="text-[17px] leading-relaxed text-ink-2">
					Komm zur{" "}
					<Link className="text-brand-ink underline" to="/#termine">
						nächsten Coding Night
					</Link>
					. Dort sitzen wir zusammen, bauen an unseren Projekten und helfen uns gegenseitig. Mit
					dir suchen wir ein erstes{" "}
					<Link className="text-brand-ink underline" to="/mitmachen">
						Issue
					</Link>
					, das zu dir passt, egal ob Rust, Go, Flutter oder Web. Nach dem Review landet dein
					Code in Apps, die Studierende jeden Tag benutzen.
				</p>
				<p className="mt-3 text-ink-2">
					Erfahrung mit unseren Projekten brauchst du nicht. Design, Hardware und Events zählen
					genauso wie Code.
				</p>
			</Section>

			<Section
				caption="Coding Nights, Hacking Days und Team-Events, meistens in der Karlstraße 45 oder in Garching."
				id="termine"
				title="Wann wir uns treffen"
			>
				<Events />
			</Section>

			<Section
				caption="Jedes Projekt hat einen Lead. Sprich uns bei der Coding Night einfach an."
				id="team"
				title="Die Leute dahinter"
			>
				<ul className="-mt-3 grid grid-cols-[minmax(0,1fr)] gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
					{TEAM.map((p) => (
						<PersonRow key={p.name} person={p} />
					))}
				</ul>
			</Section>

			<Section title="Nicht nur Code">
				<Gallery />
			</Section>

			<Closing
				actions={
					<>
						<Btn href={LINKS.mail}>Schreib uns</Btn>
						<Btn to="/verein-beitreten" variant="secondary">
							Mitglied werden
						</Btn>
					</>
				}
				body="Schreib uns kurz, wer du bist und worauf du Lust hast. Wir melden uns und nehmen dich zur nächsten Coding Night mit."
				title="Komm einfach vorbei"
			/>
		</>
	);
}
