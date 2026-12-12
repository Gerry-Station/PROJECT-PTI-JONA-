 /* =========================================
   SI BLOG PTI — INTERACTION SYSTEM
========================================= */

const $ = (selector, root = document) => root.querySelector(selector);

const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/* =========================================
   VIDEO
========================================= */

const VIDEO_ID = "ykYePBlF-Cw";

const VIDEO_TITLE = "Pengertian Sistem Informasi – ZENIUS";

if (VIDEO_ID) {
  const video = $("#yt");

  video.src = "https://www.youtube.com/embed/" + VIDEO_ID;

  const link = $("#ytlink");

  link.href = "https://www.youtube.com/watch?v=" + VIDEO_ID;

  link.textContent = VIDEO_TITLE;
}

/* =========================================
   THEME
========================================= */

const root = document.documentElement;

try {
  root.dataset.theme = localStorage.getItem("tema") || "dark";
} catch (error) {}

$("#theme").addEventListener("click", () => {
  const newTheme = root.dataset.theme === "dark" ? "light" : "dark";

  root.dataset.theme = newTheme;

  try {
    localStorage.setItem("tema", newTheme);
  } catch (error) {}
});

/* =========================================
   MOBILE MENU
========================================= */

const mobileButton = $("#mobileMenuBtn");

const mobileMenu = $("#mobileMenu");

mobileButton.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

$$(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
  });
});

/* =========================================
   READING PROGRESS
========================================= */

function updateProgress() {
  const documentHeight = document.documentElement.scrollHeight;

  const viewportHeight = document.documentElement.clientHeight;

  const scrollTop = window.scrollY;

  const maxScroll = documentHeight - viewportHeight;

  const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

  $("#bar").style.width = progress + "%";
}

window.addEventListener("scroll", updateProgress);

updateProgress();

/* =========================================
   REVEAL SECTIONS
========================================= */

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.12,
  },
);

$$(".reveal").forEach((section) => {
  observer.observe(section);
});

/* =========================================
   ACTIVE NAV
========================================= */

const navLinks = $$(".desktop-menu a");

const sections = $$("main section[id]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id,
          );
        });
      }
    });
  },
  {
    rootMargin: "-30% 0px -60% 0px",
  },
);

sections.forEach((section) => {
  sectionObserver.observe(section);
});

/* =========================================
   GENERIC TABS
========================================= */

function setupTabs(selector, outputSelector) {
  const buttons = $$(selector + " .chip");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const output = $(outputSelector);

      output.textContent = button.dataset.t;

      output.animate(
        [
          {
            opacity: 0.3,
            transform: "translateY(5px)",
          },
          {
            opacity: 1,
            transform: "translateY(0)",
          },
        ],
        {
          duration: 300,
          easing: "ease-out",
        },
      );
    });
  });
}

setupTabs(".ipo", "#ipoText");

setupTabs("#ahli", "#ahliText");

setupTabs("#jenis", "#jenisText");

setupTabs("#poac", "#poacText");

/* =========================================
   DIKW
========================================= */

const dikData = [
  `<b>DATA</b>
    (fakta mentah):
    <code>75, 60, 90, 85, 40</code>`,

  `<b>INFORMASI</b>
    (data diolah):
    nilai rata-rata kelas = <b>70</b>;
    1 dari 5 mahasiswa di bawah 50.`,

  `<b>PENGETAHUAN</b>
    (dipahami & dipakai):
    rata-rata sudah cukup, tetapi
    1 mahasiswa butuh bimbingan,
    jadi dosen mengadakan remedial.`,
];

function showDik() {
  const output = $("#dikOut");

  output.innerHTML = dikData[Number($("#dik").value)];

  output.animate(
    [
      {
        opacity: 0.3,
        transform: "translateY(5px)",
      },
      {
        opacity: 1,
        transform: "translateY(0)",
      },
    ],
    {
      duration: 300,
    },
  );
}

$("#dik").addEventListener("input", showDik);

showDik();

/* =========================================
   FLIP CARDS
========================================= */

$$(".flip").forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("on");
  });
});

/* =========================================
   MINI DATABASE
========================================= */

const mhs = [
  ["0701001", "Aisyah Putri", "Sistem Informasi"],

  ["0701002", "Budi Santoso", "Sistem Informasi"],

  ["0702003", "Citra Lestari", "Ilmu Komputer"],

  ["0702004", "Dimas Pratama", "Ilmu Komputer"],

  ["0703005", "Eka Wulandari", "Teknologi Informasi"],

  ["0701006", "Fajar Nugroho", "Sistem Informasi"],
];

