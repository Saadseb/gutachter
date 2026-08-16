import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: string;
  title: ReactNode;
  lead?: ReactNode;
};

export function SectionHeading({ index, title, lead }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <Reveal>
        <p className="label flex items-center gap-3">
          <span className="text-signal">{index}</span>
          <span className="h-px w-10 bg-line-strong" />
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 font-display text-[clamp(1.9rem,4.5vw,3.25rem)] leading-[1.06] font-medium tracking-tight text-balance text-chalk">
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={0.12}>
          <p className="mt-5 text-lg text-pretty">{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
