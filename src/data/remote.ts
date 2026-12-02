import { useEffect, useState } from "react";

const EVENTS_URL =
	"https://raw.githubusercontent.com/TUM-Dev/Website/refs/heads/event-data/scheduled_events.json";
const REPOS_URL =
	"https://raw.githubusercontent.com/TUM-Dev/Website/refs/heads/github-data/github_repos.json";

export type EventType = "coding" | "meeting" | "event";

export interface TeamEvent {
	title: string;
	description: string;
	location: string;
	startTimestamp: number;
	endTimestamp: number;
	type: EventType;
}

export interface Repo {
	name: string;
	description: string | null;
	url: string;
	language: string | null;
	stars: number;
	openIssues: number;
	openPullRequests: number;
}

interface RawEvent {
	name: string;
	description?: string;
	entity_metadata?: { location?: string } | null;
	scheduled_start_time: string;
	scheduled_end_time: string;
}

export type Remote<T> =
	| { status: "loading" }
	| { status: "error" }
	| { status: "ok"; data: T };

// one request per page load, shared by every component that asks
const cache = new Map<string, Promise<unknown>>();
function load<T>(url: string, parse: (json: unknown) => T): Promise<T> {
	let p = cache.get(url);
	if (!p) {
		p = fetch(url).then((r) => {
			if (!r.ok) throw new Error(`HTTP ${r.status}`);
			return r.json();
		});
		p.catch(() => cache.delete(url));
		cache.set(url, p);
	}
	return p.then(parse);
}

function useRemote<T>(url: string, parse: (json: unknown) => T): Remote<T> {
	const [state, setState] = useState<Remote<T>>({ status: "loading" });
	// biome-ignore lint/correctness/useExhaustiveDependencies: parse is static per hook
	useEffect(() => {
		let alive = true;
		load(url, parse).then(
			(data) => alive && setState({ data, status: "ok" }),
			() => alive && setState({ status: "error" }),
		);
		return () => {
			alive = false;
		};
	}, [url]);
	return state;
}

const parseEvents = (json: unknown): TeamEvent[] =>
	(json as RawEvent[])
		.map((e) => {
			const name = e.name.toLowerCase();
			return {
				description: e.description ?? "",
				endTimestamp: new Date(e.scheduled_end_time).getTime(),
				location: e.entity_metadata?.location || "Online",
				startTimestamp: new Date(e.scheduled_start_time).getTime(),
				title: e.name,
				type: name.includes("coding")
					? "coding"
					: name.includes("meeting")
						? "meeting"
						: "event",
			} satisfies TeamEvent;
		})
		.filter((e) => e.startTimestamp <= e.endTimestamp)
		.sort((a, b) => a.startTimestamp - b.startTimestamp);

export interface RepoData {
	generatedAt: string;
	repos: Repo[];
}
const parseRepos = (json: unknown): RepoData => {
	const d = json as RepoData;
	// only show repos people actually use; sorted by stars in the source
	return { generatedAt: d.generatedAt, repos: d.repos.filter((r) => r.stars > 3) };
};

export const useEvents = () => useRemote(EVENTS_URL, parseEvents);
export const useRepos = () => useRemote(REPOS_URL, parseRepos);
