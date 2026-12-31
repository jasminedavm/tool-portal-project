(function () {
  var slider = document.getElementById("altitude");
  var altitudeOutput = document.getElementById("altitude-value");
  var volumeInput = document.getElementById("volume");
  var layerBox = document.getElementById("layer");
  var boyleBox = document.getElementById("boyle-result");
  var daltonBox = document.getElementById("dalton-result");
  var henryBox = document.getElementById("henry-result");

  function element(name, className, text) {
    var node = document.createElement(name);
    if (className) { node.className = className; }
    if (text) { node.textContent = text; }
    return node;
  }

  function formatNumber(value, digits) {
    return value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }

  function currentVolume() {
    var value = Number(volumeInput.value);
    return value > 0 ? value : 1;
  }

  function renderBoyle(feet) {
    var volume = currentVolume();
    var expanded = GasLawsModel.boyleVolume(volume, feet);
    boyleBox.textContent = "";
    boyleBox.appendChild(element("h3", "", "Boyle's law: trapped gas expands"));
    boyleBox.appendChild(element("p", "result-score", formatNumber(expanded, 2) + " L"));
    boyleBox.appendChild(element("p", "", formatNumber(volume, 2) + " L of gas trapped at sea level (for example in the middle ear, sinuses or gut) would grow to this volume at " + feet.toLocaleString("en-US") + " ft, because pressure falls to " + formatNumber(GasLawsModel.totalPressureKpa(feet), 1) + " kPa."));
  }

  function renderDalton(feet) {
    daltonBox.textContent = "";
    daltonBox.appendChild(element("h3", "", "Dalton's law: partial pressures add up"));
    var list = element("ul", "facts");
    var sum = 0;
    GasLawsModel.partialPressures(feet).forEach(function (gas) {
      sum += gas.kpa;
      list.appendChild(element("li", "", gas.name + ": " + formatNumber(gas.kpa, 2) + " kPa (" + gas.percent + "% of the air)"));
    });
    daltonBox.appendChild(list);
    daltonBox.appendChild(element("p", "", "Total: " + formatNumber(sum, 2) + " kPa. The share of oxygen stays at 21%, but its partial pressure falls with the total, so each breath carries less oxygen."));
  }

  function renderHenry(feet) {
    var percent = GasLawsModel.dissolvedNitrogenPercentOfSeaLevel(feet);
    henryBox.textContent = "";
    henryBox.appendChild(element("h3", "", "Henry's law: dissolved gas comes out"));
    henryBox.appendChild(element("p", "result-score", formatNumber(percent, 0) + "%"));
    henryBox.appendChild(element("p", "", "At this altitude the body's nitrogen would settle at about " + formatNumber(percent, 0) + "% of its sea-level amount. The nitrogen already dissolved in blood and body fluids can then come out of solution as tiny bubbles, which is a risk at high altitude."));
  }

  function update() {
    var feet = Number(slider.value);
    altitudeOutput.textContent = feet.toLocaleString("en-US") + " ft";
    layerBox.textContent = "Atmosphere layer: " + GasLawsModel.layerName(feet);
    renderBoyle(feet);
    renderDalton(feet);
    renderHenry(feet);
  }

  slider.addEventListener("input", update);
  volumeInput.addEventListener("input", update);
  update();
})();
