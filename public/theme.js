(function () {
  var theme;
  try {
    theme = JSON.parse(localStorage.getItem("a11y") || "{}").theme;
  } catch {
    theme = undefined;
  }
  var deviceIsDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (theme === "dark" || (theme !== "light" && deviceIsDark)) {
    document.documentElement.dataset.scheme = "dark";
  }
})();
