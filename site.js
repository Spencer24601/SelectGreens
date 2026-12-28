(() => {
  const config = window.SG_CONFIG || {};
  const byId = id => document.getElementById(id);
  const preview = config.previewMode !== false;
  document.querySelectorAll("[data-preview-only]").forEach(el => {el.hidden = !preview;});
  const menu = byId("menu-toggle");
  if (menu) menu.addEventListener("click", () => {
    const nav = byId("navlinks");
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("#navlinks a").forEach(a => a.addEventListener("click", () => {
    byId("navlinks")?.classList.remove("open");menu?.setAttribute("aria-expanded","false");
  }));
  const hero = byId("hero-image");
  if (hero && config.heroImage) {hero.src = config.heroImage;hero.alt = config.heroAlt || hero.alt;}
  document.querySelectorAll("[data-reviews-link]").forEach(a => {if(config.googleReviewsUrl) a.href=config.googleReviewsUrl;});
  document.querySelectorAll("[data-video-thumb]").forEach(img => {if(config.vslThumbnail) img.src=config.vslThumbnail;});
  // An absent video never pretends to play. The supplied URL will be a link;
  // add an approved embedded player separately after the host is chosen.
  document.querySelectorAll("[data-vsl-link]").forEach(el => {
    if(config.vslUrl) {el.href=config.vslUrl;el.hidden=false;}
  });
  document.querySelectorAll("[data-vsl-placeholder]").forEach(el=>el.hidden=Boolean(config.vslUrl));
  document.querySelectorAll("[data-vsl-section]").forEach(el=>el.hidden=!preview && !config.vslUrl);
  document.querySelectorAll("[data-calendar-link]").forEach(el=>{if(config.calendarUrl && !preview){el.href=config.calendarUrl;el.hidden=false;}});
  const form = byId("lead-request");
  if (form) {
    const status = byId("form-status"), submit = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", async e => {
      e.preventDefault();
      status.className = "status wide";status.textContent="";
      if (!form.reportValidity()) return;
      if (preview) {status.textContent="Preview only: the form is valid. No information was sent.";return;}
      submit.disabled=true;submit.textContent="Sending your request…";
      try {
        const fields = new FormData(form);
        const res = await fetch("/", {method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(fields).toString()});
        if (!res.ok) throw new Error("Request not accepted");
        window.location.assign("thank-you.html");
      } catch {
        status.classList.add("error");status.textContent="We couldn't confirm your request. Please try again or call 801-473-2409. Your information hasn't been cleared.";
      } finally {submit.disabled=false;submit.textContent="Request my free estimate";}
    });
  }
  if (form) form.querySelector('button[type="submit"]').disabled=false;
  const modal = byId("photo-dialog");
  if (modal && typeof modal.showModal === "function") {
    document.querySelectorAll("[data-photo]").forEach(a => a.addEventListener("click", e=>{
      e.preventDefault();modal.querySelector("img").src = a.href;modal.querySelector("img").alt=a.querySelector("img").alt;
      modal.querySelector("p").textContent=a.querySelector("img").alt;modal.showModal();
    }));
    modal.querySelector(".close").addEventListener("click",()=>modal.close());
    modal.addEventListener("click",e=>{if(e.target===modal)modal.close();});
  }
})();
