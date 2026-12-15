import { format } from "date-fns";
import { de } from "date-fns/locale";
import { Btn, Closing, LINKS, PageHeader, Section } from "@/components/site";
import { GithubIcon } from "@/components/ui/github-icon";
import { repoDescription } from "@/data/projects";
import { type Repo, useRepos } from "@/data/remote";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function RepoRow({ repo }: { repo: Repo }) {
	return (
		<li className="grid gap-x-6 gap-y-1 border-b border-line py-3 sm:grid-cols-[minmax(0,1fr)_auto]">
			<div className="min-w-0">
				<a
					className="font-mono text-[14.5px] font-semibold break-words text-ink hover:text-brand-ink hover:underline"
					href={repo.url}
					rel="noopener noreferrer"
					target="_blank"
				>
					{repo.name}
				</a>
				{repo.language && <span className="ml-2 text-xs text-ink-3">{repo.language}</span>}
				<p className="text-sm text-ink-2">{repoDescription(repo.name, repo.description)}</p>
			</div>
			<p className="num flex gap-4 text-sm text-ink-3 sm:justify-end sm:pt-0.5">
				{repo.openIssues > 0 && (
					<a className="text-brand-ink underline" href={`${repo.url}/issues`} rel="noopener noreferrer" target="_blank">
						{plural(repo.openIssues, "offenes Issue", "offene Issues")}
					</a>
				)}
				{repo.openPullRequests > 0 && (
					<a className="text-ink-2 underline" href={`${repo.url}/pulls`} rel="noopener noreferrer" target="_blank">
						{plural(repo.openPullRequests, "PR", "PRs")}
					</a>
				)}
				<span>{repo.stars} Sterne</span>
			</p>
		</li>
	);
}

export default function HelpNeededPage() {
	const state = useRepos();
	const repos = state.status === "ok" ? state.data.repos : [];
	const issues = repos.reduce((n, r) => n + r.openIssues, 0);

	return (
		<>
			<PageHeader
				actions={
					<Btn href={LINKS.github} variant="secondary">
						<GithubIcon /> TUM-Dev auf GitHub
					</Btn>
				}
				lead="Alles, was wir bauen, ist Open Source. Ein offenes Issue ist der einfachste Einstieg: such dir eins aus, und wir helfen dir bei den ersten Schritten."
				title="Projekte"
			/>

			<Section
				caption={
					state.status === "ok"
						? `${repos.length} Repositories, ${issues} offene Issues. Stand: ${format(new Date(state.data.generatedAt), "d. MMMM yyyy", { locale: de })}.`
						: undefined
				}
				title="Woran du mitarbeiten kannst"
			>
				{state.status === "loading" && <p className="text-ink-3">Lädt …</p>}
				{state.status === "error" && (
					<p className="text-ink-2">
						Die Liste konnte gerade nicht geladen werden. Alle Projekte findest du auch direkt
						auf{" "}
						<a className="text-brand-ink underline" href={LINKS.github}>
							GitHub
						</a>
						.
					</p>
				)}
				{state.status === "ok" && (
					<ul className="-mt-3 grid gap-x-10 lg:grid-cols-2">
						{repos.map((r) => (
							<RepoRow key={r.name} repo={r} />
						))}
					</ul>
				)}
			</Section>

			<Closing
				actions={
					<>
						<Btn to="/contact">Idee einreichen</Btn>
						<Btn href={LINKS.newsletter} variant="secondary">
							Newsletter
						</Btn>
					</>
				}
				body="Die Liste zeigt unsere bestehenden Projekte. Neue Ideen und Kooperationen sind genauso willkommen, egal ob fertiges Konzept oder erster Gedanke."
				title="Eigene Projektidee?"
			/>
		</>
	);
}
