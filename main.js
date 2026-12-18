// Mobile Navigation
const burgerBtn = document.getElementById("burgerBtn");
const navLinks = document.getElementById("navLinks");

burgerBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Menu Category Filter
const tabs = document.querySelectorAll(".tab");
const dishCards = document.querySelectorAll(".dish-card");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const filter = tab.getAttribute("data-filter");
    dishCards.forEach((card) => {
      if (filter === "all" || card.getAttribute("data-type") === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Add Dish to Order Box (Appends multiple dishes cleanly)
const addBtns = document.querySelectorAll(".add-btn");
const selectedDishes = document.getElementById("selectedDishes");

addBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const dish = btn.getAttribute("data-dish");
    const current = selectedDishes.value.trim();

    if (!current) {
      selectedDishes.value = `1x ${dish}`;
    } else {
      selectedDishes.value = `${current}, 1x ${dish}`;
    }

    btn.innerHTML = `<i class="fa-solid fa-check"></i> Added to Order`;
    setTimeout(() => {
      btn.innerHTML = `<i class="fa-solid fa-plus"></i> Add to WhatsApp Order`;
    }, 1200);

    document.getElementById("reserve").scrollIntoView({ behavior: "smooth" });
  });
});

// WhatsApp Direct Checkout
const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("userName").value.trim();
  const type = document.getElementById("serviceType").value;
  const dishes = selectedDishes.value.trim();
  const note = document.getElementById("userNote").value.trim();

  const phone = "923117180007";
  const text = `Assalam-o-Alaikum Food Studio!%0A*Name:* ${name}%0A*Service:* ${type}%0A*Order:* ${dishes}%0A*Location/Time:* ${note}`;

  window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
});