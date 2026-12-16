/* exported gameStore, calendarWeek */
function calendarWeek() {
  const today = new Date();
  const thursday = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  thursday.setUTCDate(thursday.getUTCDate() + 4 - (thursday.getUTCDay() || 7));
  const year = thursday.getUTCFullYear();
  const number = 1 + Math.floor((thursday - Date.UTC(year, 0, 1)) / 604800000);
  return year + "-KW" + String(number).padStart(2, "0");
}

const gameStore = (() => {
  const status = document.getElementById("sync");
  let revision,
    state,
    committed,
    timer,
    sending = false,
    conflict = false;
  const store = {
    getItem: (key) => state[key] ?? null,
    setItem(key, value) {
      if (state[key] === value) return;
      state[key] = value;
      clearTimeout(timer);
      timer = setTimeout(flush, 150);
    },
  };

  function report(message, retry) {
    status.textContent = message;
    const button = document.createElement("button");
    button.textContent = retry ? "Erneut speichern" : "Gespeicherten Stand laden";
    button.onclick = retry || (() => location.reload());
    const library = document.createElement("a");
    library.href = "/lesen";
    library.textContent = "Zur Bibliothek";
    status.append(button, library);
  }

  async function flush() {
    clearTimeout(timer);
    const snapshot = JSON.stringify(state);
    if (conflict || sending || committed === snapshot) return;
    sending = true;
    try {
      const response = await fetch("/api/game", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ revision, state }),
        keepalive: new Blob([snapshot]).size < 60000,
        signal: AbortSignal.timeout(10000),
      });
      if (response.status === 409) {
        conflict = true;
        report(
          "Ein anderer Stand ist gespeichert. Beim Laden gehen ungespeicherte Änderungen dieses Tabs verloren.",
        );
        return;
      }
      if (!response.ok) throw new Error();
      revision = (await response.json()).revision;
      committed = snapshot;
      status.replaceChildren();
    } catch {
      report("Spielstand nicht bestätigt. Lass diesen Tab bis zum Speichern geöffnet.", flush);
      return;
    } finally {
      sending = false;
    }
    if (committed !== JSON.stringify(state)) await flush();
  }

  async function start() {
    try {
      const response = await fetch("/api/game", { cache: "no-store", signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error();
      const save = await response.json();
      revision = save.revision;
      state = save.state;
      committed = JSON.stringify(state);
      store.practiced = save.practiced;
      for (const file of ["game", "lessons", "resume"]) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "/asteria/" + file + ".js";
          script.onload = resolve;
          script.onerror = reject;
          document.head.append(script);
        });
      }
      store.restore();
      status.replaceChildren();
      for (const event of ["click", "change", "input", "pointerup", "keydown"]) {
        window.addEventListener(event, () => store.capture());
      }
      window.addEventListener("pagehide", flush);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) flush();
      });
      window.addEventListener("pageshow", (event) => {
        if (event.persisted) location.reload();
      });
    } catch {
      report("Asteria konnte den Spielstand nicht öffnen.");
    }
  }
  start();
  return store;
})();
