import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Statement } from "@/components/Statement";
import { Reveal } from "@/components/Reveal";
import { Accordion } from "@/components/Accordion";
import { ReadMore } from "@/components/ReadMore";
import { Credentials } from "@/components/Credentials";
import { ColorSpotlight } from "@/components/ColorSpotlight";
import { CREDENTIALS } from "@/data/credentials";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return { title: t("titleAbout") };
}

type TeamMember = {
  name: string;
  role: string;
  /** short credential line (cert, years, notable finding) — omit rather than invent */
  credential?: string;
  linkedin: string;
  avatar: string;
  initials: string;
};

const TEAM: TeamMember[] = [
  {
    name: "Michael Douglas",
    role: "CEO & Founder",
    linkedin: "https://www.linkedin.com/in/michael-bullet",
    avatar: "/team/md.webp",
    initials: "MD",
  },
  {
    name: "Kevin Almeida",
    role: "UX Designer",
    linkedin: "https://www.linkedin.com/in/kevin-almeida-365601113",
    avatar: "/team/kev.webp",
    initials: "KA",
  },
  {
    name: "Maielin Hauschild",
    role: "VP of Marketing",
    linkedin: "https://www.linkedin.com/in/mai%C3%A9lin-hauschild",
    avatar: "/team/hausch.webp",
    initials: "MH",
  },
];

type Props = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("About");
  const tCred = await getTranslations("Credentials");
  const tContact = await getTranslations("Contact");
  const showCredentials = CREDENTIALS.length > 0;

  const milestones = [
    { date: t("tl1d"), title: t("tl1t"), body: t("tl1") },
    { date: t("tl2d"), title: t("tl2t"), body: t("tl2") },
    { date: t("tl3d"), title: t("tl3t"), body: t("tl3") },
    { date: t("tl4d"), title: t("tl4t"), body: t("tl4") },
  ];

  return (
    <>
      <SiteNav locale={locale as Locale} pathname="/about" />

      <ColorSpotlight as="header" className="page-hero relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.14]"
          style={{ backgroundImage: "url('/brandkit/heroidea.png')" }}
          aria-hidden="true"
        />
        <div className="color-spot-cover" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[var(--bg)] via-transparent to-[var(--bg)]"
          aria-hidden="true"
        />
        <div className="wrap relative z-10">
          <span className="page-kicker">
            <span className="diamond" />
            {t("kicker")}
          </span>
          <h1
            dangerouslySetInnerHTML={{
              __html: t
                .raw("h1")
                .replaceAll("<gold>", '<span class="gold">')
                .replaceAll("</gold>", "</span>"),
            }}
          />
        </div>
      </ColorSpotlight>

      <section id="historia">
        <div className="wrap">
          {/* mascot lives outside Reveal: its transform would trap the
              screen-blend that sinks the art's black matte into the page */}
          <Reveal>
            <div className="sec-label">
              <span className="idx">01</span>
              <span>{t("sec1")}</span>
            </div>
            <ReadMore moreLabel={t("moreLabel")} lessLabel={t("lessLabel")}>
              <Statement className="mission-statement mt-[52px]" text={t("lede")} />
              <Statement
                className="mission-note mt-10 max-w-[60ch] text-[15.5px] leading-[1.68] text-(--muted-fg)"
                text={t("note")}
              />
            </ReadMore>
          </Reveal>
        </div>
      </section>

      <section id="marcos">
        <div className="wrap">
          <Reveal>
            <div className="sec-label">
              <span className="idx">02</span>
              <span>{t("tlSec")}</span>
            </div>
            <div className="cap-head">
              <h2>{t("tlH2")}</h2>
              <p>{t("tlIntro")}</p>
            </div>
            <Accordion
              items={milestones.map((m) => ({
                title: (
                  <span className="flex items-center gap-4">
                    <span className="text-[12px] font-bold tracking-[0.1em] text-(--gold) uppercase tabular-nums">
                      {m.date}
                    </span>
                    <span>{m.title}</span>
                  </span>
                ),
                body: m.body,
              }))}
            />
          </Reveal>
        </div>
      </section>

      <section id="time">
        <div className="wrap">
          <Reveal>
            <div className="sec-label">
              <span className="idx">03</span>
              <span>{t("tmSec")}</span>
            </div>
            <div className="cap-head">
              <h2>{t("tmH2")}</h2>
              <p>{t("tmIntro")}</p>
            </div>
            <div className="team-grid">
              {TEAM.map((member) => (
                <a
                  key={member.name}
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="team-card"
                >
                  <Image
                    className="tm-avatar"
                    src={member.avatar}
                    alt={member.name}
                    width={56}
                    height={56}
                  />
                  <div>
                    <h3>{member.name}</h3>
                    <p className="tm-role">{member.role}</p>
                    {member.credential && <p className="tm-credential">{member.credential}</p>}
                  </div>
                  <span className="tm-in">LinkedIn ↗</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {showCredentials && (
        <section id="credenciais">
          <div className="wrap">
            <Reveal>
              <div className="sec-label">
                <span className="idx">04</span>
                <span>{tCred("sectionLabel")}</span>
              </div>
              <Credentials heading={tCred("heading")} intro={tCred("intro")} />
            </Reveal>
          </div>
        </section>
      )}

      <ColorSpotlight as="section" id="contato" className="contact-banner">
        <Image
          src="/brandkit/Gárgula Cibernética e Matriz BináriaCOntact.png"
          alt=""
          width={1916}
          height={821}
          className="contact-banner-bg"
          aria-hidden="true"
        />
        <div className="color-spot-cover" aria-hidden="true" />
        <div className="contact-banner-overlay">
          <Reveal>
            <div className="sec-label">
              <span className="idx">{showCredentials ? "05" : "04"}</span>
              <span>{tContact("sectionLabel")}</span>
            </div>
            <h2>{tContact("heading")}</h2>
            <div className="btn-row">
              <a
                href={`mailto:${tContact("email")}`}
                className="btn-tactical"
                target="_blank"
                rel="noopener noreferrer"
              >
                {tContact("email")}
              </a>
            </div>
          </Reveal>
        </div>
        <p className="contact-manifesto">{tContact("sub")}</p>
      </ColorSpotlight>

      <SiteFooter />
    </>
  );
}
