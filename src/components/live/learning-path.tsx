import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { academy, pictures, school } from "@/lib/site-content";
import Arrive from "./arrive";

const [, standards, , science] = academy.courses;
const exams = ["NEET", "JEE", "CET", "NDA"].filter((name) => academy.exams.some((exam) => exam.short === name));

const places = {
  school: { href: "/school", name: school.displayName, picture: pictures.veranda, stops: school.stages.map((stage, index) => ({ title: stage as string, text: "Stage " + (index + 1) })) },
  academy: { href: "/academy", name: academy.displayName, picture: pictures.wide, stops: [
    { title: "Standards 1 to 10", text: standards.text as string },
    { title: science.title, text: science.text },
    { title: exams.join(", ").replace(/, ([^,]*)$/, " and $1"), text: "Guidance for these examinations" }
  ] }
};
type Place = keyof typeof places;
const stops = (["school", "academy"] as const).flatMap((place: Place) => places[place].stops.map((stop, order) => ({ ...stop, place, order })));

/**
 * One line from Play Group to the entrance examinations. It runs along the ground and up around a window at every stop,
 * and the windows grow with the child. The stops of this page open onto a picture; the others link to the other page.
 */
export default function LearningPath({ here }: { here: Place }) {
  return (
    <>
      <ol className="path">
        {stops.map(({ title, text, place, order }, index) => {
          const mine = place === here, { href, name, picture, stops: group } = places[place];
          const height = 96 + index * 14;
          const line = `M-5 ${height}H0V16A16 16 0 0 1 16 0H84A16 16 0 0 1 100 16V${height}H105`;
          const label = <><strong>{title}</strong><span>{text}</span></>;
          return (
            <li key={title} className={"path-stop" + (mine ? " is-mine" : "")} style={{ "--i": index, "--k": order, "--of": group.length, "--h": height } as CSSProperties} data-arrive="">
              <i className="path-turn" aria-hidden="true" />
              <div className="path-frame" aria-hidden="true">
                <div className="path-window"><div className="path-view">{mine ? <Image src={picture.src} alt="" fill sizes="(max-width: 699px) 280px, 700px" /> : null}</div></div>
                <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" focusable="false"><path d={line} /><path className="path-ink" d={line} pathLength={1} /></svg>
              </div>
              <i className="path-run" aria-hidden="true" />
              {mine ? <div className="path-label">{label}</div> : <Link className="path-label" href={href}>{label}<span className="cnl-sr">, at {name}</span></Link>}
            </li>
          );
        })}
      </ol>
      <Arrive />
    </>
  );
}
