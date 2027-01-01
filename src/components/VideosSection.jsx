import { useRef, useState } from 'react';
import { PlayIcon } from './Icons';
import { videos } from '../data/videos';
import { useLang } from '../i18n';

function VideosSection() {
  const { t } = useLang();
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);
  const stageRef = useRef(null);
  const video = videos[current];

  const choose = (index) => {
    setCurrent(index);
    setStarted(true);
    if (window.matchMedia('(max-width: 900px)').matches) {
      stageRef.current.scrollIntoView({ block: 'center' });
    }
  };

  return (
    <section className="videos" id="videos">
      <div className="wrap">
        <h2 data-rise>{t('شروحات وتجارب بالفيديو', 'Lessons and experiments on video')}</h2>
        <div className="theater">
          <div className="stage" ref={stageRef}>
            {started ? (
              <video key={video.src} src={video.src} poster={video.poster} controls autoPlay playsInline aria-label={t(video.title)} />
            ) : (
              <button type="button" className="stage-start" onClick={() => setStarted(true)}>
                <img src={video.poster} alt="" loading="lazy" />
                <span><PlayIcon /> {t('شغّل', 'Play')}: {t(video.title)}</span>
              </button>
            )}
          </div>
          <ul className="playlist" data-lenis-prevent aria-label={t('قائمة الفيديوهات', 'Video list')}>
            {videos.map((item, i) => (
              <li key={item.src}>
                <button type="button" aria-current={i === current ? 'true' : undefined} onClick={() => choose(i)}>
                  <span className="playlist-thumb">
                    <img src={item.poster} alt="" loading="lazy" />
                    {started && i === current && <span className="bars" aria-hidden="true"><i /><i /><i /></span>}
                  </span>
                  <span>{t(item.title)}</span>
                  <time>{item.length}</time>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default VideosSection;
