(function () {
  const data = window.portfolioData;
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const tabs = document.getElementById("project-tabs");
  const grid = document.getElementById("project-grid");

  function applyContactLinks() {
    document.querySelectorAll("[data-link='github']").forEach((link) => {
      link.href = data.contact.github;
    });

    document.querySelectorAll("[data-link='linkedin']").forEach((link) => {
      link.href = data.contact.linkedin;
    });

    document.querySelectorAll("[data-link='email']").forEach((link) => {
      link.href = `mailto:${data.contact.email}`;
    });
  }

  function categories() {
    return Array.from(new Set(data.projects.map((project) => project.category)));
  }

  function tagTone(tag) {
    const normalized = tag.toLowerCase();
    const genaiTags = [
      "crewai", "openai vision", "langgraph", "langchain", "rag", "hybrid retrieval",
      "graph-rag", "llama", "ollama", "llm", "llm classification", "gigachat",
      "prompt engineering", "embeddings", "qdrant", "chroma"
    ];
    const financeTags = [
      "finance", "financial news", "market surveillance", "portfolio optimization",
      "markowitz", "fred", "yahoo finance", "fraud detection", "advertising",
      "marketing analytics", "compliance", "telegram"
    ];
    const backendTags = [
      "fastapi", "streamlit", "pydantic", "docling", "sql agent", "data visualization",
      "tableau", "plotly", "react", "typescript", "sqlalchemy",
      "postgresql", "mysql", "mongodb", "batch processing", "cli"
    ];
    const researchTags = [
      "research", "graph reasoning", "conformal prediction", "risk control",
      "reinforcement learning", "offline rl", "contextual bandits", "ips", "snips",
      "monte carlo", "sarsa lambda", "tabular rl", "gnn", "node2vec", "link prediction",
      "regression"
    ];

    if (genaiTags.includes(normalized)) return "genai";
    if (researchTags.includes(normalized)) return "research";
    if (backendTags.includes(normalized)) return "backend";
    if (financeTags.includes(normalized)) return "finance";
    return "ml";
  }

  function tagPriority(tag) {
    const priorities = {
      genai: 1,
      ml: 2,
      research: 3,
      backend: 4,
      finance: 5
    };

    return priorities[tagTone(tag)];
  }

  function renderTabs(activeCategory) {
    tabs.innerHTML = "";

    categories().forEach((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tab-button";
      button.textContent = category;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-selected", String(category === activeCategory));

      button.addEventListener("click", () => {
        renderTabs(category);
        renderProjects(category);
      });

      tabs.appendChild(button);
    });
  }

  function projectCard(project) {
    const article = document.createElement("article");
    article.className = "project-card";

    const tags = [...project.tags]
      .sort((a, b) => tagPriority(a) - tagPriority(b))
      .map((tag) => `<span class="tag tag-${tagTone(tag)}">${tag}</span>`)
      .join("");

    article.innerHTML = `
      <div class="project-card-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      </div>
      <div class="tag-list">${tags}</div>
      <a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">GitHub</a>
    `;

    return article;
  }

  function renderProjects(activeCategory) {
    const fragment = document.createDocumentFragment();
    data.projects
      .filter((project) => project.category === activeCategory)
      .forEach((project) => fragment.appendChild(projectCard(project)));

    grid.innerHTML = "";
    grid.appendChild(fragment);
  }

  function bindNavigation() {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const initialCategory = categories()[0];
  applyContactLinks();
  renderTabs(initialCategory);
  renderProjects(initialCategory);
  bindNavigation();
}());
