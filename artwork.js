const artworks = {
  "Ambrosia_Postcard_landscape.jpg": {
    title: "Ambrosia",
    collection: "Postcard Studies",
  },
  "Boobie_Ike_landscape.jpg": {
    title: "Boobie Ike",
    collection: "Character Studies",
  },
  "Brian_Heder_landscape.jpg": {
    title: "Brian Heder",
    collection: "Character Studies",
  },
  "Cal_Hampton_landscape.jpg": {
    title: "Cal Hampton",
    collection: "Character Studies",
  },
  "DreQuan_Priest_landscape.jpg": {
    title: "DreQuan Priest",
    collection: "Character Studies",
  },
  "Grassrivers_Postcard_landscape.jpg": {
    title: "Grassrivers",
    collection: "Postcard Studies",
  },
  "Jason_and_Lucia_01_landscape.jpg": {
    title: "Jason & Lucia I",
    collection: "Neon Vice",
  },
  "Jason_and_Lucia_01_With_Logos_landscape.jpg": {
    title: "Logo Study I",
    collection: "Archive Preview",
  },
  "Jason_and_Lucia_02_landscape.jpg": {
    title: "Jason & Lucia II",
    collection: "Neon Vice",
  },
  "Jason_and_Lucia_02_With_Logos_landscape.jpg": {
    title: "Logo Study II",
    collection: "Archive Preview",
  },
  "Jason_and_Lucia_03_landscape.jpg": {
    title: "Jason & Lucia III",
    collection: "Neon Vice",
  },
  "Jason_and_Lucia_03_portrait.jpg": {
    title: "Jason & Lucia Portrait",
    collection: "Neon Vice",
  },
  "Jason_and_Lucia_03_With_Logos_landscape.jpg": {
    title: "Logo Study III",
    collection: "Archive Preview",
  },
  "Jason_Lucia_03_With_Logos_portrait.jpg": {
    title: "Portrait Logo Study",
    collection: "Archive Preview",
  },
  "Jason_and_Lucia_Motel_landscape.jpg": {
    title: "Motel Scene",
    collection: "Midnight Streets",
  },
  "Leonida_Keys_Postcard_landscape.jpg": {
    title: "Leonida Keys",
    collection: "Postcard Studies",
  },
  "Mount_Kalaga_National_Park_Postcard_landscape.jpg": {
    title: "Mount Kalaga",
    collection: "Postcard Studies",
  },
  "Official_Cover_Art_landscape.jpg": {
    title: "Cover Study",
    collection: "Open World Icons",
  },
  "Official_Cover_Art_portrait.0_q101pt77mgu.jpg": {
    title: "Cover Portrait",
    collection: "Open World Icons",
  },
  "Pic1.jpg": {
    title: "Sunset Edition",
    collection: "Neon Vice",
  },
  "Pic2.jpg": {
    title: "Collector Spread",
    collection: "Open World Icons",
  },
  "Pic3.png": {
    title: "Limited Vertical",
    collection: "Limited Print Preview",
  },
  "Port_Gellhorn_Postcard_landscape.jpg": {
    title: "Port Gellhorn",
    collection: "Postcard Studies",
  },
  "Raul_Bautista_landscape.jpg": {
    title: "Raul Bautista",
    collection: "Character Studies",
  },
  "Real_Dimez_landscape.jpg": {
    title: "Real Dimez",
    collection: "Character Studies",
  },
  "Vice_City_Postcard_landscape.jpg": {
    title: "Vice City",
    collection: "Postcard Studies",
  },
};

const params = new URLSearchParams(window.location.search);
const requestedWork = params.get("work") || "Pic3.png";
const artwork = artworks[requestedWork] || artworks["Pic3.png"];

const artworkImage = document.querySelector("#artworkImage");
const artworkTitle = document.querySelector("#artworkTitle");
const artworkCollection = document.querySelector("#artworkCollection");
const artworkDescription = document.querySelector("#artworkDescription");
const artworkFrame = document.querySelector(".artwork-wall-frame");
const zoomLens = document.querySelector(".artwork-zoom-lens");
const zoomPreview = document.querySelector(".artwork-zoom-preview");
const wallMockup = document.querySelector(".artwork-wall-mockup");
const currentWallBackground = document.querySelector(".artwork-wall-bg-current");
const nextWallBackground = document.querySelector(".artwork-wall-bg-next");
const artworkViewer = document.querySelector(".artwork-viewer");
const expandToggle = document.querySelector(".artwork-expand-toggle");

if (artworkImage && artworkTitle && artworkCollection && artworkDescription) {
  artworkImage.src = `img/${requestedWork in artworks ? requestedWork : "Pic3.png"}`;
  artworkImage.alt = `${artwork.title} artwork preview`;
  artworkTitle.textContent = artwork.title;
  artworkCollection.textContent = artwork.collection;
  artworkDescription.textContent =
    "View the artwork at collector scale before print purchasing is enabled. Sizes, edition notes, and pricing are placeholders for the future shop flow.";
  document.title = `${artwork.title} | Frame Six`;

  artworkImage.addEventListener("load", () => {
    const artworkMockup = artworkImage.closest(".artwork-frame");
    const isPortrait = artworkImage.naturalHeight > artworkImage.naturalWidth;

    artworkMockup?.classList.toggle("is-portrait", isPortrait);
    artworkMockup?.style.setProperty(
      "--artwork-ratio",
      `${artworkImage.naturalWidth} / ${artworkImage.naturalHeight}`
    );

    if (zoomLens) {
      zoomLens.style.setProperty("--lens-image", `url("${artworkImage.src}")`);
    }

    if (zoomPreview) {
      zoomPreview.style.setProperty("--lens-image", `url("${artworkImage.src}")`);
    }
  });
}

