gsap.registerPlugin(ScrollTrigger);

// Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('active'));

// Logo Scroll Animation
gsap.to("#logo", {
    scrollTrigger: { trigger: ".hero", start: "top top", end: "20% top", scrub: 1 },
    top: "35px", 
    fontSize: window.innerWidth <= 900 ? "20px" : "24px", 
    letterSpacing: "4px", 
    ease: "power1.inOut"
});

// Counter
function initCounter() {
    const data = [{ id: "#count-events", target: 500, s: "+" }, { id: "#count-eco", target: 100, s: "%" }];
    data.forEach(item => {
        const el = document.querySelector(item.id);
        gsap.to(el, { textContent: item.target, duration: 2.5, scrollTrigger: { trigger: el, start: "top 90%" },
            onUpdate: function() { el.innerHTML = Math.ceil(this.targets()[0].textContent) + item.s; }
        });
    });
}

// Product Logic
const db = {
    template: {
        categories: ["Semua", "Basic", "Premium", "Luxury"],
        items: [
            { name: "Minimalist White", cat: "Basic", priceNow: "Rp 89.000", priceOld: "Rp 149.000", img: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&w=500&q=80", demo: "#" },
            { name: "Royal Gold Invitation", cat: "Luxury", priceNow: "Rp 199.000", priceOld: "Rp 299.000", img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=500&q=80", demo: "#" },
            { name: "Rustic Floral", cat: "Premium", priceNow: "Rp 129.000", priceOld: "Rp 199.000", img: "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&w=500&q=80", demo: "#" }
        ]
    },
    custom: { categories: [], items: [{ name: "Exclusive Custom Design", cat: "One of a Kind", priceNow: "Rp 499.000", priceOld: "Rp 850.000", img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80" }] },
    guestbook: { categories: [], items: [{ name: "Smart QR Guestbook Pro", cat: "Ultimate System", priceNow: "Rp 199.000", priceOld: "Rp 450.000", img: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=800&q=80" }] }
};

let currentProduct = 'template';
let currentFilter = 'Semua';

function renderCategories() {
    const bar = document.getElementById('categoryBar');
    const cats = db[currentProduct].categories;
    bar.style.display = cats.length > 0 ? 'flex' : 'none';
    bar.innerHTML = cats.map(c => `<div class="cat-item ${c === currentFilter ? 'active' : ''}" onclick="setFilter('${c}')">${c}</div>`).join('');
}

function renderProducts() {
    const grid = document.getElementById('catalogGrid');
    const items = db[currentProduct].items.filter(i => currentFilter === 'Semua' || i.cat === currentFilter);
    grid.innerHTML = items.map(item => `
        <div class="product-card">
            <img src="${item.img}" class="card-img">
            <div class="card-body">
                <span style="font-size:10px; font-weight:800; color:var(--accent); text-transform:uppercase">${item.cat}</span>
                <h4 style="font-size: 20px; font-weight: 800; margin: 5px 0;">${item.name}</h4>
                <div style="display:flex; align-items:center; gap:10px; margin-bottom: 15px;">
                    <span style="font-size:18px; font-weight: 800;">${item.priceNow}</span>
                    <span style="font-size:12px; color:#aaa; text-decoration:line-through">${item.priceOld}</span>
                </div>
                <div class="btn-group">
                    ${item.demo ? `<a href="${item.demo}" class="btn-view">Lihat</a>` : ''}
                    <a href="https://wa.me/6285179546032?text=Halo%20Wedora,%20saya%20tertarik%20dengan%20${item.name}" class="btn-buy">Beli</a>
                </div>
            </div>
        </div>
    `).join('');
}

function switchProduct(p) { 
    currentProduct = p; currentFilter = 'Semua'; 
    document.querySelectorAll('.switch-btn').forEach(b => b.classList.toggle('active', b.innerText.toLowerCase().includes(p.replace('template','digital'))));
    renderCategories(); renderProducts(); 
}
function setFilter(f) { currentFilter = f; renderCategories(); renderProducts(); }

// Trigger Reveal Animasi
gsap.utils.toArray(".reveal").forEach(el => {
    gsap.to(el, { scrollTrigger: { trigger: el, start: "top 85%" }, y: 0, opacity: 1, duration: 1 });
});

renderCategories(); renderProducts(); initCounter();