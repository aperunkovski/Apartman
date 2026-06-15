// --- ЦЕНТРАЛНА БАЗА ЗА АПАРТМАНИТЕ (Галерии, содржини и термини) ---
const apartmentsData = {
    1: {
        title: "Villa Grand Aura",
        price: "120€",
        booked: [
            { from: "2026-07-10", to: "2026-07-18" },
            { from: "2026-08-05", to: "2026-08-12" }
        ],
        amenities: ["Pogled na more", "Bazen", "Besplatan Wi-Fi", "Klima uređaj", "Privatni parking", "Terasa"],
        images: [
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800",
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800"
        ]
    },
    2: {
        title: "Emerald Suite",
        price: "85€",
        booked: [
            { from: "2026-07-20", to: "2026-07-25" }
        ],
        amenities: ["Jacuzzi", "Besplatan Wi-Fi", "Smart TV", "Klima uređaj", "Aparati za kavu"],
        images: [
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800",
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800"
        ]
    },
    3: {
        title: "Royal Vista Residence",
        price: "150€",
        booked: [
            { from: "2026-06-15", to: "2026-06-22" },
            { from: "2026-07-01", to: "2026-07-07" }
        ],
        amenities: ["Panoramski pogled", "Kraljevski krevet", "Kuhinja", "Besplatan Wi-Fi", "Terasa", "Teretana"],
        images: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800",
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800"
        ]
    },
    4: {
        title: "Azure Coast Deluxe",
        price: "110€",
        booked: [
            { from: "2026-08-15", to: "2026-08-30" }
        ],
        amenities: ["Prvi red do mora", "Balkon", "Klima uređaj", "Besplatan Wi-Fi", "Perilica posuđa"],
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800"
        ]
    }
};

