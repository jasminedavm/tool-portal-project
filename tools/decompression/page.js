(function () {
  var MIN_BAR_SECONDS = 10;
  var MAX_BAR_SECONDS = 1200;

  var altitudeSelect = document.getElementById("altitude");
  var typeSelect = document.getElementById("decompression-type");
  var activitySelect = document.getElementById("activity");
  var activityHint = document.getElementById("activity-hint");
  var resultBox = document.getElementById("decompression-result");
  var comparisonBox = document.getElementById("comparison");
  var symptomBox = document.getElementById("symptom-list");
  var symptomResult = document.getElementById("symptom-result");

  function element(name, className, text) {
    var node = document.createElement(name);
    if (className) { node.className = className; }
    if (text) { node.textContent = text; }
    return node;
  }

  function formatFeet(feet) {
    return feet.toLocaleString("en-US") + " ft";
  }

  function barPercent(seconds) {
    var fraction = Math.log(seconds / MIN_BAR_SECONDS) / Math.log(MAX_BAR_SECONDS / MIN_BAR_SECONDS);
    return Math.max(2, Math.min(100, fraction * 100));
  }

  function isRapid() { return typeSelect.value === "rapid"; }
  function isActive() { return activitySelect.value === "active" && !isRapid(); }

  function fillAltitudes() {
    DecompressionData.rows.forEach(function (row) {
      var option = element("option", "", formatFeet(row.feet));
      option.value = String(row.feet);
      altitudeSelect.appendChild(option);
    });
    altitudeSelect.value = "35000";
  }

  function renderResult() {
    var feet = Number(altitudeSelect.value);
    var time = DecompressionData.timeFor(feet, isRapid(), isActive());
    resultBox.textContent = "";
    resultBox.appendChild(element("h2", "", "Time to act"));
    resultBox.appendChild(element("p", "result-score", time.text));
    resultBox.appendChild(element("p", "", "This is the approximate time of useful consciousness at " + formatFeet(feet) + ": the time before a person is likely to lose the ability to take sensible action."));
    var steps = element("ol", "facts");
    ["Put on the oxygen mask, crew first, then passengers.", "Descend to a safe altitude below 10,000 ft, where there is enough oxygen again."].forEach(function (step) {
      steps.appendChild(element("li", "", step));
    });
    resultBox.appendChild(element("h3", "", "Recovery from decompression"));
    resultBox.appendChild(steps);
  }

  function renderComparison() {
    var feet = Number(altitudeSelect.value);
    var selectedKey = DecompressionData.scenarioKey(isRapid(), isActive());
    var row = DecompressionData.find(feet);
    comparisonBox.textContent = "";
    DecompressionData.scenarios.forEach(function (scenario) {
      var entry = row[scenario.key];
      var line = element("div", "bar-row" + (scenario.key === selectedKey ? " is-selected" : ""));
      line.appendChild(element("span", "bar-label", scenario.label));
      var track = element("span", "bar-track");
      var fill = element("span", "bar-fill");
      fill.style.width = barPercent((entry.lowSeconds + entry.highSeconds) / 2).toFixed(1) + "%";
      track.appendChild(fill);
      line.appendChild(track);
      line.appendChild(element("span", "bar-value", entry.text));
      comparisonBox.appendChild(line);
    });
  }

  function updateActivityState() {
    activitySelect.disabled = isRapid();
    activityHint.textContent = isRapid() ? "The lesson table gives rapid decompression for people seated at rest only." : "";
  }

  function updateDecompression() {
    updateActivityState();
    renderResult();
    renderComparison();
  }

  var GROUP_LABELS = { hyperventilation: "Listed for hyperventilation", hypoxia: "Listed for hypoxia", both: "Listed for both" };

  function renderSymptoms() {
    DecompressionData.symptoms.forEach(function (symptom) {
      var label = element("label", "symptom");
      var box = document.createElement("input");
      box.type = "checkbox";
      box.value = symptom.id;
      label.appendChild(box);
      label.appendChild(element("span", "symptom-name", symptom.label));
      label.appendChild(element("span", "symptom-group", GROUP_LABELS[DecompressionData.symptomGroup(symptom)]));
      symptomBox.appendChild(label);
    });
  }

  function selectedSymptoms() {
    return Array.prototype.map.call(symptomBox.querySelectorAll("input:checked"), function (box) { return box.value; });
  }

  function updateSymptomResult() {
    var selected = selectedSymptoms();
    var counts = DecompressionData.summarize(selected);
    symptomResult.textContent = "";
    if (selected.length === 0) {
      symptomResult.appendChild(element("p", "", "Tick the symptoms a person reports to see which condition each one is listed under in the lesson."));
      return;
    }
    symptomResult.appendChild(element("p", "result-score", selected.length + (selected.length === 1 ? " symptom" : " symptoms") + " ticked"));
    symptomResult.appendChild(element("p", "", "Listed for hyperventilation only: " + counts.hyperventilation + ". Listed for hypoxia only: " + counts.hypoxia + ". Listed for both: " + counts.both + "."));
    symptomResult.appendChild(element("p", "", "Several symptoms overlap and some people notice none at all, so symptoms alone cannot tell the two apart. In a decompression, treat the cause (lack of oxygen) first rather than trying to diagnose from symptoms."));
  }

  fillAltitudes();
  renderSymptoms();
  [altitudeSelect, typeSelect, activitySelect].forEach(function (control) {
    control.addEventListener("change", updateDecompression);
  });
  symptomBox.addEventListener("change", updateSymptomResult);
  updateDecompression();
  updateSymptomResult();
})();