if (artworkFrame && artworkImage && zoomLens && zoomPreview && wallMockup) {
  const zoomLevel = 2.15;

  const positionZoomPreview = () => {
    const frameRect = artworkFrame.getBoundingClientRect();
    const previewRect = zoomPreview.getBoundingClientRect();
    const gap = 24;
    const viewportPadding = 16;
    const preferredLeft = frameRect.right + gap;
    const maxLeft = window.innerWidth - previewRect.width - viewportPadding;
    const left = Math.max(viewportPadding, Math.min(preferredLeft, maxLeft));
    const top = Math.max(
      previewRect.height / 2 + viewportPadding,
      Math.min(frameRect.top + frameRect.height / 2, window.innerHeight - previewRect.height / 2 - viewportPadding)
    );

    zoomPreview.style.setProperty("--zoom-preview-left", `${left}px`);
    zoomPreview.style.setProperty("--zoom-preview-top", `${top}px`);
  };

  const updateLens = (event) => {
    if (artworkViewer?.classList.contains("is-expanded")) {
      hideLens();
      return;
    }

    positionZoomPreview();

    const rect = artworkImage.getBoundingClientRect();
    const lensRect = zoomLens.getBoundingClientRect();
    const previewRect = zoomPreview.getBoundingClientRect();
    const halfLensWidth = lensRect.width / 2;
    const halfLensHeight = lensRect.height / 2;
    const x = Math.min(Math.max(event.clientX - rect.left, halfLensWidth), rect.width - halfLensWidth);
    const y = Math.min(Math.max(event.clientY - rect.top, halfLensHeight), rect.height - halfLensHeight);

    zoomLens.style.left = `${x}px`;
    zoomLens.style.top = `${y}px`;
    zoomPreview.style.backgroundSize = `${rect.width * zoomLevel}px ${rect.height * zoomLevel}px`;
    zoomPreview.style.backgroundPosition = `${
      previewRect.width / 2 - x * zoomLevel
    }px ${previewRect.height / 2 - y * zoomLevel}px`;
  };

  const hideLens = () => {
    artworkFrame.classList.remove("is-zooming");
    wallMockup.classList.remove("is-preview-zooming");
    zoomLens.style.opacity = "0";
  };

  artworkFrame.addEventListener("pointerenter", (event) => {
    if (artworkViewer?.classList.contains("is-expanded")) {
      return;
    }

    artworkFrame.classList.add("is-zooming");
    wallMockup.classList.add("is-preview-zooming");
    positionZoomPreview();
    updateLens(event);
  });

  artworkFrame.addEventListener("pointermove", updateLens);
  artworkFrame.addEventListener("pointerleave", hideLens);
  artworkFrame.addEventListener("pointercancel", hideLens);
  window.addEventListener("resize", positionZoomPreview);
}

if (artworkViewer && expandToggle) {
  expandToggle.addEventListener("click", () => {
    artworkViewer.classList.remove("is-growing-right");
    void artworkViewer.offsetWidth;
    artworkViewer.classList.add("is-growing-right");
    const isExpanded = artworkViewer.classList.toggle("is-expanded");

    if (isExpanded) {
      artworkFrame?.classList.remove("is-zooming");
      wallMockup?.classList.remove("is-preview-zooming");
      if (zoomLens) {
        zoomLens.style.opacity = "0";
      }
    }

    expandToggle.setAttribute("aria-expanded", String(isExpanded));
    expandToggle.setAttribute(
      "aria-label",
      isExpanded ? "Collapse artwork preview" : "Expand artwork preview"
    );

    window.setTimeout(() => {
      artworkViewer.classList.remove("is-growing-right");
    }, 540);
  });
}

document.querySelectorAll(".size-option").forEach((option) => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".size-option").forEach((item) => item.classList.remove("is-selected"));
    option.classList.add("is-selected");
  });
});

const backgroundDots = document.querySelectorAll(".background-option");

if (wallMockup && currentWallBackground && nextWallBackground && backgroundDots.length) {
  let activeBackground = "img/background/WhiteGallery.png";
  let isChangingBackground = false;

  currentWallBackground.style.setProperty("--wall-image", `url("${activeBackground}")`);

  const applyFrameTheme = (selectedOption) => {
    wallMockup.classList.toggle("has-light-frame", selectedOption?.dataset.frameTheme === "light");
  };

  applyFrameTheme(document.querySelector(".background-option.is-selected"));

  backgroundDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const nextBackground = dot.dataset.background;

      if (!nextBackground || nextBackground === activeBackground || isChangingBackground) {
        return;
      }

      isChangingBackground = true;
      nextWallBackground.style.setProperty("--wall-image", `url("${nextBackground}")`);

      const preload = new Image();

      preload.onload = () => {
        applyFrameTheme(dot);
        wallMockup.classList.add("is-changing-background");

        window.setTimeout(() => {
          currentWallBackground.style.setProperty("--wall-image", `url("${nextBackground}")`);
          wallMockup.classList.remove("is-changing-background");
          activeBackground = nextBackground;
          isChangingBackground = false;

          backgroundDots.forEach((item) => item.classList.remove("is-selected"));
          dot.classList.add("is-selected");
        }, 650);
      };

      preload.onerror = () => {
        isChangingBackground = false;
      };

      preload.src = nextBackground;
    });
  });
}
