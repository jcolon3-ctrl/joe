import { notFound } from 'next/navigation';
import { visibleTrips } from '../../../content/trips';

export function generateStaticParams() { return visibleTrips.map(t => ({ slug: t.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) {
  const t = visibleTrips.find(x => x.slug === params.slug);
  return { title: t ? `${t.title} — Joe’s Mission Trips` : 'Trip' };
}

export default function TripPage({ params }: { params: { slug: string } }) {
  const t = visibleTrips.find(x => x.slug === params.slug);
  if (!t) return notFound();
  const vids = t.videos || [];
  const featured = vids.filter(v => v.featured), rest = vids.filter(v => !v.featured);
  const renderVideo = (v: (typeof vids)[number]) => <figure key={v.youtube || v.src}>
    {v.youtube
      ? <div className="embed"><iframe src={`https://www.youtube-nocookie.com/embed/${v.youtube}?rel=0&playsinline=1${v.featured ? '&autoplay=1&mute=1' : ''}`} title={v.caption || 'Video'} loading={v.featured ? 'eager' : 'lazy'} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>
      : v.featured
        ? <video controls autoPlay muted playsInline preload="auto" poster={v.poster} src={v.src} />
        : <video controls preload="none" playsInline poster={v.poster} src={v.src} />}
    {v.caption && <figcaption>{v.caption}</figcaption>}
  </figure>;
  return <main>
    <nav className="nav"><a className="wordmark" href="/">JOE’S MISSION TRIPS<span>.</span></a><div><a href="/#past">← ALL TRIPS</a><a href="/#upcoming">UPCOMING</a></div></nav>
    <header className="tripHero" style={t.cover ? { backgroundImage: `linear-gradient(0deg,rgba(9,34,28,.85),rgba(9,34,28,.2)),url(${t.cover})`, backgroundPosition: t.coverPosition || 'center' } : { backgroundImage: 'linear-gradient(160deg,#1f5242,#0d251e)' }}>
      <div className="tripHeroText"><p className="eyebrow">{t.date ? `${t.date} · ` : ''}{t.place.toUpperCase()}</p><h1>{t.title}</h1></div>
    </header>
    {!!featured.length && <div className="featuredWrap videos">{featured.map(renderVideo)}</div>}
    <article className="story">
      {t.intro && <p className="storyIntro">{t.intro}</p>}
      {t.sections?.map((s, i) => <section key={i}>{s.heading && <h3>{s.heading}</h3>}{s.text && <p>{s.text}</p>}</section>)}
      {!!t.photos?.length && <div className="gallery">{t.photos.map(p => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" />)}</div>}
      {!!rest.length && <div className="videos">{rest.map(renderVideo)}</div>}
      <a className="cta storyBack" href="/#past">← MORE TRIPS</a>
    </article>
    <footer><a className="wordmark" href="/">JOE’S MISSION TRIPS<span>.</span></a><p>SAYING YES WHEREVER HE LEADS.</p><span>MISSIONS · STORIES</span></footer>
  </main>;
}
