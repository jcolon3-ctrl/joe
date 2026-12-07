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
  return <main>
    <nav className="nav"><a className="wordmark" href="/">JOE’S MISSION TRIPS<span>.</span></a><div><a href="/#past">← ALL TRIPS</a><a href="/#upcoming">UPCOMING</a></div></nav>
    <header className="tripHero" style={t.cover ? { backgroundImage: `linear-gradient(0deg,rgba(9,34,28,.85),rgba(9,34,28,.2)),url(${t.cover})`, backgroundPosition: t.coverPosition || 'center' } : { backgroundImage: 'linear-gradient(160deg,#1f5242,#0d251e)' }}>
      <div className="tripHeroText"><p className="eyebrow">{t.date ? `${t.date} · ` : ''}{t.place.toUpperCase()}</p><h1>{t.title}</h1></div>
    </header>
    <article className="story">
      {t.intro && <p className="storyIntro">{t.intro}</p>}
      {t.sections?.map((s, i) => <section key={i}>{s.heading && <h3>{s.heading}</h3>}{s.text && <p>{s.text}</p>}</section>)}
      {!!t.photos?.length && <div className="gallery">{t.photos.map(p => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" />)}</div>}
      {!!t.videos?.length && <div className="videos">{t.videos.map(v => <figure key={v.youtube || v.src}>{v.youtube ? <div className="embed"><iframe src={`https://www.youtube-nocookie.com/embed/${v.youtube}`} title={v.caption || 'Video'} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div> : <video controls preload="none" playsInline poster={v.poster} src={v.src} />}{v.caption && <figcaption>{v.caption}</figcaption>}</figure>)}</div>}
      <a className="cta storyBack" href="/#past">← MORE TRIPS</a>
    </article>
    <footer><a className="wordmark" href="/">JOE’S MISSION TRIPS<span>.</span></a><p>SAYING YES WHEREVER HE LEADS.</p><span>MISSIONS · STORIES</span></footer>
  </main>;
}
