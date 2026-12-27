(() => {
  "use strict";
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");
  function closeMenu() {
    menu.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  const links = [...nav.querySelectorAll("a")];
  const sections = links.map(link => document.querySelector(link.getAttribute("href")));
  let ticking = false;
  function updateNavigation() {
    const position = window.scrollY + 120;
    let current = 0;
    sections.forEach((section, index) => {
      if (section && section.offsetTop <= position) current = index;
    });
    links.forEach((link, index) => {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateNavigation);
    }
  }, { passive: true });
  updateNavigation();
  document.querySelector("#year").textContent = new Date().getFullYear();
  const form = document.querySelector("#inquiry");
  const type = form.elements.type;
  const dateField = document.querySelector("#date-field");
  function updateDate() {
    dateField.hidden = type.value !== "Appointment";
    if (dateField.hidden) form.elements.date.value = "";
  }
  type.addEventListener("change", updateDate);
  const now = new Date();
  form.elements.date.min = [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-");
  updateDate();
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const labels = {type:"Request type",name:"Name",phone:"Phone",email:"Email",town:"Town or ZIP",year:"Vehicle year",make:"Make",model:"Model",service:"Service",contact:"Preferred contact",preference:"Service preference",date:"Preferred date",comments:"Comments"};
    const body = Object.entries(labels).filter(([key]) => data.get(key)).map(([key,label]) => label + ": " + data.get(key)).join("\n");
    const subject = "Precision Headlight & Detail — " + data.get("type");
    const mail = "mailto:shoreboylife910@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    document.querySelector("#form-status").textContent = "Your email draft is ready. Please send it from your email application. You can also call 757-710-2806.";
    window.location.href = mail;
  });
  // Campaign content is maintained separately in config/announcements.js.
  const campaign = window.PRECISION_ANNOUNCEMENT;
  if (!campaign) return;
  const preview = new URLSearchParams(window.location.search).get("announcement") === "preview";
  const today = new Date();
  const inWindow = (!campaign.start || today >= new Date(campaign.start)) && (!campaign.end || today <= new Date(campaign.end));
  if (!(preview || (campaign.active && inWindow && campaign.remaining > 0))) return;
  document.querySelector("#offer").hidden = false;
  document.querySelector("#offer-title").textContent = campaign.title;
  document.querySelector("#offer-description").textContent = campaign.description;
  document.querySelector("#offer-price").textContent = campaign.price;
  const key = "precision-announcement-" + campaign.id;
  let dismissed = 0;
  try { dismissed = Number(localStorage.getItem(key) || 0); } catch {}
  if (!preview && Date.now() - dismissed < 7 * 24 * 60 * 60 * 1000) return;
  const dialog = document.createElement("dialog");
  dialog.setAttribute("aria-labelledby","announcement-title");
  const close = document.createElement("button");
  close.className = "dialog-close";
  close.type = "button";
  close.setAttribute("aria-label","Close announcement");
  close.textContent = "×";
  const eyebrow = document.createElement("div");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = preview ? "Announcement preview" : "Precision Headlight & Detail";
  const title = document.createElement("h2");
  title.id = "announcement-title";
  title.textContent = campaign.title;
  const price = document.createElement("div");
  price.className = "dialog-price";
  price.textContent = campaign.price;
  const description = document.createElement("p");
  description.textContent = campaign.description;
  const action = document.createElement("a");
  action.className = "button primary";
  action.href = "#contact";
  action.textContent = "Request a quote ↗";
  dialog.append(close,eyebrow,title,price,description,action);
  document.body.append(dialog);
  close.addEventListener("click", () => dialog.close());
  action.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    if (!preview) { try { localStorage.setItem(key,String(Date.now())); } catch {} }
    dialog.remove();
  });
  dialog.showModal();
})();