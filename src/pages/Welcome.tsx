import { useEffect, useState } from "react";
import { Button, Card, Tag } from "../components/atoms";
import { Table, ThemeSwitch } from "../components/organisms";
import "./Welcome.css";

/*
 * The reviewers' front door: the case study, told in the first person by the designer.
 * Presentation page, in English. Built from Prism components and semantic tokens.
 */

const sections = [
  { id: "w-challenge", title: "The challenge" },
  { id: "w-process", title: "How I worked" },
  { id: "w-decisions", title: "Key design decisions" },
  { id: "w-home", title: "Why Home goes further" },
  { id: "w-polish", title: "Where I polished most" },
  { id: "w-hands", title: "Where it took my hands" },
  { id: "w-review", title: "Notes for reviewers" },
  { id: "w-next", title: "What I want to explore next" },
  { id: "w-closing", title: "Closing" },
];

const contributions = [
  "Design system evolution",
  "Tokens",
  "Components and specs",
  "Interaction rules",
  "Accessibility",
  "Motion",
  "Light and dark",
  "Invoice payment flow",
  "iOS review screen",
  "Prototype in code",
];

const steps = [
  { name: "Understand", text: "I read the brief, the kit, the brand and its voice before touching a screen, to separate what had to stay from what could grow." },
  { name: "Define", text: "I set the rules of the work: one token source, semantic tokens only in product code, specs next to components and one pull request per decision area." },
  { name: "Explore", text: "I tested ideas as proofs of concept in Claude artifacts before bringing them into the project, so weak ideas were cheap to drop." },
  { name: "Build", text: "I brought what worked into code with Claude Code, guided by my references for how tokens, components and interactions should be organized." },
  { name: "Verify and refine", text: "I reviewed it on screen, one detail at a time, and sent each correction back into the system, not just into the screen where I saw it." },
];

const decisions = [
  {
    title: "Elevate what was already good",
    text: "Prism's tokens and components were a solid base, but the goal asked for more. I evolved them instead of replacing them, so each change reaches screens through the system.",
  },
  {
    title: "A light that belongs to Clara",
    text: "Halos of light give Clara Intelligence its own presence: it shows when Clara is reading, suggesting or done. Words and icons always say the same thing, so meaning never depends on the light.",
  },
  {
    title: "Why Clara Intelligence changed colors",
    swatch: true,
    text: "The brand guide gives AI a purple gradient. I retired it: it reads as another company's signature look and doesn't combine with the tones Clara already uses. The light now runs through Clara's green and blue, with a yellow that gives it its own identity. That yellow is a new color, outside the original palette, so it is labeled Beta and has its own token: changing it never changes a warning. It is never used for text or status, and words and icons carry the meaning. This is a deliberate departure from the guide, and one I want to talk through. The purple stays in the tokens, documented as retired.",
  },
  {
    title: "Texture with a brand reason",
    text: "Insight cards carry a grid, a brand glow and sparkles. The texture ties the key numbers to Clara's identity. It is decorative and hidden from assistive technology.",
  },
  {
    title: "Motion is a setting",
    text: "“Reducir movimiento” lives in the product's settings. It starts from the system setting, so people who already asked for less motion get it from the first screen, and they can still change it here.",
  },
  {
    title: "Light and dark as one system",
    text: "Dark mode is about comfort, choice and accessibility. Both themes come from the same semantic tokens and pass the same contrast gate. It may also save energy on OLED screens; I did not measure performance.",
  },
  {
    title: "A change travels with its components",
    text: "A working rule for every pull request and commit: fix the shared component, not the page, and update the components and specs it affects. I treat this as part of the design system, not as cleanup.",
  },
  {
    title: "Accessibility checks that run by themselves",
    text: "The build stops if a listed color pair fails contrast or an automated axe test fails. Today it runs with the build command; running it on every pull request in CI is the next step.",
  },
];

const polish = [
  {
    where: "Clara Intelligence: halo, mark and gradient",
    why: "It carries the most meaning and the most risk. It has to feel new, stay on brand and still read in light, dark and reduced motion.",
  },
  {
    where: "Home: insight cards, spend chart and tasks",
    why: "It is the first screen that says whether Prism evolved. Information there has to be easy to scan and lead somewhere.",
  },
  {
    where: "Switches, tabs and segmented controls",
    why: "Small controls exposed inconsistencies fast. I turned one-off styles into components with sizes, states, keyboard behavior and specs.",
  },
  {
    where: "The invoice flow: actions, keyboard and motion",
    why: "A person is about to pay. Button order and size, focus that follows the work and motion that explains the reading all affect trust.",
  },
  {
    where: "The pages that present the work",
    why: "Reviewers should spend their attention on the design, so headers, spacing, themes and narrow screens share one structure.",
  },
];

