// ========================================================
// SPICE HERITAGE — Main Application Script
// ========================================================

// ===== MENU DATA (local images) =====
const menuData = {
  starters: [
    { id: 1, name: "Tandoori Paneer Tikka", price: "₹320", img: "images/paneer-tikka.png", desc: "Marinated cottage cheese cubes grilled to perfection in our clay tandoor, served with mint chutney and pickled onions.", tags: ["Gluten-Free"], chef: false },
    { id: 2, name: "Mutton Seekh Kebab", price: "₹420", img: "images/seekh-kebab.png", desc: "Hand-minced mutton blended with aromatic spices, slow-roasted on charcoal skewers. A Sambhajinagar signature.", tags: ["Spicy"], chef: true },
    { id: 3, name: "Beetroot & Walnut Shammi", price: "₹280", img: "images/beetroot-shammi.png", desc: "Crispy beetroot patties studded with crunchy walnuts, served with tamarind reduction and microgreens.", tags: ["Vegan", "Gluten-Free"], chef: false },
    { id: 4, name: "Chicken Malai Boti", price: "₹380", img: "images/chicken-malai.png", desc: "Cream-marinated chicken thigh pieces, chargrilled with a hint of cardamom and white pepper.", tags: [], chef: false },
    { id: 5, name: "Crispy Lotus Stem Chaat", price: "₹260", img: "images/lotus-chaat.png", desc: "Thinly sliced lotus stems fried golden, tossed with tangy chutneys, pomegranate, and sev.", tags: ["Vegan"], chef: true },
    { id: 6, name: "Prawn Koliwada", price: "₹480", img: "images/prawn-koliwada.png", desc: "Mumbai-style batter-fried prawns with a fiery red masala crust, served with lemon wedges.", tags: ["Spicy", "Gluten-Free"], chef: false }
  ],
  mains: [
    { id: 7, name: "Dum Biryani Hyderabadi", price: "₹520", img: "images/dum-biryani.png", desc: "Slow-cooked basmati rice layered with aromatic mutton, sealed with dough and finished with saffron and kewra.", tags: ["Spicy"], chef: true },
    { id: 8, name: "Paneer Lababdar", price: "₹360", img: "images/paneer-lababdar.png", desc: "Silky tomato-cashew gravy with fresh paneer cubes, finished with a swirl of cream and kasuri methi.", tags: ["Gluten-Free"], chef: false },
    { id: 9, name: "Raan-E-Sikandari", price: "₹1200", img: "images/raan-lamb.png", desc: "Whole leg of lamb marinated for 48 hours in royal spices, slow-roasted until fork-tender. Serves 2-3.", tags: ["Spicy"], chef: true },
    { id: 10, name: "Dal Makhani Heritage", price: "₹320", img: "images/dal-makhani.png", desc: "Black lentils simmered overnight on slow flame with butter and cream. Our signature recipe since 1998.", tags: ["Gluten-Free"], chef: true },
    { id: 11, name: "Mushroom & Truffle Korma", price: "₹440", img: "images/mushroom-korma.png", desc: "Wild mushrooms in a velvety cashew-saffron korma with a hint of truffle oil. A modern Mughlai classic.", tags: ["Vegan"], chef: false },
    { id: 12, name: "Butter Chicken Classic", price: "₹420", img: "images/butter-chicken.png", desc: "Tandoor-smoked chicken simmered in our iconic tomato-butter sauce with a touch of honey and fenugreek.", tags: [], chef: false }
  ],
  desserts: [
    { id: 13, name: "Gulab Jamun Brûlée", price: "₹280", img: "images/gulab-jamun.png", desc: "A fusion twist — classic gulab jamun served warm with torched caramelized sugar crust and rabri.", tags: ["Gluten-Free"], chef: true },
    { id: 14, name: "Mango Phirni Tart", price: "₹260", img: "images/mango-phirni.png", desc: "Creamy ground rice pudding infused with Alphonso mango pulp, in a crisp cardamom shortcrust shell.", tags: [], chef: false },
    { id: 15, name: "Dark Chocolate Shrikhand", price: "₹300", img: "images/chocolate-shrikhand.png", desc: "Velvety hung-curd shrikhand swirled with 70% Belgian dark chocolate and topped with pistachios.", tags: ["Gluten-Free"], chef: true },
    { id: 16, name: "Coconut Panna Cotta", price: "₹240", img: "images/coconut-pannacotta.png", desc: "Silky coconut milk panna cotta with jaggery caramel and toasted coconut flakes.", tags: ["Vegan", "Gluten-Free"], chef: false }
  ],
  beverages: [
    { id: 17, name: "Masala Chai Latte", price: "₹180", img: "images/chocolate-shrikhand.png", desc: "Our signature Assam tea blend with hand-ground spices, steamed milk, and a dusting of cinnamon.", tags: ["Gluten-Free"], chef: false },
    { id: 18, name: "Rose & Cardamom Lassi", price: "₹200", img: "images/coconut-pannacotta.png", desc: "Thick churned yogurt with Kannauj rose water, green cardamom, and a crown of crushed pistachios.", tags: ["Gluten-Free"], chef: true },
    { id: 19, name: "Cold Brew Kokum Cooler", price: "₹220", img: "images/mango-phirni.png", desc: "Cold-brewed kokum infused with black salt, mint, and sparkling water. Refreshingly tangy.", tags: ["Vegan", "Gluten-Free"], chef: false },
    { id: 20, name: "Saffron Almond Shake", price: "₹260", img: "images/gulab-jamun.png", desc: "Chilled almond milk blended with soaked almonds, Kashmiri saffron strands, and a touch of honey.", tags: ["Gluten-Free"], chef: false }
  ]
};

