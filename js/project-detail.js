(function () {
  const videoTriggers = document.querySelectorAll("[data-project-video]");

  videoTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      const videoId = trigger.dataset.youtubeId;
      const frame = trigger.closest("[data-video-frame]");

      if (!videoId || !frame) {
        return;
      }

      event.preventDefault();
      const iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube.com/embed/" + encodeURIComponent(videoId);
      iframe.title = trigger.dataset.videoTitle + " video";
      iframe.allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      frame.replaceChildren(iframe);
    });
  });

  const galleryItems = Array.from(document.querySelectorAll("[data-gallery-item]"));
  const lightbox = document.querySelector("[data-project-lightbox]");

  if (!lightbox || galleryItems.length === 0) {
    return;
  }

  const stage = lightbox.querySelector("[data-lightbox-stage]");
  const counter = lightbox.querySelector("[data-lightbox-counter]");
  const previousButton = lightbox.querySelector("[data-lightbox-previous]");
  const nextButton = lightbox.querySelector("[data-lightbox-next]");
  const closeButton = lightbox.querySelector("[data-lightbox-close]");
  let activeIndex = 0;
  let activeTrigger = null;

  function createLightboxPlaceholder(label) {
    const placeholder = document.createElement("div");
    placeholder.className = "project-lightbox-placeholder";
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", label + " image placeholder");

    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("fill", "none");
    icon.setAttribute("aria-hidden", "true");
    const iconPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    iconPath.setAttribute("d", "M4 5.5h16v13H4zM7 15l3-3 2.2 2.2 2.1-2.1 3.7 3.9M8.5 9.5h.01");
    iconPath.setAttribute("stroke", "currentColor");
    iconPath.setAttribute("stroke-width", "1.5");
    iconPath.setAttribute("stroke-linecap", "round");
    iconPath.setAttribute("stroke-linejoin", "round");
    icon.appendChild(iconPath);

    const title = document.createElement("strong");
    title.textContent = label;
    const note = document.createElement("span");
    note.textContent = "Image placeholder";
    placeholder.append(icon, title, note);
    return placeholder;
  }

  function renderActiveItem() {
    const item = galleryItems[activeIndex];
    const imagePath = item.dataset.galleryImage;
    const label = item.dataset.galleryLabel;
    const imageNumber = activeIndex + 1;
    const imageIndex = activeIndex;
    stage.replaceChildren(createLightboxPlaceholder(label));

    if (imagePath) {
      const image = document.createElement("img");
      image.alt = item.dataset.galleryAlt || label;
      image.addEventListener("load", function () {
        if (activeIndex === imageIndex) {
          stage.replaceChildren(image);
        }
      });
      image.src = imagePath;
    }

    counter.textContent = "Image slot " + imageNumber + " of " + galleryItems.length;
  }

  function openLightbox(index, trigger) {
    activeIndex = index;
    activeTrigger = trigger;
    renderActiveItem();
    lightbox.showModal();
  }

  galleryItems.forEach(function (item, index) {
    const imagePath = item.dataset.galleryImage;
    const visual = item.querySelector(".project-gallery-visual");
    const captionState = item.querySelector(".project-gallery-caption span:last-child");

    if (imagePath && visual) {
      const image = document.createElement("img");
      image.alt = item.dataset.galleryAlt || item.dataset.galleryLabel;
      image.loading = "lazy";
      image.addEventListener("load", function () {
        visual.classList.add("has-image");
        if (captionState) {
          captionState.textContent = "Image";
        }
      });
      image.addEventListener("error", function () {
        image.remove();
        visual.classList.remove("has-image");
        if (captionState) {
          captionState.textContent = "Placeholder";
        }
      });
      visual.appendChild(image);
      image.src = imagePath;
    }

    item.addEventListener("click", function () {
      openLightbox(index, item);
    });
  });

  previousButton.addEventListener("click", function () {
    activeIndex = (activeIndex - 1 + galleryItems.length) % galleryItems.length;
    renderActiveItem();
  });

  nextButton.addEventListener("click", function () {
    activeIndex = (activeIndex + 1) % galleryItems.length;
    renderActiveItem();
  });

  closeButton.addEventListener("click", function () {
    lightbox.close();
  });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  lightbox.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      previousButton.click();
    } else if (event.key === "ArrowRight") {
      nextButton.click();
    }
  });

  lightbox.addEventListener("close", function () {
    if (activeTrigger) {
      activeTrigger.focus();
    }
  });
})();
