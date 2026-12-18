"use client";
import { ArrowUpRight } from 'lucide-react';
import { BookingAnchor } from "@/components/afiliados/BookingAnchor";

const variantStyles = {
  button:
    "justify-center rounded-md bg-terracotta px-5 py-3 text-center text-white hover:bg-primary-dark focus-visible:outline-night",
  text: "text-terracotta underline underline-offset-4 hover:no-underline focus-visible:outline-night",
  card: "w-full justify-center rounded-md bg-terracotta px-4 py-2 text-center text-white hover:bg-primary-dark focus-visible:outline-night",
  light:
    "justify-center rounded-md bg-white px-4 py-2 text-center text-night hover:bg-background-light focus-visible:outline-white",
};
export default function EnglishBookingLink({
  href,
  partner,
  campaign,
  placement = "english-contextual",
  content = "english-pilot",
  variant = "button",
  className,
  unavailableText = "Booking links are temporarily unavailable. Use the official information linked above.",
  newTabText = "affiliate link, opens in a new tab",
  children,
}: {
  href: string | null;
  partner: "guruwalk" | "tiqets" | "official";
  campaign: string;
  placement?: string;
  content?: string;
  variant?: "button" | "text" | "card" | "light";
  /** Replaces the variant style, e.g. to reuse the article booking button. */
  className?: string;
  /** Shown instead of the link when the affiliate URL cannot be built. */
  unavailableText?: string;
  /** Screen-reader note after the link text, in the page language. */
  newTabText?: string;
  children: React.ReactNode;
}) {
  if (!href) return <p>{unavailableText}</p>;
  return (
    <BookingAnchor
      href={href}
      target="_blank"
      rel={partner === "official" ? "noopener noreferrer" : "sponsored noopener noreferrer"}
      className={className ?? `inline-flex min-h-12 items-center gap-2 font-body text-sm font-bold leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${variantStyles[variant]}`}
      tracking={{
        affiliate_partner: partner,
        affiliate_campaign: campaign,
        affiliate_content: content,
        affiliate_placement: placement,
      }}
    >
      {children}
      <ArrowUpRight aria-hidden="true" size={15} className="inline-block shrink-0 align-middle" />
      <span className="sr-only"> ({partner === 'official' ? 'BOL' : newTabText})</span>
    </BookingAnchor>
  );
}
