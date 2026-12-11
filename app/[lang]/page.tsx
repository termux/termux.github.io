import { notFound } from "next/navigation";
import PhoneSlider from "@/components/PhoneSlider";
import { isLang, languageAlternates, t } from "@/lib/content";

const SHOTS = ["htop", "vim-main", "hello", "weechat-with-keyboard"].map((n) => `/assets/globals/home/${n}_framed.png`);

const SPONSORS = [
  { name: "GitHub Accelerator", href: "https://github.com/accelerator", img: "/assets/sponsors/github.png" },
  { name: "GitHub Secure Open Source Fund", href: "https://resources.github.com/github-secure-open-source-fund", img: "/assets/sponsors/github.png" },
  { name: "NLnet NGI Mobifree", href: "https://nlnet.nl/mobifree", img: "/assets/sponsors/nlnet-ngi-mobifree.png" },
  { name: "Cloudflare", href: "https://www.cloudflare.com", img: "/assets/sponsors/cloudflare.png" },
];

export const generateMetadata = async ({ params }: { params: Promise<{ lang: string }> }) => ({
  alternates: { canonical: `/${(await params).lang}`, languages: languageAlternates("") },
});

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { home } = t(lang);
  return (
    <>
      <section className="wrap hero">
        <div>
          <h1 className="wordmark">Termux</h1>
          <p className="lead" dangerouslySetInnerHTML={{ __html: home.intro }} />
          <div className="badges">
            <a href="https://github.com/termux/termux-app#github">
              <img src="/assets/globals/hosts/get-it-on-github.png" alt="Get it on GitHub" width={172} height={66} />
            </a>
            <a href="https://github.com/termux/termux-app#f-droid">
              <img src="/assets/globals/hosts/get-it-on-fdroid.png" alt="Get it on F-Droid" width={172} height={66} />
            </a>
          </div>
        </div>
        <PhoneSlider images={SHOTS} />
      </section>

      <section className="wrap features" aria-label="Features">
        <dl>
          {Object.entries(home.features).map(([k, f]) => (
            <div key={k}><dt>{f.title}</dt><dd>{f.description}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wrap sponsors" aria-labelledby="sponsors-title">
        <h2 id="sponsors-title">Sponsors and Funders</h2>
        <ul>
          {SPONSORS.map((s) => (
            <li key={s.name}>
              <a href={s.href} className="chip" title={s.name}>
                <img src={s.img} alt={s.name} height={36} loading="lazy" decoding="async" />
              </a>
              <span>{s.name}</span>
            </li>
          ))}
          <li>
            <a href="https://www.hetzner.com/cloud" className="hetzner" title="Hosted by Hetzner">
              <img src="/assets/globals/hosts/hosted-by-hetzner.png" alt="Hosted by Hetzner" width={172} height={66} loading="lazy" decoding="async" />
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
