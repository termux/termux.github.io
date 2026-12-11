import { SITE_SOURCE, t, type Lang } from "@/lib/content";

const Icon = ({ id }: { id: string }) => (
  <svg className="icon" aria-hidden="true"><use href={`/assets/minima-social-icons.svg#${id}`} /></svg>
);

export default function Footer({ lang }: { lang: Lang }) {
  const n = t(lang).nav;
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <div>
          <strong className="foot-title">Termux</strong>
          <p>{n.description}</p>
        </div>
        <ul>
          <li><a href={SITE_SOURCE}>{n.site_source}</a></li>
          <li><a href="https://github.com/termux" aria-label="GitHub"><Icon id="github" />termux</a></li>
          <li><a rel="me" href="https://fosstodon.org/@termux" aria-label="Mastodon"><Icon id="mastodon" />termux</a></li>
          <li><a href="https://www.twitter.com/termuxdevs" aria-label="Twitter"><Icon id="twitter" />termuxdevs</a></li>
          <li><a href="/feed.xml"><Icon id="rss" />RSS</a></li>
        </ul>
      </div>
    </footer>
  );
}

//A Next.js version by Piyushify