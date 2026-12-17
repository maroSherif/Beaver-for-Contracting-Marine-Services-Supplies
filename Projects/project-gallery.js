const projectPageTranslations = {
  en: {
    brandSub: "Contracting, Marine Services & Supplies",
    home: "BEAVER home",
    languageSwitcher: "Language Switcher",
    backToProjects: "All projects",
    galleryKicker: "Project archive",
    photoCollection: "PHOTO COLLECTION",
    onSitePhotos: "ON SITE",
    projectPhotos: "More from this project",
    projectFile: "PROJECT FILE",
    photoPreview: "Project photo preview",
    closePhoto: "Close photo",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    photoLabel: "Photo",
    photoCount: (count) => `${new Intl.NumberFormat("en-US").format(count)} project ${count === 1 ? "photo" : "photos"}`,
    notFoundTitle: "Project not found",
    notFoundMessage: "This project folder is unavailable. Return to the projects section to choose another folder.",
    footerAbout: "Beaver for Contracting, Marine Services & Supplies. General Partnership established in 2019 in Alexandria, Egypt — delivering specialized contracting, marine engineering, and industrial supplies.",
    footerNavTitle: "Navigation",
    footerActivitiesTitle: "Core Activities",
    footerContactTitle: "Contact",
    navHome: "Home",
    navAbout: "About",
    navServices: "Services",
    navProjects: "Projects",
    navContact: "Contact",
    serviceBlasting: "Ship Sandblasting & Painting",
    serviceWelding: "Underwater Cutting & Welding",
    serviceDredging: "Clearing & Dredging",
    footerLocation: "Alexandria, Egypt",
    footerCopy: "© 2026 Beaver for Contracting, Marine Services & Supplies. All Rights Reserved.",
    footerReg: "General Partnership • Established 2019 • Alexandria, Egypt",
    liningTitle: "Canal Lining Works",
    liningDescription: "Concrete canal lining and rehabilitation works.",
    sandblastingTitle: "Sandblasting & Painting Works",
    sandblastingDescription: "Surface preparation and protective coating works.",
    weldingTitle: "Welding Works",
    weldingDescription: "Marine and industrial welding work.",
    dredgingTitle: "Dredging Works",
    dredgingDescription: "Dredging vessels and waterway clearing operations.",
    divingTitle: "Diving Operations Works",
    divingDescription: "Commercial diving and underwater inspection, cutting, and repair operations.",
    electromechanicalTitle: "Electromechanical Works",
    electromechanicalDescription: "Marine and industrial electromechanical installations and maintenance.",
  },
  ar: {
    brandSub: "للمقاولات والخدمات البحرية والتوريدات",
    home: "الصفحة الرئيسية لبيفر",
    languageSwitcher: "اختيار اللغة",
    backToProjects: "العودة إلى المشروعات",
    galleryKicker: "أرشيف المشروع",
    photoCollection: "مجموعة الصور",
    onSitePhotos: "من موقع العمل",
    projectPhotos: "صور أخرى من المشروع",
    projectFile: "ملف المشروع",
    photoPreview: "معاينة صورة المشروع",
    closePhoto: "إغلاق الصورة",
    previousPhoto: "الصورة السابقة",
    nextPhoto: "الصورة التالية",
    photoLabel: "صورة",
    photoCount: (count) => `${new Intl.NumberFormat("ar-EG").format(count)} ${count === 1 ? "صورة للمشروع" : count < 11 ? "صور للمشروع" : "صورة للمشروع"}`,
    notFoundTitle: "المشروع غير موجود",
    notFoundMessage: "مجلد المشروع المطلوب غير متاح. ارجع إلى قسم المشروعات لاختيار مجلد آخر.",
    footerAbout: "شركة بيفر للمقاولات والخدمات البحرية والتوريدات. شركة تضامن تأسست عام ٢٠١٩ في الإسكندرية، مصر — متخصصة في المقاولات والخدمات البحرية والتوريدات الصناعية.",
    footerNavTitle: "روابط سريعة",
    footerActivitiesTitle: "الأنشطة الرئيسية",
    footerContactTitle: "بيانات الاتصال",
    navHome: "الرئيسية",
    navAbout: "من نحن",
    navServices: "خدماتنا",
    navProjects: "مشروعاتنا",
    navContact: "تواصل معنا",
    serviceBlasting: "أعمال الترميل والدهانات للسفن",
    serviceWelding: "القطع واللحام تحت الماء",
    serviceDredging: "أعمال التطهير والتكريك",
    footerLocation: "الإسكندرية، مصر",
    footerCopy: "© ٢٠٢٦ شركة بيفر للمقاولات والخدمات البحرية والتوريدات. جميع الحقوق محفوظة.",
    footerReg: "شركة تضامن • تأسست ٢٠١٩ • الإسكندرية، مصر",
    liningTitle: "أعمال تبطين الترع",
    liningDescription: "أعمال تبطين الترع بالخرسانة وإعادة تأهيلها.",
    sandblastingTitle: "أعمال الترميل والدهان",
    sandblastingDescription: "تجهيز الأسطح وأعمال الدهانات الواقية.",
    weldingTitle: "أعمال اللحام",
    weldingDescription: "أعمال اللحام البحرية والصناعية.",
    dredgingTitle: "أعمال التكريك",
    dredgingDescription: "أعمال التكريك وإزالة الرواسب من المجاري المائية.",
    divingTitle: "أعمال الغطس",
    divingDescription: "أعمال الغطس التجاري وفحص وقطع وإصلاح المنشآت تحت الماء.",
    electromechanicalTitle: "الأعمال الكهروميكانيكية",
    electromechanicalDescription: "تركيبات وصيانة كهروميكانيكية بحرية وصناعية.",
  }
};

