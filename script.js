const app = document.getElementById("app");
const btn = document.getElementById("reload");

function load() {
  app.classList.add("loading");
  btn.disabled = true;

  // pretend we are fetching data
  setTimeout(() => {
    app.classList.remove("loading");
    btn.disabled = false;
  }, 2000);
}

btn.addEventListener("click", load);
load();