// ===== REVIEWS DATA =====
const reviewsData = [
  { name: "Priya Deshmukh", stars: 5, text: "The Dum Biryani is hands down the best in Sambhajinagar! The ambiance is perfect for a family dinner. We've celebrated every anniversary here.", source: "Google Reviews" },
  { name: "Rahul Kulkarni", stars: 5, text: "Booked a table via WhatsApp — so easy! The Raan-E-Sikandari was mind-blowing. Worth every rupee. Staff treats you like royalty.", source: "Zomato" },
  { name: "Anjali Mehta", stars: 4, text: "Beautiful interiors and the menu has amazing vegan options. The Lotus Stem Chaat is a must-try! My new favourite weekend spot.", source: "Google Reviews" },
  { name: "Dr. Sanjay Patil", stars: 5, text: "We hosted a corporate dinner for 20 guests. Flawless service, stunning presentation, and the Dark Chocolate Shrikhand was the highlight.", source: "TripAdvisor" },
  { name: "Fatima Sheikh", stars: 5, text: "As someone who grew up in Aurangabad, this place captures the authentic Mughlai flavors perfectly. The Butter Chicken is heavenly!", source: "Google Reviews" },
  { name: "Vikram Joshi", stars: 4, text: "Great cocktail menu and the live music on weekends is a nice touch. The Paneer Lababdar is creamy perfection. Highly recommend!", source: "Zomato" },
  { name: "Sneha Raut", stars: 5, text: "The AI chatbot booking was so convenient. Got instant confirmation and even dietary accommodation for my gluten intolerance. Truly modern dining!", source: "Instagram" }
];

// ===== FULLY BOOKED TIMES (simulated) =====
const fullyBookedSlots = {
  "2026-04-07": ["19:30", "20:00"],
  "2026-04-08": ["20:00", "20:30", "21:00"],
  "2026-04-09": ["19:00", "19:30"],
  "2026-04-10": ["20:30"],
  "2026-04-11": ["19:30", "20:00", "20:30"],
  "2026-04-12": ["19:00", "19:30", "20:00", "20:30", "21:00"]
};

// ========================================================
// INITIALIZATION
// ========================================================
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initMobileMenu();
  initMenuTabs();
  renderMenu("starters");
  initModal();
  initBookingForm();
  initReviews();
  initChatbot();
  initScrollReveal();
  setMinDate();
});

// ===== NAVBAR SCROLL EFFECT =====
function initNavbar() {
  const nav = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  btn.addEventListener("click", () => menu.classList.toggle("hidden"));
  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => menu.classList.add("hidden"));
  });
}

// ===== MENU TABS =====
function initMenuTabs() {
  document.querySelectorAll(".menu-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".menu-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderMenu(tab.dataset.category);
    });
  });
}

