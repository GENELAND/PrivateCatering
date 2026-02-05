
const contactPopup = document.getElementById("contactPopup");
const closePopup = document.getElementById("closePopup");
const contactBtn = document.getElementById("contactBtn");
const contactBtnFooter = document.getElementById("contactBtnFooter");

if (contactPopup && closePopup) {

  if (contactBtn) {
    contactBtn.addEventListener("click", (e) => {
      e.preventDefault();
      contactPopup.style.display = "flex";
    });
  }

  if (contactBtnFooter) {
    contactBtnFooter.addEventListener("click", (e) => {
      e.preventDefault();
      contactPopup.style.display = "flex";
    });
  }

  closePopup.addEventListener("click", () => {
    contactPopup.style.display = "none";
  });

  contactPopup.addEventListener("click", (e) => {
    if (e.target === contactPopup) {
      contactPopup.style.display = "none";
    }
  });
}

function openWhatsApp() {
  window.open(
    "https://wa.me/6281383483871?text=Halo%20saya%20ingin%20pesan%20catering",
    "_blank"
  );
}
