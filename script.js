// ===== Course data =====
const COURSES = [
  { title: "Web Development", cat: "dev", icon: "bi-code-slash", color: "primary", weeks: 12, fee: 25000, desc: "HTML, CSS, JavaScript and Bootstrap: build responsive websites." },
  { title: "JavaScript Essentials", cat: "dev", icon: "bi-filetype-js", color: "info", weeks: 8, fee: 22000, desc: "DOM, events, forms and APIs: make websites interactive." },
  { title: "Tailwind CSS", cat: "dev", icon: "bi-wind", color: "success", weeks: 6, fee: 18000, desc: "Build modern, responsive layouts fast with utility classes." },
  { title: "Graphic Design (Canva)", cat: "design", icon: "bi-palette", color: "danger", weeks: 6, fee: 15000, desc: "Social media posts, logos and brand kits." },
  { title: "UI/UX Basics", cat: "design", icon: "bi-phone", color: "warning", weeks: 8, fee: 20000, desc: "Wireframes, prototypes and user research." },
  { title: "Digital Marketing", cat: "marketing", icon: "bi-megaphone", color: "secondary", weeks: 8, fee: 18000, desc: "Meta ads, SEO and content strategy." },
];

const grid = document.getElementById("courseGrid");
const money = n => "Rs. " + n.toLocaleString("en-PK");

function renderCourses(filter = "all") {
  const list = filter === "all" ? COURSES : COURSES.filter(c => c.cat === filter);
  grid.innerHTML = list.map(c => `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 border-0 shadow-sm course-card">
        <div class="card-body p-4">
          <div class="icon rounded-3 d-flex align-items-center justify-content-center bg-${c.color} bg-opacity-10 text-${c.color} mb-3"><i class="bi ${c.icon}"></i></div>
          <h5 class="card-title fw-bold">${c.title}</h5>
          <p class="card-text text-muted">${c.desc}</p>
          <div class="d-flex justify-content-between small text-muted"><span><i class="bi bi-clock"></i> ${c.weeks} weeks</span><span class="fw-semibold text-dark">${money(c.fee)}</span></div>
        </div>
        <div class="card-footer bg-transparent border-0 px-4 pb-4">
          <button class="btn btn-outline-primary w-100" data-enroll="${c.title}">Enroll</button>
        </div>
      </div>
    </div>`).join("");
}
renderCourses();

// Filter pills
document.getElementById("courseFilter").addEventListener("click", e => {
  const btn = e.target.closest("[data-filter]");
  if (!btn) return;
  document.querySelectorAll("#courseFilter .nav-link").forEach(l => l.classList.toggle("active", l === btn));
  renderCourses(btn.dataset.filter);
});

// ===== Enroll modal =====
const courseSelect = document.getElementById("enCourse");
courseSelect.innerHTML += COURSES.map(c => `<option>${c.title}</option>`).join("");
const enrollModal = new bootstrap.Modal("#enrollModal");

// "Enroll" on a card opens the modal with that course selected
grid.addEventListener("click", e => {
  const btn = e.target.closest("[data-enroll]");
  if (!btn) return;
  courseSelect.value = btn.dataset.enroll;
  enrollModal.show();
});

// ===== Toast helper =====
const toast = new bootstrap.Toast("#toast");
function showToast(text) {
  document.getElementById("toastText").textContent = text;
  toast.show();
}

// ===== Bootstrap form validation =====
function handleForm(form, onSuccess) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }
    onSuccess();
    form.reset();
    form.classList.remove("was-validated");
  });
}

handleForm(document.getElementById("enrollForm"), () => {
  const course = courseSelect.value;
  const mode = document.querySelector("input[name=mode]:checked").value;
  enrollModal.hide();
  showToast(`Thanks! Your request for ${course} (${mode}) was received.`);
});

handleForm(document.getElementById("contactForm"), () => showToast("Message sent! We'll reply within 24 hours."));

// Close mobile menu after clicking a link
document.querySelectorAll("#navMenu .nav-link").forEach(link =>
  link.addEventListener("click", () => bootstrap.Collapse.getInstance("#navMenu")?.hide())
);

document.getElementById("year").textContent = new Date().getFullYear();
