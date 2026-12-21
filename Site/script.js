const availableThemes = ["obsidian", "amber", "ocean", "light"];
const themeSelect = document.querySelector("#theme-select");
const preview = document.querySelector("#app-preview");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setTheme(theme, save = false) {
  if (!availableThemes.includes(theme)) return;
  document.documentElement.dataset.theme = theme;
  themeSelect.value = theme;

  if (save) {
    try {
      localStorage.setItem("boarddeck-site-theme", theme);
    } catch (error) {
      console.warn("BoardDeck could not save the selected website theme.", error);
    }
  }
}

try {
  setTheme(localStorage.getItem("boarddeck-site-theme") || document.documentElement.dataset.theme);
} catch (error) {
  console.warn("BoardDeck could not restore the saved website theme.", error);
  setTheme(document.documentElement.dataset.theme);
}

themeSelect.addEventListener("change", () => setTheme(themeSelect.value, true));

if (preview && !reduceMotion.matches) {
  preview.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const bounds = preview.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    preview.style.setProperty("--tilt-x", `${-y * 5}deg`);
    preview.style.setProperty("--tilt-y", `${x * 7}deg`);
  });

  preview.addEventListener("pointerleave", () => {
    preview.style.setProperty("--tilt-x", "0deg");
    preview.style.setProperty("--tilt-y", "0deg");
  });
}

async function loadVersion() {
  const versionUrl = "https://raw.githubusercontent.com/Snobixx/BoardDeck/main/version.txt";
  const versionElements = [
    document.querySelector("#latest-version"),
    document.querySelector("#download-version")
  ];

  try {
    const response = await fetch(versionUrl, { cache: "no-store" });
    if (!response.ok) throw new Error(`Version request failed with HTTP ${response.status}.`);
    const version = (await response.text()).trim();
    if (!/^\d+(?:\.\d+){1,3}$/.test(version)) throw new Error("The published version is invalid.");
    versionElements.forEach((element) => {
      if (element) element.textContent = version;
    });
  } catch (error) {
    console.warn("BoardDeck could not load its published version.", error);
    const status = document.querySelector("#download-status");
    if (status) status.textContent = "Consultez GitHub Releases pour connaître la dernière version.";
  }
}

async function loadReleaseDownload() {
  const releaseApi = "https://api.github.com/repos/Snobixx/BoardDeck/releases/latest";
  const releaseFallback = "https://github.com/Snobixx/BoardDeck/releases/latest";
  const downloadNote = document.querySelector("#download-note");
  const downloadLinks = document.querySelectorAll(".download-link");

  try {
    const response = await fetch(releaseApi, {
      cache: "no-store",
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) throw new Error(`Release request failed with HTTP ${response.status}.`);

    const release = await response.json();
    const executable = release.assets?.find((asset) => /^boarddeck.*\.exe$/i.test(asset.name));
    const destination = executable?.browser_download_url || release.html_url || releaseFallback;
    downloadLinks.forEach((link) => {
      link.href = destination;
      if (executable) link.setAttribute("download", executable.name);
    });

    if (downloadNote) {
      downloadNote.textContent = executable
        ? `Téléchargement direct : ${executable.name}`
        : "L'exécutable BoardDeck.exe devra être joint à la dernière release GitHub pour activer le téléchargement direct.";
    }
  } catch (error) {
    console.warn("BoardDeck could not load its latest GitHub release.", error);
    downloadLinks.forEach((link) => {
      link.href = releaseFallback;
    });
    if (downloadNote) {
      downloadNote.textContent = "Consultez la page GitHub Releases pour accéder aux fichiers de la dernière version.";
    }
  }
}

loadVersion();
loadReleaseDownload();