// ===== RENDER MENU GRID =====
function renderMenu(category) {
  const grid = document.getElementById("menu-grid");
  const items = menuData[category] || [];
  grid.innerHTML = items.map(item => {
    const tagsHTML = item.tags.map(t => {
      const cls = t.toLowerCase().replace(/[- ]/g, "-");
      return `<span class="diet-tag ${cls}">${t}</span>`;
    }).join("");
    const chefBadge = item.chef ? `<span class="diet-tag chef-special">⭐ Chef's Special</span>` : "";
    return `
      <div class="menu-card" data-id="${item.id}" data-category="${category}">
        <div class="overflow-hidden">
          <img src="${item.img}" alt="${item.name}" loading="lazy"
               onerror="this.style.background='linear-gradient(135deg,#3D2B1F,#2D2D2D)';this.style.display='block';">
        </div>
        <div class="menu-card-body">
          <div class="flex items-start justify-between gap-2">
            <h3 class="menu-card-title">${item.name}</h3>
            <span class="menu-card-price">${item.price}</span>
          </div>
          <div class="flex flex-wrap gap-1.5 mt-2">${tagsHTML}${chefBadge}</div>
          <p class="menu-card-desc">${item.desc}</p>
        </div>
      </div>`;
  }).join("");

  // Attach click handlers for modal
  grid.querySelectorAll(".menu-card").forEach(card => {
    card.addEventListener("click", () => {
      const id = parseInt(card.dataset.id);
      const cat = card.dataset.category;
      const item = menuData[cat].find(i => i.id === id);
      if (item) openModal(item);
    });
  });
}

// ===== MENU ITEM MODAL =====
function initModal() {
  document.getElementById("menu-modal-overlay").addEventListener("click", closeModal);
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
}

function openModal(item) {
  const modal = document.getElementById("menu-modal");
  document.getElementById("modal-img").src = item.img;
  document.getElementById("modal-img").alt = item.name;
  document.getElementById("modal-title").textContent = item.name;
  document.getElementById("modal-price").textContent = item.price;
  document.getElementById("modal-desc").textContent = item.desc;

  const tagsContainer = document.getElementById("modal-tags");
  tagsContainer.innerHTML = item.tags.map(t => {
    const cls = t.toLowerCase().replace(/[- ]/g, "-");
    return `<span class="diet-tag ${cls}">${t}</span>`;
  }).join("") + (item.chef ? `<span class="diet-tag chef-special">⭐ Chef's Special</span>` : "");

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  /* META PIXEL: fbq('track', 'ViewContent', {content_name: item.name}); */
  /* GA4: gtag('event', 'view_item', {item_name: item.name, price: item.price}); */
}

function closeModal() {
  const modal = document.getElementById("menu-modal");
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

// ===== BOOKING FORM =====
function setMinDate() {
  const dateInput = document.getElementById("guest-date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);
  dateInput.value = today;
}

function initBookingForm() {
  let guestCount = 2;
  const countEl = document.getElementById("guest-count");
  const decBtn = document.getElementById("guests-dec");
  const incBtn = document.getElementById("guests-inc");

  decBtn.addEventListener("click", () => {
    if (guestCount > 1) { guestCount--; countEl.textContent = guestCount; }
  });
  incBtn.addEventListener("click", () => {
    if (guestCount < 20) { guestCount++; countEl.textContent = guestCount; }
  });

  // AI Suggestion logic
  const dateInput = document.getElementById("guest-date");
  const timeSelect = document.getElementById("guest-time");
  const aiBox = document.getElementById("ai-suggestion");
  const aiText = document.getElementById("ai-suggestion-text");
  const aiAccept = document.getElementById("ai-accept");
  const aiDecline = document.getElementById("ai-decline");

  function checkAvailability() {
    const date = dateInput.value;
    const time = timeSelect.value;
    if (!date || !time) { aiBox.classList.add("hidden"); return; }

    const bookedTimes = fullyBookedSlots[date] || [];
    if (bookedTimes.includes(time)) {
      // Find nearest available time
      const allTimes = Array.from(timeSelect.options).map(o => o.value).filter(v => v && !bookedTimes.includes(v));
      const nearest = findNearestTime(time, allTimes);
      const readableTime = formatTime(nearest);
      aiText.textContent = `Sorry, ${formatTime(time)} is fully booked on ${formatDate(date)}. Our AI suggests ${readableTime} — would you like that instead?`;
      aiBox.classList.remove("hidden");

      aiAccept.onclick = () => {
        timeSelect.value = nearest;
        aiBox.classList.add("hidden");
      };
      aiDecline.onclick = () => aiBox.classList.add("hidden");
    } else {
      aiBox.classList.add("hidden");
    }
  }

  dateInput.addEventListener("change", checkAvailability);
  timeSelect.addEventListener("change", checkAvailability);

  // Form submission
  const form = document.getElementById("booking-form");
  const successEl = document.getElementById("booking-success");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.style.display = "none";
    successEl.classList.remove("hidden");
    /* META PIXEL: fbq('track', 'Schedule'); */
    /* GA4: gtag('event', 'booking_confirmed', { date: dateInput.value, time: timeSelect.value, guests: guestCount }); */
  });

  document.getElementById("booking-reset").addEventListener("click", () => {
    form.reset();
    form.style.display = "block";
    successEl.classList.add("hidden");
    guestCount = 2;
    countEl.textContent = 2;
    setMinDate();
  });
}

