const WA_NUMBER = "26772706831";

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  initEstimator();
  initOrderForm();
});

function initEstimator() {
  const form = document.getElementById("roofCalcForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const len = Number(document.getElementById("len").value);
    const wid = Number(document.getElementById("wid").value);
    const profile = document.getElementById("profile").value;

    const area = Math.ceil(len * wid * 1.15); // 15% pitch & overhang allowance
    const coverWidth = profile === "IBR" ? 0.686 : 0.61;
    const sheetLength = Number((wid / 2 + 0.4).toFixed(1));
    const sheets = Math.ceil((len * 2) / coverWidth);
    const purlins = Math.ceil((wid / 1.2) * (len / 6)) + 2;
    const pricePerM = profile === "IBR" ? 88 : 76;
    const estCost = Math.round(sheets * sheetLength * pricePerM);

    document.getElementById("outArea").textContent = `${area} m²`;
    document.getElementById("outSheets").textContent = `${sheets} × ${sheetLength}m (${profile})`;
    document.getElementById("outPurlins").textContent = `${purlins} × 6.0m (50×76mm)`;
    document.getElementById("outEst").textContent = `~P${estCost.toLocaleString()}`;

    const msg =
      `Tuli Timber Roof Estimate%0A` +
      `House Footprint: ${len}m x ${wid}m%0A` +
      `Profile: ${profile}%0A` +
      `Est. Sheets: ${sheets} x ${sheetLength}m%0A` +
      `Est. Purlins: ${purlins} lengths (6m)`;

    document.getElementById("estWaBtn").href = `https://wa.me/${WA_NUMBER}?text=${msg}`;
  });
}

function initOrderForm() {
  const form = document.getElementById("orderForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const text =
      `Tuli Timber Yard Order%0A` +
      `Name: ${encodeURIComponent(d.get("name"))}%0A` +
      `Delivery Area: ${encodeURIComponent(d.get("location"))}%0A` +
      `Material List: ${encodeURIComponent(d.get("items"))}`;

    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank");
    form.reset();
  });
}
