// Approximate time of useful consciousness (TUC) after cabin decompression, copied from
// the Lesson 15 slide "Time of Useful Consciousness". Check against an official source before use.
var DecompressionData = (function () {
  var SCENARIOS = [
    { key: "progressiveRest", label: "Progressive, seated at rest" },
    { key: "progressiveActive", label: "Progressive, moderately active" },
    { key: "rapidRest", label: "Rapid, seated at rest" }
  ];

  function entry(text, lowSeconds, highSeconds) {
    return { text: text, lowSeconds: lowSeconds, highSeconds: highSeconds };
  }

  var ROWS = [
    { feet: 20000, progressiveRest: entry("20 min", 1200, 1200), progressiveActive: entry("10 min", 600, 600), rapidRest: entry("5 min", 300, 300) },
    { feet: 25000, progressiveRest: entry("5 min", 300, 300), progressiveActive: entry("3 min", 180, 180), rapidRest: entry("2 to 2.5 min", 120, 150) },
    { feet: 30000, progressiveRest: entry("1.5 min", 90, 90), progressiveActive: entry("45 to 60 sec", 45, 60), rapidRest: entry("60 sec", 60, 60) },
    { feet: 35000, progressiveRest: entry("45 sec", 45, 45), progressiveActive: entry("30 sec", 30, 30), rapidRest: entry("25 sec", 25, 25) },
    { feet: 40000, progressiveRest: entry("25 sec", 25, 25), progressiveActive: entry("18 sec", 18, 18), rapidRest: entry("12 to 15 sec", 12, 15) },
    { feet: 45000, progressiveRest: entry("18 sec", 18, 18), progressiveActive: entry("12 sec", 12, 12), rapidRest: entry("12 to 15 sec", 12, 15) }
  ];

  // Symptom lists from the Lesson 15 slides on hyperventilation and on the hypoxia stages.
  var SYMPTOMS = [
    { id: "dizziness", label: "Dizziness", hyperventilation: true, hypoxia: true },
    { id: "heat", label: "Feeling hot", hyperventilation: true, hypoxia: false },
    { id: "tingling", label: "Tingling in fingers and toes", hyperventilation: true, hypoxia: false },
    { id: "heartRate", label: "Faster heart rate", hyperventilation: true, hypoxia: false },
    { id: "nausea", label: "Nausea", hyperventilation: true, hypoxia: false },
    { id: "blurredVision", label: "Blurred vision", hyperventilation: true, hypoxia: false },
    { id: "headache", label: "Headache", hyperventilation: false, hypoxia: true },
    { id: "drowsiness", label: "Drowsiness or fatigue", hyperventilation: false, hypoxia: true },
    { id: "euphoria", label: "Euphoria (feeling unusually good)", hyperventilation: false, hypoxia: true },
    { id: "memory", label: "Poor memory or judgement", hyperventilation: false, hypoxia: true },
    { id: "confusion", label: "Confusion", hyperventilation: false, hypoxia: true }
  ];

  function find(feet) {
    return ROWS.filter(function (row) { return row.feet === feet; })[0];
  }

  function scenarioKey(isRapid, isActive) {
    if (isRapid) { return "rapidRest"; }
    return isActive ? "progressiveActive" : "progressiveRest";
  }

  function timeFor(feet, isRapid, isActive) {
    return find(feet)[scenarioKey(isRapid, isActive)];
  }

  function symptomGroup(symptom) {
    if (symptom.hyperventilation && symptom.hypoxia) { return "both"; }
    return symptom.hyperventilation ? "hyperventilation" : "hypoxia";
  }

  function summarize(selectedIds) {
    var counts = { hyperventilation: 0, hypoxia: 0, both: 0 };
    SYMPTOMS.forEach(function (symptom) {
      if (selectedIds.indexOf(symptom.id) !== -1) { counts[symptomGroup(symptom)] += 1; }
    });
    return counts;
  }

  return { scenarios: SCENARIOS, rows: ROWS, symptoms: SYMPTOMS, timeFor: timeFor, find: find, scenarioKey: scenarioKey, symptomGroup: symptomGroup, summarize: summarize };
})();
