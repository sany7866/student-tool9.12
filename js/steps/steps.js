// =====================
// steps.js
// AI TEACHER ENGINE FINAL v2
// Safe + Modern + Compatible
// =====================

// =====================
// SAFE TEXT
// =====================
function safeText(str) {

  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// =====================
// STEP BOX UI
// =====================
function explainStep(title, explanation) {

  return `
    <div class="step-box">
      <div class="step-title">${safeText(title)}</div>
      <div class="step-explain">${safeText(explanation)}</div>
    </div>
  `;
}

// =====================
// MAIN STEP ROUTER
// =====================
function generateSteps(type, data = {}) {

  try {

    switch (type) {

      case "quadratic":
        return quadraticSteps(data);

      case "derivative":
        return derivativeSteps(data);

      case "integral":
        return integralSteps(data);

      case "trigonometry":
        return trigSteps(data);

      case "linear":
        return linearSteps(data);

      case "statistics":
        return statisticsSteps(data);

      case "vector":
        return vectorSteps(data);

      case "matrix":
        return matrixSteps(data);

      case "percentage":
        return percentageSteps(data);

      default:
        return generalSteps(data);
    }

  } catch (e) {

    return [
      explainStep("📘 Error", "Unable to generate steps")
    ];
  }
}

// =====================
// QUADRATIC
// =====================
function quadraticSteps({
  a = 0, b = 0, c = 0, D = 0, x1 = "N/A", x2 = "N/A"
} = {}) {

  return [
    explainStep("📘 Given Equation", `${a}x² + ${b}x + ${c} = 0`),
    explainStep("📗 Formula", "x = (-b ± √(b² - 4ac)) / 2a"),
    explainStep("📙 Discriminant", `D = ${D}`),
    explainStep("📕 Final Answer", `x₁ = ${x1}, x₂ = ${x2}`)
  ];
}

// =====================
// DERIVATIVE
// =====================
function derivativeSteps({
  original = "",
  result = ""
} = {}) {

  return [
    explainStep("📘 Given", original),
    explainStep("📗 Rule", "d/dx(xⁿ) = n·xⁿ⁻¹"),
    explainStep("📙 Differentiate", result),
    explainStep("📕 Final Answer", result)
  ];
}

// =====================
// INTEGRAL
// =====================
function integralSteps({
  original = "",
  result = ""
} = {}) {

  return [
    explainStep("📘 Given", original),
    explainStep("📗 Rule", "∫xⁿ dx = xⁿ⁺¹/(n+1)"),
    explainStep("📙 Integrate", result),
    explainStep("📕 Final Answer", `${result} + C`)
  ];
}

// =====================
// TRIG
// =====================
function trigSteps({
  func = "",
  deg = "",
  result = ""
} = {}) {

  return [
    explainStep("📘 Given", `${func}(${deg}°)`),
    explainStep("📗 Convert", `${deg} × π / 180`),
    explainStep("📙 Evaluate", result),
    explainStep("📕 Final Answer", result)
  ];
}

// =====================
// LINEAR
// =====================
function linearSteps({
  equation = "",
  x = "N/A",
  y = null
} = {}) {

  if (y !== null && y !== undefined) {
    return [
      explainStep("📘 Given", equation),
      explainStep("📗 Method", "Use elimination / substitution"),
      explainStep("📙 Solve", `x = ${x}, y = ${y}`),
      explainStep("📕 Final Answer", `x = ${x}, y = ${y}`)
    ];
  }

  return [
    explainStep("📘 Given", equation),
    explainStep("📗 Method", "Isolate variable"),
    explainStep("📙 Solve", `x = ${x}`),
    explainStep("📕 Final Answer", `x = ${x}`)
  ];
}

// =====================
// GENERAL
// =====================
function generalSteps({
  input = "",
  result = ""
} = {}) {

  return [
    explainStep("📘 Given", input),
    explainStep("📗 Process", "Apply arithmetic rules"),
    explainStep("📙 Simplify", "Using BODMAS"),
    explainStep("📕 Final Answer", result)
  ];
}

// =====================
// STATISTICS
// =====================
function statisticsSteps({
  input = "",
  result = ""
} = {}) {

  return [
    explainStep("📘 Data", input),
    explainStep("📗 Process", "Mean / Median / Mode"),
    explainStep("📙 Calculate", result),
    explainStep("📕 Final Answer", result)
  ];
}

// =====================
// VECTOR
// =====================
function vectorSteps({
  input = "",
  result = ""
} = {}) {

  return [
    explainStep("📘 Given", input),
    explainStep("📗 Process", "Apply vector formula"),
    explainStep("📙 Compute", result),
    explainStep("📕 Final Answer", result)
  ];
}

// =====================
// MATRIX
// =====================
function matrixSteps({
  input = "",
  result = ""
} = {}) {

  return [
    explainStep("📘 Matrix", input),
    explainStep("📗 Process", "Apply matrix operation"),
    explainStep("📙 Solve", result),
    explainStep("📕 Final Answer", result)
  ];
}

// =====================
// PERCENTAGE
// =====================
function percentageSteps({
  total = "",
  obtained = "",
  result = ""
} = {}) {

  return [
    explainStep("📘 Given", `Total = ${total}, Obtained = ${obtained}`),
    explainStep("📗 Formula", "(Obtained / Total) × 100"),
    explainStep("📙 Calculate", result),
    explainStep("📕 Final Answer", result)
  ];
}