const projectPageData = {
  lining: {
    reference: "01",
    titleKey: "liningTitle",
    descriptionKey: "liningDescription",
    imageFolder: "Lining works"
  },
  dredging: {
    reference: "02",
    titleKey: "dredgingTitle",
    descriptionKey: "dredgingDescription",
    imageFolder: "Dredging works"
  },
  sandblasting: {
    reference: "03",
    titleKey: "sandblastingTitle",
    descriptionKey: "sandblastingDescription",
    imageFolder: "Sandblasting and painting works"
  },
  welding: {
    reference: "04",
    titleKey: "weldingTitle",
    descriptionKey: "weldingDescription",
    imageFolder: "Welding works"
  },
  diving: {
    reference: "05",
    titleKey: "divingTitle",
    descriptionKey: "divingDescription",
    imageFolder: "Diving operations works"
  },
  electromechanical: {
    reference: "06",
    titleKey: "electromechanicalTitle",
    descriptionKey: "electromechanicalDescription",
    imageFolder: "Electromechanical works"
  }
};

const projectPageParams = new URLSearchParams(window.location.search);
let activeProjectPageLanguage = projectPageParams.get("lang") === "ar" ? "ar" : "en";
const projectKey = document.body.dataset.project || projectPageParams.get("project");
const project = Object.prototype.hasOwnProperty.call(projectPageData, projectKey) ? projectPageData[projectKey] : null;
const projectTitle = document.getElementById("projectPageTitle");
const projectDescription = document.getElementById("projectPageDescription");
const projectReference = document.getElementById("projectReference");
const projectPhotoCount = document.getElementById("projectPhotoCount");
const projectPageStatus = document.getElementById("projectPageStatus");
const projectPageStatusTitle = document.getElementById("projectPageStatusTitle");
const projectPageStatusMessage = document.getElementById("projectPageStatusMessage");
const projectPhotoSection = document.getElementById("projectPhotoSection");
const projectShowcase = document.getElementById("projectShowcase");
const projectShowcaseCover = document.getElementById("projectShowcaseCover");
const projectPhotoGrid = document.getElementById("projectPhotoGrid");
const projectCoverOpen = document.getElementById("projectCoverOpen");
const projectCoverImage = document.getElementById("projectCoverImage");
const projectLightbox = document.getElementById("projectLightbox");
const projectLightboxImage = document.getElementById("projectLightboxImage");
const projectLightboxCounter = document.getElementById("projectLightboxCounter");
const projectLightboxPrev = document.querySelector("[data-lightbox-prev]");
const projectLightboxNext = document.querySelector("[data-lightbox-next]");
const projectHomeLink = document.querySelector(".project-page-brand");
const projectBackLink = document.querySelector("[data-project-back]");
let activePhotoIndex = 0;
let touchStartX = null;
let discoveredPhotos = [];
const discoveredPhotoCache = new Map();
const supportedImageExtensions = ["jpeg", "jpg", "png", "webp"];