function findNearestTime(target, available) {
  if (!available.length) return "19:00";
  const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const tgtMin = toMin(target);
  available.sort((a, b) => Math.abs(toMin(a) - tgtMin) - Math.abs(toMin(b) - tgtMin));
  return available[0];
}

function formatTime(t) {
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hr = h % 12 || 12;
  return `${hr}:${m.toString().padStart(2, "0")} ${ampm}`;
}

function formatDate(d) {
  const date = new Date(d + "T00:00:00");
  return date.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" });
}

// ===== REVIEWS CAROUSEL =====
function initReviews() {
  const track = document.getElementById("reviews-track");
  track.innerHTML = reviewsData.map(r => `
    <div class="review-card">
      <div class="review-stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
      <p class="review-text">"${r.text}"</p>
      <p class="review-author">${r.name}</p>
      <p class="review-source">${r.source}</p>
    </div>
  `).join("");

  let pos = 0;
  const cardWidth = 340;
  const gap = 24;
  const step = cardWidth + gap;
  const maxScroll = (reviewsData.length * step) - track.parentElement.offsetWidth;

  document.getElementById("rev-prev").addEventListener("click", () => {
    pos = Math.max(0, pos - step);
    track.style.transform = `translateX(-${pos}px)`;
  });
  document.getElementById("rev-next").addEventListener("click", () => {
    pos = Math.min(maxScroll, pos + step);
    track.style.transform = `translateX(-${pos}px)`;
  });

  // Auto-scroll
  let autoInterval = setInterval(() => {
    pos += step;
    if (pos > maxScroll) pos = 0;
    track.style.transform = `translateX(-${pos}px)`;
  }, 4000);

  track.parentElement.addEventListener("mouseenter", () => clearInterval(autoInterval));
  track.parentElement.addEventListener("mouseleave", () => {
    autoInterval = setInterval(() => {
      pos += step;
      if (pos > maxScroll) pos = 0;
      track.style.transform = `translateX(-${pos}px)`;
    }, 4000);
  });
}

