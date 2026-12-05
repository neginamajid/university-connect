export type Lang = "en" | "fa" | "ps";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fa", label: "دری" },
  { code: "ps", label: "پښتو" },
];
export const isRtl = (l: Lang) => l !== "en";

const en = {
  uni: "Bayan Institute of Higher Education",
  faculty: "Faculty of Economics & Management",
  nav: { about: "About", programs: "Programs", life: "Campus life", contact: "Contact" },
  tagline: "Revolution in your personality's habits",
  heroTitle: "Shaping Afghanistan's future economists and leaders",
  heroText: "The Faculty of Economics and Management at Bayan Institute of Higher Education offers rigorous, practical education in the heart of Kabul.",
  apply: "Contact admissions",
  explore: "Explore programs",
  stats: [["1.2K+", "Community followers"], ["2", "Core departments"], ["Kabul", "Campus location"]],
  aboutTitle: "About the faculty",
  aboutText: "Bayan University is dedicated to being one of the best universities in Afghanistan. Our Faculty of Economics and Management combines academic theory with real-world research, including student monograph defenses that prepare graduates for professional careers.",
  programsTitle: "Academic programs",
  programs: [
    ["Economics", "Micro and macroeconomics, development economics, and quantitative analysis for Afghanistan's growing economy."],
    ["Business Management", "Leadership, accounting, marketing and entrepreneurship for the next generation of managers."],
    ["Research & Monographs", "Every student completes and defends a research monograph before graduation."],
  ],
  lifeTitle: "Campus life",
  life: [
    ["Monograph defenses", "Public sessions where students present and defend their research."],
    ["Seminars", "Regular academic seminars and guest lectures."],
    ["Community", "An active community of students, lecturers and alumni."],
  ],
  contactTitle: "Get in touch",
  address: "Address", addressVal: "Kabul, Afghanistan",
  phone: "Phone", website: "Website", facebook: "Facebook page",
  install: "Install app",
  rights: "All rights reserved.",
};
type Dict = typeof en;

const fa: Dict = {
  uni: "مؤسسه تحصیلات عالی بیان",
  faculty: "دانشکده اقتصاد و مدیریت",
  nav: { about: "درباره ما", programs: "برنامه‌ها", life: "زندگی دانشجویی", contact: "تماس" },
  tagline: "انقلابی در عادت‌های شخصیت شما",
  heroTitle: "پرورش اقتصاددانان و رهبران آینده افغانستان",
  heroText: "دانشکده اقتصاد و مدیریت مؤسسه تحصیلات عالی بیان، آموزشی دقیق و کاربردی را در قلب کابل ارائه می‌کند.",
  apply: "تماس با بخش پذیرش",
  explore: "مشاهده برنامه‌ها",
  stats: [["+۱٫۲ هزار", "دنبال‌کننده"], ["۲", "دیپارتمنت اصلی"], ["کابل", "موقعیت پوهنتون"]],
  aboutTitle: "درباره دانشکده",
  aboutText: "پوهنتون بیان متعهد است یکی از بهترین پوهنتون‌های افغانستان باشد. دانشکده اقتصاد و مدیریت، تئوری علمی را با پژوهش عملی همراه می‌سازد؛ از جمله جلسات دفاعیه مونوگراف که دانش‌آموختگان را برای زندگی مسلکی آماده می‌کند.",
  programsTitle: "برنامه‌های تحصیلی",
  programs: [
    ["اقتصاد", "اقتصاد خرد و کلان، اقتصاد انکشافی و تحلیل کمی برای اقتصاد رو به رشد افغانستان."],
    ["مدیریت تجارت", "رهبری، حسابداری، بازاریابی و کارآفرینی برای نسل آینده مدیران."],
    ["پژوهش و مونوگراف", "هر دانشجو پیش از فراغت، مونوگراف تحقیقی خود را تکمیل و دفاع می‌کند."],
  ],
  lifeTitle: "زندگی دانشجویی",
  life: [
    ["جلسات دفاعیه مونوگراف", "جلسات عمومی که دانشجویان پژوهش خود را ارائه و دفاع می‌کنند."],
    ["سمینارها", "سمینارهای علمی و سخنرانی‌های مهمان به طور منظم."],
    ["جامعه", "جامعه‌ای فعال از دانشجویان، استادان و فارغان."],
  ],
  contactTitle: "با ما در تماس شوید",
  address: "آدرس", addressVal: "کابل، افغانستان",
  phone: "شماره تماس", website: "وب‌سایت", facebook: "صفحه فیسبوک",
  install: "نصب اپلیکیشن",
  rights: "تمامی حقوق محفوظ است.",
};

const ps: Dict = {
  uni: "د بیان د لوړو زده کړو مؤسسه",
  faculty: "د اقتصاد او مدیریت پوهنځی",
  nav: { about: "زموږ په اړه", programs: "پروګرامونه", life: "محصلین ژوند", contact: "اړیکه" },
  tagline: "ستاسو د شخصیت په عادتونو کې انقلاب",
  heroTitle: "د افغانستان د راتلونکو اقتصادپوهانو او مشرانو روزنه",
  heroText: "د بیان د لوړو زده کړو مؤسسې د اقتصاد او مدیریت پوهنځی د کابل په زړه کې دقیقې او عملي زده کړې وړاندې کوي.",
  apply: "د شمولیت له څانګې سره اړیکه",
  explore: "پروګرامونه وګورئ",
  stats: [["+۱٫۲ زره", "تعقیبوونکي"], ["۲", "اصلي څانګې"], ["کابل", "د پوهنتون ځای"]],
  aboutTitle: "د پوهنځي په اړه",
  aboutText: "بیان پوهنتون ژمن دی چې د افغانستان یو له غوره پوهنتونونو څخه وي. د اقتصاد او مدیریت پوهنځی علمي تیوري له عملي څیړنې سره یوځای کوي، په شمول د مونوګراف دفاعیه غونډو چې فارغان مسلکي ژوند ته چمتو کوي.",
  programsTitle: "تحصیلي پروګرامونه",
  programs: [
    ["اقتصاد", "کوچنی او لوی اقتصاد، پرمختیایي اقتصاد او کمي تحلیل د افغانستان د وده کوونکي اقتصاد لپاره."],
    ["د سوداګرۍ مدیریت", "مشرتابه، محاسبه، بازارموندنه او کارګډه د راتلونکي نسل مدیرانو لپاره."],
    ["څیړنه او مونوګراف", "هر محصل له فراغت مخکې خپل څیړنیز مونوګراف بشپړوي او دفاع کوي."],
  ],
  lifeTitle: "محصلین ژوند",
  life: [
    ["د مونوګراف دفاعیه غونډې", "عامې غونډې چې محصلین پکې خپلې څیړنې وړاندې او دفاع کوي."],
    ["سیمینارونه", "منظم علمي سیمینارونه او میلمانه وینا."],
    ["ټولنه", "د محصلینو، استادانو او فارغانو فعاله ټولنه."],
  ],
  contactTitle: "له موږ سره اړیکه ونیسئ",
  address: "پته", addressVal: "کابل، افغانستان",
  phone: "د اړیکې شمېره", website: "ویب پاڼه", facebook: "د فیسبوک پاڼه",
  install: "اپلیکیشن نصب کړئ",
  rights: "ټول حقونه خوندي دي.",
};

export const DICT: Record<Lang, Dict> = { en, fa, ps };
