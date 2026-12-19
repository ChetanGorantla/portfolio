import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { notFound } from "@/content";
import { pageTitle } from "@/lib/routes";

export const metadata: Metadata = { title: { absolute: pageTitle(String(notFound.code)) } };

export default function NotFound() {
  return (
    <>
      <SectionHeader title={notFound.title} count={notFound.code} note={notFound.note} />

      {/* Line art in the logo mark's style: 1.5px olive strokes, the floor is a rule line. */}
      <svg viewBox="0 0 320 150" role="img" aria-label={notFound.illustration} className="block h-auto w-full max-w-120 text-olive">
        <line x1="0" y1="140" x2="320" y2="140" className="stroke-rule" strokeWidth="1" />
        <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* tail, straight up with a curl */}
          <path d="M214 70 C 232 56, 230 30, 244 20 C 254 13, 264 22, 256 30" />
          {/* back and rump, high in the air */}
          <path d="M100 120 C 128 98, 166 72, 200 66 C 220 62, 228 80, 216 94" />
          {/* belly */}
          <path d="M102 137 C 132 128, 162 112, 188 100" />
          {/* hind legs, standing */}
          <path d="M216 94 L 214 140 L 224 140" />
          <path d="M188 100 L 190 140 L 200 140" />
          {/* front leg, crumpled */}
          <path d="M112 134 L 126 140 L 136 140" />
          {/* head, squashed into the floor */}
          <path d="M102 140 C 104 126, 94 119, 79 119 C 62 119, 52 128, 54 140" />
          {/* ears */}
          <path d="M70 121 L 74 105 L 83 119" />
          <path d="M88 120 L 102 109 L 100 126" />
          {/* x eye */}
          <path d="M70 127 L 75 132 M 75 127 L 70 132" />
          {/* whiskers */}
          <path d="M58 132 L 42 128 M 57 136 L 40 136" />
          {/* impact lines */}
          <path d="M36 118 L 28 110 M 44 112 L 42 102 M 28 128 L 18 126" />
        </g>
        {/* dizzy orbit */}
        <ellipse cx="82" cy="96" rx="26" ry="6" fill="none" className="stroke-olive-soft" strokeWidth="1" />
        <circle cx="58" cy="97" r="2" className="fill-olive" />
        <circle cx="100" cy="91" r="2" className="fill-olive" />
      </svg>

      <Link href={notFound.back.href} className="mt-6 inline-block font-mono text-small">
        <span aria-hidden="true">←</span> {notFound.back.label}
      </Link>
    </>
  );
}
