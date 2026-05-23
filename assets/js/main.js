(function () {
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const target = link.getAttribute("href").split("#")[0] || "index.html";
    if (target.toLowerCase() === current) link.classList.add("active");
  });
})();
