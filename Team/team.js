const teamPageTranslations = {
  en: {
    brandSub: "Contracting, Marine Services & Supplies",
    home: "BEAVER home",
    languageSwitcher: "Language Switcher",
    backToAbout: "Back to About",
    teamKicker: "The people behind our work",
    teamTitle: "Meet Our Team",
    teamIntro: "A committed team bringing marine expertise, engineering discipline, and dependable execution to every project.",
    teamMembersTitle: "Our team",
    navHome: "Home",
    navAbout: "About",
    navServices: "Services",
    navProjects: "Projects",
    navContact: "Contact",
    footerAbout: "Beaver for Contracting, Marine Services & Supplies. General Partnership established in 2019 in Alexandria, Egypt — delivering specialized contracting, marine engineering, and industrial supplies.",
    footerNavTitle: "Navigation",
    footerActivitiesTitle: "Core Activities",
    footerContactTitle: "Contact",
    footerLocation: "Alexandria, Egypt",
    serviceBlasting: "Ship Sandblasting & Painting",
    serviceWelding: "Underwater Cutting & Welding",
    serviceDredging: "Clearing & Dredging",
    footerCopy: "© 2026 Beaver for Contracting, Marine Services & Supplies. All Rights Reserved.",
    footerReg: "General Partnership • Established 2019 • Alexandria, Egypt",
    callTeam: "Call BEAVER",
    emailTeam: "Email BEAVER",
    sherifName: "Eng. Sherif Shaker Abdullah",
    mohamedName: "Eng. Mohamed Sedqi Menoufi",
    ahmedName: "Cap. Ahmed Samir Afifi",
    sherifAlt: "Eng. Sherif Shaker Abdullah",
    mohamedAlt: "Eng. Mohamed Sedqi Menoufi",
    ahmedAlt: "Cap. Ahmed Samir Afifi",
    sherifRole: "G.M - Operations",
    menoufiRole: "Project Manager",
    marineManager: "Marine Manager",
    karimName: "Cap. Karim Abdelmaged Kassem",
    karimAlt: "Cap. Karim Abdelmaged Kassem",
    karimRole: "Subsea Operations Manager",
  },
  ar: {
    brandSub: "للمقاولات والخدمات البحرية والتوريدات",
    home: "الصفحة الرئيسية لبيفر",
    languageSwitcher: "اختيار اللغة",
    backToAbout: "العودة إلى من نحن",
    teamKicker: "الأشخاص وراء إنجازاتنا",
    teamTitle: "تعرّف على فريقنا",
    teamIntro: "فريق ملتزم يجمع بين الخبرة البحرية والانضباط الهندسي والتنفيذ الموثوق في كل مشروع.",
    teamMembersTitle: "فريقنا",
    navHome: "الرئيسية",
    navAbout: "من نحن",
    navServices: "خدماتنا",
    navProjects: "مشروعاتنا",
    navContact: "تواصل معنا",
    footerAbout: "شركة بيفر للمقاولات والخدمات البحرية والتوريدات. شركة تضامن تأسست عام ٢٠١٩ في الإسكندرية، مصر — متخصصة في المقاولات والخدمات البحرية والتوريدات الصناعية.",
    footerNavTitle: "روابط سريعة",
    footerActivitiesTitle: "الأنشطة الرئيسية",
    footerContactTitle: "بيانات الاتصال",
    footerLocation: "الإسكندرية، مصر",
    serviceBlasting: "أعمال الترميل والدهانات للسفن",
    serviceWelding: "القطع واللحام تحت الماء",
    serviceDredging: "أعمال التطهير والتكريك",
    footerCopy: "© ٢٠٢٦ شركة بيفر للمقاولات والخدمات البحرية والتوريدات. جميع الحقوق محفوظة.",
    footerReg: "شركة تضامن • تأسست ٢٠١٩ • الإسكندرية، مصر",
    callTeam: "اتصل ببيفر",
    emailTeam: "راسل بيفر",
    sherifName: "مهندس شريف شاكر عبدالله",
    mohamedName: "مهندس محمد صدقي المنوفي",
    ahmedName: "قبطان أحمد سمير عفيفي",
    sherifAlt: "مهندس شريف شاكر عبدالله",
    mohamedAlt: "مهندس محمد صدقي المنوفي",
    ahmedAlt: "قبطان أحمد سمير عفيفي",
    sherifRole: "مدير العمليات",
    menoufiRole: "مدير المشروع",
    marineManager: "مدير القطاع البحري",
    karimName: "قبطان كريم عبد الماجد قاسم",
    karimAlt: "قبطان كريم عبد الماجد قاسم",
    karimRole: "مدير العمليات البحرية",
  },
};

const teamPageParams = new URLSearchParams(window.location.search);
let activeTeamLanguage = teamPageParams.get("lang") === "ar" ? "ar" : "en";

function setTeamPageLanguage(language) {
  activeTeamLanguage = language;
  const translation = teamPageTranslations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-page-language]").forEach((button) => {
    const active = button.getAttribute("data-page-language") === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-page-i18n]").forEach((element) => {
    const key = element.getAttribute("data-page-i18n");
    if (translation[key]) element.textContent = translation[key];
  });

  document.querySelectorAll("[data-page-i18n-aria-label]").forEach((element) => {
    const key = element.getAttribute("data-page-i18n-aria-label");
    if (translation[key]) element.setAttribute("aria-label", translation[key]);
  });

  document.querySelectorAll("[data-page-i18n-alt]").forEach((element) => {
    const key = element.getAttribute("data-page-i18n-alt");
    if (translation[key]) element.setAttribute("alt", translation[key]);
  });

  const homeUrl = `../index.html?lang=${language}`;
  document.querySelectorAll("[data-team-home]").forEach((link) => {
    link.href = homeUrl;
  });
  document.querySelector("[data-team-about]").href = `${homeUrl}#about`;
  document.querySelectorAll("[data-footer-anchor]").forEach((link) => {
    link.href = `${homeUrl}#${link.getAttribute("data-footer-anchor")}`;
  });
  document.title = `${translation.teamTitle} | BEAVER`;
}

document.querySelectorAll("[data-page-language]").forEach((button) => {
  button.addEventListener("click", () => {
    setTeamPageLanguage(button.getAttribute("data-page-language"));
  });
});

setTeamPageLanguage(activeTeamLanguage);
