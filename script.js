const langSwitch = document.getElementById("langSwitch");
function setLanguage(lang) {
  const zh = lang === "zh";
  document.documentElement.lang = zh ? "zh-CN" : "en";
  langSwitch.textContent = zh ? "EN" : "中文";
  langSwitch.setAttribute("aria-label", zh ? "Switch to English" : "切换到中文");
  try { localStorage.setItem("lang", lang); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) {}
const wanted = new URLSearchParams(location.search).get("lang") || saved;
setLanguage(wanted === "zh" ? "zh" : "en");
langSwitch.addEventListener("click", () => setLanguage(document.documentElement.lang === "en" ? "zh" : "en"));
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
