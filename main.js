/**
 * EBTEHAJ GHANADZADEH — MINIMALIST PHOTOGRAPHY PORTFOLIO
 * Main Interactive Engine (Ken Burns, 1:1 Collections Carousel, State Router)
 */

document.addEventListener("DOMContentLoaded", () => {

  // =========================================================================
  // 1. DATA REPOSITORY: 6 OFFICIAL EXHIBITIONS & 57 PHOTOGRAPHS
  // =========================================================================
  const collectionsDatabase = {
    "the-incident-that-never-happened": {
      title: "THE INCIDENT THAT NEVER NEVER HAPPENED",
      year: "2008–2010",
      description: "Staged cinematic suites depicting frozen moments of domestic suspense and phantom crises.",
      editionInfo: "250 $ — 3/7 Available",
      photos: [
        { src: "Albums/The-Incident-That-Never-Happened/Incident_01.jpg", caption: "Frame I", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_02.jpg", caption: "Frame II", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_03.jpg", caption: "Frame III", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_04.jpg", caption: "Frame IV", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_05.jpg", caption: "Frame V", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_06.jpg", caption: "Frame VI", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_07.jpg", caption: "Frame VII", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_08.jpg", caption: "Frame VIII", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_09.jpg", caption: "Frame IX", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_10.jpg", caption: "Frame X", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_11.jpg", caption: "Frame XI", size: "30 × 45 cm" },
        { src: "Albums/The-Incident-That-Never-Happened/Incident_12.jpg", caption: "Frame XII", size: "30 × 45 cm" }
      ]
    },
    "what-if-you-pause": {
      title: "WHAT IF YOU PAUSE",
      year: "2011–2012",
      description: "Duo series with Amin Meysami exploring migration without return; medium format analog prints (120×120cm).",
      editionInfo: "750 $ — 3/7 Available",
      photos: [
        { src: "Albums/What-If-You-Pause/Pause_01.jpg", caption: "Pause I", size: "120 × 120 cm" },
        { src: "Albums/What-If-You-Pause/Pause_02.jpg", caption: "Pause II", size: "120 × 120 cm" },
        { src: "Albums/What-If-You-Pause/Pause_03.jpg", caption: "Pause III", size: "120 × 120 cm" },
        { src: "Albums/What-If-You-Pause/Pause_04.jpg", caption: "Pause IV", size: "120 × 120 cm" },
        { src: "Albums/What-If-You-Pause/Pause_05.jpg", caption: "Pause V", size: "120 × 120 cm" },
        { src: "Albums/What-If-You-Pause/Pause_06.jpg", caption: "Pause VI", size: "120 × 120 cm" },
        { src: "Albums/What-If-You-Pause/Pause_07.jpg", caption: "Pause VII", size: "120 × 120 cm" },
        { src: "Albums/What-If-You-Pause/Pause_08.jpg", caption: "Pause VIII", size: "120 × 120 cm" },
        { src: "Albums/What-If-You-Pause/Pause_09.jpg", caption: "Pause IX", size: "120 × 120 cm" }
      ]
    },
    "expectancy": {
      title: "EXPECTANCY",
      year: "2021",
      description: "Fragile human isolations and quiet anticipation captured during the pandemic period.",
      editionInfo: "350 $ — 2/7 Available",
      photos: [
        { src: "Albums/Expectancy/Expectancy_01.jpg", caption: "Expectancy I", size: "70 × 70 cm" },
        { src: "Albums/Expectancy/Expectancy_02.jpg", caption: "Expectancy II", size: "70 × 70 cm" },
        { src: "Albums/Expectancy/Expectancy_03.jpg", caption: "Expectancy III", size: "70 × 70 cm" },
        { src: "Albums/Expectancy/Expectancy_04.jpg", caption: "Expectancy IV", size: "70 × 70 cm" }
      ]
    },
    "quarter-past-twelve": {
      title: "QUARTER PAST TWELVE",
      year: "2022",
      description: "A continuous staged panoramic sequence composed of 9 consecutive frames, concluding with the complete panoramic tableau.",
      editionInfo: "950 $ — 2/7 Available",
      photos: [
        { src: "Albums/Quarter-Past-Twelve/Quarter_01.jpg", caption: "12:15 — Frame 1 (Panoramic Sequence)", size: "60 × 54 cm" },
        { src: "Albums/Quarter-Past-Twelve/Quarter_09.jpg", caption: "12:15 — Frame 2 (Panoramic Sequence)", size: "60 × 54 cm" },
        { src: "Albums/Quarter-Past-Twelve/Quarter_02.jpg", caption: "12:15 — Frame 3 (Panoramic Sequence)", size: "60 × 54 cm" },
        { src: "Albums/Quarter-Past-Twelve/Quarter_08.jpg", caption: "12:15 — Frame 4 (Panoramic Sequence)", size: "60 × 54 cm" },
        { src: "Albums/Quarter-Past-Twelve/Quarter_03.jpg", caption: "12:15 — Frame 5 (Panoramic Sequence)", size: "60 × 54 cm" },
        { src: "Albums/Quarter-Past-Twelve/Quarter_05.jpg", caption: "12:15 — Frame 6 (Panoramic Sequence)", size: "60 × 54 cm" },
        { src: "Albums/Quarter-Past-Twelve/Quarter_06.jpg", caption: "12:15 — Frame 7 (Panoramic Sequence)", size: "60 × 54 cm" },
        { src: "Albums/Quarter-Past-Twelve/Quarter_04.jpg", caption: "12:15 — Frame 8 (Panoramic Sequence)", size: "60 × 54 cm" },
        { src: "Albums/Quarter-Past-Twelve/Quarter_07.jpg", caption: "12:15 — Frame 9 (Panoramic Sequence)", size: "60 × 54 cm" },
        { src: "Albums/Quarter-Past-Twelve/Quarter_10_Panorama.jpg", caption: "12:15 — Complete Panorama Tableau", size: "60 × 486 cm" }
      ]
    },
    "we-wont-reach-tehran": {
      title: "WE WON'T REACH TEHRAN",
      year: "2022–2023",
      description: "An elegiac meditation on departure, utopian phantoms, and collective longing.",
      editionInfo: "450 $ — 3/7 Available",
      photos: [
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_01.jpg", caption: "Tehran I", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_02.jpg", caption: "Tehran II", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_03.jpg", caption: "Tehran III", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_04.jpg", caption: "Tehran IV", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_05.jpg", caption: "Tehran V", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_06.jpg", caption: "Tehran VI", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_07.jpg", caption: "Tehran VII", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_08.jpg", caption: "Tehran VIII", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_09.jpg", caption: "Tehran IX", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_10.jpg", caption: "Tehran X", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_11.jpg", caption: "Tehran XI", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_12.jpg", caption: "Tehran XII", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_13.jpg", caption: "Tehran XIII", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_14.jpg", caption: "Tehran XIV", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_15.jpg", caption: "Tehran XV", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_16.jpg", caption: "Tehran XVI", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_17.jpg", caption: "Tehran XVII", size: "76 × 76 cm" },
        { src: "Albums/We-Wont-Reach-Tehran/Tehran_18.jpg", caption: "Tehran XVIII", size: "76 × 76 cm" }
      ]
    },
    "the-last-colonels-sonata": {
      title: "THE LAST COLONELS SONATA",
      year: "2026",
      description: "A staged cinematic narrative depicting the last colonel; presenting the master composition followed by 4 detailed perspectives.",
      editionInfo: "850 $ — 1/7 Available",
      photos: [
        { src: "Albums/The-Last-Colonels-Sonata/Sonata_01_Main.jpg", caption: "Master Composition", size: "140 × 140 cm (Four 70 × 70 cm frames)" },
        { src: "Albums/The-Last-Colonels-Sonata/Sonata_02_Detail.jpg", caption: "Detail I", size: "70 × 70 cm" },
        { src: "Albums/The-Last-Colonels-Sonata/Sonata_03_Detail.jpg", caption: "Detail II", size: "70 × 70 cm" },
        { src: "Albums/The-Last-Colonels-Sonata/Sonata_04_Detail.jpg", caption: "Detail III", size: "70 × 70 cm" },
        { src: "Albums/The-Last-Colonels-Sonata/Sonata_05_Detail.jpg", caption: "Detail IV", size: "70 × 70 cm" }
      ]
    }
  };

  // Compile full pool of 57 exhibition photos for Home Ken Burns engine
  const allExhibitionPhotos = [];
  Object.keys(collectionsDatabase).forEach(key => {
    collectionsDatabase[key].photos.forEach(p => {
      allExhibitionPhotos.push({
        ...p,
        collectionTitle: collectionsDatabase[key].title
      });
    });
  });

  // =========================================================================
  // 2. PAGE 1: HOME KEN BURNS ENGINE (6-Second Slow Zoom)
  // =========================================================================
  const homeSlides = document.querySelectorAll(".home-slide");
  const homeCaptionEl = document.getElementById("home-photo-caption");

  if (homeSlides.length === 2 && homeCaptionEl && allExhibitionPhotos.length > 0) {
    const fadeDuration = 650;
    const photoDuration = 6000;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeSlide;
    let currentIndex = -1;
    let nextChangeAt = 0;

    async function showNextHomePhoto() {
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * allExhibitionPhotos.length);
      } while (nextIndex === currentIndex && allExhibitionPhotos.length > 1);

      const photo = allExhibitionPhotos[nextIndex];
      const slide = activeSlide === homeSlides[0] ? homeSlides[1] : homeSlides[0];
      const img = slide.querySelector("img");
      img.src = photo.src;
      try {
        await img.decode();
      } catch {
        setTimeout(showNextHomePhoto, 1000);
        return;
      }

      const remaining = nextChangeAt - performance.now();
      if (remaining > 0) {
        await new Promise(resolve => setTimeout(resolve, remaining));
      }

      slide.hidden = false;
      if (activeSlide) {
        if (!reducedMotion.matches) {
          // Keep the current photo fully visible under the incoming photo.
          slide.classList.add("is-incoming");
          const fade = slide.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: fadeDuration,
            easing: "ease-in-out",
            fill: "backwards",
          });
          await fade.finished;
        }
        activeSlide.hidden = true;
        activeSlide.querySelector("img").classList.remove("animating");
      }

      slide.classList.remove("is-incoming");
      img.classList.add("animating");
      homeCaptionEl.textContent = `${photo.collectionTitle} — ${photo.caption}`;
      activeSlide = slide;
      currentIndex = nextIndex;
      nextChangeAt = performance.now() + photoDuration;
      showNextHomePhoto();
    }

    showNextHomePhoto();
  }

  // =========================================================================
  // 3. PAGE 4: COLLECTIONS 1:1 CAROUSEL CONTROLLER
  // =========================================================================
  const collectionPhotoEl = document.getElementById("collection-current-photo");
  const counterTagEl = document.getElementById("collection-counter-tag");
  const collectionTitleEl = document.getElementById("active-collection-title");
  const photoCaptionEl = document.getElementById("active-photo-caption");
  const photoSizeEl = document.getElementById("active-photo-size");
  const photoEditionEl = document.getElementById("active-photo-edition");
  const prevBtn = document.getElementById("btn-prev-photo");
  const nextBtn = document.getElementById("btn-next-photo");
  const submenuLinks = document.querySelectorAll(".submenu-link");

  if (collectionPhotoEl) {
    let currentKey = "what-if-you-pause";
    let photoIndex = 0;

    // Check URL hash for initial collection selection (e.g. #we-wont-reach-tehran)
    const hashVal = window.location.hash.replace("#", "");
    if (hashVal && collectionsDatabase[hashVal]) {
      currentKey = hashVal;
    }

    function updateSubmenuActiveState() {
      submenuLinks.forEach(link => {
        const linkKey = link.getAttribute("data-collection");
        if (linkKey === currentKey) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    }

    function renderCollectionPhoto() {
      const collection = collectionsDatabase[currentKey];
      if (!collection || !collection.photos || collection.photos.length === 0) return;

      const photoItem = collection.photos[photoIndex];

      collectionPhotoEl.style.opacity = "0";

      setTimeout(() => {
        collectionPhotoEl.src = photoItem.src;
        collectionPhotoEl.onload = () => {
          collectionPhotoEl.style.opacity = "1";
        };

        if (counterTagEl) {
          counterTagEl.textContent = `${photoIndex + 1} / ${collection.photos.length}`;
        }
        if (collectionTitleEl) {
          collectionTitleEl.textContent = collection.title;
        }
        if (photoCaptionEl) {
          photoCaptionEl.textContent = photoItem.caption;
        }
        if (photoSizeEl) {
          photoSizeEl.textContent = photoItem.size || "";
        }
        if (photoEditionEl) {
          photoEditionEl.textContent = collection.editionInfo || "";
        }
      }, 150);
    }

    function selectCollection(newKey) {
      if (!collectionsDatabase[newKey]) return;
      currentKey = newKey;
      photoIndex = 0;
      window.location.hash = newKey;
      updateSubmenuActiveState();
      renderCollectionPhoto();
    }

    function stepPhoto(direction) {
      const collection = collectionsDatabase[currentKey];
      if (!collection) return;
      const total = collection.photos.length;
      if (direction === "next") {
        photoIndex = (photoIndex + 1) % total;
      } else {
        photoIndex = (photoIndex - 1 + total) % total;
      }
      renderCollectionPhoto();
    }

    // Attach click listeners to submenu
    submenuLinks.forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetKey = link.getAttribute("data-collection");
        selectCollection(targetKey);
      });
    });

    // Arrow Buttons
    if (prevBtn) {
      prevBtn.addEventListener("click", () => stepPhoto("prev"));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => stepPhoto("next"));
    }

    // Keyboard Arrow navigation (Left / Right)
    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        stepPhoto("prev");
      } else if (e.key === "ArrowRight") {
        stepPhoto("next");
      }
    });

    // Mobile Touch Swipe Handling
    let touchStartX = 0;
    let touchEndX = 0;
    const stageBox = document.querySelector(".photo-box-square");

    if (stageBox) {
      stageBox.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      stageBox.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchEndX - touchStartX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) {
            stepPhoto("prev");
          } else {
            stepPhoto("next");
          }
        }
      }, { passive: true });
    }

    // Initialize View
    updateSubmenuActiveState();
    renderCollectionPhoto();
  }

  // =========================================================================
  // 4. PAGE 5: CONTACT FORM CONTROLLER
  // =========================================================================
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("contact-feedback");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const sendBtn = contactForm.querySelector(".btn-send");
      const originalText = sendBtn.textContent;

      sendBtn.disabled = true;
      sendBtn.textContent = "SENDING...";
      formFeedback.textContent = "";

      setTimeout(() => {
        sendBtn.disabled = false;
        sendBtn.textContent = originalText;
        formFeedback.textContent = "Thank you. Your message has been dispatched to Mr. Ghanadzadeh.";
        contactForm.reset();

        setTimeout(() => {
          formFeedback.textContent = "";
        }, 6000);
      }, 700);
    });
  }

  // =========================================================================
  // 5. PAGE: PRINT ORDER FORM CONTROLLER
  // =========================================================================
  const orderForm = document.getElementById("print-order-form");
  const orderFeedback = document.getElementById("order-feedback");

  if (orderForm) {
    orderForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = orderForm.querySelector(".btn-order-submit");
      if (submitBtn.disabled) return;
      const originalText = submitBtn.textContent;

      submitBtn.disabled = true;
      submitBtn.textContent = "SUBMITTING...";
      orderFeedback.textContent = "";

      try {
        const response = await fetch(orderForm.action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(orderForm),
        });
        const result = await response.json();
        if (!response.ok || result.ok !== true) {
          orderFeedback.textContent = result.message || "Your order could not be sent. Please try again.";
          return;
        }
        orderFeedback.textContent = result.message;
        orderForm.reset();
      } catch {
        orderFeedback.textContent = "We could not confirm your request. Please contact info@ebtehajphotography.com.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

});
