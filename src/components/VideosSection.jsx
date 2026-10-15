import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import lesson1 from "../assets/videos/lesson-1.mp4";
import lesson2 from "../assets/videos/lesson-2.mp4";
import lesson3 from "../assets/videos/lesson-3.mp4";
import lesson4 from "../assets/videos/lesson-4.mp4";

const videoFiles = [
   {
    title: "فيديو تعليمي 6",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/videos/c%20(6).mp4",
    poster: "/images/cs.png",
    accent: "blue",
  },
  {
    title: "فيديو تعليمي جديد 1",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/videos/q%20(1).mp4",
    poster: "/images/n%20(1).png",
    accent: "blue",
  },
  {
    title: "فيديو تعليمي جديد 2",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/videos/q%20(2).mp4",
    poster: "/images/n%20(2).png",
    accent: "gold",
  },
  {
    title: "فيديو تعليمي جديد 3",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/videos/q%20(3).mp4",
    poster: "/images/n%20(3).png",
    accent: "blue",
  },
  {
    title: "فيديو تعليمي جديد 4",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/videos/u%20(1).mp4",
    poster: "/images/u%20(1).jpeg",
    accent: "gold",
  },
  {
    title: "فيديو تعليمي جديد 5",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/videos/u%20(2).mp4",
    poster: "/images/u%20(2).jpeg",
    accent: "blue",
  },
 
  {
    title: "فيديو تعليمي 1",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/images/c%20(1).mp4",
    poster: "/images/n%20(2).png",
    accent: "gold",
  },
    {
    title: "فيديو تعليمي 7",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/videos/n1.mp4",
    poster: "/images/n%20(3).png",
    accent: "blue",
  },
  {
    title: "فيديو تعليمي 2",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/images/c%20(2).mp4",
    poster: "/images/n%20(4).png",
    accent: "blue",
  },
  {
    title: "فيديو تعليمي 3",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/videos/c%20(3).mp4",
    poster: "/images/n%20(3).png",
    accent: "gold",
  },

  {
    title: "فيديو تعليمي 5",
    note: "لقطة تعليمية من أرشيف الفيديو",
    src: "/videos/c%20(5).mp4",
    poster: "/images/n%20(1).png",
    accent: "gold",
  },
  {
    title: "تجربة الحركة والقوة",
    note: "استعراض عملي وتوضيح مبسط للمفاهيم",
    src: lesson1,
    poster: "/images/n%20(4).png",
    accent: "blue",
  },
  {
    title: "شرح الجاذبية والأجرام",
    note: "فهم أفضل لقوانين الجاذبية في الفضاء",
    src: lesson2,
    poster: "/images/n%20(2).png",
    accent: "gold",
  },
  {
    title: "مراجعة سريعة للمنهج",
    note: "محتوى تعليمي يساعد على التثبيت والمراجعة",
    src: lesson3,
    poster: "/images/n%20(3).png",
    accent: "blue",
  },

  {
    title: "شرح الحركة الدورانية",
    note: "مقاطع توضيحية لحركة الأجسام في الفيزياء",
    src: lesson4,
    poster: "/images/n%20(1).png",
    accent: "gold",
  },
];

function VideosSection() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <section className="videos" id="videos">
      <div className="wrap video-wrap">
        <div className="video-header">
          <span className="video-kicker">فيديوهات الشرح</span>
          <h2>شروحات الأستاذ علاء بالفيديو</h2>
          <p>
            مقاطع تعليمية مختارة لشرح أهم مفاهيم الفيزياء بطريقة مبسطة وتفاعلية.
          </p>
        </div>

        <Swiper
          className="video-swiper"
          modules={[A11y, Autoplay, Navigation, Pagination]}
          navigation
          loop
          autoplay={{ delay: 1000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          slidesPerView={1}
          spaceBetween={18}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 18 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
            1360: { slidesPerView: 4, spaceBetween: 22 },
          }}
        >
          {videoFiles.map((video) => (
            <SwiperSlide key={video.title}>
              <motion.button
                type="button"
                className={`video-card ${video.accent === "blue" ? "blue-accent" : ""}`}
                onClick={() => setSelectedVideo(video)}
                aria-label={video.title}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.2 }}
              >
                <div className={`video-preview ${video.poster ? "has-poster" : ""}`} aria-hidden="true">
                  <video src={video.src} poster={video.poster} muted playsInline preload="none" />
                  <span className="play-btn" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>

                <span className="video-card-label">{video.title}</span>
                <span className="video-card-subtitle">{video.note}</span>
              </motion.button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            className="video-modal"
            onClick={() => setSelectedVideo(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="video-modal-panel"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
            >
              <button
                type="button"
                className="video-modal-close"
                aria-label="إغلاق الفيديو"
                onClick={() => setSelectedVideo(null)}
              >
                ×
              </button>

              <video src={selectedVideo.src} controls autoPlay playsInline />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default VideosSection;