// --- РЕЧНИК СО ПРЕМИУМ, СИМЕТРИЧНИ СВГ ВЕКТОРИ ШТО НЕ СЕ СЕЧАТ ---
const vectorIcons = {
    // Совршено симетричен Wi-Fi радар
    wifi: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><path d="M12 20h.01"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M5 13a10 10 0 0 1 14 0"/><path d="M1.5 9.5a15 15 0 0 1 21 0"/></svg>`,
    
    // Јасен и елегантен знак за паркинг контејнер
    parking: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>`,
    
    // Луксузни, геометриски подредени бранови за поглед на море
    sea: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><path d="M2 10c1.5-1.5 3.5-1.5 5 0s3.5 1.5 5 0 3.5-1.5 5 0 3.5 1.5 5 0"/><path d="M2 15c1.5-1.5 3.5-1.5 5 0s3.5 1.5 5 0 3.5-1.5 5 0 3.5 1.5 5 0"/></svg>`,
    
    // Модерен клима Сплит-систем
    ac: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><rect width="20" height="12" x="2" y="5" rx="2"/><path d="M6 17H4"/><path d="M10 17H8"/><path d="M14 17h-2"/><path d="M18 17h-2"/><path d="M12 12v1"/></svg>`,
    
    // Убав рамен паметен ТВ
    tv: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M12 17v4"/><path d="M8 21h8"/></svg>`,
    
    // Премиум рендериран базен / џакузи (скалички)
    pool: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><path d="M22 20a3 3 0 0 1-4.8 2.4l-2.4-2.4a3 3 0 0 0-4.8 0L7.6 22.4A3 3 0 0 1 2.8 20"/><path d="M17 2v10H7V2"/><path d="M7 6h10"/><path d="M7 9h10"/></svg>`,
    
    // Средена рамномерна ограда за тераси и балкони
    terrace: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><path d="M4 4h16v16H4z"/><path d="M4 14h16"/><path d="M8 14v6"/><path d="M12 14v6"/><path d="M16 14v6"/></svg>`,
    
    // Кујнски елементи / Машини / Готвење
    kitchen: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v4"/><path d="M21 15V2v0a5 5 0 0 0-5 5v8c0 1.1.9 2 2 2h3Zm0 0v4a2 2 0 0 1-2 2h-3"/><path d="M12 11v11"/></svg>`,
    
    // Луксузен дупли кралски кревет
    bed: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><path d="M2 4v16"/><path d="M22 4v16"/><path d="M2 10h20"/><path d="M2 17h20"/><path d="M6 10v2a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-2"/></svg>`,
    
    // Симетричен премиум тег за теретана
    gym: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><path d="m6.5 6.5 11 11"/><path d="m21 21-1.5-1.5"/><path d="m3 3 1.5 1.5"/><path d="m18.5 5.5 3 3"/><path d="m2 15.5 6.5 6.5"/></svg>`,
    
    // Универзален премиум штиклиран маркер
    generic: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="amenity-icon"><polyline points="20 6 9 17 4 12"/></svg>`
};

// Паметна помошна функција која го мапира целиот твој стринг речник со содржини
function getIconByText(text) {
    const lowerText = text.toLowerCase().trim();
    
    if (lowerText.includes('wi-fi') || lowerText.includes('internet') || lowerText.includes('wi fi')) return vectorIcons.wifi;
    if (lowerText.includes('parking')) return vectorIcons.parking;
    if (lowerText.includes('more') || lowerText.includes('pogled') || lowerText.includes('vista')) return vectorIcons.sea;
    if (lowerText.includes('klima') || lowerText.includes('ac') || lowerText.includes('uređaj')) return vectorIcons.ac;
    if (lowerText.includes('tv') || lowerText.includes('televizor') || lowerText.includes('smart')) return vectorIcons.tv;
    if (lowerText.includes('bazen') || lowerText.includes('jacuzzi') || lowerText.includes('džakuzi')) return vectorIcons.pool;
    if (lowerText.includes('terasa') || lowerText.includes('balkon')) return vectorIcons.terrace;
    if (lowerText.includes('kuhinja') || lowerText.includes('kav') || lowerText.includes('perilica') || lowerText.includes('posuđa')) return vectorIcons.kitchen;
    if (lowerText.includes('krevet') || lowerText.includes('ležaj') || lowerText.includes('kraljevski')) return vectorIcons.bed;
    if (lowerText.includes('teretana') || lowerText.includes('gym') || lowerText.includes('fitness')) return vectorIcons.gym;
    
    return vectorIcons.generic;
}

let currentCalendarInstances = [];

// --- ФУНКЦИЈА ЗА ОТВОРАЊЕ НА ДИНАМИЧНИОТ POPUP ---
function openPopup(id) {
    const data = apartmentsData[id];
    if (!data) return;

    // 1. Постави ги основните информации
    document.getElementById('popupTitle').innerText = data.title;
    document.getElementById('popupPrice').innerText = data.price + " / od noći";

    // 2. Исчисти и наполни ја листата на содржини со инлајн вектори
    const amenitiesContainer = document.getElementById('popupAmenities');
    amenitiesContainer.innerHTML = '';
    data.amenities.forEach(item => {
        const svgIcon = getIconByText(item);
        amenitiesContainer.innerHTML += `
            <div class="amenity">
                ${svgIcon}
                <span>${item}</span>
            </div>
        `;
    });

    // 3. Изгради ја галеријата на слики динамички
    document.getElementById('mainPopupImg').src = data.images[0];
    const thumbsContainer = document.getElementById('popupThumbs');
    thumbsContainer.innerHTML = '';
    data.images.forEach((imgSrc, index) => {
        const activeClass = index === 0 ? 'class="active"' : '';
        thumbsContainer.innerHTML += `<img src="${imgSrc}" ${activeClass} onclick="changePopupImage(this.src, this)" alt="Thumb">`;
    });

    // 4. Уништи претходни календари за да нема мешање датуми
    currentCalendarInstances.forEach(instance => instance.destroy());
    currentCalendarInstances = [];

    // 5. Креирај го календарот со зафатените денови на тој апартман
    currentCalendarInstances = flatpickr(".datepicker", {
        dateFormat: "Y-m-d",
        minDate: "today",
        onDayCreate: function(dObj, dStr, fp, dayElem) {
            const date = dayElem.dateObj;
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const dateStr = `${year}-${month}-${day}`;

            let isBooked = data.booked.some(range => dateStr >= range.from && dateStr <= range.to);

            if (isBooked) {
                dayElem.classList.add("cal-booked");
            } else {
                dayElem.classList.add("cal-free");
            }
        }
    });

    // 6. Прикажи го попупот
    const overlay = document.getElementById('popupOverlay');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Менување на слика со клик на мала сликичка
function changePopupImage(src, thumbElement) {
    document.getElementById('mainPopupImg').src = src;
    document.querySelectorAll('#popupThumbs img').forEach(img => img.classList.remove('active'));
    thumbElement.classList.add('active');
}

// Затворање на модалецот
const popupOverlay = document.getElementById('popupOverlay');
const closePopupBtn = document.getElementById('closePopupBtn');

if (closePopupBtn) {
    closePopupBtn.addEventListener('click', () => {
        popupOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
}

window.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
        popupOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// --- РЕСПОНЗИВНО МЕНИ (Бургер Мени Логика) ---
const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
        burgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            burgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// --- ДВОЈАЗИЧНА ЛОГИКА ---
function switchLanguage(lang) {
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    document.querySelectorAll('[data-lang-hr]').forEach(elem => {
        if (lang === 'hr') {
            elem.innerText = elem.getAttribute('data-lang-hr');
            if(elem.placeholder) elem.placeholder = elem.getAttribute('data-lang-hr');
        } else {
            elem.innerText = elem.getAttribute('data-lang-en');
            if(elem.placeholder) elem.placeholder = elem.getAttribute('data-lang-en');
        }
    });
}