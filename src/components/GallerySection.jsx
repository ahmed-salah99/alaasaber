import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';
import { A11y, Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const galleryItems = [
  { src: '/images/collage.jpg', alt: 'شرح حركة الكواكب والجاذبية - ثاني ثانوي', title: 'حركة الكواكب والجاذبية — ثاني ثانوي' },
  { src: '/images/lab1.jpg', alt: 'تجربة قوة الجر على السكة', title: 'تجربة القوة والحركة' },
  { src: '/images/lab2.jpg', alt: 'شرح النموذج الكوكبي', title: 'النموذج الكوكبي' },
  { src: '/images/award.jpg', alt: 'تكريم وشهادة تقدير', title: 'تكريم وشهادة تقدير' },
  { src: '/images/class1.jpg', alt: 'نقاش جماعي داخل الفصل', title: 'نقاش جماعي' },
  { src: '/images/whiteboard.jpg', alt: 'شرح الحركة الدورانية', title: 'الحركة الدورانية' },
  { src: '/images/class2.jpg', alt: 'حصة فيزياء جماعية', title: 'حصة فيزياء — تجربة عملية جماعية' },
  { src: '/images/ppt.jpg', alt: 'عرض تقديمي عن الحركة الدورانية', title: 'عرض تفاعلي بالبوربوينت' },
  { src: '/images/students1.jpg', alt: 'مراجعة أوراق العمل مع الطلاب', title: 'متابعة فردية للطلاب' },
  { src: '/images/c%20(1).jpeg', alt: 'صورة تعليمية جديدة 1', title: 'نشاط تعليمي 1' },
  { src: '/images/c%20(2).jpeg', alt: 'صورة تعليمية جديدة 2', title: 'نشاط تعليمي 2' },
  { src: '/images/c%20(3).jpeg', alt: 'صورة تعليمية جديدة 3', title: 'نشاط تعليمي 3' },
  { src: '/images/c%20(4).jpeg', alt: 'صورة تعليمية جديدة 4', title: 'نشاط تعليمي 4' },
  { src: '/images/c%20(5).jpeg', alt: 'صورة تعليمية جديدة 5', title: 'نشاط تعليمي 5' },
  { src: '/images/c%20(6).jpeg', alt: 'صورة تعليمية جديدة 6', title: 'نشاط تعليمي 6' },
  { src: '/images/c%20(8).jpeg', alt: 'صورة تعليمية جديدة 8', title: 'نشاط تعليمي 8' },
  { src: '/images/c%20(9).jpeg', alt: 'صورة تعليمية جديدة 9', title: 'نشاط تعليمي 9' },
  { src: '/images/c%20(10).jpeg', alt: 'صورة تعليمية جديدة 10', title: 'نشاط تعليمي 10' },
  { src: '/images/c%20(11).jpeg', alt: 'صورة تعليمية جديدة 11', title: 'نشاط تعليمي 11' },
  { src: '/images/c%20(13).jpeg', alt: 'صورة تعليمية جديدة 13', title: 'نشاط تعليمي 13' },
  { src: '/images/c%20(14).jpeg', alt: 'صورة تعليمية جديدة 14', title: 'نشاط تعليمي 14' },
  { src: '/images/c%20(15).jpeg', alt: 'صورة تعليمية جديدة 15', title: 'نشاط تعليمي 15' },
  { src: '/images/c%20(16).jpeg', alt: 'صورة تعليمية جديدة 16', title: 'نشاط تعليمي 16' },
  { src: '/images/c%20(17).jpeg', alt: 'صورة تعليمية جديدة 17', title: 'نشاط تعليمي 17' },
  { src: '/images/c%20(18).jpeg', alt: 'صورة تعليمية جديدة 18', title: 'نشاط تعليمي 18' },
  { src: '/images/m%20(1).jpeg', alt: 'صورة تعليمية جديدة 1', title: 'نشاط تعليمي جديد 1' },
  { src: '/images/m%20(2).jpeg', alt: 'صورة تعليمية جديدة 2', title: 'نشاط تعليمي جديد 2' },
  { src: '/images/m%20(3).jpeg', alt: 'صورة تعليمية جديدة 3', title: 'نشاط تعليمي جديد 3' },
  { src: '/images/m%20(4).jpeg', alt: 'صورة تعليمية جديدة 4', title: 'نشاط تعليمي جديد 4' },
  { src: '/images/m%20(5).jpeg', alt: 'صورة تعليمية جديدة 5', title: 'نشاط تعليمي جديد 5' },
  { src: '/images/u%20(1).jpeg', alt: 'صورة تعليمية جديدة 1', title: 'نشاط تعليمي جديد 1' },
  { src: '/images/u%20(2).jpeg', alt: 'صورة تعليمية جديدة 2', title: 'نشاط تعليمي جديد 2' },
  { src: '/images/u%20(3).jpeg', alt: 'صورة تعليمية جديدة 3', title: 'نشاط تعليمي جديد 3' },
  { src: '/images/o1.jpeg', alt: 'صورة تعليمية جديدة', title: 'نشاط تعليمي جديد' },
  { src: '/images/k1.jpeg', alt: 'صورة تعليمية إضافية 1', title: 'نشاط تعليمي إضافي 1' },
  { src: '/images/k2.jpg', alt: 'صورة تعليمية إضافية 2', title: 'نشاط تعليمي إضافي 2' },
  { src: '/images/g1.jpg', alt: 'شرح درس عن الفضاء أمام الطلاب', title: 'شرح واستكشاف الفضاء' },
];

const gallerySplitIndex = Math.ceil(galleryItems.length / 2);
const upperGalleryItems = galleryItems.slice(0, gallerySplitIndex);
const lowerGalleryItems = galleryItems.slice(gallerySplitIndex);

function GalleryCarousel({ items, label, onSelectImage }) {
  const [gallerySwiper, setGallerySwiper] = useState(null);

  return (
    <div  className="gallery-carousel" role="group" aria-label={label}>
      <button
        type="button"
        className="swiper-button-prev gallery-swiper-prev"
        aria-label={`${label}: الصورة السابقة`}
        onClick={() => gallerySwiper?.slidePrev()}
      ><ChevronLeft fontSize="small" /></button>
      <button
        type="button"
        className="swiper-button-next gallery-swiper-next"
        aria-label={`${label}: الصورة التالية`}
        onClick={() => gallerySwiper?.slideNext()}
      ><ChevronRight fontSize="small" /></button>
      <Swiper
        className="gallery-swiper"
        modules={[A11y, Autoplay, Pagination]}
        onSwiper={setGallerySwiper}
        loop
        autoplay={{ delay: 1000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true, dynamicBullets: true, dynamicMainBullets: 5 }}
        slidesPerView={1}
        centeredSlides
        spaceBetween={14}
        breakpoints={{
          540: { slidesPerView: 2, centeredSlides: false, spaceBetween: 16 },
          820: { slidesPerView: 3, spaceBetween: 18 },
          1120: { slidesPerView: 4, spaceBetween: 20 },
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.src}>
            <motion.figure
              className="gallery-item"
              role="button"
              tabIndex={0}
              onClick={() => onSelectImage(item)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelectImage(item);
                }
              }}
              aria-label={`عرض الصورة: ${item.title}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <figcaption>{item.title}</figcaption>
            </motion.figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="gallery" id="gallery">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="kicker">داخل الفصل والمعمل</span>
          <h2>الفيزياء بالتجربة قبل النظرية</h2>
          <p>أعمال تعليمية وتجارب تفاعلية داخل الفصل والمعمل.</p>
        </div>

        <GalleryCarousel
          items={upperGalleryItems}
          label="المعرض العلوي"
          onSelectImage={setSelectedImage}
        />
        <GalleryCarousel
          items={lowerGalleryItems}
          label="المعرض السفلي"
          onSelectImage={setSelectedImage}
        />
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="image-lightbox"
            onClick={() => setSelectedImage(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="image-lightbox-panel"
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
            >
            <button
              type="button"
              className="image-lightbox-close"
              aria-label="إغلاق الصورة"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <div className="image-lightbox-caption">{selectedImage.title}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default GallerySection;
