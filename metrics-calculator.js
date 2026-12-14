(() => {
  const INPUTS = {
    tp: "calc-tp",
    fp: "calc-fp",
    fn: "calc-fn",
    tn: "calc-tn",
  };
  const OUTPUTS = {
    accuracy: "calc-accuracy",
    precision: "calc-precision",
    recall: "calc-recall",
    f1: "calc-f1",
  };

  const inputs = {};
  const cells = {};
  for (const key in INPUTS) {
    inputs[key] = document.getElementById(INPUTS[key]);
    if (!inputs[key]) return;
  }
  for (const key in OUTPUTS) {
    cells[key] = document.getElementById(OUTPUTS[key]);
    if (!cells[key]) return;
  }

  function value(input) {
    const n = parseFloat(input.value);
    return isNaN(n) ? 0 : Math.max(0, n);
  }

  function percent(x) {
    return (x * 100).toFixed(1).replace(/\.0$/, "") + "%";
  }

  function calc() {
    const tp = value(inputs.tp);
    const fp = value(inputs.fp);
    const fn = value(inputs.fn);
    const tn = value(inputs.tn);

    const total = tp + fp + fn + tn;
    const predictedPositive = tp + fp;
    const actualPositive = tp + fn;

    const accuracy = total ? (tp + tn) / total : null;
    const precision = predictedPositive ? tp / predictedPositive : null;
    const recall = actualPositive ? tp / actualPositive : null;
    const f1 =
      precision !== null && recall !== null && precision + recall > 0
        ? (2 * precision * recall) / (precision + recall)
        : null;

    cells.accuracy.textContent = accuracy === null ? "—" : percent(accuracy);
    cells.precision.textContent = precision === null ? "—" : percent(precision);
    cells.recall.textContent = recall === null ? "—" : percent(recall);
    cells.f1.textContent = f1 === null ? "—" : percent(f1);
  }

  for (const key in inputs) {
    inputs[key].addEventListener("input", calc);
    inputs[key].addEventListener("change", calc);
  }

  calc();
})();
