import { format } from "date-fns";
import { de } from "date-fns/locale";
import { ArrowUpRight, CircleDot, GitPullRequest, Lightbulb, Star } from "lucide-react";
import { Btn, CtaBand, Hero, LINKS, Pill, Section } from "@/components/site";
import { GithubIcon } from "@/components/ui/github-icon";
import { repoDescription } from "@/data/projects";
import { type Repo, useRepos } from "@/data/remote";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function RepoCard({ repo }: { repo: Repo }) {
	return (
		<article className="flex flex-col rounded-card bg-surface p-6">
			<div className="flex items-start justify-between gap-4">
				<h3 className="min-w-0 text-xl font-extrabold [hyphens:manual]">
					<a
						className="break-words hover:text-brand-ink"
						href={repo.url}
						rel="noopener noreferrer"
						target="_blank"
					>
						{repo.name}
					</a>
				</h3>
				<span className="flex shrink-0 items-center gap-2">
					{repo.language && <Pill>{repo.language}</Pill>}
					<span className="num flex items-center gap-1 text-sm text-ink-3">
						<Star className="size-4" /> {repo.stars}
					</span>
				</span>
			</div>
			<p className="mt-2 text-[15px] leading-relaxed text-pretty text-ink-2">
				{repoDescription(repo.name, repo.description)}
			</p>
			<div className="mt-auto grid grid-cols-2 gap-2 pt-5">
				<a
					className="flex items-center gap-2 rounded-tile bg-tile px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-brand-soft"
					href={`${repo.url}/issues`}
					rel="noopener noreferrer"
					target="_blank"
				>
					<CircleDot className="size-4 text-ink-3" />
					<span className="num">{plural(repo.openIssues, "Issue", "Issues")}</span>
				</a>
				<a
					className="flex items-center gap-2 rounded-tile bg-tile px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-brand-soft"
					href={`${repo.url}/pulls`}
					rel="noopener noreferrer"
					target="_blank"
				>
					<GitPullRequest className="size-4 text-ink-3" />
					<span className="num">{plural(repo.openPullRequests, "PR", "PRs")}</span>
				</a>
			</div>
		</article>
	);
}

export default function HelpNeededPage() {
	const state = useRepos();
	const repos = state.status === "ok" ? state.data.repos : [];
	const sum = (k: "openIssues" | "openPullRequests" | "stars") =>
		state.status === "ok" ? repos.reduce((n, r) => n + r[k], 0) : "…";

	return (
		<>
			<Hero
				actions={
					<Btn href={LINKS.github}>
						<GithubIcon /> TUM-Dev auf GitHub
					</Btn>
				}
				figures={[
					{ label: "aktive Repositories", value: state.status === "ok" ? repos.length : "…" },
					{ label: "offene Issues", value: sum("openIssues") },
					{ label: "offene Pull Requests", value: sum("openPullRequests") },
					{ label: "Sterne auf GitHub", value: sum("stars") },
				]}
				label="projekte · hilfe gesucht"
				lead="Alles, was wir bauen, ist Open Source. Ein offenes Issue ist der einfachste Einstieg – such dir eins aus, und wir helfen dir bei den ersten Schritten."
				title="Such dir ein Projekt aus."
			/>

			<Section
				caption={
					state.status === "ok" ? (
						<span className="num text-sm text-ink-3">
							Stand: {format(new Date(state.data.generatedAt), "d. MMMM yyyy", { locale: de })}
						</span>
					) : undefined
				}
				eyebrow="repositories"
				title="Woran du mitarbeiten kannst"
			>
				{state.status === "loading" && (
					<div className="grid gap-4 md:grid-cols-2">
						{["a", "b", "c", "d", "e", "f"].map((k) => (
							<div className="h-44 animate-pulse rounded-card bg-surface" key={k} />
						))}
					</div>
				)}
				{state.status === "error" && (
					<div className="rounded-card bg-surface p-8">
						<p className="text-lg text-ink-2">
							Die Liste konnte gerade nicht geladen werden – alle Projekte findest du
							auch direkt auf GitHub.
						</p>
						<Btn className="mt-5" href={LINKS.github}>
							<GithubIcon /> Zu GitHub
						</Btn>
					</div>
				)}
				{state.status === "ok" && (
					<div className="grid gap-4 md:grid-cols-2">
						{repos.map((r) => (
							<RepoCard key={r.name} repo={r} />
						))}
					</div>
				)}
			</Section>

			<CtaBand
				actions={
					<>
						<Btn to="/contact">
							<Lightbulb /> Idee einreichen
						</Btn>
						<Btn href={LINKS.newsletter} variant="white">
							Newsletter <ArrowUpRight />
						</Btn>
					</>
				}
				body="Die Liste zeigt unsere bestehenden Projekte. Neue Ideen und Kooperationen sind genauso willkommen – egal ob fertiges Konzept oder erster Gedanke."
				eyebrow="neue ideen willkommen"
				image={{ alt: "Unser Stand auf der Student Club Fair", src: "/events/student-club-fair24.webp" }}
				title="Eigene Projektidee?"
			/>
		</>
	);
}