type Fix = { id: string; miss: string; fix: string };
const fixes: Fix[] = [
  { id: "1", miss: "The halo was reported as orbiting. It never moved.", fix: "I caught it on screen. The light was rebuilt and checked by reading its movement over time." },
  { id: "2", miss: "An outside reference's rule replaced Clara's sparkle with a ring.", fix: "I reverted it: a reference never overrides the brand." },
  { id: "3", miss: "A theme change turned the Intelligence mark dark on its gradient.", fix: "I caught it. It got its own token, checked against the gradient." },
  { id: "4", miss: "Page styles overrode system components to get a tab look.", fix: "I stopped it. Tabs became a real component, with a new rule: fix the core." },
  { id: "5", miss: "The moon in the theme switch was invisible, and the AI reported it as fine.", fix: "I flagged it twice. The color was fixed in the component." },
  { id: "6", miss: "With reduced motion on, card numbers still jumped.", fix: "I found it with my system setting. The number now appears at its final value." },
];

const tour = [
  { href: "#/components", name: "Components", text: "Foundations to organisms, with interaction rules and their status." },
  { href: "#/tokens", name: "Tokens", text: "Primitive and semantic tokens, iOS differences and governance." },
  { href: "#/before-after", name: "Before and after", text: "The kit's Home against the evolved one, side by side or split." },
  { href: "#/home", name: "Home", text: "The product screen. Theme and motion live under “Configuración”." },
  { href: "#/pagar", name: "Pay invoice", text: "The full flow. Try the sample invoices: all good, unsure, misread and unreadable." },
  { href: "#/flujo", name: "Scan flows", text: "The flow staged case by case, with who does each step." },
  { href: "#/ios", name: "Mobile iOS", text: "The review screen, its annotations and how the app would communicate the flow." },
];

const limits = [
  "On Mobile iOS, only the review screen is designed in full. The other moments are a proposal, and the mockup is not interactive.",
  "VoiceOver, large Dynamic Type and Reduce Motion on iOS need a real build.",
  "A screen reader pass and an end-to-end keyboard walkthrough of the payment steps are still pending. Details are in docs/accessibility.md.",
  "Some destinations, such as the sections under “Configuración”, are placeholders.",
];

/** The section in view, for the index. */
function useSectionInView() {
  const [current, setCurrent] = useState(sections[0].id);
  useEffect(() => {
    // The current section is the last one whose top has passed the upper third of the window. At the very
    // bottom it's the last section, which may be too short to ever reach that line.
    const update = () => {
      const line = window.innerHeight / 3;
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let found = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) found = s.id;
      }
      setCurrent(atEnd ? sections[sections.length - 1].id : found);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  // A shared link to a section lands on it, since the page renders after the browser looked for the anchor.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id.startsWith("w-")) document.getElementById(id)?.scrollIntoView?.();
  }, []);
  return current;
}

function Section({ id, children, lead }: { id: string; children: React.ReactNode; lead?: string }) {
  const n = sections.findIndex((s) => s.id === id);
  return (
    <section id={id} className="welcome__section" aria-labelledby={`${id}-title`}>
      <p className="welcome__number" aria-hidden="true">
        {String(n + 1).padStart(2, "0")}
      </p>
      <h2 id={`${id}-title`} className="welcome__h2">
        {sections[n].title}
      </h2>
      {lead && <p className="welcome__lead">{lead}</p>}
      {children}
    </section>
  );
}

