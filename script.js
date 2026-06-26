const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const delay = Number(entry.target.dataset.revealDelay || 0);
      window.setTimeout(() => {
        entry.target.classList.add("is-visible");
      }, delay);

      revealObserver.unobserve(entry.target);
    });
  },
  {
    rootMargin: "0px 0px -12% 0px",
    threshold: 0.18,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const signupForm = document.querySelector(".signup-form");

signupForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  signupForm.reset();
});

const getArtworkFileName = (image) => image?.getAttribute("src")?.split("/").pop();

document.querySelectorAll(".gallery-piece, .product-card").forEach((card) => {
  const image = card.querySelector("img");
  const work = getArtworkFileName(image);

  if (!work) {
    return;
  }

  const openArtwork = (event) => {
    event?.preventDefault();
    window.location.href = `artwork.html?work=${encodeURIComponent(work)}`;
  };

  card.classList.add("is-clickable");
  card.setAttribute("role", "link");
  card.setAttribute("tabindex", "0");
  card.addEventListener("click", openArtwork);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openArtwork();
    }
  });
});

const carousel = document.querySelector(".hero-carousel");
const carouselTrack = document.querySelector(".carousel-track");

if (carousel && carouselTrack) {
  const originalSlides = Array.from(carouselTrack.children);

  originalSlides.forEach((slide) => {
    carouselTrack.appendChild(slide.cloneNode(true));
  });

  originalSlides.forEach((slide) => {
    carouselTrack.appendChild(slide.cloneNode(true));
  });

  let position = 0;
  let singleSetWidth = 0;
  let targetPosition = 0;
  let lastFrame = performance.now();
  let isDragging = false;
  let isSnapping = false;
  let dragStartX = 0;
  let dragStartPosition = 0;
  let interactionSlowdownUntil = 0;

  const measureCarousel = () => {
    const slides = Array.from(carouselTrack.children);
    const firstSet = slides.slice(0, originalSlides.length);
    const trackStyles = window.getComputedStyle(carouselTrack);
    const gap = Number.parseFloat(trackStyles.columnGap || trackStyles.gap || 0);

    singleSetWidth = firstSet.reduce((total, slide) => total + slide.offsetWidth, 0);
    singleSetWidth += gap * firstSet.length;
    position = -singleSetWidth;
    snapToNearest(false);
  };

  const getNormalizedPosition = (value) => {
    if (!singleSetWidth) {
      return value;
    }

    let normalizedValue = value;

    if (normalizedValue <= -singleSetWidth * 2) {
      normalizedValue += singleSetWidth;
    }

    if (normalizedValue >= 0) {
      normalizedValue -= singleSetWidth;
    }

    return normalizedValue;
  };

  const normalizePosition = () => {
    position = getNormalizedPosition(position);
  };

  const getNearestSlide = () => {
    const slides = Array.from(carouselTrack.children);
    const carouselRect = carousel.getBoundingClientRect();
    const carouselCenter = carouselRect.left + carouselRect.width / 2;

    let closestSlide = null;
    let closestDistance = Number.POSITIVE_INFINITY;
    let closestOffset = 0;

    slides.forEach((slide) => {
      const rect = slide.getBoundingClientRect();
      const slideCenter = rect.left + rect.width / 2;
      const offset = carouselCenter - slideCenter;
      const distance = Math.abs(offset);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestSlide = slide;
        closestOffset = offset;
      }
    });

    return {
      slide: closestSlide,
      offset: closestOffset,
      slides,
    };
  };

  const updateFocusedSlide = () => {
    const { slide: closestSlide, slides } = getNearestSlide();

    if (!closestSlide) {
      return;
    }

    slides.forEach((slide) => {
      slide.classList.remove("is-center", "is-near");
    });

    closestSlide.classList.add("is-center");

    const centerIndex = slides.indexOf(closestSlide);
    [slides[centerIndex - 1], slides[centerIndex + 1]].forEach((slide) => {
      slide?.classList.add("is-near");
    });
  };

  const renderCarousel = () => {
    normalizePosition();
    carouselTrack.style.transform = `translate3d(${position}px, 0, 0)`;
    updateFocusedSlide();
  };

  function snapToNearest(animate = true) {
    renderCarousel();
    const { offset } = getNearestSlide();

    targetPosition = getNormalizedPosition(position + offset);
    isSnapping = animate;

    if (!animate) {
      position = targetPosition;
      renderCarousel();
    }
  }

  const animateCarousel = (time) => {
    const delta = Math.min(time - lastFrame, 40);
    const isInteracting = isDragging || time < interactionSlowdownUntil;

    lastFrame = time;

    if (isSnapping) {
      position += (targetPosition - position) * 0.08;

      if (Math.abs(targetPosition - position) < 0.4) {
        position = targetPosition;
        isSnapping = false;
      }
    } else if (!isDragging) {
      const speed = isInteracting ? 0.004 : 0.014;
      position -= delta * speed;
    }

    renderCarousel();
    window.requestAnimationFrame(animateCarousel);
  };

  const getPointerX = (event) => event.clientX ?? event.touches?.[0]?.clientX ?? 0;

  const startDrag = (event) => {
    isDragging = true;
    isSnapping = false;
    dragStartX = getPointerX(event);
    dragStartPosition = position;
    carousel.classList.add("is-dragging");
    interactionSlowdownUntil = performance.now() + 900;
  };

  const moveDrag = (event) => {
    if (!isDragging) {
      return;
    }

    event.preventDefault();
    position = dragStartPosition + getPointerX(event) - dragStartX;
    renderCarousel();
  };

  const endDrag = () => {
    if (!isDragging) {
      return;
    }

    isDragging = false;
    carousel.classList.remove("is-dragging");
    interactionSlowdownUntil = performance.now() + 1800;
    snapToNearest(true);
  };

  window.addEventListener("resize", () => {
    measureCarousel();
    snapToNearest(false);
  });
  carousel.addEventListener("pointerdown", startDrag);
  window.addEventListener("pointermove", moveDrag);
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  carousel.addEventListener("mouseenter", () => {
    interactionSlowdownUntil = performance.now() + 500;
  });

  measureCarousel();
  renderCarousel();
  window.requestAnimationFrame(animateCarousel);
}
