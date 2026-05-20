/**
 * ==========================================================
 * SORSOGON ECO-TOURISM SYSTEM DATA ENGINE - main.js
 * ==========================================================
 */

// 1. DYNAMIC DATA MATRIX SOURCE REPOSITORY (Array of Objects)
const destinationsData = [
  {
    id: "subic-beach",
    name: "Subic Pink Sand Beach",
    municipality: "Matnog",
    category: "Beach",
    image: "images/50.png", 
    description: "A stunning beach famous for its unique cream-colored sand with a distinct pinkish tint from crushed red corals.",
    location: "Subic Island, Matnog, Sorsogon",
    entranceFee: "₱50.00",
    operatingHours: "24/7 (Boat schedules vary)",
    bestTime: "March to May",
    activities: "Beachcombing, swimming, camping, island hopping to nearby pristine coves."
  },
  {
    id: "bulusan-lake",
    name: "Bulusan Lake & Volcano Park",
    municipality: "Bulusan",
    category: "Mountain",
    image: "images/52.png", 
    description: " souvent dubbed the 'Switzerland of the Orient', this serene crater lake sits at the foot of Mount Bulusan.",
    location: "Bulusan Volcano Natural Park, Bulusan, Sorsogon",
    entranceFee: "₱20.00",
    operatingHours: "8:00 AM - 5:00 PM",
    bestTime: "December to May",
    activities: "Kayaking, canoeing, trekking the around-the-lake eco-trail, bird watching."
  },
  {
    id: "donsol-whale-sharks",
    name: "Donsol Whale Shark Interaction",
    municipality: "Donsol",
    category: "Adventure",
    image: "images/53.png", 
    description: "The whale shark capital of the world, offering sustainable, ethical swimming interactions with wild gentle giants.",
    location: "Donsol River & Sea Waters, Donsol, Sorsogon",
    entranceFee: "₱300.00 (Registration)",
    operatingHours: "6:00 AM - 2:00 PM (Whale shark trips)",
    bestTime: "February to April (Peak season)",
    activities: "Snorkeling with whale sharks, firefly watching tours along the winding Donsol River."
  }
  // Repeat this process for the rest of your destinations (Juag Lagoon, Barcelona, etc.)!
];

// 2. INITIALIZATION EVENT RUNNERS
document.addEventListener("DOMContentLoaded", () => {
  // Only inject elements if rendering target elements exist on open viewport page
  if (document.getElementById("destinationsGrid")) {
    renderDestinations(destinationsData);
    setupSearchFilters();
  }
  
  if (document.getElementById("inquiryForm")) {
    setupFormValidation();
  }
});

