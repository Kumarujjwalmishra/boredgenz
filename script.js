const WEEKLY_QUOTES = [
    {
        text: "A river does not rush to prove its depth; it nourishes every village along its banks simply by flowing.",
        author: "Mithila Folk Proverb"
    },
    {
        text: "Let noble thoughts come to us from every direction — yet keep your feet rooted in your own soil.",
        author: "Inspired by Rigveda 1.89.1"
    },
    {
        text: "True knowledge is not what fills the notebook, but what softens the ego and steadies the mind.",
        author: "Swami Vivekananda"
    },
    {
        text: "When the morning begins in quietness, the rest of the day remembers how to breathe.",
        author: "Ayurvedic Dinacharya Wisdom"
    },
    {
        text: "In the language of Mithila, even a mud wall can hold a universe of peacocks, fishes, and prayer.",
        author: "Bored Genz Notebook"
    }
];

const QA_ARTICLES = [
    {
        id: "mithila-living-canvas",
        category: "Explore Mithila",
        pillClass: "pill-terracotta",
        readTime: "Reading time: 5 min",
        question: "Why does Madhubani art begin at the threshold of the home rather than in a museum?",
        subtitle: "How walls, courtyards, and bamboo pens turned everyday households in Mithila into living archives of philosophy and ecology.",
        body: [
            "Walk into a traditional village home in Bihar's Mithila region during a wedding or harvest festival, and you will notice that art is never trapped behind velvet ropes. It lives on freshly plastered mud walls, across courtyard floors (aripan), and inside the kohbar room where newlyweds take their vows.",
            "For centuries, women in Mithila painted with twigs, bamboo nibs, and cotton-wrapped sticks using pigments crushed from rice paste, turmeric, indigo, lamp soot, and bougainvillea petals. Every motif carried layered meaning: paired fishes (matsya) stood for abundance and harmony; the peacock symbolized love and rain; the lotus and bamboo grove represented continuity across generations.",
            "<h3>From Courtyard Ritual to Global Recognition</h3>",
            "When a severe drought struck Bihar in the late 1960s, an effort to transfer these wall murals onto handmade paper gave rural women an independent livelihood while introducing Mithila art to the world. Yet its soul remains deeply communal: no space on the canvas is left bare because nature itself dislikes emptiness.",
            "<blockquote>“In Mithila, painting was never a solitary performance of ego — it was a household blessing drawn before dawn.”</blockquote>",
            "<h3>What Gen Z Can Learn From Folk Traditions</h3>",
            "In an era of algorithmic feeds and disposable digital graphics, Madhubani art reminds us that beauty does not require expensive tools or permission from gatekeepers. Memory, patience, natural pigments, and community stories are enough to turn any ordinary surface into something sacred."
        ],
        related: ["oral-traditions-india", "river-civilizations-kosi-ganga"]
    },
    {
        id: "dinacharya-rhythms",
        category: "Health & Ayurveda",
        pillClass: "pill-leaf",
        readTime: "Reading time: 5 min",
        question: "What is Dinacharya, and why do small morning habits beat extreme wellness routines?",
        subtitle: "Ayurveda's blueprint for aligning sleep, digestion, sunlight, and stillness with the natural clock of the day.",
        body: [
            "Modern wellness culture often sells intensity: 4:00 AM ice baths, complicated supplement stacks, or rigid meal plans that collapse by Wednesday. Classical Ayurveda takes the opposite approach through Dinacharya — literally 'the conduct of the day' — which treats health as a gentle, repeatable rhythm.",
            "The logic is simple: human digestion, alertness, and rest follow solar cycles. Waking before sunrise during Brahma Muhurta offers mental clarity before notifications begin. Drinking a glass of warm water, scraping the tongue (jihwa prakshalana), and stepping outside for morning light signal the nervous system and gut to wake up calmly.",
            "<h3>Three Pillars of a Sustainable Daily Routine</h3>",
            "<ul><li><strong>Respect Agni (digestive fire):</strong> Eat your largest meal around midday when sunlight and digestive strength peak, and keep dinner light and early.</li><li><strong>Oil and movement (Abhyanga &amp; Vyayama):</strong> A brief self-massage with warm sesame or coconut oil followed by moderate movement protects joints and calms restlessness.</li><li><strong>Digital sunset:</strong> Dimming screens an hour before bed lets melatonin rise naturally without fighting late-night stimulation.</li></ul>",
            "<blockquote>“Consistency in gentle habits heals what occasional bursts of discipline cannot reach.”</blockquote>",
            "<h3>Start With One Anchor</h3>",
            "You do not need to adopt fifteen rituals tomorrow morning. Pick one anchor — warm water upon waking, a screen-free breakfast, or a 15-minute evening walk — and let your body trust the rhythm for three weeks."
        ],
        related: ["ritucharya-seasons", "story-slow-reading"]
    },
    {
        id: "oral-traditions-india",
        category: "Stories & Wisdom",
        pillClass: "pill-turmeric",
        readTime: "Reading time: 5 min",
        question: "How did India preserve thousands of stories and verses for centuries before print?",
        subtitle: "From grandmother courtyards to Panchatantra fables — why spoken memory shaped a civilization.",
        body: [
            "Long before printing presses or cloud backups, the Indian subcontinent built one of the world's most resilient knowledge systems out of human voice, meter, and evening storytelling. Grandparents, wandering bards, and village gatherings carried epics like the Ramayana alongside animal fables from the Panchatantra and Jataka tales.",
            "Why did oral culture work so well? Because spoken stories adapt to the listener. A child hears an exciting tale about a clever monkey and a crocodile; an older student hears a lesson about composure under pressure; a community leader hears an allegory about alliances and trust.",
            "<h3>Why Stories Outlast Lectures</h3>",
            "Abstract advice rarely changes how we act under stress. A vivid story stays lodged in memory precisely because it carries emotion, humor, and consequence together. When a Mithila folk tale pokes fun at greed or celebrates quiet wit, it teaches ethics without sounding like a textbook.",
            "<blockquote>“A proverb is a compressed library; a folk tale is a moral compass wrapped in warmth.”</blockquote>",
            "<h3>Bringing Storytelling Back Into Modern Life</h3>",
            "Ask your elders about the songs, riddles, and river legends of their hometowns before they fade. Writing down even two stories from your family preserves an irreplaceable bridge between generations."
        ],
        related: ["mithila-living-canvas", "river-civilizations-kosi-ganga"]
    },
    {
        id: "river-civilizations-kosi-ganga",
        category: "Explore India",
        pillClass: "pill-indigo",
        readTime: "Reading time: 5 min",
        question: "Why have the Ganga and Kosi rivers shaped both the poetry and resilience of North Bihar?",
        subtitle: "Living beside shifting waters: fertile alluvial soil, folk songs, monsoon memory, and community grit.",
        body: [
            "To grow up near the Ganga or the Kosi plains is to understand that geography is never just scenery — it writes the calendar of daily life. Rivers carry Himalayan silt that nourishes rice fields, makhana (fox nut) ponds, and mango orchards across Mithila and the Gangetic belt.",
            "Yet these waters also demand humility. Known for changing its course across centuries, the Kosi taught riverside villages how to rebuild quickly, share boats during monsoon swells, and turn uncertainty into solidarity.",
            "<h3>Rivers in Song, Ritual, and Identity</h3>",
            "From Chhath Puja offerings at dawn on riverbanks to Vidyapati's lyrical verses, water is woven into gratitude rather than taken for granted. Standing waist-deep in cool morning water facing the rising sun is both an ecological and spiritual acknowledgment that life depends on clean rivers and generous sunlight.",
            "<blockquote>“Those who live beside great rivers learn two arts early: how to harvest abundance, and how to hold on gently.”</blockquote>",
            "<h3>Reading Geography With Empathy</h3>",
            "Understanding India's regions means looking beyond state borders on a map to see rivers, crops, dialects, and festivals as one connected ecosystem."
        ],
        related: ["mithila-living-canvas", "ritucharya-seasons"]
    },
    {
        id: "ritucharya-seasons",
        category: "Health & Ayurveda",
        pillClass: "pill-leaf",
        readTime: "Reading time: 5 min",
        question: "Why does Ayurveda ask us to change our food and habits six times a year?",
        subtitle: "An introduction to Ritucharya — living in harmony with India's six distinct seasons instead of eating the same way year-round.",
        body: [
            "Most modern diets treat January and July identically. Yet anyone who has lived through an Indian summer loo, a humid monsoon afternoon, and a crisp December morning knows that the body's appetite, energy, and vulnerability shift dramatically across seasons.",
            "Ayurveda organizes the year into six ritus (seasons): Shishira (late winter), Vasanta (spring), Grishma (summer), Varsha (monsoon), Sharad (autumn), and Hemanta (early winter). Ritucharya is the practical art of adjusting spices, hydration, sleep, and exercise as each season arrives.",
            "<h3>Seasonal Adjustments at a Glance</h3>",
            "<ul><li><strong>Summer (Grishma):</strong> Favor cooling foods like sattu, soaked fennel water, buttermilk, and seasonal melons; avoid excessive midday exertion.</li><li><strong>Monsoon (Varsha):</strong> Digestion weakens when humidity rises; choose warm, freshly cooked meals with ginger, black pepper, and turmeric, and skip raw street salads.</li><li><strong>Winter (Hemanta &amp; Shishira):</strong> Appetite strengthens naturally; nourishing ghee, sesame, millets, and morning sun replenish strength.</li></ul>",
            "<blockquote>“Health is not a static checklist — it is a conversation between your body and the weather outside your window.”</blockquote>",
            "<h3>Observe Before You Overhaul</h3>",
            "Notice how your sleep and digestion respond when the weather turns. Simple traditional kitchen wisdom — like roasted cumin buttermilk in May or sesame-jaggery laddoos in January — was designed precisely for this balance."
        ],
        related: ["dinacharya-rhythms", "story-slow-reading"]
    },
    {
        id: "story-slow-reading",
        category: "Essays & Reflection",
        pillClass: "pill-indigo",
        readTime: "Reading time: 5 min",
        question: "How can a restless Gen Z reader rebuild deep attention in an age of 15-second reels?",
        subtitle: "Practical thoughts on slow reading, handwritten notes, and choosing curiosity over constant comparison.",
        body: [
            "Feeling mentally scattered is rarely a personal flaw; it is the predictable outcome of spending hours inside interfaces built to interrupt you every few seconds. When every spare moment is filled with short clips, long thoughts begin to feel strangely tiring.",
            "Reclaiming focus does not require throwing away your phone or moving to the mountains. It starts by protecting small pockets of unhurried reading — twenty minutes with a book, a thoughtful essay, or a quiet notebook before the rush of notifications takes over.",
            "<h3>Three Habits for Calmer Curiosity</h3>",
            "<ul><li><strong>Read vertically, not horizontally:</strong> Finish one meaningful essay or chapter rather than skimming twenty sensational headlines.</li><li><strong>Keep a commonplace notebook:</strong> Copy down lines, proverbs, and questions that move you; reviewing your own notebook feels infinitely calmer than scrolling a feed.</li><li><strong>Take boredom seriously:</strong> Mild boredom is often the doorway to original questions, sketching, or picking up a real conversation.</li></ul>",
            "<blockquote>“You do not lose out when you miss a trending clip; you gain space to hear your own mind.”</blockquote>",
            "<h3>Why Bored Genz Exists</h3>",
            "This little corner of the internet is built as an antidote to rush: warm pages, timeless Indian wisdom, practical health notes, and stories worth lingering over."
        ],
        related: ["oral-traditions-india", "dinacharya-rhythms"]
    }
];