export function Welcome() {
  const current = useSectionInView();
  return (
    <div className="welcome" lang="en">
      <header className="welcome__hero">
        <p className="welcome__eyebrow">Case study · Evolve Prism</p>
        <h1 className="welcome__title">Welcome. This is how I evolved Prism.</h1>
        <p className="welcome__intro">
          I took Clara's design system and pushed it to feel modern and less like old-school fintech, without giving up accessibility or usability. I owned this challenge end to end: the
          decisions, the system, the prototype and the checks. Here is what I did, why I did it and where it still has room to grow.
        </p>
        <ThemeSwitch className="page-theme" locale="en" />
      </header>

      <Card className="welcome__facts">
        <dl className="welcome__facts-grid">
          <div>
            <dt>My role</dt>
            <dd>Product Designer</dd>
          </div>
          <div>
            <dt>For</dt>
            <dd>Finance teams using Clara, and the team that builds Prism</dd>
          </div>
          <div className="welcome__facts-wide">
            <dt>What I worked on</dt>
            <dd>
              <ul className="welcome__chips">
                {contributions.map((c) => (
                  <li key={c}>
                    <Tag>{c}</Tag>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </Card>

      <div className="welcome__body">
        <nav className="welcome__index" aria-label="In this case study">
          <ol>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={current === s.id ? "location" : undefined}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="welcome__content">
          <Section id="w-challenge">
            <div className="welcome__grid">
              <Card>
                <h3 className="welcome__h3">The problem</h3>
                <p>Prism worked, but it felt like old-school fintech. It had to feel modern while keeping Clara's logo and palette, and without losing accessibility or usability.</p>
              </Card>
              <Card>
                <h3 className="welcome__h3">What had to be proven</h3>
                <p>
                  A before and after of an existing screen, an invoice payment flow where Clara Intelligence reads, doubts and gets things wrong, the same review screen on a native
                  platform, and what all of it asked of the system. Everything had to meet WCAG 2.2 AA.
                </p>
              </Card>
            </div>
          </Section>

          <Section id="w-process" lead="I worked as a design sprint with a design thinking mindset, with AI inside every stage. AI gave me speed; the criteria, the references and the final call stayed with me.">
            <ol className="welcome__steps">
              {steps.map((s, i) => (
                <li key={s.name}>
                  <Card>
                    <p className="welcome__step-number" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="welcome__h3">{s.name}</h3>
                    <p>{s.text}</p>
                  </Card>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="w-decisions" lead="If we only had a few minutes, these are the decisions I would walk you through.">
            <ol className="welcome__list">
              {decisions.map((d) => (
                <li key={d.title}>
                  <Card>
                    <h3 className="welcome__h3">{d.title}</h3>
                    {/* The light itself, from its token. Decorative: the text says what the colors are. */}
                    {d.swatch && <div className="welcome__swatch" aria-hidden="true" />}
                    <p>{d.text}</p>
                  </Card>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="w-home" lead="In a dashboard like this, information is everything. I think we can take it further than showing it.">
            <p>
              I kept the structure of the original Home, and I used it to propose how Prism's components can do more. Clara's insight card, the figures above the spend chart, the credit line
              shown as usage and the new pending task all push in one direction: information that leads to a smart, contextual action, so people don't have to dig, or guess where to take
              care of what they are looking at.
            </p>
            <Card className="welcome__note">
              <h3 className="welcome__h3">Read this with the before and after</h3>
              <p>
                This goes beyond what tokens and components alone would change: some content is different from the original screen, on purpose. It is a proposal. Several of its links don't
                lead to a destination yet.
              </p>
            </Card>
          </Section>

          <Section id="w-polish" lead="Rough is fine where it doesn't matter. These are the places where it did.">
            <ul className="welcome__list">
              {polish.map((p) => (
                <li key={p.where}>
                  <Card>
                    <h3 className="welcome__h3">{p.where}</h3>
                    <p>{p.why}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="w-hands" lead="This was an orchestration that took shape as I went: reading the foundations, understanding them, then using my own knowledge and references to turn them into something more complex and scalable.">
            <p>
              I brought information-architecture references for tokens, components and interactions. I also tried the emilkowalski skill, but it didn't work as I expected, so I discarded it
              and built the sample as a proof of concept in Claude artifacts. Proving concepts there before moving them into the code was key to working faster and using the tools better. I opened Figma only a few times, to edit an image I couldn't get right with instructions or web references. And a lot of the quality
              came from looking: reviewing on screen and not taking “it works” for an answer.
            </p>
            <Card padding="none">
              <Table
                caption="What the AI got wrong, and what happened next"
                columns={[
                  { key: "miss", header: "What the AI got wrong", render: (f: Fix) => f.miss },
                  { key: "fix", header: "What happened next", render: (f: Fix) => f.fix },
                ]}
                rows={fixes}
                rowKey={(f) => f.id}
              />
            </Card>
            <p className="welcome__small">The complete record is in docs/ai-log.md.</p>
          </Section>

          <Section id="w-review" lead="A suggested tour. Each page has its own address.">
            <ol className="welcome__tour">
              {tour.map((t) => (
                <li key={t.href}>
                  <a href={t.href}>{t.name}</a>
                  <span>{t.text}</span>
                </li>
              ))}
            </ol>
            <Card className="welcome__note">
              <h3 className="welcome__h3">Important notes</h3>
              <ul className="welcome__bullets">
                <li>The product speaks Spanish (Mexico). The case and its documentation are in English.</li>
                <li>The data is the kit's sample data. The kit is confidential, so the repository stays private.</li>
                <li>The history is in pull requests against main. The instructions I gave my AI tools are in CLAUDE.md.</li>
                {limits.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Card>
          </Section>

          <Section id="w-next">
            <p>
              One thing I would love to explore at Clara is how this system adapts to iOS and Android. It is a challenge that really intrigues me, above all making it happen together with the
              engineering team: deciding what is shared, what stays native and how one change in the system reaches every platform.
            </p>
          </Section>

          <Section id="w-closing">
            <Card variant="insight" insight={{ focus: "bottom-right", sparkles: [{ x: 90, y: 18, size: "md", delay: 600 }] }} className="welcome__closing">
              <p>
                This challenge turned out to be much more than I expected. It sparked real interest from the moment I opened the ZIP with all the resources and assets and started organizing
                the work in a clear way.
              </p>
              <p>
                I was surprised by how fast I could build something this complex. It moved and motivated me, and I love where this is heading: using AI tools to achieve more in the creative
                process and in building digital products.
              </p>
              <p>
                I hope my passion for creating memorable digital products with this new way of working shows in what you are about to see. I am more than sure my contribution will go beyond
                what you expect, and I would love to know more about what is coming next for Clara.
              </p>
              <p className="welcome__thanks">Thank you for taking the time to review my work.</p>
              <Button onClick={() => (window.location.hash = "#/components")}>Start the tour</Button>
            </Card>
          </Section>
        </div>
      </div>
    </div>
  );
}