// ===== CHATBOT WIDGET =====
function initChatbot() {
  const toggle = document.getElementById("chat-toggle");
  const window_ = document.getElementById("chat-window");
  const closeBtn = document.getElementById("chat-close");
  const input = document.getElementById("chat-input");
  const sendBtn = document.getElementById("chat-send");
  const messages = document.getElementById("chat-messages");
  const iconOpen = document.getElementById("chat-icon-open");
  const iconClose = document.getElementById("chat-icon-close");
  let isOpen = false;
  let greeted = false;

  function toggleChat() {
    isOpen = !isOpen;
    if (isOpen) {
      window_.classList.remove("hidden");
      setTimeout(() => window_.classList.add("active"), 10);
      iconOpen.classList.add("hidden");
      iconClose.classList.remove("hidden");
      toggle.classList.remove("chatbot-pulse");
      if (!greeted) {
        greeted = true;
        setTimeout(() => addBotMessage("Namaste! 🙏 Welcome to Spice Heritage. I can help you book a table, explore our menu, or answer questions. What would you like to do?"), 500);
      }
      input.focus();
    } else {
      window_.classList.remove("active");
      setTimeout(() => window_.classList.add("hidden"), 300);
      iconOpen.classList.remove("hidden");
      iconClose.classList.add("hidden");
      toggle.classList.add("chatbot-pulse");
    }
  }

  toggle.addEventListener("click", toggleChat);
  closeBtn.addEventListener("click", toggleChat);

  function addBotMessage(text) {
    // Show typing indicator first
    const typingEl = document.createElement("div");
    typingEl.className = "chat-bubble bot";
    typingEl.innerHTML = `<div class="typing-dots"><span></span><span></span><span></span></div>`;
    messages.appendChild(typingEl);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
      typingEl.innerHTML = text;
      messages.scrollTop = messages.scrollHeight;
    }, 800 + Math.random() * 600);
  }

  function addUserMessage(text) {
    const el = document.createElement("div");
    el.className = "chat-bubble user";
    el.textContent = text;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  }

  function getBotResponse(msg) {
    const lower = msg.toLowerCase();
    if (lower.includes("book") || lower.includes("table") || lower.includes("reserv")) {
      return `I'd love to help you book a table! 🍽️ For the quickest experience, <a href="#booking" class="underline text-green-300" onclick="document.getElementById('chat-toggle').click()">use our booking form</a> or continue chatting here. How many guests and what date works for you?`;
    }
    if (lower.includes("menu") || lower.includes("food") || lower.includes("dish")) {
      return `Our menu features authentic Maharashtrian & Mughlai dishes! 🔥 Try our signature <strong>Dum Biryani</strong> or the <strong>Raan-E-Sikandari</strong>. <a href="#menu" class="underline text-green-300" onclick="document.getElementById('chat-toggle').click()">Browse the full menu here</a>!`;
    }
    if (lower.includes("vegan") || lower.includes("vegetarian") || lower.includes("veg")) {
      return "We have amazing vegetarian & vegan options! 🌱 Try our Beetroot Walnut Shammi, Mushroom Truffle Korma, or Coconut Panna Cotta. All clearly tagged on our menu!";
    }
    if (lower.includes("time") || lower.includes("hour") || lower.includes("open")) {
      return "We're open 7 days a week! 🕐<br><strong>Lunch:</strong> 12:00 PM – 3:00 PM<br><strong>Dinner:</strong> 7:00 PM – 11:00 PM";
    }
    if (lower.includes("location") || lower.includes("address") || lower.includes("where")) {
      return "We're located near Bibi Ka Maqbara, Chhatrapati Sambhajinagar 📍 Easy parking available. We'll send you a Google Maps pin on WhatsApp!";
    }
    if (lower.includes("price") || lower.includes("cost") || lower.includes("expensive")) {
      return "Our menu ranges from ₹180 to ₹1200. Average meal for two is around ₹800-1200. Great value for the quality! 💰";
    }
    if (lower.includes("hi") || lower.includes("hello") || lower.includes("hey")) {
      return "Hello! 😊 How can I help you today? I can assist with table bookings, menu info, or any questions about Spice Heritage!";
    }
    // Default — redirect to WhatsApp
    return `Great question! For detailed assistance, let me connect you with our team on WhatsApp for instant support. 📱<br><br><a href="https://wa.me/919XXXXXXXXX?text=${encodeURIComponent(msg)}" target="_blank" class="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-xs font-semibold transition-all">💬 Continue on WhatsApp</a>`;
  }

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    addUserMessage(text);
    input.value = "";
    addBotMessage(getBotResponse(text));
    /* META PIXEL: fbq('trackCustom', 'ChatMessage', {message: text}); */
    /* GA4: gtag('event', 'chat_message', {message_text: text}); */
  }

  sendBtn.addEventListener("click", handleSend);
  input.addEventListener("keydown", e => { if (e.key === "Enter") handleSend(); });
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const sections = document.querySelectorAll("#menu, #booking, #reviews");
  sections.forEach(s => s.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(s => observer.observe(s));
}
