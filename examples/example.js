/*
 * Example-page wiring only. UVDL ships no JavaScript.
 *
 * The theme choice is read before first paint by a small inline script in the
 * page head. This file only handles interaction after load.
 */

const themeCycle = ["system", "light", "dark"];

document.querySelectorAll("[data-theme-cycle]").forEach((button) => {
  const label = () => {
    const current = document.documentElement.dataset.theme || "system";
    button.textContent = `Theme: ${current}`;
    button.setAttribute("aria-label", `Colour theme: ${current}. Activate to change.`);
  };

  label();

  button.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || "system";
    const next = themeCycle[(themeCycle.indexOf(current) + 1) % themeCycle.length];

    if (next === "system") {
      delete document.documentElement.dataset.theme;
      localStorage.removeItem("uvdl-theme");
    } else {
      document.documentElement.dataset.theme = next;
      localStorage.setItem("uvdl-theme", next);
    }

    label();
  });
});

document.querySelectorAll("[data-dialog-open]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const target = document.getElementById(trigger.dataset.dialogOpen);
    if (target) target.showModal();
  });
});

document.querySelectorAll("[data-dialog-close]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.closest("dialog");
    if (target) target.close();
  });
});
