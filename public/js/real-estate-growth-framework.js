(() => {
  "use strict";

  if (!window.location.pathname.includes("/real-estate-marketing-agency")) {
    return;
  }

  const REAL_ESTATE_GROWTH_STEPS = [
    {
      num: "01",
      title: "Market and competitor analysis",
      subtitle: "",
      paragraphs: [
        "We map competing franchises, keyword difficulty and map pack positions within each borough you list on your website.",
      ],
      image: "/assets/images/real-estate-growth-market-competitor-analysis.webp",
      alt: "Laptop showing a map of competitor locations with charts, beside a wooden house model, printed property report, and notebook.",
      points: [],
    },
    {
      num: "02",
      title: "Foundations",
      subtitle: "",
      paragraphs: [
        "Before going for the hardest part of the process, we fix site health, page structure, Google Business Profile and citations.",
      ],
      image: "/assets/images/real-estate-growth-foundations.webp",
      alt: "Laptop showing a property listing with site health checks, beside Google Business Profile and Maps icons.",
      points: [],
    },
    {
      num: "03",
      title: "Intent mapping",
      subtitle: "",
      paragraphs: [
        "Every service line and area gets its own page, written for one type of enquirer.",
      ],
      image: "/assets/images/real-estate-growth-intent-mapping.webp",
      alt: "Laptop showing a property page mapped to different enquirer types and matching listings.",
      points: [],
    },
    {
      num: "04",
      title: "Campaigns",
      subtitle: "",
      paragraphs: [
        "Local SEO, Google Ads, social and email run against the same targets and specific audience.",
      ],
      image: "/assets/images/real-estate-growth-campaigns.webp",
      alt: "Laptop showing campaign charts, with Maps, Ads, social, and email icons around the screen.",
      points: [],
    },
    {
      num: "05",
      title: "Qualification and call tracking",
      subtitle: "",
      paragraphs: [
        "Enquiries from forms, calls and WhatsApp are recorded and classed to measure lead quality, not guessed.",
      ],
      image: "/assets/images/real-estate-growth-qualification-call-tracking.webp",
      alt: "Laptop showing a lead overview with form, phone, and WhatsApp enquiries, plus lead quality charts.",
      points: [],
    },
    {
      num: "06",
      title: "Reporting and budget shifts",
      subtitle: "",
      paragraphs: [
        "Every report shows valuations booked, instructions won, registrations, enquiries by source, genuine-enquiry rate and cost per enquiry. We direct our advertising budget towards those service lines which generate genuine inquiries.",
      ],
      image: "/assets/images/real-estate-growth-reporting-budget-shifts.webp",
      alt: "Laptop showing valuations, instructions, registrations, enquiry sources, genuine-enquiry rate, cost per enquiry, and budget performance.",
      points: [],
    },
  ];

  const ROOT = "#real-estate-growth-framework";
  let activeStepIndex = 0;
  let initialized = false;

  function renderParagraphs(container, paragraphs) {
    if (!container) return;

    const blocks = Array.isArray(paragraphs) ? paragraphs.filter(Boolean) : [];
    container.innerHTML = blocks
      .map((paragraph) => `<p>${paragraph}</p>`)
      .join("");
    container.style.display = blocks.length ? "" : "none";
  }

  function showRealEstateGrowthStep(stepIndex) {
    const idx = Math.max(
      0,
      Math.min(REAL_ESTATE_GROWTH_STEPS.length - 1, stepIndex | 0),
    );
    const step = REAL_ESTATE_GROWTH_STEPS[idx];
    activeStepIndex = idx;

    for (let i = 0; i < REAL_ESTATE_GROWTH_STEPS.length; i += 1) {
      const circ = document.getElementById(`realEstateCirc${i}`);
      const num = document.getElementById(`realEstateNum${i}`);
      const short = document.getElementById(`realEstateShort${i}`);
      const glow = document.getElementById(`realEstateGlow${i}`);
      const label = document.getElementById(`realEstateLabel${i}`);
      const node = document.getElementById(`realEstateProcStep${i}`);
      if (!circ || !num || !short || !label) continue;
      circ.setAttribute("fill", "#fff");
      circ.setAttribute("stroke", "rgba(15,42,74,.15)");
      circ.setAttribute("stroke-width", "2");
      circ.setAttribute("r", "36");
      num.setAttribute("fill", "#0F2A4A");
      short.setAttribute("fill", "#5B6A82");
      label.setAttribute("fill", "#5B6A82");
      if (glow) glow.setAttribute("opacity", "0");
      if (node) node.classList.remove("is-active");
    }

    const circ = document.getElementById(`realEstateCirc${idx}`);
    const num = document.getElementById(`realEstateNum${idx}`);
    const short = document.getElementById(`realEstateShort${idx}`);
    const glow = document.getElementById(`realEstateGlow${idx}`);
    const label = document.getElementById(`realEstateLabel${idx}`);
    const node = document.getElementById(`realEstateProcStep${idx}`);
    if (circ && num && short && label) {
      circ.setAttribute("fill", "#FF4D3A");
      circ.setAttribute("stroke", "#FF4D3A");
      circ.setAttribute("stroke-width", "3");
      circ.setAttribute("r", "40");
      num.setAttribute("fill", "#fff");
      short.setAttribute("fill", "rgba(255,255,255,.85)");
      label.setAttribute("fill", "#FF4D3A");
      if (glow) glow.setAttribute("opacity", "1");
      if (node) node.classList.add("is-active");
    }

    const desc = document.getElementById("realEstateProcDesc");
    const descNum = document.getElementById("realEstateProcDescNum");
    const descTitle = document.getElementById("realEstateProcDescTitle");
    const descSub = document.getElementById("realEstateProcDescSub");
    const descText = document.getElementById("realEstateProcDescText");
    const descPts = document.getElementById("realEstateProcDescPts");
    const descImg = document.getElementById("realEstateProcDescImg");
    const descTag = document.getElementById("realEstateProcDescTag");

    if (desc) {
      desc.classList.remove("is-flipping");
      void desc.offsetWidth;
      desc.classList.add("is-flipping");
    }
    if (descNum) descNum.textContent = step.num;
    if (descTitle) descTitle.textContent = step.title;
    if (descSub) {
      descSub.textContent = step.subtitle || "";
      descSub.hidden = !step.subtitle;
    }
    renderParagraphs(descText, step.paragraphs);
    if (descPts) {
      const points = Array.isArray(step.points) ? step.points : [];
      descPts.innerHTML = points
        .map(
          (point) =>
            `<div class="proc-desc__pt"><span class="proc-desc__pt-dot"></span>${point}</div>`,
        )
        .join("");
      descPts.hidden = points.length === 0;
    }
    if (descImg && step.image) {
      descImg.src = step.image;
      descImg.alt = step.alt || `${step.title} step visual`;
    }
    if (descTag) descTag.textContent = `Step ${step.num} · ${step.title}`;

    document.querySelectorAll(`${ROOT} .pn-dot`).forEach((dot, dotIdx) => {
      dot.classList.toggle("is-active", dotIdx === idx);
    });
  }

  function initRealEstateGrowthFramework() {
    if (!document.getElementById("realEstateProcDesc")) {
      return false;
    }

    document.querySelectorAll(`${ROOT} [data-real-estate-step]`).forEach((node) => {
      if (node.dataset.realEstateBound === "1") return;
      node.dataset.realEstateBound = "1";

      const activate = () => {
        const step = Number.parseInt(
          node.getAttribute("data-real-estate-step") || "0",
          10,
        );
        showRealEstateGrowthStep(step);
      };

      node.addEventListener("click", activate);
      node.addEventListener("mouseenter", activate);
      node.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
        }
      });
    });

    document.querySelectorAll(`${ROOT} .pn-dot`).forEach((dot) => {
      if (dot.dataset.realEstateBound === "1") return;
      dot.dataset.realEstateBound = "1";

      dot.addEventListener("click", (event) => {
        event.stopPropagation();
        const step = Number.parseInt(dot.getAttribute("data-step") || "0", 10);
        showRealEstateGrowthStep(step);
      });
    });

    if (!initialized) {
      showRealEstateGrowthStep(activeStepIndex);
      initialized = true;
    }

    return true;
  }

  function bootRealEstateGrowthFramework() {
    if (initRealEstateGrowthFramework()) return;

    document.addEventListener("DOMContentLoaded", initRealEstateGrowthFramework, {
      once: true,
    });
    window.addEventListener("load", initRealEstateGrowthFramework, { once: true });
  }

  bootRealEstateGrowthFramework();
})();
