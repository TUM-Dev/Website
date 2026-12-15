import { format } from "date-fns";
import { de } from "date-fns/locale";
import type { Person } from "@/data/team";
import type { TeamEvent } from "@/data/remote";
import { cn } from "@/lib/utils";
import { GithubIcon } from "./ui/github-icon";

const icsStamp = (t: number) =>
	new Date(t).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsEscape = (s: string) => s.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");

/** A tiny .ics file, so "add to calendar" works without a third-party widget. */
export function icsHref(e: TeamEvent) {
	const ics = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//Open Source @ TUM//tum.dev//DE",
		"BEGIN:VEVENT",
		`UID:${e.startTimestamp}-${encodeURIComponent(e.title)}@tum.dev`,
		`DTSTAMP:${icsStamp(e.startTimestamp)}`,
		`DTSTART:${icsStamp(e.startTimestamp)}`,
		`DTEND:${icsStamp(e.endTimestamp)}`,
		`SUMMARY:${icsEscape(e.title)}`,
		`LOCATION:${icsEscape(e.location)}`,
		`DESCRIPTION:${icsEscape(e.description)}`,
		"END:VEVENT",
		"END:VCALENDAR",
	].join("\r\n");
	return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

const time = (t: number) => format(t, "HH:mm", { locale: de });

/** One event as a ruled row: date on the left, what and where on the right. */
export const EventRow = ({
	event,
	upcoming,
}: {
	event: TeamEvent;
	upcoming?: boolean;
}) => (
	<article className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 border-b border-line py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
		<p className="num text-sm text-ink-2">
			<span className={cn("block font-semibold whitespace-nowrap", upcoming ? "text-brand-ink" : "text-ink")}>
				{format(event.startTimestamp, "d. MMM yyyy", { locale: de })}
			</span>
			<span className="whitespace-nowrap">
				{format(event.startTimestamp, "EEEEEE", { locale: de })}, {time(event.startTimestamp)}-
				{time(event.endTimestamp)}
			</span>
		</p>
		<div className="min-w-0">
			<h3 className="font-sans text-[15px] leading-snug font-semibold">{event.title}</h3>
			<p className="text-sm break-words text-ink-3">{event.location}</p>
			{upcoming && event.description && (
				<p className="mt-1.5 line-clamp-3 text-sm text-ink-2">{event.description}</p>
			)}
			{upcoming && (
				<a
					className="mt-1.5 inline-block text-sm text-brand-ink underline"
					download={`${event.title}.ics`}
					href={icsHref(event)}
				>
					In den Kalender (.ics)
				</a>
			)}
		</div>
	</article>
);

const initials = (name: string) =>
	name
		.split(" ")
		.map((p) => p[0])
		.join("")
		.slice(0, 2);

export const Avatar = ({ person, size = 40 }: { person: Person; size?: number }) =>
	person.avatar ? (
		<img
			alt=""
			className="shrink-0 rounded-full bg-surface object-cover"
			height={size}
			loading="lazy"
			src={person.avatar}
			width={size}
		/>
	) : (
		<span
			aria-hidden
			className="flex shrink-0 items-center justify-center rounded-full bg-surface text-ink-3"
			style={{ fontSize: size * 0.36, height: size, width: size }}
		>
			{initials(person.name)}
		</span>
	);

/** A person as a ruled row: photo, name, role and project, GitHub link. */
export const PersonRow = ({ person }: { person: Person }) => (
	<li className="flex min-w-0 items-center gap-3 border-b border-line py-2.5">
		<Avatar person={person} />
		<div className="min-w-0 flex-1">
			<p className="truncate font-semibold text-ink">{person.name}</p>
			<p className="text-sm text-ink-3">
				{person.role}
				{person.project && `, ${person.project}`}
			</p>
		</div>
		{person.github && (
			<a
				aria-label={`${person.name} auf GitHub`}
				className="flex size-9 shrink-0 items-center justify-center rounded-ui text-ink-3 hover:bg-surface hover:text-ink"
				href={`https://github.com/${person.github}`}
				rel="noopener noreferrer"
				target="_blank"
			>
				<GithubIcon className="size-4" />
			</a>
		)}
	</li>
);

/** A product screenshot, framed by a hairline. trimTop removes a header bar (% of width). */
export const Screenshot = ({
	src,
	alt,
	trimTop = 0,
	className,
}: {
	src: string;
	alt: string;
	trimTop?: number;
	className?: string;
}) => (
	<div className={cn("overflow-hidden rounded-ui border border-line bg-page", className)}>
		<img
			alt={alt}
			className="shot block w-full"
			loading="lazy"
			src={src}
			style={{ marginTop: trimTop ? `-${trimTop}%` : undefined }}
		/>
	</div>
);

/** The Campus App screenshot, framed like any other screenshot. */
export const PhoneShot = ({ className }: { className?: string }) => (
	<div className={cn("overflow-hidden rounded-ui border border-line bg-white", className)}>
		<img
			alt="Startbildschirm der TUM Campus App mit Abfahrtszeiten und News"
			className="shot block aspect-[1080/1851] w-full object-cover"
			loading="lazy"
			src="/screenshots/android_1.webp"
		/>
	</div>
);
