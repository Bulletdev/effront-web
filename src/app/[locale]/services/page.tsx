import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Icon } from "@/components/Icon";
import { Statement } from "@/components/Statement";
import { Reveal } from "@/components/Reveal";
import { ColorSpotlight } from "@/components/ColorSpotlight";
import { Carousel } from "@/components/Carousel";
import { SERVICES } from "@/data/services";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return { title: t("titleServices") };
}

type Props = { params: Promise<{ locale: string }> };

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tServ = await getTranslations("Services");

  const overview = SERVICES.map((s) => ({
    ...s,
    eyebrow: (tServ.raw(s.id) as { eyebrow: string }).eyebrow,
    tagline: (tServ.raw(s.id) as { tagline: string }).tagline,
  }));

  return (
    <>
      <SiteNav locale={locale as Locale} pathname="/services" />

      <ColorSpotlight as="header" className="page-hero">
        <div className="color-spot-cover" aria-hidden="true" />
        <div className="wrap">
          <div className="page-hero-grid">
            <div>
              <span className="page-kicker">
                <span className="diamond" />
                {tServ("sectionLabel")}
              </span>
              <h1>{tServ("heading")}</h1>
              <Statement className="page-lede" text={tServ("pageIntro")} />
            </div>
            <div className="page-hero-art" aria-hidden="true">
              <Image src="/illustrations/sophistication.svg" alt="" width={800} height={600} />
            </div>
          </div>
        </div>
      </ColorSpotlight>

      <section>
        <div className="wrap">
          <Reveal>
            <Carousel>
              {overview.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="card card-pad card-interactive flex flex-col gap-3"
                >
                  <Icon name={s.icon} size={22} />
                  <span className="text-[12px] font-bold tracking-[0.1em] text-(--teal) uppercase">
                    {s.eyebrow}
                  </span>
                  <p className="text-[15px] leading-[1.5] text-(--fg)">{s.tagline}</p>
                </a>
              ))}
            </Carousel>
          </Reveal>
        </div>
      </section>

      <section className="prod-section">
        {overview.map((s, i) => {
          const copy = tServ.raw(s.id) as {
            eyebrow: string;
            name: string;
            body: string;
            features: string[];
            builtFor: string[];
          };
          const bandArt: Partial<Record<typeof s.id, string>> = {
            platformPentest: "/illustrations/penetration.svg",
            exploitSimulation: "/illustrations/red-team.svg",
          };
          const art = bandArt[s.id];
          return (
            <Reveal key={s.id}>
              <ColorSpotlight className={`prod-band ${i % 2 === 1 ? "alt" : ""}`} id={s.id}>
                {art && (
                  <>
                    <div className="prod-band-art" aria-hidden="true">
                      <Image src={art} alt="" width={800} height={600} />
                    </div>
                    <div className="color-spot-cover" aria-hidden="true" />
                  </>
                )}
                <div className="wrap">
                  <span className="prod-eyebrow">{copy.eyebrow}</span>
                  <div className="prod-head">
                    <Icon name={s.icon} size={40} />
                    <h3 className="prod-name">{copy.name}</h3>
                  </div>
                  <div className="prod-cols">
                    <div>
                      <p className="p-body">{copy.body}</p>
                      <Link href="/#contato" className="prod-cta">
                        {tServ("cta")}
                      </Link>
                    </div>
                    <div>
                      <span className="prod-col-label">{tServ("whatItDoes")}</span>
                      <ul className="feature-list">
                        {copy.features.map((f, fi) => (
                          <li key={fi}>{f}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="prod-col-label">{tServ("builtFor")}</span>
                      <ul className="feature-list">
                        {copy.builtFor.map((f, fi) => (
                          <li key={fi}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ColorSpotlight>
            </Reveal>
          );
        })}
      </section>

      <SiteFooter />
    </>
  );
}