function setProjectPageLanguage(language) {
  const translation = projectPageTranslations[language];
  if (!translation) return;
  activeProjectPageLanguage = language;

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

  projectLightboxPrev.querySelector("span").textContent = language === "ar" ? "\u203A" : "\u2039";
  projectLightboxNext.querySelector("span").textContent = language === "ar" ? "\u2039" : "\u203A";

  if (project) {
    projectTitle.textContent = translation[project.titleKey];
    projectDescription.textContent = translation[project.descriptionKey];
    projectPhotoCount.textContent = translation.photoCount(discoveredPhotos.length);
    projectShowcase.hidden = false;
    projectShowcaseCover.hidden = false;
    projectPhotoSection.hidden = false;
    projectPageStatus.hidden = true;
    document.title = `${translation[project.titleKey]} | BEAVER`;
  } else {
    projectTitle.textContent = translation.notFoundTitle;
    projectDescription.textContent = "";
    projectPhotoCount.hidden = true;
    projectReference.textContent = translation.projectFile;
    projectShowcase.hidden = true;
    projectShowcaseCover.hidden = true;
    projectPhotoSection.hidden = true;
    document.title = `${translation.notFoundTitle} | BEAVER`;
  }

  projectBackLink.href = `../index.html?lang=${language}#projects`;
  projectHomeLink.href = `../index.html?lang=${language}`;
  document.querySelectorAll("[data-footer-anchor]").forEach((link) => {
    link.href = `../index.html?lang=${language}#${link.getAttribute("data-footer-anchor")}`;
  });
}

function getProjectPhotoPath(photo) {
  return `../Attachements/${encodeURIComponent(project.imageFolder)}/${photo.number}.${photo.extension}`;
}

function probeImage(photoNumber) {
  return new Promise((resolve) => {
    let extensionIndex = 0;

    const tryNextExtension = () => {
      if (extensionIndex >= supportedImageExtensions.length) {
        resolve(null);
        return;
      }

      const extension = supportedImageExtensions[extensionIndex++];
      const path = `../Attachements/${encodeURIComponent(project.imageFolder)}/${photoNumber}.${extension}`;
      const image = new Image();
      image.onload = () => resolve({ number: photoNumber, extension });
      image.onerror = tryNextExtension;
      image.src = path;
    };

    tryNextExtension();
  });
}

async function discoverProjectPhotos() {
  if (discoveredPhotoCache.has(projectKey)) {
    return discoveredPhotoCache.get(projectKey);
  }

  const photos = [];
  let consecutiveMisses = 0;

  for (let photoNumber = 1; photoNumber <= 200 && consecutiveMisses < 3; photoNumber += 1) {
    const photo = await probeImage(photoNumber);
    if (photo) {
      photos.push(photo);
      consecutiveMisses = 0;
    } else {
      consecutiveMisses += 1;
    }
  }

  discoveredPhotoCache.set(projectKey, photos);
  return photos;
}

async function renderProjectPhotos() {
  if (!project) {
    const translation = projectPageTranslations[activeProjectPageLanguage];
    projectPageStatusTitle.textContent = translation.notFoundTitle;
    projectPageStatusMessage.textContent = translation.notFoundMessage;
    projectPageStatus.hidden = false;
    return;
  }

  const translation = projectPageTranslations[activeProjectPageLanguage];
  discoveredPhotos = await discoverProjectPhotos();
  projectPhotoGrid.replaceChildren();
  const numberFormat = new Intl.NumberFormat(activeProjectPageLanguage === "ar" ? "ar-EG" : "en-US", { minimumIntegerDigits: 2 });
  projectReference.textContent = `${translation.projectFile} / ${numberFormat.format(Number(project.reference))}`;
  projectPhotoCount.textContent = translation.photoCount(discoveredPhotos.length);
  activePhotoIndex = 0;
  showProjectPhoto(activePhotoIndex);

  discoveredPhotos.slice(1).forEach((photo) => {
    const figure = document.createElement("figure");
    figure.className = "project-photo-card";

    const openButton = document.createElement("button");
    openButton.className = "project-photo-open";
    openButton.type = "button";
    openButton.setAttribute("data-photo-number", String(photo.number));

    const image = document.createElement("img");
    image.src = getProjectPhotoPath(photo);
    image.alt = `${translation[project.titleKey]} — ${translation.photoLabel} ${numberFormat.format(photo.number)}`;
    image.loading = "lazy";
    image.decoding = "async";
    openButton.appendChild(image);

    figure.append(openButton);
    projectPhotoGrid.appendChild(figure);
  });
}

