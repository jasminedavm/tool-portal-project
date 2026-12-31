(function () {
  var VERDICT_TEXT = {
    unfit: "Not fit to fly",
    caution: "Fit, with concerns",
    clear: "No issues found"
  };

  var alcoholSelect = document.getElementById("alcohol");
  var medicationBox = document.getElementById("medications");
  var foodBox = document.getElementById("foods");
  var conditionBox = document.getElementById("conditions");
  var presetBox = document.getElementById("presets");
  var resultBox = document.getElementById("fitness-result");

  function element(name, className, text) {
    var node = document.createElement(name);
    if (className) { node.className = className; }
    if (text) { node.textContent = text; }
    return node;
  }

  function addChecklist(box, items) {
    items.forEach(function (item) {
      var label = element("label", "check");
      var input = document.createElement("input");
      input.type = "checkbox";
      input.value = item.id;
      label.appendChild(input);
      label.appendChild(element("span", "", item.label));
      box.appendChild(label);
    });
  }

  function checkedValues(box) {
    return Array.prototype.map.call(box.querySelectorAll("input:checked"), function (input) { return input.value; });
  }

  function setChecked(box, values) {
    Array.prototype.forEach.call(box.querySelectorAll("input"), function (input) {
      input.checked = values.indexOf(input.value) !== -1;
    });
  }

  function readAnswers() {
    return {
      alcohol: alcoholSelect.value,
      medications: checkedValues(medicationBox),
      foods: checkedValues(foodBox),
      conditions: checkedValues(conditionBox)
    };
  }

  function applyAnswers(answers) {
    alcoholSelect.value = answers.alcohol;
    setChecked(medicationBox, answers.medications);
    setChecked(foodBox, answers.foods);
    setChecked(conditionBox, answers.conditions);
    render();
  }

  function render() {
    var findings = FitnessRules.evaluate(readAnswers());
    var verdict = FitnessRules.verdict(findings);
    resultBox.textContent = "";
    resultBox.className = "result verdict-" + verdict;
    resultBox.appendChild(element("h2", "", "Result"));
    resultBox.appendChild(element("p", "result-score", VERDICT_TEXT[verdict]));
    if (findings.length === 0) {
      resultBox.appendChild(element("p", "", "None of the lesson's warning factors apply. A real fitness decision also depends on the annual medical and the operator's rules."));
      return;
    }
    var list = element("ul", "facts");
    findings.forEach(function (finding) {
      var item = element("li");
      item.appendChild(element("strong", "", finding.level === "unfit" ? "Not fit: " : "Concern: "));
      item.appendChild(document.createTextNode(finding.text));
      list.appendChild(item);
    });
    resultBox.appendChild(list);
  }

  function addPresets() {
    FitnessRules.presets.forEach(function (preset) {
      var button = element("button", "button", preset.name);
      button.type = "button";
      button.addEventListener("click", function () { applyAnswers(preset.answers); });
      presetBox.appendChild(button);
    });
  }

  FitnessRules.alcoholOptions.forEach(function (option) {
    var element_ = element("option", "", option.label);
    element_.value = option.id;
    alcoholSelect.appendChild(element_);
  });
  addChecklist(medicationBox, FitnessRules.medications);
  addChecklist(foodBox, FitnessRules.foods);
  addChecklist(conditionBox, FitnessRules.conditions);
  addPresets();
  document.getElementById("fitness-form").addEventListener("change", render);
  render();
})();
