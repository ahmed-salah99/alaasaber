// العناوين مكتوبة من محتوى كل فيديو، وصورة الغلاف لقطة من الفيديو نفسه.
const v = (file, poster, title, length, dir = 'videos') => ({
  src: `/${dir}/${encodeURIComponent(file)}`,
  poster: `/images/posters/${poster}.webp`,
  title,
  length,
});

export const videos = [
  v('c (1).mp4', 'c-1', ['نموذج الشمس والأرض والقمر', 'Model of the Sun, Earth and Moon'], '1:05', 'images'),
  v('c (6).mp4', 'c-6', ['حل مسائل العزم', 'Solving torque problems'], '1:37'),
  v('n1.mp4', 'n-1', ['تجربة الكرتين في المعمل', 'The two-ball experiment in the lab'], '1:44'),
  v('c (2).mp4', 'c-2', ['الموجات بنموذج عملي', 'Waves with a working model'], '3:00', 'images'),
  v('u (2).mp4', 'u-2', ['أسبوع الفضاء العالمي 2026', 'World Space Week 2026'], '1:42'),
  v('q (3).mp4', 'q-3', ['طالب يضيء مصباحًا', 'A student lights a bulb'], '0:10'),
  v('q (1).mp4', 'q-1', ['تجربة كهرباء ينفذها طالب', 'A student runs an electricity experiment'], '0:40'),
  v('q (2).mp4', 'q-2', ['نشاط عملي أمام الفصل', 'A practical activity in front of the class'], '1:58'),
  v('c (3).mp4', 'c-3', ['درس علوم بالعينات', 'A science lesson with specimens'], '1:50'),
  v('c (5).mp4', 'c-5', ['نشاط النبات داخل الفصل', 'A plant activity in class'], '2:45'),
  v('lesson-4.mp4', 'lesson-4', ['لوحات الطلاب: تركيب الزهرة', 'Student posters: parts of a flower'], '1:11'),
  v('lesson-2.mp4', 'lesson-2', ['جولة في المعرض الافتراضي', 'A tour of the virtual exhibition'], '1:15'),
  v('u (1).mp4', 'u-1', ['لحظة تكريم', 'An award moment'], '0:14'),
  v('lesson-1.mp4', 'lesson-1', ['بصوت الأستاذ علاء', 'In Alaa\'s own voice'], '1:29'),
];