document.querySelectorAll("[data-page-language]").forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.getAttribute("data-page-language");
    setProjectPageLanguage(language);
    projectPhotoGrid.replaceChildren();
    renderProjectPhotos();
  });
});

function showProjectPhoto(index) {
  if (!project || discoveredPhotos.length === 0) return;

  activePhotoIndex = (index + discoveredPhotos.length) % discoveredPhotos.length;
  const translation = projectPageTranslations[activeProjectPageLanguage];
  const numberFormat = new Intl.NumberFormat(activeProjectPageLanguage === "ar" ? "ar-EG" : "en-US", { minimumIntegerDigits: 2 });
  const photo = discoveredPhotos[activePhotoIndex];

  const imagePath = getProjectPhotoPath(photo);
  const imageAlt = `${translation[project.titleKey]} — ${translation.photoLabel} ${numberFormat.format(photo.number)}`;
  projectCoverImage.src = imagePath;
  projectCoverImage.alt = imageAlt;
  projectCoverOpen.setAttribute("data-photo-number", String(photo.number));
  projectCoverOpen.setAttribute("aria-label", `${translation.photoLabel} ${numberFormat.format(photo.number)}`);
  projectLightboxImage.src = imagePath;
  projectLightboxImage.alt = imageAlt;
  projectLightboxCounter.textContent = `${numberFormat.format(activePhotoIndex + 1)} / ${numberFormat.format(discoveredPhotos.length)}`;
}

function openProjectPhoto(imageNumber) {
  const photoIndex = discoveredPhotos.findIndex((photo) => photo.number === Number(imageNumber));
  if (photoIndex < 0) return;

  showProjectPhoto(photoIndex);
  projectLightbox.showModal();
}

projectCoverOpen.addEventListener("click", () => {
  openProjectPhoto(projectCoverOpen.getAttribute("data-photo-number"));
});

projectPhotoGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-photo-number]");
  if (!button || !projectLightbox || !projectLightboxImage) return;

  openProjectPhoto(button.getAttribute("data-photo-number"));
});

projectLightboxPrev.addEventListener("click", () => showProjectPhoto(activePhotoIndex - 1));
projectLightboxNext.addEventListener("click", () => showProjectPhoto(activePhotoIndex + 1));

document.addEventListener("keydown", (event) => {
  if (!projectLightbox.open) return;

  const isRtl = document.documentElement.dir === "rtl";
  const previousKey = isRtl ? "ArrowRight" : "ArrowLeft";
  const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";

  if (event.key === previousKey) {
    event.preventDefault();
    showProjectPhoto(activePhotoIndex - 1);
  } else if (event.key === nextKey) {
    event.preventDefault();
    showProjectPhoto(activePhotoIndex + 1);
  }
});

projectLightbox.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

projectLightbox.addEventListener("touchend", (event) => {
  if (touchStartX === null) return;

  const distance = event.changedTouches[0].clientX - touchStartX;
  touchStartX = null;
  if (Math.abs(distance) < 45) return;

  const isRtl = document.documentElement.dir === "rtl";
  const movedForward = isRtl ? distance > 0 : distance < 0;
  showProjectPhoto(activePhotoIndex + (movedForward ? 1 : -1));
}, { passive: true });

projectLightbox.addEventListener("click", (event) => {
  if (event.target === projectLightbox || event.target.closest("[data-lightbox-close]")) {
    projectLightbox.close();
  }
});

setProjectPageLanguage(activeProjectPageLanguage);
renderProjectPhotos();
