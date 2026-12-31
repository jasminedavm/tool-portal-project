// Fit-to-fly rules taken from the Lesson 17 slides and worksheet.
// "unfit" findings follow the lesson's rules; "caution" findings are risks the lesson warns about.
var FitnessRules = (function () {
  var MEDICATIONS = [
    { id: "antibiotic", label: "Antibiotics" },
    { id: "tranquiliser", label: "Tranquilisers (antidepressants or sedatives)" },
    { id: "stimulant", label: "Stimulants (to stay awake or reduce appetite)" },
    { id: "antihistamine", label: "Antihistamines (cold and hay fever)" },
    { id: "bloodPressure", label: "Drugs to control high blood pressure" },
    { id: "painkiller", label: "Painkillers (analgesics)" },
    { id: "anaesthetic", label: "Local, general or dental anaesthetic in the last 24 hours" }
  ];

  var RISKY_FOODS = [
    { id: "seafood", label: "Seafood (shellfish, prawns, fish)" },
    { id: "mayonnaise", label: "Mayonnaise or cream" },
    { id: "raw", label: "Raw food" }
  ];

  var ALCOHOL_OPTIONS = [
    { id: "none", label: "No alcohol" },
    { id: "recent", label: "Less than 8 hours ago" },
    { id: "earlier", label: "8 hours or more ago" }
  ];

  var CONDITIONS = [
    { id: "foodPoisoning", label: "Stomach pains, nausea, diarrhoea or vomiting", level: "unfit",
      text: "Food poisoning symptoms cause physical discomfort and degrade flying performance." },
    { id: "fainting", label: "A recent faint, fit or seizure", level: "unfit",
      text: "A sudden loss of consciousness disqualifies a pilot from holding a flight crew licence." },
    { id: "blockedEars", label: "Blocked ears or nose (cold, congestion)", level: "caution",
      text: "A blocked Eustachian tube cannot equalise pressure, which risks ear barotrauma: pain, dizziness and hearing loss." },
    { id: "poorSleep", label: "Slept badly or not enough", level: "caution",
      text: "Lack of sleep and fatigue degrade mental fitness and lower resistance to hypoxia." },
    { id: "stress", label: "Under heavy stress or personal worries", level: "caution",
      text: "Stress and personal or family problems degrade mental fitness, and a pilot's workload is mostly mental." },
    { id: "smoked", label: "Smoked recently", level: "caution",
      text: "Smoking produces carbon monoxide, which reduces the blood's ability to carry oxygen (hypemic hypoxia)." }
  ];

  function labelOf(list, id) {
    return list.filter(function (item) { return item.id === id; })[0].label;
  }

  function evaluate(answers) {
    var findings = [];
    if (answers.alcohol === "recent") {
      findings.push({ level: "unfit", text: "Alcohol within 8 hours of flight duty is prohibited under the rules in the lesson (ANR 91). Alcohol also impairs judgement, and the impairment is worse at altitude." });
    }
    if (answers.alcohol === "earlier") {
      findings.push({ level: "caution", text: "The 8-hour limit is met, but after-effects such as fatigue, nausea, disorientation and headache can still impair performance." });
    }
    answers.medications.forEach(function (id) {
      findings.push({ level: "unfit", text: "Medication on the lesson's incompatible list (" + labelOf(MEDICATIONS, id).toLowerCase() + ") can degrade flying skills and decision making and cause discomfort." });
    });
    if (answers.foods.length > 0) {
      findings.push({ level: "caution", text: "Foods linked to food poisoning (" + answers.foods.map(function (id) { return labelOf(RISKY_FOODS, id).toLowerCase(); }).join(", ") + ") should be avoided for half a day before a flight." });
    }
    CONDITIONS.forEach(function (condition) {
      if (answers.conditions.indexOf(condition.id) !== -1) {
        findings.push({ level: condition.level, text: condition.text });
      }
    });
    return findings;
  }

  function verdict(findings) {
    if (findings.some(function (finding) { return finding.level === "unfit"; })) { return "unfit"; }
    return findings.length > 0 ? "caution" : "clear";
  }

  var PRESETS = [
    { name: "Cold and a cold remedy", answers: { alcohol: "none", medications: ["antihistamine"], foods: [], conditions: ["blockedEars"] } },
    { name: "Night out, then an early flight", answers: { alcohol: "recent", medications: [], foods: ["seafood"], conditions: ["poorSleep"] } },
    { name: "Rested and healthy", answers: { alcohol: "none", medications: [], foods: [], conditions: [] } }
  ];

  return { medications: MEDICATIONS, foods: RISKY_FOODS, alcoholOptions: ALCOHOL_OPTIONS, conditions: CONDITIONS, presets: PRESETS, evaluate: evaluate, verdict: verdict };
})();
