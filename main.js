const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const backToTop = document.querySelector(".back-to-top");
const yearElement = document.querySelector("#year");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = mainNav.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 450);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth"
    });
  });
}
// Show the loading screen briefly while the page opens.
const pageLoader = document.querySelector("#page-loader");

if (pageLoader) {
  pageLoader.hidden = false;

  let loaderDismissed = false;

  const dismissLoader = () => {
    if (loaderDismissed) return;
    loaderDismissed = true;

    const elapsed = performance.now();
    const minimumDisplayTime = 450;
    const remainingTime = Math.max(0, minimumDisplayTime - elapsed);

    window.setTimeout(() => {
      pageLoader.classList.add("is-leaving");

      window.setTimeout(() => {
        pageLoader.hidden = true;
        pageLoader.classList.remove("is-leaving");
      }, 350);
    }, remainingTime);
  };

  window.addEventListener("load", dismissLoader, { once: true });

  // Prevent the loading screen from remaining visible if a resource is slow.
  window.setTimeout(dismissLoader, 4000);

  // Handle returning to a page from the browser's back/forward cache.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      pageLoader.hidden = true;
      pageLoader.classList.remove("is-leaving");
    }
  });
}
(() => {
  const gallery = document.querySelector(".idol-portrait");
  if (!gallery) return;

  const portraits = Array.from(
    gallery.querySelectorAll(".idol-portrait-image")
  );
  const counter = gallery.querySelector(".idol-portrait-count");

  if (portraits.length < 2) return;

  let currentIndex = 0;

  window.setInterval(() => {
    portraits[currentIndex].classList.remove("is-active");

    currentIndex = (currentIndex + 1) % portraits.length;
    portraits[currentIndex].classList.add("is-active");

    if (counter) {
      const current = String(currentIndex + 1).padStart(2, "0");
      const total = String(portraits.length).padStart(2, "0");
      counter.textContent = `${current} / ${total}`;
    }
  }, 3000);
})();
(() => {
  const button = document.querySelector("#music-toggle");
  const audio = document.querySelector("#site-music");

  if (!button || !audio) return;

  const icon = button.querySelector("span");

  function updateButton(isPlaying) {
    button.setAttribute("aria-pressed", String(isPlaying));
    button.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");

    if (icon) {
      icon.textContent = isPlaying ? "Ⅱ" : "▶";
    }
  }

  button.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        updateButton(true);
      } catch {
        updateButton(false);
        button.setAttribute("aria-label", "Music could not be played");
      }
    } else {
      audio.pause();
      updateButton(false);
    }
  });

  audio.addEventListener("pause", () => updateButton(false));
  audio.addEventListener("play", () => updateButton(true));
})();

