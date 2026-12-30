import { useRef, useState } from 'react';
import { PlayIcon } from './Icons';
import { videos } from '../data/videos';

function VideosSection() {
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
        <h2 data-rise>شروحات وتجارب بالفيديو</h2>
        <div className="theater">
          <div className="stage" ref={stageRef}>
            {started ? (
              <video key={video.src} src={video.src} poster={video.poster} controls autoPlay playsInline aria-label={video.title} />
            ) : (
              <button type="button" className="stage-start" onClick={() => setStarted(true)}>
                <img src={video.poster} alt="" loading="lazy" />
                <span><PlayIcon /> شغّل: {video.title}</span>
              </button>
            )}
          </div>
          <ul className="playlist" data-lenis-prevent aria-label="قائمة الفيديوهات">
            {videos.map((item, i) => (
              <li key={item.src}>
                <button type="button" aria-current={i === current ? 'true' : undefined} onClick={() => choose(i)}>
                  <img src={item.poster} alt="" loading="lazy" />
                  <span>{item.title}</span>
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
