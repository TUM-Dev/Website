import { format } from "date-fns";
import { de } from "date-fns/locale";
import { CalendarPlus, MapPin } from "lucide-react";
import type { Person } from "@/data/team";
import type { TeamEvent } from "@/data/remote";
import { cn } from "@/lib/utils";
import { GithubIcon } from "./ui/github-icon";
import { Pill } from "./site";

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

/** Big date block + title + where/when. */
export const EventRow = ({
	event,
	upcoming,
}: {
	event: TeamEvent;
	upcoming?: boolean;
}) => (
	<article
		className={cn(
			"flex gap-4 rounded-tile p-4 sm:gap-5 sm:p-5",
			upcoming ? "bg-brand-soft" : "bg-tile",
		)}
	>
		<div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-[10px] bg-surface py-2 text-center">
			<span className="num text-2xl leading-none font-semibold text-ink">
				{format(event.startTimestamp, "d")}
			</span>
			<span className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-ink-3">
				{format(event.startTimestamp, "MMM", { locale: de }).replace(".", "")}
			</span>
			<span className="num text-[11px] text-ink-3">{format(event.startTimestamp, "yyyy")}</span>
		</div>
		<div className="min-w-0 flex-1">
			<h3 className="text-[17px] leading-snug font-bold">{event.title}</h3>
			<p className="num mt-0.5 text-[13px] text-ink-3">
				{format(event.startTimestamp, "EEEE", { locale: de })} ·{" "}
				{time(event.startTimestamp)}–{time(event.endTimestamp)}
			</p>
			<p className="mt-1 flex min-w-0 items-start gap-1.5 text-sm text-ink-2">
				<MapPin className="mt-0.5 size-3.5 shrink-0" />
				<span className="min-w-0 break-words">{event.location}</span>
			</p>
			{upcoming && event.description && (
				<p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-ink-2">
					{event.description}
				</p>
			)}
			{upcoming && (
				<a
					className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline"
					download={`${event.title}.ics`}
					href={icsHref(event)}
				>
					<CalendarPlus className="size-4" /> In den Kalender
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

export const Avatar = ({ person, size = 56 }: { person: Person; size?: number }) =>
	person.avatar ? (
		<img
			alt=""
			className="shrink-0 rounded-full bg-tile object-cover"
			height={size}
			loading="lazy"
			src={person.avatar}
			width={size}
		/>
	) : (
		<span
			aria-hidden
			className="flex shrink-0 items-center justify-center rounded-full bg-brand-soft font-display font-bold text-brand-ink"
			style={{ fontSize: size * 0.34, height: size, width: size }}
		>
			{initials(person.name)}
		</span>
	);

export const PersonTile = ({ person }: { person: Person }) => (
	<div className="flex min-h-[108px] items-center gap-4 rounded-tile bg-tile p-4">
		<Avatar person={person} />
		<div className="min-w-0 flex-1">
			<p className="truncate font-display text-[16px] font-bold text-ink">{person.name}</p>
			<p className="truncate text-sm text-ink-2">{person.role}</p>
			{person.project && (
				<Pill className="mt-2 bg-surface px-2.5 py-0.5 text-[12px]">
					{person.project}
				</Pill>
			)}
		</div>
		{person.github && (
			<a
				aria-label={`${person.name} auf GitHub`}
				className="flex size-10 shrink-0 items-center justify-center rounded-full text-ink-3 hover:bg-surface hover:text-ink"
				href={`https://github.com/${person.github}`}
				rel="noopener noreferrer"
				target="_blank"
			>
				<GithubIcon className="size-[18px]" />
			</a>
		)}
	</div>
);

/**
 * A product screenshot as a "window": full width, never cropped left/right,
 * only the bottom may run out of the frame. trimTop removes a header bar (% of width).
 */
export const Screenshot = ({
	src,
	alt,
	trimTop = 0,
}: {
	src: string;
	alt: string;
	trimTop?: number;
}) => (
	<div className="overflow-hidden rounded-[10px] bg-surface shadow-[0_18px_40px_-24px_rgba(7,33,64,0.45)]">
		<img
			alt={alt}
			className="shot block w-full"
			loading="lazy"
			src={src}
			style={{ marginTop: trimTop ? `-${trimTop}%` : undefined }}
		/>
	</div>
);

/** The Campus App screenshot in one consistent phone frame. */
export const PhoneShot = ({ className }: { className?: string }) => (
	<div
		className={cn(
			"rounded-[30px] bg-band p-2 shadow-[0_30px_60px_-30px_rgba(7,33,64,0.55)]",
			className,
		)}
	>
		<img
			alt="Startbildschirm der TUM Campus App mit Abfahrtszeiten und News"
			className="shot block aspect-[1080/1851] w-full rounded-[23px] bg-white object-cover"
			loading="lazy"
			src="/screenshots/android_1.webp"
		/>
	</div>
);
