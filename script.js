


function showCategory(categoryId) {

  let categories = document.querySelectorAll(".category");

  categories.forEach(cat => {
    cat.style.display = "none";
  });

  document.getElementById(categoryId).style.display = "block";
}

function openModal(title, desc, price, img) {
  document.getElementById("modal").style.display = "flex";

  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-desc").innerText = desc;
  document.getElementById("modal-price").innerText = price;
  document.getElementById("modal-img").src = img;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function orderWhatsApp() {

  let title = document.getElementById("modal-title").innerText;
  let price = document.getElementById("modal-price").innerText;

  let name = document.getElementById("customer-name").value;
  let note = document.getElementById("order-note").value;

  let phone = "96170123456";

  let message = 
`How can I help you?

Customer: ${name}
Order: ${title}
Total: ${price}
Additional Notes: ${note || "None"}

We will assist you shortly.`;

  let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}
function removeItem(index) {

  cart.splice(index, 1);

  displayCart();
}

window.onclick = function(e) {
  let modal = document.getElementById("modal");
  if (e.target === modal) {
    modal.style.display = "none";
  }
}

showCategory('waffle');


function goTo(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function openModal(title, desc, price, img) {
  document.getElementById("modal").style.display = "flex";

  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-desc").innerText = desc;
  document.getElementById("modal-price").innerText = price;
  document.getElementById("modal-img").src = img;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}


function orderWhatsApp() {

  let message = 
`Hello Vitamin D.eeb 🍓

How can I help you?`;

  let phone = "96176515674";

  let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}


window.onclick = function(e) {
  let modal = document.getElementById("modal");
  if (e.target === modal) {
    modal.style.display = "none";
  }
}