const STORIES_DATA = {
    "sabari-berries": {
        category: "Ramayana",
        pillClass: "pill-terracotta",
        readTime: "4 min read",
        title: "Shabari's Forest Berries & Quiet Devotion",
        paragraphs: [
            "Deep in the forests near Lake Pampa lived Shabari, an elderly tribal woman who had spent decades tending her small clearing and waiting for Rama with unshakeable faith. Every morning she swept the forest path clean and gathered wild jujube (ber) berries from the trees.",
            "Afraid of offering anything sour or bitter to her guests, Shabari gently bit into each berry herself first, setting aside only the sweetest ones in a woven leaf basket. When Rama and Lakshmana finally arrived, tired from their long search, she offered the fruit with trembling hands.",
            "Lakshmana hesitated at seeing half-tasted berries, unsure of etiquette. Rama smiled softly, ate the fruit with deep gratitude, and reminded his brother that love offered without pride purifies every gesture beyond any rigid rule."
        ],
        moral: "Takeaway: Sincerity and care matter infinitely more than grand appearances or wealth."
    },
    "squirrel-bridge": {
        category: "Ramayana",
        pillClass: "pill-terracotta",
        readTime: "3 min read",
        title: "The Little Squirrel at Rameswaram",
        paragraphs: [
            "When the vanara army began building the stone bridge across the sea toward Lanka, mighty warriors lifted boulders and tree trunks onto the waves. Amid the dust and thunder of heavy stones, a tiny striped squirrel darted back and forth along the shore.",
            "It rolled itself in the dry sand, scampered onto the rocks, and shook the grains between the massive boulders. Seeing this, a larger warrior chuckled and asked the squirrel to step aside before it got crushed.",
            "Rama noticed the tiny creature and gently lifted it in his palm. He pointed out that the fine grains of sand were filling the gaps that kept the giant stones steady — proving that no sincere effort is ever too small in a shared cause."
        ],
        moral: "Takeaway: Every honest contribution counts, regardless of scale or status."
    },
    "monkey-crocodile": {
        category: "Panchatantra",
        pillClass: "pill-turmeric",
        readTime: "4 min read",
        title: "The Clever Monkey & the Jamun Tree",
        paragraphs: [
            "On the banks of a wide river stood a jamun tree heavy with sweet purple fruit. A friendly monkey lived in its branches and tossed ripe jamuns every afternoon to a crocodile who rested below. Soon the two became close companions.",
            "One day, the crocodile took some fruit home to his wife. Tasting how sweet the jamuns were, she insisted that a monkey living on such fruit must have an even sweeter heart, and demanded her husband bring the monkey's heart for dinner.",
            "Caught between loyalty and pressure, the crocodile invited the monkey across the river for a feast. Midstream, he confessed the real plan. Thinking fast, the monkey gasped in mock dismay: 'Oh friend! Why didn't you say so earlier? I left my heart safely tucked in the hollow of the jamun tree!' When the fooled crocodile swam back to the bank, the monkey leaped straight into the high branches and ended the false friendship."
        ],
        moral: "Takeaway: Presence of mind under sudden pressure is stronger than panic."
    },
    "blue-jackal": {
        category: "Panchatantra",
        pillClass: "pill-turmeric",
        readTime: "4 min read",
        title: "The Jackal Who Fell Into Indigo Dye",
        paragraphs: [
            "Wandering into a town at night in search of food, a hungry jackal stumbled into a washerman's courtyard and fell straight into a large vat of deep indigo dye. When he scrambled out and returned to the forest, his fur shone a brilliant, unfamiliar blue.",
            "Seeing such an extraordinary creature, the forest animals mistook him for a celestial messenger and crowned him their king. Enjoying the luxury, the blue jackal kept other jackals far away so no one would recognize his voice or origin.",
            "One evening, a pack of jackals began howling in the distance under the moon. Unable to resist his true nature, the blue king tilted his head back and howled along with them. Instantly, the lions and deer saw through the disguise."
        ],
        moral: "Takeaway: Borrowed appearances never last; authenticity endures."
    },
    "banyan-deer": {
        category: "Jataka",
        pillClass: "pill-leaf",
        readTime: "4 min read",
        title: "The Banyan Deer & Compassion for All",
        paragraphs: [
            "In an ancient forest lived a golden-coated stag known as the Banyan Deer, who led a herd with quiet fairness. When a royal hunting enclosure trapped the deer, the herd agreed to send one volunteer each day to spare the rest from panic and chaos.",
            "One morning, the turn fell on a pregnant doe. Unable to bear the suffering of both mother and unborn fawn, the Banyan Deer stepped forward himself and offered his own life in her place.",
            "Moved by a leader willing to sacrifice himself for the most vulnerable member of his herd, the ruler ended the hunt altogether and granted safety to all creatures in the woodland."
        ],
        moral: "Takeaway: True leadership protects the vulnerable rather than preserving privilege."
    },
    "talkative-tortoise": {
        category: "Jataka",
        pillClass: "pill-leaf",
        readTime: "3 min read",
        title: "The Tortoise Who Could Not Stay Quiet",
        paragraphs: [
            "When a dry summer shrank a forest pond, two wild swans offered to carry their friend, a tortoise, to a cool Himalayan lake. They held a sturdy stick between their beaks and instructed the tortoise to grip the middle tightly — and above all, not to open his mouth.",
            "High above a village, children looked up and cheered at the strange sight of a flying tortoise. Annoyed that the children thought the swans were cleverer than him, the tortoise opened his mouth to snap back.",
            "The moment his jaw parted, he lost his grip on the stick and learned the hard way that silence at the right moment saves more than pride."
        ],
        moral: "Takeaway: Restraint and timing in speech are forms of practical wisdom."
    },
    "gappu-jha-feast": {
        category: "Mithila Folk Tales",
        pillClass: "pill-indigo",
        readTime: "4 min read",
        title: "Gonu Jha & the Priceless Courtyard Shade",
        paragraphs: [
            "In Mithila's beloved folk tradition, Gonu Jha is remembered for sharp wit, warmth, and an ability to humble greedy landlords with pure logic. Once, a wealthy neighbor built a tall mango orchard wall and boasted that even the cool breeze and shade falling outside belonged strictly to him.",
            "One afternoon, Gonu Jha calmly spread a mat outside the wall in the patch of shade and began enjoying mangoes. When the neighbor demanded payment for using his tree's shade, Gonu Jha nodded seriously and pulled out a shiny brass coin.",
            "He held the coin up to the sunlight so its shadow fell onto the neighbor's palm. 'Keep the shadow of my coin,' Gonu Jha smiled, 'in fair exchange for the shadow of your tree!' Even the stern neighbor burst out laughing."
        ],
        moral: "Takeaway: Gentle humor and clear logic defeat pettiness better than anger."
    },
    "dina-bhadri": {
        category: "Mithila Folk Tales",
        pillClass: "pill-indigo",
        readTime: "5 min read",
        title: "The River Ferryman & the Lotus Pond",
        paragraphs: [
            "Along the Kosi's quiet backwaters, village folk still tell tales of a young boatman who ferried travelers across mist-covered waters before sunrise. While others complained about monsoon mud and slow harvests, he noticed how lotus roots and makhana thrived in the very wetlands others overlooked.",
            "He invited neighbors to plant and tend the shallow marshes together, sharing boats at dawn and singing Maithili work songs while harvesting the white seeds. Soon the flooded lowland became the village's richest blessing.",
            "Even today, elders point to the blooming pink lotuses after the rains and say that hardship changes shape the moment a community looks at it with patience and shared hands."
        ],
        moral: "Takeaway: Cooperation and local ecological wisdom turn scarcity into abundance."
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuToggle && mobileNav) {
        menuToggle.addEventListener("click", () => {
            const expanded = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!expanded));
            mobileNav.hidden = expanded;
        });

        mobileNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                menuToggle.setAttribute("aria-expanded", "false");
                mobileNav.hidden = true;
            });
        });
    }

    // 2. Landing Page: Quote of the Week / Day
    const quoteTextEl = document.getElementById("weekly-quote-text");
    const quoteAuthorEl = document.getElementById("weekly-quote-author");
    const quoteNextBtn = document.getElementById("quote-next-btn");

    if (quoteTextEl && quoteAuthorEl) {
        const now = new Date();
        const dayIndex = Math.floor(now.getTime() / (1000 * 60 * 60 * 24));
        let quoteIdx = dayIndex % WEEKLY_QUOTES.length;

        const renderWeeklyQuote = () => {
            const q = WEEKLY_QUOTES[quoteIdx];
            quoteTextEl.textContent = `“${q.text}”`;
            quoteAuthorEl.textContent = `— ${q.author}`;
        };

        renderWeeklyQuote();

        quoteNextBtn?.addEventListener("click", () => {
            quoteIdx = (quoteIdx + 1) % WEEKLY_QUOTES.length;
            renderWeeklyQuote();
        });
    }

    // 3. Q&A Page: Narrow Reading Column + Prev/Next + Related Reads
    const qaArticleRoot = document.getElementById("qa-article-root");
    if (qaArticleRoot) {
        const qaTabsEl = document.getElementById("qa-index-bar");
        const qaPrevBtn = document.getElementById("qa-prev-btn");
        const qaNextBtn = document.getElementById("qa-next-btn");
        const qaRelatedEl = document.getElementById("qa-related-grid");

        const params = new URLSearchParams(window.location.search);
        const requestedId = params.get("article") || window.location.hash.replace("#", "");
        let currentIdx = Math.max(
            0,
            QA_ARTICLES.findIndex((item) => item.id === requestedId)
        );

        const renderQaArticle = (idx, shouldScroll = false) => {
            currentIdx = idx;
            const article = QA_ARTICLES[idx];

            qaArticleRoot.innerHTML = `
                <div class="qa-article-meta">
                    <span class="pill ${article.pillClass}">${article.category}</span>
                    <span class="reading-time-badge">${article.readTime}</span>
                </div>
                <h2>${article.question}</h2>
                <p style="color: var(--ink-muted); font-size: 1.05rem; margin: 0 0 1.65rem;">${article.subtitle}</p>
                <div class="qa-prose">
                    ${article.body.join("")}
                </div>
            `;

            // Update active tab pills
            qaTabsEl?.querySelectorAll(".qa-tab").forEach((tab, tIdx) => {
                tab.classList.toggle("is-active", tIdx === idx);
                tab.setAttribute("aria-selected", String(tIdx === idx));
            });

            // Update Prev/Next
            if (qaPrevBtn) {
                const hasPrev = idx > 0;
                qaPrevBtn.disabled = !hasPrev;
                const prevTitle = qaPrevBtn.querySelector(".pager-title");
                if (prevTitle) {
                    prevTitle.textContent = hasPrev ? QA_ARTICLES[idx - 1].question : "Start of collection";
                }
            }

            if (qaNextBtn) {
                const hasNext = idx < QA_ARTICLES.length - 1;
                qaNextBtn.disabled = !hasNext;
                const nextTitle = qaNextBtn.querySelector(".pager-title");
                if (nextTitle) {
                    nextTitle.textContent = hasNext ? QA_ARTICLES[idx + 1].question : "End of collection";
                }
            }

            // Update Related Reads
            if (qaRelatedEl) {
                qaRelatedEl.innerHTML = "";
                article.related.forEach((relId) => {
                    const rel = QA_ARTICLES.find((a) => a.id === relId);
                    if (!rel) return;
                    const relIdx = QA_ARTICLES.indexOf(rel);
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "related-card";
                    btn.innerHTML = `
                        <span class="pill ${rel.pillClass}">${rel.category}</span>
                        <strong>${rel.question}</strong>
                        <span>${rel.readTime}</span>
                    `;
                    btn.addEventListener("click", () => renderQaArticle(relIdx, true));
                    qaRelatedEl.appendChild(btn);
                });
            }

            const newUrl = `${window.location.pathname}?article=${article.id}`;
            window.history.replaceState(null, "", newUrl);

            if (shouldScroll) {
                qaArticleRoot.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        };

        if (qaTabsEl) {
            qaTabsEl.innerHTML = "";
            QA_ARTICLES.forEach((article, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "qa-tab";
                btn.setAttribute("role", "tab");
                btn.textContent = article.category;
                btn.title = article.question;
                btn.addEventListener("click", () => renderQaArticle(idx, true));
                qaTabsEl.appendChild(btn);
            });
        }

        qaPrevBtn?.addEventListener("click", () => {
            if (currentIdx > 0) renderQaArticle(currentIdx - 1, true);
        });

        qaNextBtn?.addEventListener("click", () => {
            if (currentIdx < QA_ARTICLES.length - 1) renderQaArticle(currentIdx + 1, true);
        });

        renderQaArticle(currentIdx, false);
    }

    // 4. Generic Filter Bar (Stories, Health, Quotes)
    const filterBars = document.querySelectorAll("[data-filter-group]");
    filterBars.forEach((bar) => {
        const targetSelector = bar.getAttribute("data-filter-group");
        const items = document.querySelectorAll(targetSelector);
        const buttons = bar.querySelectorAll(".filter-btn");

        buttons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const category = btn.dataset.category || "all";
                buttons.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle("is-active", active);
                    b.setAttribute("aria-selected", String(active));
                });

                items.forEach((item) => {
                    const match = category === "all" || item.dataset.category === category;
                    item.hidden = !match;
                });
            });
        });
    });

    // 5. Stories Modal Reader
    const storyModal = document.getElementById("story-modal");
    const storyModalClose = document.getElementById("story-modal-close");
    const storyModalMeta = document.getElementById("story-modal-meta");
    const storyModalTitle = document.getElementById("story-modal-title");
    const storyModalBody = document.getElementById("story-modal-body");
    const storyModalMoral = document.getElementById("story-modal-moral");
    let lastFocused = null;

    const closeStoryModal = () => {
        if (!storyModal || storyModal.hidden) return;
        storyModal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
        }
    };

    if (storyModal) {
        document.querySelectorAll("[data-story-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const story = STORIES_DATA[btn.dataset.storyId];
                if (!story) return;
                lastFocused = document.activeElement;
                storyModalMeta.innerHTML = `<span class="pill ${story.pillClass}">${story.category}</span><span class="reading-time-badge">${story.readTime}</span>`;
                storyModalTitle.textContent = story.title;
                storyModalBody.innerHTML = story.paragraphs.map((p) => `<p>${p}</p>`).join("");
                storyModalMoral.textContent = story.moral;
                storyModal.hidden = false;
                document.body.style.overflow = "hidden";
                storyModalClose?.focus();
            });
        });

        storyModalClose?.addEventListener("click", closeStoryModal);
        storyModal.addEventListener("click", (e) => {
            if (e.target === storyModal) closeStoryModal();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeStoryModal();
        });
    }

    // 6. Quotes Page Copy Button
    document.querySelectorAll(".copy-quote-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const card = btn.closest(".quote-grid-card");
            const quote = card?.querySelector("blockquote")?.textContent || "";
            const author = card?.querySelector(".quote-author-name")?.textContent || "";
            const payload = `${quote} ${author}`.trim();

            try {
                await navigator.clipboard.writeText(payload);
                const original = btn.textContent;
                btn.textContent = "Copied!";
                setTimeout(() => {
                    btn.textContent = original;
                }, 1500);
            } catch {
                btn.textContent = "Ready to share";
            }
        });
    });

    // 7. Contact Form Validation (Static Site Friendly)
    const contactForm = document.getElementById("contact-form");
    const contactFeedback = document.getElementById("contact-feedback");
    if (contactForm && contactFeedback) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = contactForm.querySelector("#contact-name")?.value.trim() || "";
            const email = contactForm.querySelector("#contact-email")?.value.trim() || "";
            const message = contactForm.querySelector("#contact-message")?.value.trim() || "";
            const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            contactFeedback.classList.remove("is-success", "is-error");

            if (!name || !validEmail || message.length < 8) {
                contactFeedback.textContent = "Please fill in your name, a valid email, and a short message.";
                contactFeedback.classList.add("is-error");
                return;
            }

            contactFeedback.textContent = `Dhanyavaad, ${name}! Your note is ready — since this is a static site, please also feel free to email namaste@boredgenz.com directly.`;
            contactFeedback.classList.add("is-success");
            contactForm.reset();
        });
    }
});
