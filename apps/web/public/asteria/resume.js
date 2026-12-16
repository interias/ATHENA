/* global field, gameStore, learned, equipped, restoreSkills, memo:writable, talent:writable, notes, drafts, done, insights, records, attempts, picks, shown, answer:writable, checks, moreLesson, render, cam, picked:writable, selectedChapter:writable, unitById, available, focusUnit, visit, travel, homeScale, maximum, clamp, lessonStatus, places, regions */
/* exported restoreMap, rememberPlace, journeyLabel, resumeJourney, rememberPractice, rememberRecall, progressLabel */
const journeyKey = "athena.asteria.journey.v1";
const journey = JSON.parse(gameStore.getItem(journeyKey) || "{}");
const firstPractice = journey.firstPractice || {};
const recalled = journey.recalled || {};
let lastPlace = journey.lastPlace;

function rememberPlace(id, scene) {
  lastPlace = { id, scene };
}

function journeyLabel() {
  if (!lastPlace) return "Zu den Laufkarten";
  const { id, scene } = lastPlace;
  return "Weiter · " + (places[scene] || unitById.get(id).place);
}

function resumeJourney() {
  if (lastPlace?.id === "ch01-l01") {
    focusUnit(lastPlace.id);
    visit(lastPlace.scene);
  } else travel(lastPlace?.id || "ch01-l01");
}

function restoreMap() {
  if (!journey.map) return;
  const { x, y, z, marker, chapter } = journey.map;
  Object.assign(cam, { x, y, z: clamp(z, homeScale(), maximum()) });
  picked = marker;
  if (regions.some((region) => region.id === chapter)) selectedChapter = chapter;
}

function localDay() {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
}

function rememberPractice(id) {
  firstPractice[id] ??= localDay();
}

function rememberRecall(id) {
  if (firstPractice[id] < localDay()) recalled[id] = localDay();
}

function progressLabel(id) {
  const ids = id === "ch01-l01" ? ["int-ch01-load", "q-ch01-01"] : id === "ch01-l02" ? ["q-ch01-04"] : [];
  const labels = [gameStore.cases[id] ? field.status(id) : lessonStatus(id)];
  if (gameStore.cases[id]) ids.push(id);
  if (ids.some((key) => recalled[key])) labels.push("später abgerufen");
  const status = labels.filter(Boolean).join(" · ");
  return status ? " · " + status : "";
}

gameStore.restore = () => {
  if (journey.learned) {
    restoreSkills(journey);
    talent = journey.talent;
    memo = journey.memo;
    for (const i of journey.done) {
      if (
        (Number.isInteger(i) && places[i]) ||
        (typeof i === "string" && unitById.has(i) && available(unitById.get(i)))
      )
        done.add(i);
    }
    for (const i of journey.checks) checks.add(i);
    answer = journey.answer;
    for (const [name, target] of Object.entries({
      notes,
      drafts,
      insights,
      records,
      attempts,
      picks,
      shown,
      lessons: moreLesson.states,
    })) {
      Object.assign(target, journey[name]);
    }
    if (lastPlace && (!unitById.has(lastPlace.id) || !available(unitById.get(lastPlace.id))))
      lastPlace = null;
  }
  render();
};

gameStore.capture = () => {
  gameStore.setItem(
    journeyKey,
    JSON.stringify({
      learned: [...learned],
      equipped,
      talent,
      memo,
      done: [...done],
      notes,
      drafts,
      insights,
      records,
      attempts,
      picks,
      shown,
      answer,
      checks: [...checks],
      lessons: moreLesson.states,
      lastPlace,
      firstPractice,
      recalled,
      map: { ...cam, marker: picked, chapter: selectedChapter },
    }),
  );
};
