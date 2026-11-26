const BRIEF_DETAILS = {
    "oral-storytelling": {
        category: "Cultural",
        pillClass: "pill-cultural",
        readTime: "4 min read",
        title: "Why Oral Storytelling Still Shapes Modern Media",
        summary:
            "Long before books or streaming feeds, communities relied on spoken performance, repetition, and rhythm to keep collective memory alive. Today's podcasts, video essays, and short-form explainers echo those same narrative hooks.",
        points: [
            "Rhythm and call-and-response helped listeners memorize complex histories without written text.",
            "Modern audio and video creators borrow classic oral framing: tension, refrain, and relatable morals.",
            "Documenting regional idioms preserves cultural nuance that standardized text often flattens."
        ]
    },
    "ancient-knowledge-routes": {
        category: "Historical",
        pillClass: "pill-historical",
        readTime: "5 min read",
        title: "Beyond Silk: How Knowledge Traveled Ancient Trade Routes",
        summary:
            "Overland and maritime trade networks linked East Asia, South Asia, the Middle East, and the Mediterranean. Along with goods, travelers carried astronomical tables, papermaking techniques, medical treatises, and artistic motifs.",
        points: [
            "Oasis hubs acted as multilingual crossroads where translators preserved scientific manuscripts.",
            "Papermaking and numeral systems transformed administration and scholarship across regions.",
            "Tracing shared architectural arches and motifs reveals centuries of peaceful cultural exchange."
        ]
    },
    "active-recall": {
        category: "Study",
        pillClass: "pill-study",
        readTime: "3 min read",
        title: "Active Recall & Spaced Repetition Without Burnout",
        summary:
            "Highlighting textbooks often creates an illusion of mastery because the page feels familiar. Retrieving answers from memory—even imperfectly—strengthens neural pathways and exposes gaps early.",
        points: [
            "Close your notes after a study block and write down every key idea you can remember.",
            "Review missed concepts after 1 day, 3 days, and 7 days instead of cramming overnight.",
            "Keep sessions short (25–40 minutes) with real breaks so focus stays sustainable."
        ]
    },
    "media-literacy": {
        category: "Social Affairs",
        pillClass: "pill-social",
        readTime: "4 min read",
        title: "Media Literacy in the Algorithmic Feed Era",
        summary:
            "Social platforms rank posts by engagement velocity, which often amplifies outrage or oversimplification. Slowing down for thirty seconds before sharing helps protect public conversation.",
        points: [
            "Check who produced the claim, what primary evidence is linked, and when it was published.",
            "Look for at least two independent, reputable reports before treating a viral clip as fact.",
            "Notice emotional triggers: headlines engineered for instant anger usually omit essential context."
        ]
    },
    "third-places": {
        category: "Cultural",
        pillClass: "pill-cultural",
        readTime: "3 min read",
        title: "Third Places: Why Libraries, Parks & Cafés Matter",
        summary:
            "Coined by sociologist Ray Oldenburg, 'third places' sit between home and work. They give residents low-barrier spaces to read, converse across generations, and feel part of a neighborhood.",
        points: [
            "Public libraries remain among the few indoor spaces welcoming everyone with zero purchase pressure.",
            "Accessible parks and community centers strengthen local resilience and reduce isolation.",
            "Supporting neighborhood cultural spaces keeps creative subcultures thriving offline."
        ]
    },
    "printing-press": {
        category: "Historical",
        pillClass: "pill-historical",
        readTime: "4 min read",
        title: "The Printing Press & the First Information Explosion",
        summary:
            "When movable metal type scaled across 15th-century Europe alongside older East Asian printing traditions, the cost of duplicating ideas plummeted—accelerating science, pamphlets, and debates about trust.",
        points: [
            "Cheaper books helped vernacular languages flourish alongside classical scholarly tongues.",
            "Shared diagrams and reproducible tables let astronomers and physicians verify one another's data.",
            "Every communications leap triggers questions about verification, authorship, and access."
        ]
    },
    "reading-papers": {
        category: "Study",
        pillClass: "pill-study",
        readTime: "3 min read",
        title: "Reading Research Papers Like a Detective",
        summary:
            "Academic papers are rarely written to be read straight through like a novel. A multi-pass approach lets students extract core claims and limitations quickly.",
        points: [
            "Pass 1: Read the title, abstract, and headings to map what question the study asks.",
            "Pass 2: Inspect charts, tables, and sample size before accepting headline conclusions.",
            "Pass 3: Note limitations and open questions—this is where critical thinking shines."
        ]
    },
    "civic-design": {
        category: "Social Affairs",
        pillClass: "pill-social",
        readTime: "4 min read",
        title: "Urban Heat, Transit & Everyday Civic Design",
        summary:
            "How cities allocate shade, sidewalks, and public transport shapes daily health, commute time, and economic opportunity for millions of young workers and students.",
        points: [
            "Tree canopies and permeable surfaces lower neighborhood street temperatures during heat waves.",
            "Reliable transit expands access to universities, libraries, and jobs without car dependency.",
            "Local municipal budgets and public consultations are practical places for youth civic engagement."
        ]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const briefCards = document.querySelectorAll(".brief-card");
    const searchInput = document.getElementById("brief-search");
    const emptyState = document.getElementById("empty-state");
    const resetFiltersBtn = document.getElementById("reset-filters");
    const modal = document.getElementById("brief-modal");
    const modalClose = document.getElementById("modal-close");
    const modalMeta = document.getElementById("modal-meta");
    const modalTitle = document.getElementById("modal-title");
    const modalSummary = document.getElementById("modal-summary");
    const modalPoints = document.getElementById("modal-points");
    const subscribeForm = document.getElementById("subscribe-form");
    const emailInput = document.getElementById("email-input");
    const formFeedback = document.getElementById("form-feedback");

    let activeCategory = "all";
    let lastFocusedElement = null;

    // Mobile drawer toggle
    if (menuToggle && mobileNav) {
        menuToggle.addEventListener("click", () => {
            const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!isExpanded));
            mobileNav.hidden = isExpanded;
        });

        mobileNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                menuToggle.setAttribute("aria-expanded", "false");
                mobileNav.hidden = true;
            });
        });
    }

    // Filter & search briefs
    function applyBriefFilters() {
        const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
        let visibleCount = 0;

        briefCards.forEach((card) => {
            const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
            const text = card.textContent.toLowerCase();
            const matchesSearch = !query || text.includes(query);
            const show = matchesCategory && matchesSearch;
            card.hidden = !show;
            if (show) visibleCount += 1;
        });

        if (emptyState) {
            emptyState.hidden = visibleCount > 0;
        }
    }

    function setCategoryFilter(category, shouldScroll = false) {
        activeCategory = category;
        filterButtons.forEach((btn) => {
            const isMatch = btn.dataset.category === category;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-selected", String(isMatch));
        });
        applyBriefFilters();

        if (shouldScroll) {
            const target = document.getElementById("briefs");
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            setCategoryFilter(btn.dataset.category || "all");
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", applyBriefFilters);
    }

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            setCategoryFilter("all");
        });
    }

    // Connect hero snapshot, pillar cards, and footer links to filter
    document.querySelectorAll("[data-filter]").forEach((trigger) => {
        trigger.addEventListener("click", () => {
            setCategoryFilter(trigger.dataset.filter || "all", true);
        });
    });

    document.querySelectorAll("[data-footer-filter]").forEach((link) => {
        link.addEventListener("click", () => {
            setCategoryFilter(link.dataset.footerFilter || "all");
        });
    });

    // Modal reader for briefs
    function openBriefModal(briefId) {
        const brief = BRIEF_DETAILS[briefId];
        if (!brief || !modal) return;

        lastFocusedElement = document.activeElement;
        modalMeta.innerHTML = `<span class="pill ${brief.pillClass}">${brief.category}</span><span>${brief.readTime}</span>`;
        modalTitle.textContent = brief.title;
        modalSummary.textContent = brief.summary;
        modalPoints.innerHTML = "";
        brief.points.forEach((point) => {
            const li = document.createElement("li");
            li.textContent = point;
            modalPoints.appendChild(li);
        });

        modal.hidden = false;
        document.body.style.overflow = "hidden";
        modalClose?.focus();
    }

    function closeBriefModal() {
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
            lastFocusedElement.focus();
        }
    }

    document.querySelectorAll(".brief-open").forEach((btn) => {
        btn.addEventListener("click", () => {
            openBriefModal(btn.dataset.briefId);
        });
    });

    modalClose?.addEventListener("click", closeBriefModal);

    modal?.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeBriefModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeBriefModal();
        }
    });

    // Newsletter form validation (static site feedback)
    if (subscribeForm && emailInput && formFeedback) {
        subscribeForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const email = emailInput.value.trim();
            const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            formFeedback.classList.remove("is-success", "is-error");

            if (!validEmail) {
                formFeedback.textContent = "Please enter a valid email address to continue.";
                formFeedback.classList.add("is-error");
                emailInput.focus();
                return;
            }

            formFeedback.textContent = `Thanks, ${email} — preview signup recorded. Connect a form endpoint when deploying your mailing list.`;
            formFeedback.classList.add("is-success");
            subscribeForm.reset();
        });
    }
});
