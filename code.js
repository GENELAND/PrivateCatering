const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSMjSGrC637ykH2S9nzb_56n3epPz9o0zBiirJDONKYRcaE2NJHKVze0c7kW8D5G-GLU-iBLsCLLJnF/pub?output=csv";

fetch(sheetURL)
  .then(res => res.text())
  .then(csv => {
    const rows = csv.split('\n').slice(1);

    const container = document.getElementById('products');

    rows.forEach((row, index) => {
      const [name, price, image, desc] = row.split(',');

      if (!name) return;

      const div = document.createElement('div');
      div.className = 'menu-row' + (index % 2 ? ' reverse' : '');

      div.innerHTML = `
        <div class="menu-image">
          <img src="${image}" alt="${name}">
        </div>

        <div class="menu-info">
          <h3>${name}</h3>
          <p class="menu-desc">${desc}</p>
        </div>

        <div class="menu-price">Rp ${price}</div>
      `;

      container.appendChild(div);
    });
  })
  .catch(err => console.error(err));


const expGalleryURL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSMjSGrC637ykH2S9nzb_56n3epPz9o0zBiirJDONKYRcaE2NJHKVze0c7kW8D5G-GLU-iBLsCLLJnF/pub?gid=289597492&single=true&output=csv";

let currentIndex = 0;
let images = [];
let autoSlideInterval;

fetch(expGalleryURL)
  .then(res => res.text())
  .then(csv => {
    const rows = csv.split('\n').slice(1);
    const track = document.getElementById('expTrack');

    rows.forEach(row => {
      const image = row.trim();
      if (!image) return;

      images.push(image);

      const img = document.createElement('img');
      img.src = image;
      track.appendChild(img);
    });

    updateSlide();
    startAutoSlide();
  });

function updateSlide() {
  const track = document.getElementById('expTrack');
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

document.getElementById('nextBtn').onclick = () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateSlide();
  resetAutoSlide();
};

document.getElementById('prevBtn').onclick = () => {
  currentIndex =
    (currentIndex - 1 + images.length) % images.length;
  updateSlide();
  resetAutoSlide();
};

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    updateSlide();
  }, 5000); // 5 detik
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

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