// 3. RENDER GENERATIVE METHOD ENGINE
function renderDestinations(items) {
  const grid = document.getElementById("destinationsGrid");
  if (!grid) return;
  
  if (items.length === 0) {
    grid.innerHTML = `
      <div class="col-12 text-center py-5 text-muted">
        <p class="fs-5 m-0">No tourist spots match your current filter parameters.</p>
      </div>`;
    return;
  }
  
  grid.innerHTML = items.map(item => `
    <div class="col animate-fade-up">
      <div class="card h-100 border-0 shadow-sm overflow-hidden transform-hover">
        <div class="position-relative" style="height: 220px;">
          <img src="${item.image}" class="w-100 h-100 object-fit-cover" alt="${item.name}" />
          <span class="position-absolute top-0 end-0 bg-dark text-white text-uppercase fs-8 px-2 py-1 m-2 rounded opacity-75 tracking-wider fw-bold small">${item.category}</span>
        </div>
        <div class="card-body d-flex flex-column p-4">
          <span class="text-info text-uppercase tracking-wider fw-bold fs-7 mb-1 small">📍 ${item.municipality}</span>
          <h4 class="fw-bold text-earth-dark mb-2 h5">${item.name}</h4>
          <p class="text-muted small flex-grow-1">${item.description}</p>
          <hr class="text-black-50 my-3" />
          <div class="d-flex justify-content-between align-items-center mt-auto">
            <span class="small text-secondary">Fee: <strong>${item.entranceFee.split(' ')[0]}</strong></span>
            <button class="btn btn-sm btn-primary-custom px-3 py-2 text-uppercase fw-bold fs-8" onclick="triggerDetailsModal('${item.id}')">View Details</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// 4. REAL-TIME FILTER LOOPS MANAGEMENT CONTROL
function setupSearchFilters() {
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  
  function runFilterAction() {
    const query = searchInput.value.toLowerCase().trim();
    const activeCat = categoryFilter.value;
    
    const filtered = destinationsData.filter(item => {
      const matchQuery = item.name.toLowerCase().includes(query) || 
                         item.municipality.toLowerCase().includes(query);
      const matchCat = (activeCat === "All") || (item.category === activeCat);
      return matchQuery && matchCat;
    });
    
    renderDestinations(filtered);
  }
  
  searchInput.addEventListener("input", runFilterAction);
  categoryFilter.addEventListener("change", runFilterAction);
}

// 5. MODAL TRIGGER PROCESSING ENGINE
function triggerDetailsModal(id) {
  const target = destinationsData.find(d => d.id === id);
  if (!target) return;
  
  document.getElementById("modalTitle").innerText = target.name;
  document.getElementById("modalImage").src = target.image;
  document.getElementById("modalImage").alt = target.name;
  document.getElementById("modalMeta").innerText = `${target.category} | ${target.municipality}`;
  document.getElementById("modalDesc").innerText = target.description;
  document.getElementById("modalLocation").innerText = target.location;
  document.getElementById("modalFee").innerText = target.entranceFee;
  document.getElementById("modalHours").innerText = target.openingHours;
  document.getElementById("modalBestTime").innerText = target.bestTime;
  document.getElementById("modalActivities").innerText = `${target.activities} Pro-Tip: ${target.tips}`;
  
  // Activate Bootstrap Modal Instance API
  const myModal = new bootstrap.Modal(document.getElementById('detailModal'));
  myModal.show();
}

// 6. GLOBAL LIGHTBOX RUNNER VIEW ENGINE
function openLightbox(src, caption) {
  document.getElementById("lightboxTargetImage").src = src;
  document.getElementById("lightboxCaption").innerText = caption;
  const lbModal = new bootstrap.Modal(document.getElementById('lightboxModal'));
  lbModal.show();
}

// 7. SECURE INPUT FORM VALIDATOR REGEX ENGINE
function setupFormValidation() {
  const form = document.getElementById("inquiryForm");
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isFormValid = true;
    
    const name = document.getElementById("formFullName");
    const email = document.getElementById("formEmail");
    const contact = document.getElementById("formContact");
    const dest = document.getElementById("formDestination");
    const date = document.getElementById("formTravelDate");
    const visitors = document.getElementById("formVisitors");
    const msg = document.getElementById("formMessage");
    
    // Reset prior validation styling classes
    form.classList.remove("was-validated");
    [name, email, contact, dest, date, visitors, msg].forEach(el => el.classList.remove("is-invalid"));
    
    // Logic Rule Validations:
    if (!name.value.trim()) { name.classList.add("is-invalid"); isFormValid = false; }
    
    // Basic regex validation pattern check for electronic mail addresses
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) { email.classList.add("is-invalid"); isFormValid = false; }
    
    // Numbers-only regex constraint check verification logic loop
    const numberRegex = /^[0-9]+$/;
    if (!numberRegex.test(contact.value.trim())) { contact.classList.add("is-invalid"); isFormValid = false; }
    
    if (!dest.value) { dest.classList.add("is-invalid"); isFormValid = false; }
    if (!date.value) { date.classList.add("is-invalid"); isFormValid = false; }
    if (parseInt(visitors.value) < 1 || isNaN(visitors.value)) { visitors.classList.add("is-invalid"); isFormValid = false; }
    if (!msg.value.trim()) { msg.classList.add("is-invalid"); isFormValid = false; }
    
    if (isFormValid) {
      alert(`🎉 Thank you, ${name.value}! Your travel request regarding ${dest.value} has been validated and sent to the Sorsogon Operations Command Center desk.`);
      form.reset();
    } else {
      form.classList.add("was-validated");
    }
  });
}