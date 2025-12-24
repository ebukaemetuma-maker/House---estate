gsap.registerPlugin(ScrollTrigger);

  // Hero animation
  gsap.to(".hero-text", {
    opacity: 1,
    y: -20,
    duration: 1,
    ease: "power3.out"
  });

  gsap.to(".hero-image", {
    opacity: 1,
    x: -20,
    duration: 1,
    delay: 0.3,
    ease: "power3.out"
  });

  // Cards animation
  gsap.from(".estate-card", {
    scrollTrigger: {
      trigger: ".estate-card",
      start: "top 80%",
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out"
  });

  // Contact form → Backend API + WhatsApp
  document.getElementById("contactForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    try {
      // Submit to backend
      const response = await fetch(`${API_BASE}/api/inquiries/whatsapp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          phone,
          message
        })
      });

      const data = await response.json();

      if (data.success) {
        // Redirect to WhatsApp
        window.open(data.whatsappUrl, "_blank");
        // Clear form
        e.target.reset();
        alert('Inquiry submitted successfully! Redirecting to WhatsApp...');
      } else {
        alert('Error submitting inquiry. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error submitting inquiry. Please try again.');
    }
  });
const properties = []; // Will be populated from API
const grid = document.getElementById("propertyGrid");
const typeFilter = document.getElementById("typeFilter");
const priceFilter = document.getElementById("priceFilter");

// API base URL
const API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';

async function fetchProperties() {
  try {
    const response = await fetch(`${API_BASE}/api/properties`);
    const data = await response.json();
    if (data.success) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error('Error fetching properties:', error);
    return [];
  }
}

function renderProperties() {
  grid.innerHTML = '<div class="text-center py-8">Loading properties...</div>';

  const filtered = properties.filter(p => {
    const typeMatch = typeFilter.value === "all" || p.type === typeFilter.value;

    let priceMatch = true;
    if (priceFilter.value === "low") priceMatch = p.price < 30000000;
    if (priceFilter.value === "mid") priceMatch = p.price >= 30000000 && p.price <= 60000000;
    if (priceFilter.value === "high") priceMatch = p.price > 60000000;

    return typeMatch && priceMatch;
  });

  grid.innerHTML = filtered.map(p => `
    <div class="border rounded-xl p-6 shadow estate-card">
      <h3 class="text-xl font-semibold">${p.name}</h3>
      <p class="text-gray-600 mt-2">₦${p.price.toLocaleString()}</p>
      <p class="text-gray-500 mt-1">${p.description}</p>
      ${p.bedrooms ? `<p class="text-sm text-gray-500 mt-1">${p.bedrooms} bedroom${p.bedrooms > 1 ? 's' : ''}</p>` : ''}
    </div>
  `).join('');

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="text-center py-8 text-gray-500">No properties found matching your criteria.</div>';
  }
}

async function loadProperties() {
  properties.length = 0; // Clear existing properties
  const fetchedProperties = await fetchProperties();
  properties.push(...fetchedProperties);
  renderProperties();
}

// Load properties on page load
document.addEventListener('DOMContentLoaded', loadProperties);

// Filter event listeners
typeFilter.addEventListener("change", renderProperties);
priceFilter.addEventListener("change", renderProperties);

document.getElementById("emailForm").addEventListener("submit", async function(e){
  e.preventDefault();

  const formData = {
    name: this.name.value,
    email: this.email.value,
    message: this.message.value
  };

  try {
    const response = await fetch(`${API_BASE}/api/inquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (data.success) {
      alert("Message sent successfully!");
      this.reset();
    } else {
      alert("Error sending message. Please try again.");
    }
  } catch (error) {
    console.error('Error:', error);
    alert("Error sending message. Please try again.");
  }
});
const elements = document.querySelectorAll('.floating');
  elements.forEach((el, index) => {
    let y = 0;
    setInterval(() => {
      y = y === 0 ? 20 : 0;
      el.style.transform = `translateY(${y}px)`;
      el.style.transition = 'transform 6s ease-in-out';
    }, 6000 + index * 1000);
  });