// Interests page music player
(() => {
  const audio = document.querySelector("#music-player");
  const rows = [...document.querySelectorAll(".song-row")];
  const categories = [...document.querySelectorAll(".music-category")];

  // Do nothing on pages without the music player.
  if (!audio || rows.length === 0) return;

  const titleDisplay = document.querySelector("#player-title");
  const artistDisplay = document.querySelector("#player-artist");
  const noteTitle = document.querySelector("#selected-song-title");
  const noteText = document.querySelector("#selected-song-note");
  const playButton = document.querySelector("#play-pause-song");
  const progress = document.querySelector("#player-progress");
  const currentTimeDisplay = document.querySelector("#player-current-time");
  const durationDisplay = document.querySelector("#player-duration");
  const volumeControl = document.querySelector("#player-volume");

  const notes = {
  "Baby Wow": "A song I enjoy coming back to.",
  "Makasih Tuhan": "A song I love to play on repeat.",
  "STAY HERE 4 LIFE": "A song that brings energy and good memories.",
  "EW": "A song for quiet moments.",
  "Sprinter": "A song that keeps me motivated."
};

  let visibleRows = [...rows];

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);
    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  function selectSong(row) {
    rows.forEach((item) => {
      item.classList.toggle("active", item === row);
    });

  const title = (row.dataset.title || "").trim();
  const artist = (row.dataset.artist || "").trim();
  const src = row.dataset.src;

    if (titleDisplay) titleDisplay.textContent = title || "";
    if (artistDisplay) artistDisplay.textContent = artist || "";
    if (noteTitle) noteTitle.textContent = title || "";
    if (noteText) {
      noteText.textContent = notes[title] || "A song I enjoy listening to.";
    }

    if (src && audio.getAttribute("src") !== src) {
      audio.src = src;
      audio.load();
    }

    if (progress) progress.value = 0;
    if (currentTimeDisplay) currentTimeDisplay.textContent = "0:00";
    if (durationDisplay) durationDisplay.textContent = "0:00";
  }

  function playSelectedSong() {
    audio.play().catch(() => {
      console.warn("Could not play the song. Check its MP3 file path.");
    });
  }

  rows.forEach((row) => {
    row.addEventListener("click", () => {
      const wasAlreadySelected = row.classList.contains("active");
      selectSong(row);

      if (wasAlreadySelected && !audio.paused) {
        audio.pause();
      } else {
        playSelectedSong();
      }
    });
  });

  categories.forEach((category) => {
    category.addEventListener("click", () => {
      categories.forEach((item) => item.classList.remove("active"));
      category.classList.add("active");

      const selectedCategory = category.dataset.category;

      visibleRows = selectedCategory === "all"
        ? [...rows]
        : rows.filter((row) =>
            (row.dataset.category || "")
  	.toLowerCase()
  	.split(/[,\s]+/)
  	.filter(Boolean)
  	.includes(selectedCategory.toLowerCase())
          );

      rows.forEach((row) => {
        row.hidden = !visibleRows.includes(row);
      });

      const activeRow = document.querySelector(".song-row.active");

      if (
        visibleRows.length > 0 &&
        (!activeRow || !visibleRows.includes(activeRow))
      ) {
        selectSong(visibleRows[0]);
      }
    });
  });

  playButton?.addEventListener("click", () => {
    if (!audio.src) {
      selectSong(document.querySelector(".song-row.active") || rows[0]);
    }

    if (audio.paused) {
      playSelectedSong();
    } else {
      audio.pause();
    }
  });

  function changeSong(direction) {
    if (visibleRows.length === 0) return;

    const activeRow = document.querySelector(".song-row.active");
    const currentIndex = visibleRows.indexOf(activeRow);
    const nextIndex =
      (currentIndex + direction + visibleRows.length) % visibleRows.length;

    selectSong(visibleRows[nextIndex]);
    playSelectedSong();
  }

  document
    .querySelector("#previous-song")
    ?.addEventListener("click", () => changeSong(-1));

  document
    .querySelector("#next-song")
    ?.addEventListener("click", () => changeSong(1));

  audio.addEventListener("play", () => {
    if (playButton) {
      playButton.textContent = "Ⅱ";
      playButton.setAttribute("aria-label", "Pause song");
    }
  });

  audio.addEventListener("pause", () => {
    if (playButton) {
      playButton.textContent = "▶";
      playButton.setAttribute("aria-label", "Play song");
    }
  });

  audio.addEventListener("loadedmetadata", () => {
    if (durationDisplay) {
      durationDisplay.textContent = formatTime(audio.duration);
    }
  });

  audio.addEventListener("timeupdate", () => {
    if (currentTimeDisplay) {
      currentTimeDisplay.textContent = formatTime(audio.currentTime);
    }

    if (progress && Number.isFinite(audio.duration) && audio.duration > 0) {
      progress.value = (audio.currentTime / audio.duration) * 100;
    }
  });

  progress?.addEventListener("input", () => {
    if (Number.isFinite(audio.duration)) {
      audio.currentTime = (Number(progress.value) / 100) * audio.duration;
    }
  });

  volumeControl?.addEventListener("input", () => {
    audio.volume = Number(volumeControl.value);
  });

  audio.addEventListener("ended", () => changeSong(1));

  if (volumeControl) {
    audio.volume = Number(volumeControl.value);
  }

  selectSong(rows[0]);
})();