function escapeHTML(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderDB() {
  const query = $("#q").value.trim().toLowerCase();

  const rows = mhs.filter((row) => row.join(" ").toLowerCase().includes(query));

  const tbody = $("#db tbody");

  if (!rows.length) {
    tbody.innerHTML = `
            <tr>
                <td colspan="3">
                    Data tidak ditemukan
                </td>
            </tr>
            `;
  } else {
    tbody.innerHTML = rows
      .map(
        (row) =>
          `
                        <tr>
                            ${row
                              .map(
                                (cell) =>
                                  `<td>
                                            ${escapeHTML(cell)}
                                        </td>`,
                              )
                              .join("")}
                        </tr>
                        `,
      )
      .join("");
  }

  const safeQuery = escapeHTML(query);

  $("#sql").textContent = query
    ? `SELECT * FROM mahasiswa WHERE data LIKE '%${safeQuery}%';`
    : "SELECT * FROM mahasiswa;";
}

$("#q").addEventListener("input", renderDB);

renderDB();

/* =========================================
   EXPERT SYSTEM
========================================= */

const G = {
  g1: "Daun menguning",

  g2: "Bercak coklat pada daun",

  g3: "Batang membusuk",

  g4: "Bulir padi hampa",

  g5: "Daun menggulung",
};

const RULES = [
  {
    id: "R1",
    if: ["g2", "g4"],
    then: "Penyakit Blas",
  },

  {
    id: "R2",
    if: ["g1", "g5"],
    then: "Penyakit Tungro",
  },

  {
    id: "R3",
    if: ["g1", "g2"],
    then: "Hawar Daun Bakteri",
  },

  {
    id: "R4",
    if: ["g3", "g1"],
    then: "Busuk Batang",
  },
];

$("#gejala").innerHTML = Object.entries(G)

  .map(
    ([key, value]) =>
      `
                <label>

                    <input
                        type="checkbox"
                        value="${key}"
                    >

                    ${value}

                </label>
                `,
  )

  .join("");

$("#gejala").addEventListener("change", updateExpertSystem);

function updateExpertSystem() {
  const selected = $$("#gejala input:checked").map((input) => input.value);

  const matchedRules = RULES.filter((rule) =>
    rule.if.every((condition) => selected.includes(condition)),
  );

  if (!selected.length) {
    $("#hasil").textContent = "Pilih minimal satu gejala…";
  } else if (matchedRules.length) {
    $("#hasil").innerHTML =
      "Kemungkinan: " +
      matchedRules

        .map(
          (rule) =>
            `
                        <span class="ok">
                            ${rule.then}
                        </span>
                        `,
        )

        .join(", ");
  } else {
    $("#hasil").textContent =
      "Belum ada aturan yang cocok. Tambahkan gejala lain.";
  }

  $("#trace").innerHTML = RULES.map((rule) => {
    const matched = rule.if.every((condition) => selected.includes(condition));

    return `
                        <li>
                            ${rule.id}:
                            IF
                            ${rule.if.map((item) => G[item]).join(" AND ")}
                            THEN
                            ${rule.then}
                            ${matched ? "✅" : "❌"}
                        </li>
                    `;
  })

    .join("");
}

/* =========================================
   QUIZ
========================================= */

const QUESTIONS = [
  [
    "Sistem terdiri dari…",

    [
      "Satu komponen tunggal",
      "Elemen yang saling berhubungan untuk satu tujuan",
      "Data mentah saja",
    ],

    1,
  ],

  [
    "Data yang sudah diolah dan bermakna disebut…",

    ["Informasi", "Basis data", "Aturan"],

    0,
  ],

  ["Contoh DBMS adalah…", ["HTML", "MySQL", "YouTube"], 1],

  [
    "Mana yang lebih luas cakupannya?",

    ["Sistem pakar", "Sistem berbasis pengetahuan", "Sama saja"],

    1,
  ],

  [
    "Fungsi manajemen POAC adalah…",

    [
      "Program, Output, Analisis, Control",
      "Planning, Organizing, Actuating, Controlling",
      "Plan, Order, Act, Check",
    ],

    1,
  ],

  [
    "IF demam AND bintik merah THEN suspek demam berdarah adalah contoh…",

    ["Data mentah", "Sistem operasi", "Aturan produksi IF–THEN"],

    2,
  ],
];

let score = 0;

let questionIndex = 0;

function showQuestion() {
  const box = $("#quiz");

  if (questionIndex >= QUESTIONS.length) {
    const percentage = Math.round((score / QUESTIONS.length) * 100);

    box.innerHTML = `
            <div class="quiz-result">

                <span class="category">
                    RESULT
                </span>

                <h2>
                    ${score}/${QUESTIONS.length}
                </h2>

                <p>
                    Pemahaman kamu:
                    <strong>
                        ${percentage}%
                    </strong>
                </p>

                <button
                    class="chip active"
                    id="ulang"
                >
                    Coba Lagi
                </button>

            </div>
            `;

    $("#ulang").addEventListener("click", () => {
      score = 0;

      questionIndex = 0;

      showQuestion();
    });

    return;
  }

  const [question, options, correct] = QUESTIONS[questionIndex];

  box.innerHTML = `
        <p>

            <span class="category">
                QUESTION
                ${questionIndex + 1}
                /
                ${QUESTIONS.length}
            </span>

        </p>

        <h3>
            ${question}
        </h3>

        ${options
          .map(
            (option, index) =>
              `
                    <button
                        class="opt"
                        data-index="${index}"
                    >
                        ${option}
                    </button>
                    `,
          )
          .join("")}
        `;

  $$(".opt", box).forEach((button) => {
    button.addEventListener("click", () => {
      const selected = Number(button.dataset.index);

      const correctButton = $(`.opt[data-index="${correct}"]`, box);

      if (selected === correct) {
        score++;

        button.classList.add("right");
      } else {
        button.classList.add("wrong");

        correctButton.classList.add("right");
      }

      $$(".opt", box).forEach((option) => {
        option.disabled = true;
      });

      setTimeout(() => {
        questionIndex++;

        showQuestion();
      }, 900);
    });
  });
}

showQuestion();

/* =========================================
   IMAGE-LIKE PARALLAX HERO
========================================= */

window.addEventListener("mousemove", (event) => {
  const visual = $(".main-card");

  if (!visual) return;

  const x = (event.clientX / window.innerWidth - 0.5) * 8;

  const y = (event.clientY / window.innerHeight - 0.5) * 8;

  visual.style.transform = `
            perspective(1000px)
            rotateY(${x}deg)
            rotateX(${-y}deg)
            translateY(-4px)
            `;
});

window.addEventListener("mouseleave", () => {
  const visual = $(".main-card");

  if (!visual) return;

  visual.style.transform = "";
});
