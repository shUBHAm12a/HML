const PHONE = ""; // Your number, e.g. "+64211234567" (changes every page).

if (PHONE) {
  document.querySelectorAll(".call").forEach((link) => {
    link.href = `tel:${PHONE}`;
  });
}

document.getElementById("menu").onclick = (event) => {
  const isOpen = document.querySelector("nav").classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", isOpen);
  event.currentTarget.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
};

const f = document.getElementById("f");

if (f) {
  f.onsubmit = (event) => {
    event.preventDefault();

    const values = Object.fromEntries(new FormData(f));
    const message = `Hi HML, I need a tow.
Name: ${values.n}
Phone: ${values.ph}
Email: ${values.em || "-"}
Pickup: ${values.from}
Drop-off: ${values.to || "not sure yet"}
Vehicle: ${values.t}
Details: ${values.d || "-"}`;

    const out = document.getElementById("out");
    out.textContent = `${message}\n\n`;

    const link = document.createElement("a");
    link.className = "btn";
    link.href = `sms:${PHONE}?&body=${encodeURIComponent(message)}`;
    link.textContent = "Open in messages";
    out.append(link);
  };
}

const r = document.getElementById("r");

if (r) {
  r.onsubmit = (event) => {
    event.preventDefault();

    const values = Object.fromEntries(new FormData(r));
    const message = `Review for HML (${values.s}) from ${values.n}: ${values.d}`;

    const out = document.getElementById("rout");
    out.textContent = `${message}\n\n`;

    const link = document.createElement("a");
    link.className = "btn";
    link.href = `sms:${PHONE}?&body=${encodeURIComponent(message)}`;
    link.textContent = "Open in messages";
    out.append(link);
  };
}
