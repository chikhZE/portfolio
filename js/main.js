let projects = [
  {
    title: "Habit Tracker KMP (Mobile & Desktop)",
    description: "Cross-platform habit tracking and productivity application built with Kotlin Multiplatform (KMP) and Compose Multiplatform, sharing core business logic and UI across Mobile and Desktop platforms with offline-first data handling and cloud sync.",
    images: [
      "assets/imgs/habit-app-1.png",
      "assets/imgs/habit-app-3.png",
      "assets/imgs/habit-app-4.png",
      "assets/imgs/habit-app-5.png",
      "assets/imgs/habit-app-6.png",
      "assets/imgs/habit-app-7.png",
    ],
    techStack: ["Kotlin Multiplatform", "Compose Multiplatform", "Coroutines", "Flows", "Firebase", "MVVM"],
    demoLink: "",
    sourceLink: "https://github.com/chikhZE/smart-habit-tracker",
    downloads: [
      { label: "Download APK", url: "https://github.com/chikhZE/habit-tracker-kmp/releases/download/1.5.0/Habit-Tracker-1.5.0V.apk", type: "apk" },
      { label: "Download Windows (.exe)", url: "https://github.com/chikhZE/habit-tracker-kmp/releases/download/1.5.0/HabitTracker-1.5.0.exe", type: "exe" },
      { label: "Download Linux", url: "https://github.com/chikhZE/smart-habit-tracker/releases/latest", type: "linux" }
    ],
    right: false
  },
  {
    title: "USTHB L1 CS Student Companion App",
    description: `Overview: An Offline-First Android app for first-year CS students to access announcements, module resources, and study materials seamlessly.

Core Features: Secure Google/Email authentication via Firebase Auth, personalized student profile management, and dynamic offline status detection.

Data Management: Real-time news and resource synchronization between local Room Database and Firebase Firestore with pull-to-refresh capabilities.

Admin & Roadmap: Role-based Admin panel for publishing content, with upcoming multi-language support (English/French) and organized module hubs.`,
    images: [
      "assets/imgs/CS1.png",
      "assets/imgs/CS2.png",
      "assets/imgs/CS3.png",
      "assets/imgs/CS4.png",
      "assets/imgs/CS5.png",
      "assets/imgs/CS6.png",
      "assets/imgs/CS7.png",
      "assets/imgs/CS8.png",
    ],
    techStack: ["Kotlin", "Jetpack Compose", "Firebase Auth", "Firestore", "Room DB", "MVVM", "Offline-First Architecture"],
    demoLink: "",
    sourceLink: "https://github.com/chikhZE/app-cs-student",
    downloads: [
      { label: "Download APK", url: "https://github.com/chikhZE/app-cs-student/releases/download/1.2.0/sigl_L1_USTHB_V1.2.apk", type: "apk" }
    ],
    right: true
  },
  {
    title: "Islamic Companion (Android Native - API)",
    description: "A beautiful, modern, and minimalist Islamic Android application engineered with an offline-first architecture. The app provides a distraction-free, calm environment for daily Dhikr, Hadith exploration, and Quranic supplications, respecting the user's focus and device resources.",
    images: [
      "assets/imgs/islamic-app-1.png",
      "assets/imgs/islamic-app-2.png",
      "assets/imgs/islamic-app-3.png",
      "assets/imgs/islamic-app-4.png",
      "assets/imgs/islamic-app-5.png",
      "assets/imgs/islamic-app-6.png",
    ],
    techStack: ["Kotlin", "Jetpack Compose", "Retrofit", "REST API", "Coroutines"],
    demoLink: "",
    sourceLink: "https://github.com/chikhZE/IslamicApp",
    downloads: [
      { label: "Download APK", url: "https://github.com/chikhZE/IslamicApp/releases/download/1.0/Islamic-app-1.0.apk", type: "apk" }
    ],
    right: false
  },
  {
    title: "Baccalaureate & BEM Score Calculator",
    description: "An algorithm-driven Android application designed to compute exam scores using stream-specific coefficient logic, dynamic input validation, and clean state observation.",
    images: [
      "assets/imgs/bac-app-1.png",
      "assets/imgs/bac-app-2.png",
      "assets/imgs/bac-app-3.png",
      "assets/imgs/bac-app-4.png",
      "assets/imgs/bac-app-5.png",
      "assets/imgs/bac-app-6.png",
      "assets/imgs/bac-app-7.png",
      "assets/imgs/bac-app-8.png"
    ],
    techStack: ["Kotlin", "Jetpack Compose", "Clean Architecture", "State Management"],
    demoLink: "",
    sourceLink: "https://github.com/chikhZE/AlgerianScoreCounter",
    downloads: [
      { label: "Download APK", url: "https://github.com/chikhZE/AlgerianScoreCounter/releases/download/1.0/algerian-scroe-1.0.apk", type: "apk" }
    ],
    right: true
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const projectsContainer = document.querySelector(".projects-container");

  projects.forEach((proj) => {
    const imagesHTML = proj.images
      .map((img, idx) => `<img src="${img}" class="slide ${idx === 0 ? 'active' : ''}" alt="${proj.title}">`)
      .join('');

    const dotsHTML = proj.images.length > 1
      ? `<div class="slider-dots">${proj.images.map((_, idx) => `<span class="dot ${idx === 0 ? 'active' : ''}"></span>`).join('')}</div>`
      : '';

    const controlsHTML = proj.images.length > 1
      ? `<button class="slider-btn prev-btn" aria-label="Previous">&lt;</button>
         <button class="slider-btn next-btn" aria-label="Next">&gt;</button>`
      : '';

    const demoBtnHTML = proj.demoLink
      ? `<a class="button active" href="${proj.demoLink}" target="_blank" rel="noopener noreferrer">Live Demo</a>`
      : '';

    const downloadBtnsHTML = Array.isArray(proj.downloads)
      ? proj.downloads
          .map(dl => `<a class="button download-btn ${dl.type || ''}" href="${dl.url}" target="_blank" rel="noopener noreferrer" download>${dl.label}</a>`)
          .join('')
      : '';

    projectsContainer.innerHTML += `
      <div class="project ${proj.right ? 'right' : ''}">
        <div class="project-slider">
          <div class="slider-images">
            ${imagesHTML}
          </div>
          ${controlsHTML}
          ${dotsHTML}
        </div>
        <div class="text-container">
          <h2>${proj.title}</h2>
          <div class="tech-used">
            ${proj.techStack.map(tech => `<span class="tech">${tech}</span>`).join(' <span class="text-green">//</span> ')}
          </div>
          <p>${proj.description}</p>
          <div class="project-btns">
            ${demoBtnHTML}
            <a class="button" href="${proj.sourceLink}" target="_blank" rel="noopener noreferrer">View Source</a>
            ${downloadBtnsHTML}
          </div>
        </div>
      </div>
    `;
  });

  const sliders = document.querySelectorAll(".project-slider");

  sliders.forEach((slider) => {
    const slides = slider.querySelectorAll(".slide");
    const dots = slider.querySelectorAll(".dot");
    const prevBtn = slider.querySelector(".prev-btn");
    const nextBtn = slider.querySelector(".next-btn");

    if (slides.length <= 1) return;

    let currentIndex = 0;

    function showSlide(index) {
      slides.forEach((slide) => slide.classList.remove("active"));
      dots.forEach((dot) => dot.classList.remove("active"));

      if (index >= slides.length) currentIndex = 0;
      else if (index < 0) currentIndex = slides.length - 1;
      else currentIndex = index;

      slides[currentIndex].classList.add("active");
      if (dots[currentIndex]) dots[currentIndex].classList.add("active");
    }

    if (nextBtn) nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));
    if (prevBtn) prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => showSlide(idx));
    });
  });
});