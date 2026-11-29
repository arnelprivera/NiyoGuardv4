/* NiyoGuard chatbot (Bisaya lang).
   The farmer types a question. When the site runs through `node server.js` with ANTHROPIC_API_KEY set,
   the question goes to /api/chat and the AI answers in Bisaya using the ATI Caraga training articles
   (see TRAINING ARTICLES in server.js). Without the server (for example index.html opened as a file),
   the bot answers from the short Bisaya notes below, picked by keywords.
   Sources: ATI Caraga articles on the Training on Integrated Pest Management (IPM) for Coconut, August 2025. */
(() => {
    const $ = (s) => document.querySelector(s);
    const chat = $("#chat"), box = $("#chMsgs"), fab = $("#chFab");
    const form = $("#chForm"), input = $("#chIn"), sendBtn = $("#chSend"), sug = $("#chSug");
    if (!chat || !box || !fab || !form) return;

    const SRC = {
        tago: "ATI Caraga (Agosto 2025), “Coconut farmers in SurSur complete Training on IPM”",
        pros: "ATI Caraga (Agosto 2025), “Agusan del Sur farmers learn modern coconut pest and disease control”",
    };

    /* Offline notes. k = keywords (lowercase) used to match a typed question.
       a = answer lines; "- " makes a list item, **text** is bold. */
    const QA = [
        {
            k: ["ipm", "integrated pest", "pest management"],
            a: [
                "Ang **IPM** (Integrated Pest Management) kay paagi sa pagdumala sa peste sa lubi nga **sustainable ug gipasukad sa siyensiya**.",
                "Gitudlo kini aron makahibalo ang mag-uuma unsaon pag-ila ug pagkontrolar sa **peste, sakit, ug sagbot**, dili lang basta mosalig sa kemikal.",
            ],
            src: ["tago", "pros"],
        },
        {
            k: ["gitudlo", "gitun-an", "natun-an", "nakat-on", "hilisgutan", "topic", "leksyon", "unsay sulod"],
            a: [
                "Mga gitun-an sa training:",
                "- kahimtang sa industriya sa lubi ug ang **CFIDP**",
                "- mga prinsipyo sa **IPM**",
                "- pagdumala sa **peste, sakit, ug sagbot**",
                "- pag-ila ug pag-classify sa peste ug sakit",
                "- **biological control agents** ug **insecticide resistance management**",
                "- paghimo og **re-entry plan** para sa kaugalingong uma",
            ],
            src: ["tago", "pros"],
        },
        {
            k: ["log trap", "trap", "lit-ag", "bitik", "bagang", "rhinoceros", "beetle", "pheromone"],
            a: [
                "Batok sa **bagang** (rhinoceros beetle), ang mga mag-uuma nagbuhat og **log trap** nga gamit ang **green muscardine fungus**, ug sa Tago gidugangan og **pheromone**.",
                "Wala gidetalye sa mga artikulo ang matag lakang, busa **pangutana sa PCA** o sa opisina sa agrikultura sa inyong lungsod.",
            ],
            src: ["tago", "pros"],
        },
        {
            k: ["uhong", "fungus", "muscardine", "metarhizium", "biological", "biolohikal"],
            a: [
                "Ang **green muscardine fungus** usa ka **uhong** nga gigamit isip **biological control** batok sa bagang.",
                "Natural nga kaaway sa peste ang gigamit imbes kemikal, ug gigamit kini kauban sa log trap.",
            ],
            src: ["tago", "pros"],
        },
        {
            k: ["sayo", "early", "monitor", "bantay", "kolekta", "pag-ila", "ilhan", "detect"],
            a: [
                "Ang sayo nga pag-ila nagsugod sa **pagbantay sa uma**: **kolektaha ug ilha** ang mga insekto, ug **obserbahi** ang peste ug sakit sa lubi.",
                "Kung makita sa sayo, mas dali mapugngan nga mokaylap ang peste.",
            ],
            src: ["pros", "tago"],
        },
        {
            k: ["natural", "kaaway", "enemy", "enemies"],
            a: [
                "Dili tanang insekto sa lubi peste. Ang uban **natural nga kaaway** sa peste nga nagtabang pa.",
                "Gitudlo sa training unsaon **pag-ila sa peste gikan sa natural nga kaaway**, ug unsaon pagdumala sa matag usa.",
            ],
            src: ["tago"],
        },
        {
            k: ["insecticide", "kemikal", "tambal", "resistance", "pestisidyo", "spray", "isprey"],
            a: [
                "Gitudlo ang **insecticide resistance management**: kung sobra o sayop ang paggamit sa tambal, mahimong **mabatasan** kini sa peste ug dili na molihok.",
                "Alang sa piho nga tambal ug dosis, **pangutana sa PCA** o sa opisina sa agrikultura.",
            ],
            src: ["tago"],
        },
        {
            k: ["re-entry", "plano", "plan", "akong uma", "human sa training"],
            a: [
                "Ang mga mag-uuma naghimo og **re-entry plan**, usa ka praktikal nga plano aron magamit ang nakat-unan sa ilang kaugalingong uma ug maipaambit sa ubang mag-uuma.",
            ],
            src: ["tago"],
        },
        {
            k: ["kinsa", "nag-organisar", "organizer", "nagtudlo", "resource", "speaker", "ati", "pca"],
            a: [
                "Gipangunahan kini sa **ATI-RTC XIII** kauban ang **Philippine Coconut Authority (PCA)**, ubos sa **CFIDP**.",
                "Mga resource person gikan sa **Caraga State University**, **PCA**, **Bureau of Plant Industry**, ug **Amparitas Integrated Natures Farm** (Hinatuan).",
            ],
            src: ["tago", "pros"],
        },
        {
            k: ["cfidp", "development plan"],
            a: [
                "Ang **CFIDP** mao ang **Coconut Farmers and Industry Development Plan**. Ubos niini gihimo ang mga IPM training alang sa mga mag-uuma sa lubi.",
            ],
            src: ["pros", "tago"],
        },
        {
            k: ["asa", "kanus-a", "kanusa", "petsa", "agosto", "august", "prosperidad", "tago", "bunawan", "pila", "kapila"],
            a: [
                "Duha ka training sa **Agosto 2025**:",
                "- **Agosto 6–8**, Prosperidad, Agusan del Sur: **35** ka mag-uuma (practicum sa Bunawan)",
                "- **Agosto 13–15**, Tago, Surigao del Sur: **38** ka mag-uuma ang nakahuman",
            ],
            src: ["pros", "tago"],
        },
        {
            k: ["niyoguard", "device", "aparato", "uv", "ultrasonic", "solar", "grid", "makatabang"],
            a: [
                "Ang **NiyoGuard** adunay UV-A nga suga, electric grid, ultrasonic, ug alerto pinaagi sa Bluetooth ug 4G SMS. Ang tumong niini mao ang **bagang** ug ang mga peste nga mokaon sa dahon.",
                "**Dili kini puli sa IPM** ug dili makaayo sa lubi nga giatake na. Mas maayo kung kauban sa paglimpyo sa uma ug sa giya sa PCA.",
            ],
            src: [],
        },
    ];

    const SUGGEST = ["Unsa ang IPM?", "Unsaon pagkontrol sa bagang?", "Makatabang ba ang NiyoGuard?"];

    /* ---------- rendering ---------- */
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    function render(text) {
        let html = "", list = false;
        text.replace(/<summary>[\s\S]*?<\/summary>/g, "").split(/\r?\n/).forEach((raw) => {
            const l = raw.trim();
            if (!l) return;
            const item = l.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);
            if (item) {
                if (!list) { html += "<ul>"; list = true; }
                html += "<li>" + inline(item[1]) + "</li>";
                return;
            }
            if (list) { html += "</ul>"; list = false; }
            const h = l.match(/^#{1,4}\s+(.*)$/);
            html += h ? "<p><b>" + inline(h[1]) + "</b></p>" : "<p>" + inline(l) + "</p>";
        });
        return html + (list ? "</ul>" : "");
    }

    function add(role, html) {
        const d = document.createElement("div");
        d.className = "m " + role;
        d.innerHTML = '<div class="mb">' + html + "</div>";
        box.appendChild(d);
        box.scrollTop = box.scrollHeight;
        return d;
    }

    /* ---------- offline answer: best keyword match ---------- */
    function offline(q) {
        const t = " " + q.toLowerCase() + " ";
        let best = null, score = 0;
        QA.forEach((x) => {
            const s = x.k.reduce((n, k) => n + (t.includes(k) ? k.length : 0), 0);
            if (s > score) { score = s; best = x; }
        });
        if (!best)
            return render(
                "Pasayloa, wala koy tubag niana sa akong mga nota.\n" +
                "Sulayi pangutana bahin sa **IPM**, **bagang**, **log trap**, **green muscardine fungus**, o sa **NiyoGuard**.\n" +
                "Alang sa ubang problema sa lubi, pangutana sa **PCA** o sa opisina sa agrikultura sa inyong lungsod.",
            );
        let html = render(best.a.join("\n"));
        if (best.src.length) html += '<p class="src">Tinubdan: ' + best.src.map((k) => esc(SRC[k])).join("; ") + "</p>";
        return html;
    }

    /* ---------- AI (only when served by server.js with a key) ---------- */
    let ai = false;
    const history = [];
    if (location.protocol.startsWith("http"))
        fetch("/api/health")
            .then((r) => (r.ok ? r.json() : {}))
            .then((d) => (ai = !!d.ai))
            .catch(() => {});

    let busy = false;
    async function ask(q) {
        q = q.trim();
        if (!q || busy) return;
        busy = true;
        sendBtn.disabled = true;
        sug.hidden = true;
        add("user", esc(q));
        history.push({ role: "user", content: q });
        const t = add("bot typing", '<span class="dots"><i></i><i></i><i></i></span>');
        let html = null;
        if (ai) {
            try {
                const r = await fetch("/api/chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ messages: history.slice(-12) }),
                });
                const d = await r.json().catch(() => ({}));
                if (r.ok && d.reply) {
                    history.push({ role: "assistant", content: d.reply });
                    html = render(d.reply);
                }
            } catch (e) {}
        } else await new Promise((res) => setTimeout(res, 450));
        if (html === null) {
            html = offline(q);
            history.pop(); /* keep the AI history clean of offline turns */
        }
        t.remove();
        add("bot", html);
        busy = false;
        sendBtn.disabled = false;
        input.focus();
    }

    function welcome() {
        box.innerHTML = "";
        history.length = 0;
        add("bot", "<p>Maayong adlaw! Ako ang <b>NiyoGuard</b>. Pangutana lang bahin sa mga peste sa lubi, IPM, o sa NiyoGuard.</p>");
        sug.innerHTML = SUGGEST.map((s) => '<button type="button">' + esc(s) + "</button>").join("");
        sug.hidden = false;
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = input.value;
        input.value = "";
        input.style.height = "";
        ask(q);
    });
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            form.requestSubmit();
        }
    });
    input.addEventListener("input", () => {
        input.style.height = "auto";
        input.style.height = Math.min(input.scrollHeight, 110) + "px";
    });
    sug.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (b) ask(b.textContent);
    });
    $("#chNew").onclick = () => { if (!busy) welcome(); };

    /* ---------- open / close ---------- */
    function openChat(on) {
        chat.hidden = !on;
        fab.setAttribute("aria-expanded", on);
        fab.setAttribute("aria-label", on ? "Isira ang chat" : "Ablihi ang NiyoGuard chat");
        if (on) setTimeout(() => input.focus(), 50);
    }
    fab.onclick = () => openChat(chat.hidden);
    $("#chClose").onclick = () => openChat(false);
    document.addEventListener("click", (e) => {
        if (chat.hidden) return;
        const p = e.composedPath();
        if (p.includes(chat) || p.includes(fab)) return;
        openChat(false);
    });
    addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !chat.hidden) openChat(false);
    });

    welcome();
})();
