async function loadSection(id, file) {
  const res = await fetch(file);
  const data = await res.text();
  document.getElementById(id).innerHTML = data;
}

async function loadAllSections() {

  await loadSection("navbar", "components/navbar.html");
  await loadSection("hero", "sections/hero.html");
  await loadSection("stats", "sections/stats.html");
  await loadSection("problems", "sections/problems.html");
  await loadSection("complete", "sections/complete.html");
  await loadSection("channels", "sections/channels.html");
  await loadSection("features", "sections/features.html");
  await loadSection("workflow", "sections/workflow.html");
  await loadSection("analytics", "sections/analytics.html");
  await loadSection("comparison", "sections/comparison.html");
  await loadSection("testimonial", "sections/testimonial.html");
  await loadSection("impact", "sections/impact.html");
  await loadSection("pricing", "sections/pricing.html");
  await loadSection("built", "sections/built.html");
  await loadSection("faq", "sections/faq.html");
  await loadSection("contact", "sections/contact.html");
  await loadSection("footer", "components/footer.html");

  // 🔥 After everything loads → scroll to hash
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => {
        window.scrollTo(0, target.offsetTop - 100);
      }, 200);
    }
  }
}

loadAllSections();