(function (root) {
  // Simplified dry-air composition used in the Lesson 16 slides (percent by volume).
  var COMPOSITION = [
    { key: "oxygen", name: "Oxygen (O2)", percent: 21 },
    { key: "nitrogen", name: "Nitrogen (N2)", percent: 78 },
    { key: "other", name: "Argon, carbon dioxide and other gases", percent: 1 }
  ];
  var TROPOSPHERE_TOP_FEET = 33000;

  function seaLevelKpa() {
    return root.AltitudeModel.pressureKpa(0);
  }

  function totalPressureKpa(feet) {
    return root.AltitudeModel.pressureKpa(feet);
  }

  // Boyle's law: P1 * V1 = P2 * V2 at constant temperature.
  function boyleVolume(litresAtSeaLevel, feet) {
    return litresAtSeaLevel * seaLevelKpa() / totalPressureKpa(feet);
  }

  // Dalton's law: the total pressure is the sum of the partial pressures.
  function partialPressures(feet) {
    var total = totalPressureKpa(feet);
    return COMPOSITION.map(function (gas) {
      return { key: gas.key, name: gas.name, percent: gas.percent, kpa: total * gas.percent / 100 };
    });
  }

  // Henry's law: dissolved gas is proportional to its partial pressure.
  function dissolvedNitrogenPercentOfSeaLevel(feet) {
    return totalPressureKpa(feet) / seaLevelKpa() * 100;
  }

  function layerName(feet) {
    return feet <= TROPOSPHERE_TOP_FEET ? "Troposphere" : "Stratosphere";
  }

  var api = {
    composition: COMPOSITION,
    totalPressureKpa: totalPressureKpa,
    boyleVolume: boyleVolume,
    partialPressures: partialPressures,
    dissolvedNitrogenPercentOfSeaLevel: dissolvedNitrogenPercentOfSeaLevel,
    layerName: layerName
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.GasLawsModel = api;
  }
})(this);
