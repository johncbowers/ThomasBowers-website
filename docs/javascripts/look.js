// Prototype only: switch between the three candidate looks (A/B/C).
// Choose with ?look=concert|workshop|studio or the floating switcher; the choice is remembered.
(function () {
  var looks = [["concert", "A · Concert hall"], ["workshop", "B · Workshop"], ["studio", "C · Studio"]];
  var param = new URLSearchParams(location.search).get("look");
  var saved = null;
  try { saved = localStorage.getItem("tb-look"); } catch (e) {}
  var current = param || saved || "concert";
  function apply(name) {
    document.documentElement.setAttribute("data-look", name);
    try { localStorage.setItem("tb-look", name); } catch (e) {}
    document.querySelectorAll(".tb-look-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.look === name));
    });
  }
  var bar = document.createElement("div");
  bar.className = "tb-look-switch";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Design option");
  bar.innerHTML = "<span>Design option</span>";
  looks.forEach(function (l) {
    var b = document.createElement("button");
    b.type = "button"; b.dataset.look = l[0]; b.textContent = l[1];
    b.addEventListener("click", function () { apply(l[0]); });
    bar.appendChild(b);
  });
  document.body.appendChild(bar);
  apply(current);

  // Until a form service is connected, explain instead of submitting nowhere.
  document.querySelectorAll('form[data-form-ready="no"]').forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (f.querySelector(".tb-form-note")) return;
      var n = document.createElement("p");
      n.className = "tb-form-note";
      n.textContent = "Prototype: this form isn't connected to a form service yet, so nothing was sent.";
      f.appendChild(n);
    });
  });
})();
