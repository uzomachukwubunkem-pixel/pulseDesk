const cmsData = {
  features: [
    {
      slug: "smart-session-planning",
      title: "Smart session planning",
      shortDescription:
        "Convert goals into realistic blocks based on your calendar load and energy windows.",
      icon: "Time",
      displayOrder: 1,
    },
    {
      slug: "distraction-shield",
      title: "Distraction shield",
      shortDescription:
        "Block selected apps and websites while focus mode is active with one click.",
      icon: "Shield",
      displayOrder: 2,
    },
    {
      slug: "team-rhythm",
      title: "Team rhythm snapshots",
      shortDescription:
        "View shared momentum and unblock teammates before delays become bottlenecks.",
      icon: "Chart",
      displayOrder: 3,
    },
    {
      slug: "focus-analytics",
      title: "Focus analytics",
      shortDescription:
        "Track deep work hours, interruptions, and completion trends across each sprint.",
      icon: "Analytics",
      displayOrder: 4,
    },
  ],
  testimonials: [
    {
      slug: "sam",
      fullName: "Sam Ortega",
      role: "Product Designer",
      company: "Northgrid Studio",
      quote:
        "PulseDesk replaced three tools for our sprint planning and gave us 5+ focused hours back each week.",
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      avatarAlt: "Portrait of Sam Ortega",
      displayOrder: 1,
    },
    {
      slug: "nina",
      fullName: "Nina Lee",
      role: "Engineering Lead",
      company: "Summit Labs",
      quote:
        "The weekly insight report makes coaching and planning conversations dramatically more objective.",
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      avatarAlt: "Portrait of Nina Lee",
      displayOrder: 2,
    },
    {
      slug: "darius",
      fullName: "Darius Cole",
      role: "Graduate Student",
      company: "Riverlane Edu",
      quote:
        "I finally stopped overloading my week. The planned sessions and blockers keep me honest.",
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      avatarAlt: "Portrait of Darius Cole",
      displayOrder: 3,
    },
  ],
  faq: [
    {
      slug: "free-trial",
      question: "Is there a free plan?",
      answer:
        "Yes. You can use PulseDesk with core planning and tracking features for up to two projects.",
      category: "Pricing",
      displayOrder: 1,
    },
    {
      slug: "team-size",
      question: "Can I use this with a small team?",
      answer:
        "Absolutely. The Team and Scale plans include collaboration features designed for growing teams.",
      category: "Product",
      displayOrder: 2,
    },
    {
      slug: "integrations",
      question: "Do you support integrations?",
      answer:
        "PulseDesk syncs with Google Calendar, Notion, and Slack, with more integrations on the roadmap.",
      category: "Integrations",
      displayOrder: 3,
    },
  ],
  plans: [
    {
      slug: "starter",
      name: "Starter",
      monthlyPrice: 0,
      yearlyPrice: 0,
      summary: "For individual planning",
      featureList: ["2 active projects", "Basic analytics", "Focus timer"],
      isHighlighted: false,
      displayOrder: 1,
    },
    {
      slug: "team",
      name: "Team",
      monthlyPrice: 14,
      yearlyPrice: 10,
      summary: "For collaboration and reporting",
      featureList: [
        "Unlimited projects",
        "Shared boards",
        "Weekly insights",
        "Slack sync",
      ],
      isHighlighted: true,
      displayOrder: 2,
    },
    {
      slug: "scale",
      name: "Scale",
      monthlyPrice: 29,
      yearlyPrice: 22,
      summary: "For larger operations",
      featureList: [
        "Role controls",
        "API access",
        "Priority support",
        "Advanced metrics",
      ],
      isHighlighted: false,
      displayOrder: 3,
    },
  ],
};

let activeBilling = "monthly";

function byDisplayOrder(a, b) {
  return a.displayOrder - b.displayOrder;
}

function renderFeatures() {
  const grid = document.getElementById("features-grid");
  grid.innerHTML = cmsData.features
    .slice()
    .sort(byDisplayOrder)
    .map(
      (item) => `
      <article class="card" aria-labelledby="feature-${item.slug}">
        <h3 id="feature-${item.slug}">${item.title}</h3>
        <p>${item.shortDescription}</p>
      </article>
    `,
    )
    .join("");
}

function renderPricing() {
  const grid = document.getElementById("pricing-grid");
  const periodLabel =
    activeBilling === "monthly" ? "month" : "month, billed yearly";

  grid.innerHTML = cmsData.plans
    .slice()
    .sort(byDisplayOrder)
    .map((plan) => {
      const price =
        activeBilling === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
      const featureList = plan.featureList
        .map((feature) => `<li>${feature}</li>`)
        .join("");

      return `
      <article class="price-card ${plan.isHighlighted ? "highlight" : ""}">
        <h3>${plan.name}</h3>
        <p class="price">$${price}</p>
        <p class="plan-meta">per ${periodLabel}</p>
        <p>${plan.summary}</p>
        <ul class="feature-list">${featureList}</ul>
      </article>
      `;
    })
    .join("");
}

function renderTestimonials() {
  const grid = document.getElementById("testimonials-grid");

  grid.innerHTML = cmsData.testimonials
    .slice()
    .sort(byDisplayOrder)
    .map(
      (item) => `
      <article class="testimonial-card">
        <header>
          <img src="${item.avatarUrl}" alt="${item.avatarAlt}" loading="lazy" />
          <div>
            <h3>${item.fullName}</h3>
            <p>${item.role}, ${item.company}</p>
          </div>
        </header>
        <p>"${item.quote}"</p>
      </article>
    `,
    )
    .join("");
}

function renderFaq() {
  const list = document.getElementById("faq-list");

  list.innerHTML = cmsData.faq
    .slice()
    .sort(byDisplayOrder)
    .map(
      (item) => `
      <article class="faq-item">
        <h3>${item.question}</h3>
        <p>${item.answer}</p>
      </article>
    `,
    )
    .join("");
}

function bindBillingToggle() {
  const buttons = Array.from(document.querySelectorAll(".toggle"));
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      activeBilling = button.dataset.billing;
      buttons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");
      });
      renderPricing();
    });
  });
}

function init() {
  renderFeatures();
  renderPricing();
  renderTestimonials();
  renderFaq();
  bindBillingToggle();
}

init();
