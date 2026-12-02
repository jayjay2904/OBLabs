import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EarlyAccessForm } from "@/components/early-access-form";
import { site } from "@/data/site";

const title = "CueIQ early sign-up";
const description = "CueIQ is a pool coaching app for Android, coming soon. Sign up free for launch news and an early sign-up reward.";
const image = { url: "/cueiq/early-access-share.png", width: 1200, height: 630, alt: "CueIQ, AI powered pool coach" };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/early-access/" },
  openGraph: { title, description, url: `${site.url}/early-access/`, siteName: site.name, type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image.url] },
};

const points = [
  ["Photograph your table", "and get suggested shots for clearing it with reds or yellows."],
  ["See shots from a player’s view,", "looking down the line behind the cue ball."],
  ["Experiment in Shot Lab", "with aim, power and spin."],
  ["Practise with training drills", "and keep score."],
] as const;

export default function Page() {
  return <div className="cq">
    <section className="cqHero"><div className="container cqSignupGrid">
      <div className="cqHeroCopy">
        <Image src="/cueiq/logo.png" alt="CueIQ, AI powered pool coach" width={340} height={117} priority />
        <p className="cqLabel">Coming soon to Android</p>
        <h1>Get early news about CueIQ</h1>
        <p>CueIQ is a pool coaching app. Sign up before launch for an early sign-up reward.</p>
        <a className="button cqButton cqSignupJump" href="#sign-up">Sign up <span>↓</span></a>
        <ul className="cqSignupPoints">{points.map(([lead, rest]) => <li key={lead}><strong>{lead}</strong> {rest}</li>)}</ul>
        <p><Link href="/products/cueiq/">See more about CueIQ →</Link></p>
      </div>
      <div className="cqSignupCard" id="sign-up">
        <EarlyAccessForm />
        <p><strong>What you’re signing up for:</strong> emails about CueIQ’s launch and your early sign-up reward. Signing up is free, there’s no obligation to buy, and you can unsubscribe at any time.</p>
        <p>We’ll send you an email to confirm your address, so please click the link in it.</p>
        <p>We store the list using EmailOctopus. Read our <Link href="/privacy/#early-access">privacy policy</Link>. Form not showing? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </div></section>
  </div>;
}
