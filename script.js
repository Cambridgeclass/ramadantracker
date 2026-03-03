// Data for Ramadan 2026 (Samarkand, Uzbekistan)
// Estimated start: Feb 18, 2026.
// Note: These times are approximate for the purpose of the demo.
// Ideally usage of an API like Aladhan API.
// For this task, I will generate a consistent schedule based on a base time and adding minutes.

const ramadanStartDate = new Date('2026-02-18');
let calendarData = [];
let currentCity = localStorage.getItem('selectedCity') || 'Tashkent';

const monthNamesUz = [
    "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
    "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"
];

const cityConfig = {
    "Tashkent": { name: "Toshkent", api: "Toshkent", offset: 0, lat: 41.3111, lng: 69.2406 },
    "Chirchiq": { name: "Chirchiq", api: "Chirchiq", offset: -1, lat: 41.4689, lng: 69.5822 },
    "Olmaliq": { name: "Olmaliq", api: "Olmaliq", offset: 1, lat: 40.8447, lng: 69.5936 },
    "Angren": { name: "Angren", api: "Angren", offset: 1, lat: 41.0114, lng: 70.0767 },
    "Samarkand": { name: "Samarqand", api: "Samarqand", offset: 12, lat: 39.6542, lng: 66.9597 },
    "Kattakurgon": { name: "Kattaqo'rg'on", api: "Kattaqo'rg'on", offset: 15, lat: 39.9042, lng: 66.2575 },
    "Bukhara": { name: "Buxoro", api: "Buxoro", offset: 22, lat: 39.7747, lng: 64.4286 },
    "Kagan": { name: "Kogon", api: "Kogon", offset: 21, lat: 39.7214, lng: 64.5447 },
    "Fergana": { name: "Farg'ona", api: "Farg'ona", offset: -8, lat: 40.3833, lng: 71.7833 },
    "Margilon": { name: "Marg'ilon", api: "Marg'ilon", offset: -9, lat: 40.4689, lng: 71.7333 },
    "Quvasoy": { name: "Quvasoy", api: "Quvasoy", offset: -8, lat: 40.3000, lng: 71.9667 },
    "Namangan": { name: "Namangan", api: "Namangan", offset: -10, lat: 41.0011, lng: 71.6683 },
    "Chortoq": { name: "Chortoq", api: "Chortoq", offset: -11, lat: 41.0708, lng: 71.8108 },
    "Andijan": { name: "Andijon", api: "Andijon", offset: -12, lat: 40.7833, lng: 72.3333 },
    "Asaka": { name: "Asaka", api: "Asaka", offset: -13, lat: 40.6408, lng: 72.2356 },
    "Karshi": { name: "Qarshi", api: "Qarshi", offset: 17, lat: 38.8605, lng: 65.7891 },
    "Shahrisabz": { name: "Shahrisabz", api: "Shahrisabz", offset: 16, lat: 39.0553, lng: 66.8333 },
    "Termez": { name: "Termiz", api: "Termiz", offset: 10, lat: 37.2242, lng: 67.2783 },
    "Denov": { name: "Denov", api: "Denov", offset: 8, lat: 38.2708, lng: 67.8931 },
    "Navoi": { name: "Navoiy", api: "Navoiy", offset: 18, lat: 40.1039, lng: 65.3739 },
    "Zarafshan": { name: "Zarafshon", api: "Zarafshon", offset: 22, lat: 41.6053, lng: 64.2125 },
    "Jizzakh": { name: "Jizzax", api: "Jizzax", offset: 6, lat: 40.1158, lng: 67.8422 },
    "Guliston": { name: "Guliston", api: "Guliston", offset: 2, lat: 40.4897, lng: 68.7847 },
    "Sirdaryo": { name: "Sirdaryo", api: "Sirdaryo", offset: 1, lat: 40.8417, lng: 68.6653 },
    "Urgench": { name: "Urganch", api: "Urganch", offset: 40, lat: 41.5500, lng: 60.6333 },
    "Khiva": { name: "Xiva", api: "Xiva", offset: 41, lat: 41.3783, lng: 60.3639 },
    "Nukus": { name: "Nukus", api: "Nukus", offset: 40, lat: 42.4533, lng: 59.6108 },
    "Muynoq": { name: "Mo'ynoq", api: "Mo'ynoq", offset: 42, lat: 43.7667, lng: 59.0333 }
};

const regionsConfig = [
    { name: "Toshkent viloyati", cities: ["Tashkent", "Chirchiq", "Olmaliq", "Angren"] },
    { name: "Samarqand viloyati", cities: ["Samarkand", "Kattakurgon"] },
    { name: "Buxoro viloyati", cities: ["Bukhara", "Kagan"] },
    { name: "Farg'ona viloyati", cities: ["Fergana", "Margilon", "Quvasoy"] },
    { name: "Namangan viloyati", cities: ["Namangan", "Chortoq"] },
    { name: "Andijon viloyati", cities: ["Andijan", "Asaka"] },
    { name: "Qashqadaryo viloyati", cities: ["Karshi", "Shahrisabz"] },
    { name: "Surxondaryo viloyati", cities: ["Termez", "Denov"] },
    { name: "Navoiy viloyati", cities: ["Navoi", "Zarafshan"] },
    { name: "Jizzax viloyati", cities: ["Jizzakh"] },
    { name: "Sirdaryo viloyati", cities: ["Guliston", "Sirdaryo"] },
    { name: "Xorazm viloyati", cities: ["Urgench", "Khiva"] },
    { name: "Qoraqalpog'iston", cities: ["Nukus", "Muynoq"] }
];

function getCityName(city) {
    return cityConfig[city]?.name || city;
}

function calculateTime(baseH, baseM, offsetMin) {
    let totalM = baseH * 60 + baseM + offsetMin;
    let h = Math.floor(totalM / 60);
    let m = Math.floor(totalM % 60);
    if (m < 0) { m += 60; h -= 1; }
    if (m >= 60) { m -= 60; h += 1; }
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

const duas = {
    suhoor: {
        arabic: "نويت أن أصوم صوم شهر رمضان من الفجر إلى المغرب، خالصا لله تعالى أالله أكبر",
        trans: "Navaytu an asuma sovma shahri ramazona minal fajri ilal magʼribi, xolisan lillahi taʼala. Allohu akbar.",
        meaning: "Ramazon oyining ro'zasini subhdan to kun botguncha tutmoqlikni niyat qildim. Xolis Alloh uchun. Alloh buyukdir."
    },
    iftar: {
        arabic: "اللهم لك صمت وبك آمنت وعليك توكلت وعلى رزقك أفطرت، يا واسع المغفرة اغفر لي",
        trans: "Allohumma laka sumtu va bika aamantu va aʼlayka tavakkaltu va aʼla rizqika aftartu, ya vasiʼal magʼfirati igʼfirli.",
        meaning: "Ey Alloh, ushbu ro'zamni Sen uchun tutdim va Senga iymon keltirdim va Senga tavakkal qildim va bergan rizqing bilan iftor qildim. Ey mag'firati keng Zot, meni mag'firat qil."
    }
};

// DOM Elements
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const nextEventEl = document.getElementById('next-event-name');
const suhoorTimeEl = document.getElementById('suhoor-time');
const iftarTimeEl = document.getElementById('iftar-time');
const gregDateEl = document.getElementById('gregorian-date');
const calendarGridEl = document.getElementById('calendar-grid');
const duaDisplay = document.getElementById('dua-display');
const alarmToggleEl = document.getElementById('alarm-toggle');
const citySelectEl = document.getElementById('city-select');
const currentCityNameEl = document.getElementById('current-city-name');

let isAlarmEnabled = localStorage.getItem('alarmEnabled') === 'true';
let lastTriggeredMinute = "";

async function init() {
    // 1. Set initial UI
    const config = cityConfig[currentCity] || cityConfig["Tashkent"];
    if (currentCityNameEl) currentCityNameEl.textContent = config.name;

    const selectedCityNameEl = document.getElementById('selected-city-name');
    if (selectedCityNameEl) selectedCityNameEl.textContent = config.name;

    // 2. Generate Fallback Data immediately so UI isn't empty
    generateFallbackData(currentCity);
    renderCalendar();

    // 3. Start clock immediately
    updateTime();
    setInterval(updateTime, 1000);

    // 4. Set static dates
    const now = new Date();
    if (gregDateEl) {
        gregDateEl.textContent = now.toLocaleDateString('uz-UZ', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            timeZone: 'Asia/Tashkent'
        });
    }

    // 5. Update Alarm UI
    updateAlarmUI_Global();

    // 6. Update Ramadan Progress
    updateRamadanProgress();

    // 7. Fetch Official Data in Background
    fetchPrayerTimes(currentCity).catch(err => {
        console.log("Using fallback data, official fetch failed:", err);
    });

    // 8. Initialize Map
    initMap();

    // 9. Attach Map Events
    map.on('moveend', () => {
        if (map.getZoom() >= 14) updatePOIs();
    });

    // 10. Initialize Power Features
    initTasbih();
    initNames();
    fetchQuranList();
    updateMoonPhase();
    // initHolographicTilt(); // Disabling tilt effect per user request
    injectHUDLabels();

    // 11. Arabic Module Initialization
    renderArabicLessons();
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
}

function generateFallbackData(city = currentCity) {
    const config = cityConfig[city] || cityConfig["Tashkent"];
    const baseOffset = config.offset || 0;

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const mockData = [];

    for (let i = 0; i < 45; i++) {
        const d = new Date(now);
        d.setDate(now.getDate() + i);

        // Daily shift + City offset
        const sOffset = (-i * 1.2) + baseOffset;
        const iOffset = (i * 1.1) + baseOffset;

        const sTime = calculateTime(5, 40, sOffset);
        const iTime = calculateTime(18, 0, iOffset);

        mockData.push({
            dateObj: d,
            day: i + 1,
            dateString: `${d.getDate()} ${monthNamesUz[d.getMonth()]}`,
            times: {
                bomdod: sTime,
                peshin: "12:45",
                asr: "16:20",
                shom: iTime,
                xufton: "19:30"
            },
            suhoor: sTime,
            iftar: iTime
        });
    }
    calendarData = mockData;
}

async function fetchPrayerTimes(city) {
    const date = new Date();
    const config = cityConfig[city] || cityConfig["Tashkent"];
    const region = config.api || city;

    try {
        const response = await fetch(`https://islomapi.uz/api/monthly?region=${encodeURIComponent(region)}&month=${date.getMonth() + 1}`);
        if (!response.ok) throw new Error("API Limit or Error");

        const data = await response.json();

        calendarData = data.map((item, index) => ({
            dateObj: new Date(item.date),
            day: index + 1,
            dateString: item.weekday,
            suhoor: item.times.tong_saharlik,
            iftar: item.times.shom_iftor,
            times: {
                bomdod: item.times.tong_saharlik,
                quyosh: item.times.quyosh,
                peshin: item.times.peshin,
                asr: item.times.asr,
                shom: item.times.shom_iftor,
                xufton: item.times.hufton
            }
        }));

        renderCalendar();
        updateTime();
        localStorage.setItem(`prayer_data_${city}`, JSON.stringify(calendarData));
    } catch (err) {
        console.warn("API Fetch failed, using stored or fallback.", err);
        const stored = localStorage.getItem(`prayer_data_${city}`);
        if (stored) {
            calendarData = JSON.parse(stored);
        } else {
            generateFallbackData(city);
        }
        renderCalendar();
        updateTime();
    }
}

window.changeCity = async function (city) {
    currentCity = city;
    const config = cityConfig[city] || cityConfig["Tashkent"];

    localStorage.setItem('selectedCity', city);
    if (currentCityNameEl) currentCityNameEl.textContent = config.name;

    const selectedCityNameEl = document.getElementById('selected-city-name');
    if (selectedCityNameEl) selectedCityNameEl.textContent = config.name;

    // Update Map position
    if (map) {
        map.flyTo([config.lat, config.lng], 12);
    }

    await fetchPrayerTimes(city);

    // Scroll to status section to show updates
    const statusCard = document.querySelector('.status-card');
    if (statusCard) {
        statusCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// --- NEW Location Picker Modal Logic ---
window.openLocationModal = function () {
    const modal = document.getElementById('location-modal');
    if (!modal) return;

    renderLocationGrid();
    modal.classList.add('active-modal');

    const searchInput = document.getElementById('location-search');
    if (searchInput) {
        searchInput.value = '';
        filterLocations('');
        setTimeout(() => searchInput.focus(), 100);
    }
}

function renderLocationGrid() {
    const grid = document.getElementById('location-grid');
    if (!grid) return;

    grid.innerHTML = '';

    regionsConfig.forEach(region => {
        const card = document.createElement('div');
        card.className = 'region-card';

        let citiesHtml = '';
        region.cities.forEach(cityId => {
            const config = cityConfig[cityId];
            if (!config) return;
            const isActive = cityId === currentCity ? 'active' : '';
            citiesHtml += `<div class="city-item ${isActive}" onclick="selectCity('${cityId}', '${config.name}')">${config.name}</div>`;
        });

        const primaryCityId = region.cities[0];
        const primaryCityName = cityConfig[primaryCityId]?.name || region.name;

        card.innerHTML = `
            <h3 onclick="selectCity('${primaryCityId}', '${primaryCityName}')">${region.name}</h3>
            <div class="city-list">${citiesHtml}</div>
        `;
        grid.appendChild(card);
    });
}

window.filterLocations = function (query) {
    const q = query.toLowerCase().trim();
    const cityItems = document.querySelectorAll('.city-item');
    const regionCards = document.querySelectorAll('.region-card');

    regionCards.forEach(card => {
        let hasVisibleCity = false;
        const items = card.querySelectorAll('.city-item');

        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            const isMatch = text.includes(q);
            item.classList.toggle('hidden-loc', !isMatch);
            if (isMatch) hasVisibleCity = true;
        });

        card.style.display = hasVisibleCity ? 'block' : 'none';
    });
}

window.selectCity = function (val, name) {
    window.changeCity(val);
    closeModal('location-modal');
}

function renderCalendar() {
    calendarGridEl.innerHTML = '';
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    calendarData.forEach(day => {
        const el = document.createElement('div');
        el.className = 'cal-day';

        // Check date status
        const dayDate = new Date(day.dateObj);
        dayDate.setHours(0, 0, 0, 0);

        if (dayDate.getTime() === today.getTime()) {
            el.classList.add('active');

            // Update today's main card times
            suhoorTimeEl.textContent = day.times.bomdod;
            iftarTimeEl.textContent = day.times.shom;

            // Render detailed list
            const prayers = [
                { name: "Bomdod (Saharlik)", time: day.times.bomdod },
                { name: "Peshin", time: day.times.peshin },
                { name: "Asr", time: day.times.asr },
                { name: "Shom (Iftorlik)", time: day.times.shom },
                { name: "Xufton", time: day.times.xufton }
            ];

            const listEl = document.getElementById('prayer-schedule');
            if (listEl) {
                listEl.innerHTML = '';
                const now = new Date();
                const currentMinutes = now.getHours() * 60 + now.getMinutes();
                let nextFound = false;

                prayers.forEach(p => {
                    const [h, m] = p.time.split(':').map(Number);
                    const pMinutes = h * 60 + m;
                    let activeClass = '';

                    if (!nextFound && pMinutes > currentMinutes) {
                        activeClass = 'active'; // Highlight next prayer
                        nextFound = true;
                    }

                    listEl.innerHTML += `
                        <div class="prayer-item ${activeClass}">
                            <span class="prayer-name">${p.name}</span>
                            <span class="prayer-time">${p.time}</span>
                        </div>
                    `;
                });
            }

        } else if (dayDate.getTime() < today.getTime()) {
            el.classList.add('past');
        }

        const sTime = day.times.bomdod || day.suhoor;
        const iTime = day.times.shom || day.iftar;

        el.innerHTML = `
            <span class="day-num">${day.day}</span>
            <div class="day-times">
                <div class="cal-time-row"><span>Sahar:</span> <strong>${sTime}</strong></div>
                <div class="cal-time-row"><span>Iftor:</span> <strong>${iTime}</strong></div>
            </div>
        `;
        calendarGridEl.appendChild(el);
    });
}

function updateTime() {
    const nowUTC = new Date();
    const now = new Date(nowUTC.toLocaleString('en-US', { timeZone: 'Asia/Tashkent' }));

    // Find today's data
    let todayData = null;
    if (calendarData.length > 0) {
        todayData = calendarData.find(d => {
            const dDate = new Date(d.dateObj);
            return dDate.getDate() === now.getDate() && dDate.getMonth() === now.getMonth();
        });
    }

    const digitalClockEl = document.getElementById('digital-clock');
    if (digitalClockEl) {
        digitalClockEl.textContent = now.toLocaleTimeString('uz-UZ', { hour12: false });
    }

    let targetTime = null;
    let eventName = "";

    if (!todayData) {
        if (now < ramadanStartDate && calendarData.length > 0) {
            todayData = calendarData[0];
            eventName = "Ramazon Boshlanishiga";
            const [h, m] = todayData.suhoor.split(':');
            targetTime = new Date(todayData.dateObj);
            targetTime.setHours(h, m, 0);
        } else if (calendarData.length === 0) {
            if (nextEventEl) nextEventEl.textContent = "Vaqtlar yuklanmoqda...";
            return;
        } else {
            if (nextEventEl) nextEventEl.textContent = "Hayit Muborak!";
            return;
        }
    } else {
        const [sH, sM] = todayData.suhoor.split(':');
        const [iH, iM] = todayData.iftar.split(':');

        const suhoorDate = new Date(now);
        suhoorDate.setHours(sH, sM, 0);

        const iftarDate = new Date(now);
        iftarDate.setHours(iH, iM, 0);

        if (now < suhoorDate) {
            targetTime = suhoorDate;
            eventName = "Saharlik vaqtiga";
        } else if (now < iftarDate) {
            targetTime = iftarDate;
            eventName = "Iftorlik vaqtiga";
        } else {
            const idx = calendarData.findIndex(d => d === todayData);
            if (idx < calendarData.length - 1) {
                const nextDay = calendarData[idx + 1];
                const [nsH, nsM] = nextDay.suhoor.split(':');
                targetTime = new Date(nextDay.dateObj);
                targetTime.setHours(nsH, nsM, 0);
                eventName = "Saharlik vaqtiga (Ertaga)";
            } else {
                eventName = "Hayit Muborak!";
                targetTime = null;
            }
        }
    }

    if (targetTime) {
        if (nextEventEl) nextEventEl.textContent = eventName;
        const diff = targetTime - now;
        updateTimerProgress(targetTime);

        if (diff > 0) {
            const h = Math.floor(diff / (1000 * 60 * 60));
            const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((diff % (1000 * 60)) / 1000);

            if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
            if (minutesEl) minutesEl.textContent = String(m).padStart(2, '0');
            if (secondsEl) secondsEl.textContent = String(s).padStart(2, '0');
        } else {
            if (hoursEl) hoursEl.textContent = "00";
            if (minutesEl) minutesEl.textContent = "00";
            if (secondsEl) secondsEl.textContent = "00";
        }
    } else {
        if (nextEventEl) nextEventEl.textContent = eventName || "Hayit Muborak!";
    }

    // Alarm Check
    if (isAlarmEnabled && todayData) {
        const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        if (currentHHMM !== lastTriggeredMinute) {
            const prayerTimes = [
                todayData.times.bomdod,
                todayData.times.peshin,
                todayData.times.asr,
                todayData.times.shom,
                todayData.times.xufton
            ];

            if (prayerTimes.includes(currentHHMM)) {
                playNotification();
                lastTriggeredMinute = currentHHMM;
            }
        }
    }
}

function playNotification() {
    const sound = document.getElementById('notification-sound');
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log("Audio play failed:", e));

        // Visual alert for fixed duration
        const alertEl = document.createElement('div');
        alertEl.className = 'alarm-visual-alert glass-panel';
        alertEl.innerHTML = `
            <i class="fas fa-bell"></i>
            <p>Vaqt bo'ldi!</p>
            <button onclick="this.parentElement.remove()">OK</button>
        `;
        document.body.appendChild(alertEl);
        setTimeout(() => alertEl.remove(), 10000);
    }
}

window.toggleAlarm = function () {
    isAlarmEnabled = !isAlarmEnabled;
    localStorage.setItem('alarmEnabled', isAlarmEnabled);
    updateAlarmUI_Global();
}

function updateAlarmUI_Global() {
    if (!alarmToggleEl) return;
    const icon = alarmToggleEl.querySelector('i');
    if (isAlarmEnabled) {
        alarmToggleEl.classList.add('active');
        icon.className = 'fas fa-bell';
        alarmToggleEl.innerHTML = `<i class="fas fa-bell"></i> Budilnik: Yoqiq`;
    } else {
        alarmToggleEl.classList.remove('active');
        icon.className = 'fas fa-bell-slash';
        alarmToggleEl.innerHTML = `<i class="fas fa-bell-slash"></i> Budilnik: O'chiq`;
    }
}

// Global scope for HTML access
window.switchDua = function (type) {
    const data = duas[type];
    const tabs = document.querySelectorAll('.dua-tab');
    tabs.forEach(t => t.classList.remove('active'));

    // Find clicked tab (simple approach)
    event.target.classList.add('active');

    // Fade out
    duaDisplay.style.opacity = 0;
    setTimeout(() => {
        duaDisplay.innerHTML = `
            <p class="arabic">${data.arabic}</p>
            <p class="translation">${data.trans}</p>
            <p class="meaning">${data.meaning}</p>
        `;
        duaDisplay.style.opacity = 1;
    }, 300); // match css transition if added, or just quick
};

// Guide Modal Logic
const modal = document.getElementById('guide-modal');
const videoFrame = document.getElementById('video-frame');

window.closeModal = function (id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('active-modal');

    // Specific cleanup for guide-modal (stop video)
    if (id === 'guide-modal' && videoFrame) {
        videoFrame.src = ""; // Stop video completely
    }
}

window.openGuide = function () {
    const guideModal = document.getElementById('guide-modal');
    if (!guideModal) return;

    // Set default video if empty
    if (videoFrame && (!videoFrame.src || videoFrame.src === window.location.href)) {
        videoFrame.src = "https://www.youtube.com/embed/V-cgmwQmvNc"; // Default to men's guide
    }

    guideModal.classList.add('active-modal');
}

window.closeGuide = function () {
    window.closeModal('guide-modal');
}

window.switchGuide = function (type) {
    const tabs = document.querySelectorAll('.guide-tab');
    tabs.forEach(t => t.classList.remove('active'));

    // Safety check for event target
    if (event && event.target) {
        event.target.classList.add('active');
    }

    if (type === 'men') {
        videoFrame.src = "https://www.youtube.com/embed/V-cgmwQmvNc";
    } else {
        videoFrame.src = "https://www.youtube.com/embed/bochi12F45A";
    }
}

// Close modal if clicked outside
// Close modals if clicked outside content
window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        window.closeModal(event.target.id);
    }
});

// Add fade transition to dua display
duaDisplay.style.transition = "opacity 0.3s ease";

const libraryData = {
    surahs: [], // Will be populated by API
    daily: [
        {
            name: "Ovqatdan keyin",
            arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
            trans: "Alhamdu lillohillaziy at'amana va saqona va ja'alana muslimiyn.",
            meaning: "Bizni yedirib-ichirgan va musulmon qilgan Allohga hamd bo'lsin."
        },
        {
            name: "Uyqudan oldin",
            arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
            trans: "Bismika Allohumma amutu va ahya.",
            meaning: "Sening isming bilan ey Alloh o'laman va tirilaman."
        },
        {
            name: "Uyqudan turganda",
            arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
            trans: "Alhamdu lillohillaziy ahyana ba'da ma amatana va ilayhin nu-shur.",
            meaning: "Bizni vafot ettirgandan so'ng tiriltirgan Allohga hamd bo'lsin. Va qaytish Unigadir."
        },
        {
            name: "Masjidga kirganda",
            arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
            trans: "Allohummaf-tah liy abvaba rohmatik.",
            meaning: "Ey Alloh, menga rahmating eshiklarini ochgin."
        },
        {
            name: "Masjiddan chiqqanda",
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
            trans: "Allohumma inniy as'aluka min fodlik.",
            meaning: "Ey Alloh, Sening fazlingdan so'rayman."
        }
    ]
};

// Quran and Audio logic consolidated in later sections

// Wisdom Logic
const wisdomList = [
    { text: "Sizlarning yaxshilaringiz Quronni o'rgangan va uni o'rgatganlaringizdir.", source: "Termiziy rivoyati" },
    { text: "Ramazonning boshi rahmat, o'rtasi mag'firat, oxiri esa do'zaxdan najotdir.", source: "Hadis" },
    { text: "Kim ramazon ro'zasini iymon bilan, savob umidida tutsa, o'tgan gunohlari mag'firat qilinadi.", source: "Buxoriy rivoyati" },
    { text: "Namoz mo'minning me'rojidir.", source: "Hadis" },
    { text: "Jannat onalar oyog'i ostidadir.", source: "Nasoiy rivoyati" }
];

function updateWisdom() {
    const wisdom = wisdomList[Math.floor(Math.random() * wisdomList.length)];
    const textEl = document.querySelector('.wisdom-text');
    const sourceEl = document.querySelector('.wisdom-source');
    if (textEl && sourceEl) {
        textEl.textContent = `"${wisdom.text}"`;
        sourceEl.textContent = `— ${wisdom.source}`;
    }
}

// Reveal Animations Logic with Parallax and Scale
function initReveal() {
    const panels = document.querySelectorAll('.glass-panel');

    // Set initial state
    panels.forEach(p => {
        p.style.opacity = '0';
        p.style.transform = 'translateY(40px) scale(0.95)';
    });

    const observerOption = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                    entry.target.classList.add('revealed');
                }, index * 100);
            }
        });
    }, observerOption);

    panels.forEach(p => observer.observe(p));
}

// Micro-animation for numbers
function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Global scope update for existing init
const originalInit = init;
init = async function () {
    await originalInit();
    updateWisdom();
    initReveal();
    // Refresh wisdom every hour
    setInterval(updateWisdom, 3600000);
};

// UI Sound Logic
const uiSounds = {
    click: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-modern-click-box-check-1120.mp3'),
    hover: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-interface-hint-notification-911.mp3'),
    open: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-lock-click-2854.mp3')
};

function playUiSound(type) {
    const s = uiSounds[type];
    if (s) {
        s.currentTime = 0;
        s.volume = 0.2;
        s.play().catch(e => { });
    }
}

// Add sound listeners to buttons
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => playUiSound('click'));
    btn.addEventListener('mouseenter', () => playUiSound('hover'));
});

// Update Progress Logic
function updateTimerProgress(targetTime) {
    const progressEl = document.getElementById('timer-progress');
    if (!progressEl || !targetTime) return;

    // For progress, we need a start and end point.
    // Instead of fixed 6h, let's find the previous event to calculate a real window.
    let startTime = targetTime.getTime() - (6 * 60 * 60 * 1000); // Default fallback

    const now = new Date();
    const nowUZ = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Tashkent' }));

    // Try to find the event just before targetTime
    if (calendarData.length > 0) {
        const today = calendarData.find(d => {
            const dDate = new Date(d.dateObj);
            return dDate.getDate() === nowUZ.getDate() && dDate.getMonth() === nowUZ.getMonth();
        });

        if (today) {
            const times = [
                { name: 'Sahar', h: today.suhoor.split(':')[0], m: today.suhoor.split(':')[1] },
                { name: 'Iftor', h: today.iftar.split(':')[0], m: today.iftar.split(':')[1] }
            ];

            // Add yesterday's iftar or tomorrow's sahar logic if needed, but keeping it simple:
            const targetMs = targetTime.getTime();
            let lastEventTime = 0;

            times.forEach(t => {
                const eDate = new Date(targetTime);
                eDate.setHours(t.h, t.m, 0, 0);
                if (eDate.getTime() < targetMs) {
                    lastEventTime = Math.max(lastEventTime, eDate.getTime());
                }
            });

            if (lastEventTime > 0) startTime = lastEventTime;
        }
    }

    const windowMs = targetTime.getTime() - startTime;
    const current = nowUZ.getTime();

    let percent = ((current - startTime) / windowMs) * 100;
    percent = Math.max(0, Math.min(100, percent));

    progressEl.style.width = percent + '%';

    if (percent > 90) {
        progressEl.style.background = 'linear-gradient(90deg, #ff4d4d, #ff00ea)';
        progressEl.style.boxShadow = '0 0 20px #ff4d4d';
    } else {
        progressEl.style.background = 'linear-gradient(90deg, var(--secondary-color), var(--primary-color))';
        progressEl.style.boxShadow = '0 0 10px var(--secondary-color)';
    }
}

// Ramadan Progress Tracker Logic
function updateRamadanProgress() {
    const progressBar = document.getElementById('ramadan-progress-bar');
    const dayLabel = document.getElementById('ramadan-day-label');
    if (!progressBar || !dayLabel) return;

    // Get current date in Uzbekistan timezone
    const nowInUZ = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Tashkent' }));
    const now = nowInUZ;
    const start = new Date('2026-02-18');
    start.setHours(0, 0, 0, 0);

    // Difference in days
    const diffTime = now - start;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

    let currentDay = Math.max(1, Math.min(30, diffDays));
    if (now < start) currentDay = 0;

    const percent = (currentDay / 30) * 100;
    progressBar.style.width = percent + '%';
    dayLabel.textContent = `${currentDay} / 30 Kun`;
}

// --- Map Logic ---
let map;
let userMarker;
let userPulse;
let markers = [];
let poiMarkers = {
    mosque: [],
    bank: [],
    school: [],
    shop: []
};
let activePOICategories = ['mosque'];
let poiDebounceTimer;

const mosqueData = [
    { name: "Minor Masjidi", lat: 41.3323, lng: 69.2831, region: "Tashkent", address: "Kichik Halqa Yo'li" },
    { name: "Hazrati Imom", lat: 41.3371, lng: 69.2415, region: "Tashkent", address: "Zarkaynar ko'chasi" },
    { name: "Ko'kaldosh Madrasasi", lat: 41.3235, lng: 69.2361, region: "Tashkent", address: "Chorsu" },
    { name: "Registon", lat: 39.6548, lng: 66.9757, region: "Samarkand", address: "Registon ko'chasi" },
    { name: "Xoja Axror Vali", lat: 39.6285, lng: 66.9535, region: "Samarkand", address: "Samarqand" },
    { name: "Masjidi Kalon", lat: 39.7758, lng: 64.4146, region: "Bukhara", address: "Buxoro" },
    { name: "Namangan Markaziy Masjidi", lat: 41.0001, lng: 71.6726, region: "Namangan", address: "Namangan" },
    { name: "Bobur Masjidi", lat: 40.7854, lng: 72.3521, region: "Andijan", address: "Andijon" },
    { name: "Nukus Juma Masjidi", lat: 42.4645, lng: 59.6121, region: "Nukus", address: "Nukus" },
];

const mosqueIconHtml = (name) => `
    <div class="mosque-marker">
        <svg class="mosque-icon-svg" width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L4.5 9V21H19.5V9L12 2Z" fill="#ffd700" stroke="#000" stroke-width="0.5"/>
            <path d="M12 2V6M9 4L12 2L15 4M12 6C10.5 6 9.5 7 9.5 8.5V9H14.5V8.5C14.5 7 13.5 6 12 6Z" fill="#fff" opacity="0.8"/>
            <rect x="10.5" y="14" width="3" height="7" rx="1" fill="#000" opacity="0.3"/>
        </svg>
        <span class="marker-name-label">${name}</span>
    </div>
`;

function initMap() {
    const mapContainer = document.getElementById('map');
    if (!mapContainer) return;

    // Center on Uzbekistan
    map = L.map('map', {
        zoomControl: false // Custom placement later if needed
    }).setView([41.3111, 69.2406], 6);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    renderMarkers(mosqueData);
}

const poiIconHtml = (type, name, color) => `
    <div class="poi-marker">
        <svg class="poi-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" fill="${color}" stroke="#fff" stroke-width="1.5"/>
            <path d="${getIconPath(type)}" fill="#fff" transform="translate(6,6) scale(0.5)"/>
        </svg>
        <span class="marker-name-label">${name}</span>
    </div>
`;

function getIconPath(type) {
    const paths = {
        bank: "M2,22V20H22V22H2M12,2L2,7V11H3V19H5V11H7V19H9V11H11V19H13V11H15V19H17V11H19V19H21V11H22V7L12,2M12,4.4L19.2,8H4.8L12,4.4M12,12A1.5,1.5 0 0,1 13.5,13.5A1.5,1.5 0 0,1 12,15A1.5,1.5 0 0,1 10.5,13.5A1.5,1.5 0 0,1 12,12Z",
        school: "M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17.18L12,21L19,17.18V13.18L12,17L5,13.18Z",
        shop: "M19,6.5H16V6A4,4 0 0,0 12,2A4,4 0 0,0 8,6V6.5H5A2,2 0 0,0 3,8.5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V8.5A2,2 0 0,0 19,6.5M10,6A2,2 0 0,1 12,4A2,2 0 0,1 14,6V6.5H10V6M19,19H5V8.5H8V10H10V8.5H14V10H16V8.5H19V19Z"
    };
    return paths[type] || "";
}

function renderMarkers(data) {
    // Clear static mosque markers
    markers.forEach(m => map.removeLayer(m));
    markers = [];

    data.forEach(m => {
        if (!activePOICategories.includes('mosque')) return;

        const customIcon = L.divIcon({
            html: mosqueIconHtml(m.name),
            className: 'custom-div-icon',
            iconSize: [30, 30],
            iconAnchor: [15, 30],
            popupAnchor: [0, -30]
        });

        const marker = L.marker([m.lat, m.lng], { icon: customIcon }).addTo(map);
        marker.bindPopup(`
            <div class="custom-popup-content">
                <b style="color:var(--primary-color); font-size:1rem;">${m.name}</b>
                <p style="margin:5px 0; font-size:0.8rem; opacity:0.8;">${m.address}</p>
                <div class="popup-actions" style="margin-top:10px;">
                    <button class="glass-btn small-btn" style="width:100%; border-radius:8px;" 
                        onclick="getRouteTo(${m.lat}, ${m.lng}, '${m.name}')">
                        <i class="fas fa-route"></i> Yo'nalish Olish
                    </button>
                </div>
            </div>
        `);
        markers.push(marker);
    });
}

window.togglePOICategory = function (type) {
    const btns = document.querySelectorAll(`.cat-btn`);
    btns.forEach(b => b.classList.remove('active'));

    const btn = document.querySelector(`.cat-btn[data-type="${type}"]`);
    btn.classList.add('active');

    // Clear all existing markers
    activePOICategories.forEach(c => clearPOIMarkers(c));
    activePOICategories = [type];

    // Auto-zoom if too far
    if (map.getZoom() < 14) {
        map.setZoom(15);
    }

    if (type === 'mosque') {
        renderMarkers(mosqueData);
    } else {
        updatePOIs();
    }

    // Visual hint if still loading
    if (type !== 'mosque') {
        const statusText = document.getElementById('nearest-masjid-text');
        const routeInfo = document.getElementById('route-info');
        routeInfo.classList.remove('hidden');
        statusText.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${type.charAt(0).toUpperCase() + type.slice(1)}lar yuklanmoqda...`;
    }
};

function clearPOIMarkers(type) {
    if (type === 'mosque') {
        markers.forEach(m => map.removeLayer(m));
        markers = [];
    } else {
        poiMarkers[type].forEach(m => map.removeLayer(m));
        poiMarkers[type] = [];
    }
}

async function updatePOIs() {
    if (map.getZoom() < 14) return;

    clearTimeout(poiDebounceTimer);
    poiDebounceTimer = setTimeout(async () => {
        const bounds = map.getBounds();
        const extent = `${bounds.getSouth()},${bounds.getWest()},${bounds.getNorth()},${bounds.getEast()}`;

        for (const type of activePOICategories) {
            if (type === 'mosque') continue; // Static data for mosques or use Overpass too later
            await fetchAndRenderPOIs(type, extent);
        }
    }, 500);
}

async function fetchAndRenderPOIs(type, extent) {
    const queries = {
        bank: `node["amenity"="bank"](${extent});node["amenity"="atm"](${extent});`,
        school: `node["amenity"="school"](${extent});node["amenity"="university"](${extent});node["amenity"="kindergarten"](${extent});`,
        shop: `node["shop"](${extent});`
    };

    const colors = {
        bank: "#4cd137",
        school: "#e84118",
        shop: "#fbc531"
    };

    const overpassUrl = `https://overpass-api.de/api/interpreter?data=[out:json];(${queries[type]});out body;`;

    try {
        const response = await fetch(overpassUrl);
        const data = await response.json();

        clearPOIMarkers(type);

        data.elements.forEach(el => {
            const name = el.tags.name || (type.charAt(0).toUpperCase() + type.slice(1));
            const color = colors[type];

            const customIcon = L.divIcon({
                html: poiIconHtml(type, name, color),
                className: 'custom-div-icon',
                iconSize: [24, 24],
                iconAnchor: [12, 24],
                popupAnchor: [0, -24]
            });

            const marker = L.marker([el.lat, el.lon], { icon: customIcon }).addTo(map);
            marker.bindPopup(`
                <div class="custom-popup-content">
                    <b style="color:${color}; font-size:0.9rem;">${name}</b>
                    <p style="margin:3px 0; font-size:0.75rem; opacity:0.8;">${type.toUpperCase()}</p>
                    <button class="glass-btn small-btn" style="width:100%; margin-top:5px;" onclick="getRouteTo(${el.lat}, ${el.lon}, '${name}')">Boring</button>
                </div>
            `);
            poiMarkers[type].push(marker);
        });
    } catch (e) {
        console.error(`Overpass error for ${type}:`, e);
    }
}

// --- Power Features Logic ---

// 1. Digital Tasbih
let tasbihCount = 0;
let tasbihTarget = 33;

function initTasbih() {
    tasbihCount = parseInt(localStorage.getItem('tasbihCount')) || 0;
    updateTasbihUI();
}

window.incrementTasbih = function () {
    tasbihCount++;
    localStorage.setItem('tasbihCount', tasbihCount);

    // Ripple Effect
    const ripple = document.querySelector('.ripple-circle');
    ripple.classList.remove('ripple-active');
    void ripple.offsetWidth; // Trigger reflow
    ripple.classList.add('ripple-active');

    // Completion Feedback
    if (tasbihTarget !== Infinity && tasbihCount % tasbihTarget === 0) {
        if (navigator.vibrate) navigator.vibrate(200);
        showToast(`${tasbihTarget} ta zikr tugallandi!`, "success");
    }

    updateTasbihUI();
};

window.resetTasbih = function () {
    if (confirm("Tasbehingizni nollashni xohlaysizmi?")) {
        tasbihCount = 0;
        localStorage.setItem('tasbihCount', 0);
        updateTasbihUI();
    }
};

window.setTasbihMode = function (target) {
    tasbihTarget = target;
    const btns = document.querySelectorAll('.tasbih-modes .tab-btn');
    btns.forEach(b => {
        b.classList.remove('active');
        if (b.innerText == target || (target === Infinity && b.innerText === '∞')) {
            b.classList.add('active');
        }
    });

    const label = document.getElementById('tasbih-target-label');
    label.innerText = target === Infinity ? "Cheksiz Rejim" : `${target} Lik Rejim`;
};

function updateTasbihUI() {
    const el = document.getElementById('tasbih-count');
    const quickEl = document.getElementById('quick-tasbih-count');
    if (el) el.innerText = tasbihCount;
    if (quickEl) quickEl.innerText = tasbihCount;
}

// 2. Zakat Calculator
window.calculateZakat = function () {
    const cash = parseFloat(document.getElementById('zakat-cash').value) || 0;
    const gold = parseFloat(document.getElementById('zakat-gold').value) || 0;
    const silver = parseFloat(document.getElementById('zakat-silver').value) || 0;

    // Prices (Static for now, could be API based)
    const goldPrice = 800000; // 1g = 800,000 so'm
    const silverPrice = 12000; // 1g = 12,000 so'm
    const nisabLevel = 85 * goldPrice; // 85g gold

    const totalWealth = cash + (gold * goldPrice) + (silver * silverPrice);
    const resultValue = document.getElementById('zakat-value');

    if (totalWealth >= nisabLevel) {
        const zakat = totalWealth * 0.025;
        resultValue.innerText = zakat.toLocaleString() + " so'm";
        resultValue.style.color = "var(--secondary-color)";
    } else {
        resultValue.innerText = "Nisobga yetmadi";
        resultValue.style.color = "var(--text-secondary)";
    }
};

// 3. 99 Names of Allah
const namesOfAllah = [
    { ar: "ٱلرَّحْمَٰنُ", tr: "Ar-Rahman", en: "O'ta mehribon" },
    { ar: "ٱلرَّحِيمُ", tr: "Ar-Raheem", en: "Raxmli" },
    { ar: "ٱلْمَلِكُ", tr: "Al-Malik", en: "Podshoh" },
    { ar: "ٱلْقُدُّوسُ", tr: "Al-Quddoos", en: "Muqaddas, pok" },
    { ar: "ٱلسَّلَامُ", tr: "As-Salaam", en: "Tinchlik beruvchi" },
    { ar: "ٱلْمُؤْمِنُ", tr: "Al-Mu'min", en: "Iymon beruvchi" },
    { ar: "ٱلْمُهَيْمِنُ", tr: "Al-Muhaymin", en: "Hukmron" },
    { ar: "ٱلْعَزِيزُ", tr: "Al-Azeez", en: "Aziz, qudratli" },
    { ar: "ٱلْجَبَّارُ", tr: "Al-Jabbaar", en: "Jabbor, buyuk" },
    { ar: "ٱلْمُتَكَبِّرُ", tr: "Al-Mutakabbir", en: "Kattalik egasi" },
    { ar: "ٱلْخَالِقُ", tr: "Al-Khaaliq", en: "Yaratuvchi" },
    { ar: "ٱلْبَارِئُ", tr: "Al-Baari'", en: "Yo'qdan bor qiluvchi" },
    { ar: "ٱلْمُصَوِّرُ", tr: "Al-Musawwir", en: "Surat beruvchi" },
    { ar: "ٱلْغَفَّارُ", tr: "Al-Ghaffaar", en: "Foydali, mag'firatli" },
    { ar: "ٱلْقَهَّارُ", tr: "Al-Qahhaar", en: "G'olib, qahhor" },
    { ar: "ٱلْوَهَّابُ", tr: "Al-Wahhaab", en: "In'om etuvchi" },
    { ar: "ٱلرَّزَّاقُ", tr: "Ar-Razzaaq", en: "Rizq beruvchi" },
    { ar: "ٱلْفَتَّاحُ", tr: "Al-Fattaah", en: "Ochuvchi" },
    { ar: "ٱلْعَلِيمُ", tr: "Al-Aleem", en: "Biluvchi" },
    { ar: "ٱلْقَابِضُ", tr: "Al-Qaabid", en: "Siqib oluvchi" },
    { ar: "ٱلْبَاسِطُ", tr: "Al-Baasit", en: "Kengaytiruvchi" },
    { ar: "ٱلْخَافِضُ", tr: "Al-Khaafid", en: "Pasaytiruvchi" },
    { ar: "ٱلرَّافِعُ", tr: "Ar-Raafi'", en: "Ko'taruvchi" },
    { ar: "ٱلْمُعِزُّ", tr: "Al-Mu'izz", en: "Aziz qiluvchi" },
    { ar: "ٱلْمُذِلُّ", tr: "Al-Mudhill", en: "Xor qiluvchi" },
    { ar: "ٱلسَّمِيعُ", tr: "As-Samee'", en: "Eshituvchi" },
    { ar: "ٱلْبَصِيرُ", tr: "Al-Baseer", en: "Ko'ruvchi" },
    { ar: "ٱلْحَكَمُ", tr: "Al-Hakam", en: "Hakam" },
    { ar: "ٱلْعَدْلُ", tr: "Al-Adl", en: "Adolatli" },
    { ar: "ٱللَّطِيفُ", tr: "Al-Lateef", en: "Lutf qiluvchi" },
    { ar: "ٱلْخَبِيرُ", tr: "Al-Khabeer", en: "Xabardor" },
    { ar: "ٱلْحَلِيمُ", tr: "Al-Haleem", en: "Muloyim" },
    { ar: "ٱلْعَظِيمُ", tr: "Al-Azeem", en: "Ulug'" },
    { ar: "ٱلْغَفُورُ", tr: "Al-Ghafoor", en: "Mag'firatli" },
    { ar: "ٱلشَّكُورُ", tr: "Ash-Shakoor", en: "Minnatdor" },
    { ar: "ٱلْعَلِيُّ", tr: "Al-Aliyy", en: "Yuqori, ulug'" },
    { ar: "ٱلْكَبِيرُ", tr: "Al-Kabeer", en: "Katta" },
    { ar: "ٱلْحَفِيظُ", tr: "Al-Hafeez", en: "Saqlaguvchi" },
    { ar: "ٱلْمُقِيتُ", tr: "Al-Muqeet", en: "Oziqlantiruvchi" },
    { ar: "ٱلْحَسِيبُ", tr: "Al-Haseeb", en: "Hisobchi" },
    { ar: "ٱلْجَلِيلُ", tr: "Al-Jaleel", en: "Buyuk" },
    { ar: "ٱلْكَرِيمُ", tr: "Al-Kareem", en: "Saxiylik egasi" },
    { ar: "ٱلرَّقِيبُ", tr: "Ar-Raqeeb", en: "Kuzatib turuvchi" },
    { ar: "ٱلْمُجِيبُ", tr: "Al-Mujeeb", en: "Ijobat qiluvchi" },
    { ar: "ٱلْوَاسِعُ", tr: "Al-Waasi'", en: "Keng" },
    { ar: "ٱلْحَكِيمُ", tr: "Al-Hakeem", en: "Hikmatli" },
    { ar: "ٱلْوَدُودُ", tr: "Al-Wadood", en: "Yaxshi ko'ruvchi" },
    { ar: "ٱلْمَجِيدُ", tr: "Al-Majeed", en: "Shon-sharafli" },
    { ar: "ٱلْبَاعِثُ", tr: "Al-Baa'ith", en: "Tiriluvchi" },
    { ar: "ٱلشَّهِيدُ", tr: "Ash-Shaheed", en: "Guvoh" },
    { ar: "ٱلْحَقُّ", tr: "Al-Haqq", en: "Haqiqat" },
    { ar: "ٱلْوَكِيلُ", tr: "Al-Wakeel", en: "Vakil" },
    { ar: "ٱلْقَوِيُّ", tr: "Al-Qawiyy", en: "Kuchli" },
    { ar: "ٱلْمَتِينُ", tr: "Al-Mateen", en: "Mustahkam" },
    { ar: "ٱلْوَلِيُّ", tr: "Al-Waliyy", en: "Do'st" },
    { ar: "ٱلْحَمِيدُ", tr: "Al-Hameed", en: "Maqtovli" },
    { ar: "ٱلْمُحْصِي", tr: "Al-Muhsee", en: "Hisobga oluvchi" },
    { ar: "ٱلْمُبْدِئُ", tr: "Al-Mubdi'", en: "Boshlovchi" },
    { ar: "ٱلْمُعِيدُ", tr: "Al-Mu'eed", en: "Qaytaruvchi" },
    { ar: "ٱلْمُحْيِي", tr: "Al-Muhyee", en: "Tiriltiruvchi" },
    { ar: "ٱلْمُمِيتُ", tr: "Al-Mumeet", en: "O'ldiruvchi" },
    { ar: "ٱلْحَيُّ", tr: "Al-Hayy", en: "Tirik" },
    { ar: "ٱلْقَيُّومُ", tr: "Al-Qayyoom", en: "Tiriltirib turuvchi" },
    { ar: "ٱلْوَاجِدُ", tr: "Al-Waajid", en: "Topuvchi" },
    { ar: "ٱلْمَاجِدُ", tr: "Al-Maajid", en: "Buyuk" },
    { ar: "ٱلْوَاحِدُ", tr: "Al-Waahid", en: "Yagona" },
    { ar: "ٱلْأَحَدُ", tr: "Al-Ahad", en: "Yagona, yakka" },
    { ar: "ٱلصَّمَدُ", tr: "As-Samad", en: "Benuqson" },
    { ar: "ٱلْقَادِرُ", tr: "Al-Qaadir", en: "Qodir" },
    { ar: "ٱلْمُقْتَدِرُ", tr: "Al-Muqtadir", en: "Qudratli" },
    { ar: "ٱلْمُقَدِّمُ", tr: "Al-Muqaddim", en: "Oldin tutuvchi" },
    { ar: "ٱلْمُؤَخِّرُ", tr: "Al-Mu'akhkhir", en: "Keyin qoldiruvchi" },
    { ar: "ٱلْأَوَّلُ", tr: "Al-Awwal", en: "Birinchi" },
    { ar: "ٱلْآخِرُ", tr: "Al-Aakhir", en: "Oxirgi" },
    { ar: "ٱلظَّاهِرُ", tr: "Az-Zaahir", en: "Zohir, yaqqol" },
    { ar: "ٱلْبَاطِنُ", tr: "Al-Baatin", en: "Maxfiy" },
    { ar: "ٱلْوَالِي", tr: "Al-Waalee", en: "Boshqaruvchi" },
    { ar: "ٱلْمُتَعَالِي", tr: "Al-Muta'aalee", en: "Yuksak" },
    { ar: "ٱلْبَرُّ", tr: "Al-Barr", en: "Yaxshi" },
    { ar: "ٱلتَّوَّابُ", tr: "At-Tawwaab", en: "Tavbani qabul qiluvchi" },
    { ar: "ٱلْمُنْتَقِمُ", tr: "Al-Muntaqim", en: "Intiqom oluvchi" },
    { ar: "ٱلْعَفُوُّ", tr: "Al-Afuww", en: "Afu qiluvchi" },
    { ar: "ٱلرَّءُوفُ", tr: "Ar-Ra'oof", en: "Mehribon" },
    { ar: "مَالِكُ ٱلْمُلْكِ", tr: "Maalik-ul-Mulk", en: "Podshohlar Podshohi" },
    { ar: "ذُو ٱلْجَلَالِ وَٱلْإِكْرَامِ", tr: "Dhul-Jalaali wal-Ikraam", en: "Shon-sharaf egasi" },
    { ar: "ٱلْمُقْسِطُ", tr: "Al-Muqsit", en: "Adolatli" },
    { ar: "ٱلْجَامِعُ", tr: "Al-Jaami'", en: "Jamlovchi" },
    { ar: "ٱلْغَنِيُّ", tr: "Al-Ghaniyy", en: "Boy, mahbusmas" },
    { ar: "ٱلْمُغْنِي", tr: "Al-Mughnee", en: "Boy qiluvchi" },
    { ar: "ٱلْمَانِعُ", tr: "Al-Maani'", en: "To'suvchi" },
    { ar: "ٱلضَّارُّ", tr: "Ad-Daarr", en: "Zarar beruvchi" },
    { ar: "ٱلنَّافِعُ", tr: "An-Naafi'", en: "Foyda beruvchi" },
    { ar: "ٱلنُّورُ", tr: "An-Noor", en: "Nur" },
    { ar: "ٱلْهَادِي", tr: "Al-Haadee", en: "Hidoyat beruvchi" },
    { ar: "ٱلْبَدِيعُ", tr: "Al-Badee'", en: "Yaratuvchi" },
    { ar: "ٱلْبَاقِي", tr: "Al-Baaqee", en: "Abadiy" },
    { ar: "ٱلْوَارِثُ", tr: "Al-Waarith", en: "Merosxo'r" },
    { ar: "ٱلرَّشِيدُ", tr: "Ar-Rasheed", en: "To'g'ri yo'lni ko'rsatuvchi" },
    { ar: "ٱلصَّبُورُ", tr: "As-Saboor", en: "Sabrli" }
];

function initNames() {
    renderNames(namesOfAllah);
}

function renderNames(data) {
    const grid = document.getElementById('names-grid');
    if (!grid) return;

    grid.innerHTML = data.map(n => `
        <div class="name-tile">
            <div class="name-arabic">${n.ar}</div>
            <div class="name-trans">${n.tr}</div>
            <div class="name-meaning">${n.en}</div>
        </div>
    `).join('');
}

window.filterNames = function (query) {
    const filtered = namesOfAllah.filter(n =>
        n.tr.toLowerCase().includes(query.toLowerCase()) ||
        n.en.toLowerCase().includes(query.toLowerCase())
    );
    renderNames(filtered);
};

// 4. Quran Integration
async function fetchQuranList() {
    const libraryGrid = document.getElementById('library-list');
    if (!libraryGrid) return;

    if (libraryData.surahs.length > 0) {
        renderSurahList(libraryData.surahs);
        return;
    }

    try {
        libraryGrid.innerHTML = '<div class="loader-inner" style="text-align:center; padding:20px;"><i class="fas fa-spinner fa-spin"></i> Yuklanmoqda...</div>';
        const response = await fetch('https://api.alquran.cloud/v1/surah');
        const data = await response.json();
        libraryData.surahs = data.data;
        renderSurahList(libraryData.surahs);
    } catch (err) {
        libraryGrid.innerHTML = '<p style="text-align:center; padding:20px;">Internet aloqasini tekshiring.</p>';
    }
}

// Search Logic for Surahs and Duas
window.handleSearch = function (query) {
    const activeTab = document.querySelector('.dua-library-tab.active');
    const type = activeTab && activeTab.innerText.toLowerCase().includes('sura') ? 'surahs' : 'daily';

    if (type === 'surahs') {
        const filtered = libraryData.surahs.filter(s =>
            s.englishName.toLowerCase().includes(query.toLowerCase()) ||
            s.name.includes(query)
        );
        renderSurahList(filtered);
    } else {
        const filtered = dailyDuas.filter(d =>
            d.title.toLowerCase().includes(query.toLowerCase()) ||
            d.uz.toLowerCase().includes(query.toLowerCase())
        );
        window.renderDailyDuas(filtered);
    }
};

window.renderDailyDuas = function (data = dailyDuas) {
    const libraryGrid = document.getElementById('library-list');
    if (!libraryGrid) return;

    libraryGrid.innerHTML = data.map(d => `
        <div class="surah-item glass-card" onclick="openDailyDua('${d.title}')">
            <div class="surah-num"><i class="fas fa-heart"></i></div>
            <div class="surah-info">
                <h3>${d.title}</h3>
                <p style="font-size:0.75rem; opacity:0.7">${d.uz.substring(0, 40)}...</p>
            </div>
        </div>
    `).join('');
};

window.openDailyDua = function (title) {
    const dua = dailyDuas.find(d => d.title === title);
    if (!dua) return;

    const detailModal = document.getElementById('library-detail');
    const grid = document.getElementById('library-list');
    const content = document.getElementById('surah-content');
    const titleEl = document.getElementById('surah-title-uz');
    const audioContainer = document.getElementById('surah-audio-container');

    if (detailModal) detailModal.classList.remove('hidden');
    if (grid) grid.classList.add('hidden');
    if (titleEl) titleEl.innerText = dua.title;
    if (audioContainer) audioContainer.classList.add('hidden'); // Hide audio for daily duas

    if (content) {
        content.innerHTML = `
            <div class="ayah-item">
                <div class="ayah-ar" style="font-size: 1.8rem;">${dua.ar}</div>
                <div class="ayah-uz" style="margin-top: 20px;">${dua.uz}</div>
            </div>
        `;
    }
};

window.handleMapSearch = function (query) {
    if (!query) {
        renderMarkers(mosqueData);
        return;
    }
    const filtered = mosqueData.filter(m =>
        m.name.toLowerCase().includes(query.toLowerCase()) ||
        m.address.toLowerCase().includes(query.toLowerCase())
    );
    renderMarkers(filtered);
    if (filtered.length > 0) {
        map.panTo([filtered[0].lat, filtered[0].lng]);
    }
};

function renderSurahList(data) {
    const libraryGrid = document.getElementById('library-list');
    if (!libraryGrid) return;
    libraryGrid.innerHTML = data.map(s => `
        <div class="surah-item glass-card" onclick="openSurah(${s.number}, '${s.englishName}')">
            <div class="surah-num">${s.number}</div>
            <div class="surah-info">
                <h3>${s.englishName}</h3>
                <p style="font-size:0.75rem; opacity:0.7">${s.englishNameTranslation}</p>
            </div>
            <div class="surah-arabic" style="font-size:1.2rem; color:var(--primary-color)">${s.name}</div>
        </div>
    `).join('');
}

window.switchDuaLibrary = function (tab) {
    const tabs = document.querySelectorAll('.dua-library-tab');
    tabs.forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');

    const grid = document.getElementById('library-list');
    const detail = document.getElementById('library-detail');
    grid.classList.remove('hidden');
    detail.classList.add('hidden');

    if (tab === 'surahs') {
        fetchQuranList();
    } else {
        renderDailyDuas();
    }
};

window.renderDailyDuas = function (data = dailyDuas) {
    const grid = document.getElementById('library-list');
    if (!grid) return;
    grid.innerHTML = data.map(d => `
        <div class="surah-item glass-card" onclick="openDailyDua('${d.title}')">
            <div class="surah-num"><i class="fas fa-praying-hands"></i></div>
            <div class="surah-info">
                <h3>${d.title}</h3>
                <p style="font-size:0.75rem; opacity:0.7">${d.uz.substring(0, 50)}...</p>
            </div>
            <div class="surah-arabic" style="font-size:1.1rem; color:var(--primary-color)">${d.title_ar || ''}</div>
        </div>
    `).join('');
}

const dailyDuas = [
    { title: "Saharlik duosi", title_ar: "دُعاءُ السَّحَر", ar: "نويت أن أصوم صوم شهر رمضان من الفجر إلى المغرب، خالصا لله تعالى أالله أكبر", uz: "Navaytu an asuma sovma shahri ramazona minal fajri ilal magʼribi, xolisan lillahi taʼala. Allohu akbar." },
    { title: "Iftorlik duosi", title_ar: "دُعاءُ الإفْطار", ar: "اللهم لك صمت وبك آمنت وعليك توکلت وعلى رزقك أفطرت، يا واسع المغفرة اغفر لي", uz: "Allohumma laka sumtu va bika aamantu va aʼlayka tavakkaltu va aʼla rizqika aftartu, ya vasiʼal magʼfirati igʼfirli." },
    { title: "Qadr kechasi duosi", title_ar: "دُعاءُ لَيْلَةِ القَدْر", ar: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي", uz: "Allohumma innaka 'afuvvun tuhibbul 'afva fa'fu 'anniy." },
    { title: "Tonggi duo", title_ar: "أذْکارُ الصَّباح", ar: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ", uz: "Asbahna va asbahal mulku lillahi, valhamdu lillahi, la ilaha illallohu vahdahu la sharika lahu." },
    { title: "Kechki duo", title_ar: "أذْکارُ المَساء", ar: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ", uz: "Amsayna va amsyal mulku lillahi, valhamdu lillahi, la ilaha illallohu vahdahu la sharika lahu." },
    { title: "Safar duosi", title_ar: "دُعاءُ السَّفَر", ar: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ", uz: "Subhanallaziy sakhkhara lana haza va ma kunna lahu muqriniyn va inna ila robbina lamunqolibuun." },
    { title: "Ota-ona haqqiga duo", title_ar: "دُعاءُ لِلوالِدَيْن", ar: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", uz: "Robbir-hamhuma kama robbayani sog'iro. (Parvardigoro, ular meni kichiklikda tarbiyalaganlaridek, ularga rahm qilgin)." },
    { title: "Kasal ko'rganda", title_ar: "دُعاءُ المَرِيض", ar: "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ", uz: "As'alullohal 'aziym, robbal 'arshil 'aziym an yashfiyaka." },
    { title: "Uyqudan oldin", title_ar: "دُعاءُ النَّوْم", ar: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", uz: "Bismika Allohumma amutu va ahya." },
    { title: "Uyqudan turganda", title_ar: "دُعاءُ الاسْتِيقاظ", ar: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", uz: "Alhamdu lillahillaziy ahyana ba'da ma amatana va ilayhin-nushur." },
    { title: "Ovqatdan keyin", title_ar: "دُعاءُ بَعْدَ الأكْل", ar: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ", uz: "Alhamdu lillahillaziy at'amana va saqona va ja'alana muslimiyn." },
    { title: "Masjidga kirishda", title_ar: "دُعاءُ دُخُولِ المَسْجِد", ar: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", uz: "Allohummaf-tah liy abvaba rohmatik." },
    { title: "Masjiddan chiqishda", title_ar: "دُعاءُ الخُرُوجِ مِنَ المَسْجِد", ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ", uz: "Allohumma inniy as'aluka min fodlik." },
    { title: "Qiyinchilikda", title_ar: "دُعاءُ الكَرْب", ar: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", uz: "La ilaha illa anta subhanaka inniy kuntu minaz-zolimiyn." },
    { title: "Shukr duosi", title_ar: "دُعاءُ الشُّكْر", ar: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ", uz: "Robbi avzi'niy an ashkura ni'matakal-latiy an'amta 'alayya." }
];

window.backToLibraryList = function () {
    document.getElementById('library-list').classList.remove('hidden');
    document.getElementById('library-detail').classList.add('hidden');
};

window.openSurah = async function (num, name) {
    const detailModal = document.getElementById('library-detail');
    const grid = document.getElementById('library-list');
    const content = document.getElementById('surah-content');
    const title = document.getElementById('surah-title-uz');
    const audioContainer = document.getElementById('surah-audio-container');

    if (detailModal) detailModal.classList.remove('hidden');
    if (grid) grid.classList.add('hidden');
    if (title) title.innerText = name;
    if (audioContainer) audioContainer.classList.remove('hidden');
    if (content) content.innerHTML = '<div class="loader-inner" style="text-align:center; padding:20px;"><i class="fas fa-spinner fa-spin"></i> Ayatlar yuklanmoqda...</div>';

    // Set Audio Source
    const audio = document.getElementById('surah-audio-element');
    const playBtn = document.getElementById('play-pause-btn');
    if (audio) {
        // Stop current if playing
        audio.pause();
        audio.src = `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${num}.mp3`;
        audio.load();
        if (playBtn) playBtn.innerHTML = '<i class="fas fa-play"></i> Play';
    }

    try {
        // Parallel fetch for Arabic and Uzbek
        const [arRes, uzRes] = await Promise.all([
            fetch(`https://api.alquran.cloud/v1/surah/${num}`),
            fetch(`https://api.alquran.cloud/v1/surah/${num}/uz.sodik`)
        ]);

        const arData = await arRes.json();
        const uzData = await uzRes.json();

        if (content) {
            content.innerHTML = arData.data.ayahs.map((ayah, index) => `
                <div class="ayah-row">
                    <div class="arabic">${ayah.text} <span class="ayah-num">${index + 1}</span></div>
                    <div class="meaning">${uzData.data.ayahs[index].text}</div>
                </div>
            `).join('');
            // Scroll to top
            content.scrollTop = 0;
        }
    } catch (err) {
        if (content) content.innerHTML = '<p style="color:red; text-align:center; padding:20px;">Ma\'lumotlarni yuklashda xatolik yuz berdi.</p>';
    }
};

// 5. Quran Audio Logic
window.toggleAudio = function () {
    const audio = document.getElementById('surah-audio-element');
    const btn = document.getElementById('play-pause-btn');
    if (!audio || !btn) return;

    if (audio.paused) {
        audio.play();
        btn.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
        audio.pause();
        btn.innerHTML = '<i class="fas fa-play"></i>';
    }
};

window.seekAudio = function (value) {
    const audio = document.getElementById('surah-audio-element');
    if (audio && audio.duration) {
        audio.currentTime = (value / 100) * audio.duration;
    }
};

window.setVolume = function (value) {
    const audio = document.getElementById('surah-audio-element');
    if (audio) {
        audio.volume = value / 100;
    }
};

function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

// Update Audio Progress
setInterval(() => {
    const audio = document.getElementById('surah-audio-element');
    const progress = document.getElementById('audio-progress');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');

    if (audio && progress && !audio.paused) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progress.value = percent;
        if (currentTimeEl) currentTimeEl.innerText = formatTime(audio.currentTime);
        if (durationEl && !isNaN(audio.duration)) durationEl.innerText = formatTime(audio.duration);
    }
}, 500);

// Toast Notification Helper
function showToast(msg, type = "info") {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let icon = "info-circle";
    if (type === 'success') icon = "check-circle";
    if (type === 'error') icon = "exclamation-triangle";

    toast.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span class="toast-msg">${msg}</span>
    `;

    container.appendChild(toast);

    // Auto remove
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

const arabicAlphabetData = [
    { char: "ا", name: "Alif", trans: "A", pron: "Hech qanday tovushni anglatmaydi, u faqat unlini cho'zish uchun xizmat qiladi.", icon: "🦁", visual_word: "Asad (Arslon)" },
    { char: "ب", name: "Ba", trans: "B", pron: "O'zbek tilidagi 'B' tovushiga o'xshaydi.", icon: "🏠", visual_word: "Bayt (Uy)" },
    { char: "ت", name: "Ta", trans: "T", pron: "O'zbek tilidagi 'T' tovushiga o'xshaydi.", icon: "🍎", visual_word: "Tuffah (Olma)" },
    { char: "ث", name: "Sa", trans: "S", pron: "Duduqlangan 'S', til uchi yuqori tishlar orasiga qo'yiladi.", icon: "🦊", visual_word: "Sa'lab (Tulki)" },
    { char: "ج", name: "Jim", trans: "J", pron: "O'zbek tilidagi 'J' tovushiga o'xshaydi.", icon: "🐪", visual_word: "Jamal (Tuya)" },
    { char: "ح", name: "Ha", trans: "H", pron: "Tomoqning o'rtasidan chiqadigan yumshoq 'H'.", icon: "🕊️", visual_word: "Hamama (Kaptar)" },
    { char: "خ", name: "Xo", trans: "X", pron: "Xirildoq 'X' tovushi.", icon: "🍞", visual_word: "Xubz (Non)" },
    { char: "د", name: "Dal", trans: "D", pron: "O'zbek tilidagi 'D' tovushiga o'xshaydi.", icon: "🐻", visual_word: "Dubb (Ayiq)" },
    { char: "ذ", name: "Zal", trans: "Z", pron: "Duduqlangan 'Z', til uchi yuqori tishlar orasiga qo'yiladi.", icon: "🐺", visual_word: "Zi'b (Bo'ri)" },
    { char: "ر", name: "Ro", trans: "R", pron: "O'zbek tilidagi 'R' tovushiga o'xshaydi.", icon: "🌺", visual_word: "Rumman (Anor)" },
    { char: "ز", name: "Za", trans: "Z", pron: "O'zbek tilidagi 'Z' tovushiga o'xshaydi.", icon: "🦒", visual_word: "Zarafah (Jirafa)" },
    { char: "س", name: "Sin", trans: "S", pron: "O'zbek tilidagi 'S' tovushiga o'xshaydi.", icon: "🐟", visual_word: "Samak (Baliq)" },
    { char: "ش", name: "Shin", trans: "Sh", pron: "O'zbek tilidagi 'Sh' tovushiga o'xshaydi.", icon: "☀️", visual_word: "Shams (Quyosh)" },
    { char: "ص", name: "Sod", trans: "S", pron: "Yo'g'on 'S' tovushi.", icon: "🦅", visual_word: "Saqr (Lochin)" },
    { char: "ض", name: "Dod", trans: "D", pron: "Yo'g'on 'D' tovushi.", icon: "🐸", visual_word: "Zifda' (Qurbaqa)" },
    { char: "ط", name: "To", trans: "T", pron: "Yo'g'on 'T' tovushi.", icon: "✈️", visual_word: "Toira (Samolyot)" },
    { char: "ظ", name: "Zo", trans: "Z", pron: "Yo'g'on 'Z' tovushi.", icon: "✉️", visual_word: "Zorf (Konvert)" },
    { char: "ع", name: "Ayn", trans: "'", pron: "Tomoqning o'rtasidan chiqadigan o'ziga xos tovush.", icon: "👁️", visual_word: "Ayn (Ko'z)" },
    { char: "غ", name: "G'oyn", trans: "G'", pron: "Chuqur tomoqdan chiqadigan 'G'' tovushi.", icon: "☁️", visual_word: "G'oyma (Bulut)" },
    { char: "ف", name: "Fa", trans: "F", pron: "O'zbek tilidagi 'F' tovushiga o'xshaydi.", icon: "🐘", visual_word: "Fil (Fil)" },
    { char: "ق", name: "Qof", trans: "Q", pron: "Chuqur tomoqdan chiqadigan 'Q' tovushi.", icon: "🐒", visual_word: "Qird (Maymun)" },
    { char: "ك", name: "Kaf", trans: "K", pron: "O'zbek tilidagi 'K' tovushiga o'xshaydi.", icon: "📖", visual_word: "Kitob (Kitob)" },
    { char: "ل", name: "Lam", trans: "L", pron: "O'zbek tilidagi 'L' tovushiga o'xshaydi.", icon: "🍋", visual_word: "Laymun (Limon)" },
    { char: "م", name: "Mim", trans: "M", pron: "O'zbek tilidagi 'M' tovushiga o'xshaydi.", icon: "🍌", visual_word: "Mavz (Banan)" },
    { char: "ن", name: "Nun", trans: "N", pron: "O'zbek tilidagi 'N' tovushiga o'xshaydi.", icon: "🌟", visual_word: "Najm (Yulduz)" },
    { char: "ه", name: "Ha", trans: "H", pron: "Tomoqning eng tubidan chiqadigan havodor 'H'.", icon: "🌙", visual_word: "Hilol (Yarim oy)" },
    { char: "و", name: "Vav", trans: "V/U", pron: "O'zbek tilidagi 'V' yoki 'U' tovushiga yaqin.", icon: "🌹", visual_word: "Varda (Atirgul)" },
    { char: "ي", name: "Ya", trans: "Y/I", pron: "O'zbek tilidagi 'Y' yoki 'I' tovushiga yaqin.", icon: "✋", visual_word: "Yad (Qo'l)" }
];

const arabicGrammarData = [
    {
        title: "Harakatlar (Vowels)",
        icon: "fa-font",
        desc: "Arab tilida qisqa unlilar harakatlar deb ataladi: Fatha (a), Kasra (i), Damma (u).",
        example_ar: "بَ  بِ  بُ",
        example_tr: "Ba, Bi, Bu"
    },
    {
        title: "Tanvin",
        icon: "fa-clone",
        desc: "Tanvin so'z oxirida keladigan ikki barobar harakat: Fathatayn (an), Kasratayn (in), Dammatayn (un).",
        example_ar: "بً  بٍ  بٌ",
        example_tr: "Ban, Bin, Bun"
    },
    {
        title: "Sukun",
        icon: "fa-circle-notch",
        desc: "Sukun harakat yo'qligini, harf ustida kichik doira shaklida kelsa, harfni to'xtab o'qilishini bildiradi.",
        example_ar: "أَبْ",
        example_tr: "Ab"
    },
    {
        title: "Shadda",
        icon: "fa-angle-double-up",
        desc: "Shadda harfni ikkilantirib o'qish uchun ishlatiladi.",
        example_ar: "بَّ",
        example_tr: "Bba"
    },
    {
        title: "Ko'rsatish olmoshlari (Demonstratives)",
        icon: "fa-hand-point-right",
        desc: "Yaqindagi narsalarga ko'rsatish uchun: Haaza (bu - erkak), Haazihi (bu - ayol).",
        example_ar: "هَذَا  هَذِهِ",
        example_tr: "Haaza, Haazihi"
    },
    {
        title: "Kishilik olmoshlari (Personal Pronouns)",
        icon: "fa-user-friends",
        desc: "Siz, biz, u kabi olmoshlar: Ana (men), Anta (sen - m), Anti (sen - f), Huva (u - m), Hiya (u - f).",
        example_ar: "أَنَا أَنْتَ هُوَ",
        example_tr: "Ana, Anta, Huva"
    },
    {
        title: "Savol so'zlari (Question Words)",
        icon: "fa-question",
        desc: "Savol berish uchun ishlatiladigan asosiy so'zlar: Man (kim), Ma (nima), Ayna (qayerda).",
        example_ar: "مَنْ  مَا  أَيْنَ",
        example_tr: "Man, Ma, Ayna"
    },
    {
        title: "Fe'llar (Verbs) - Hozirgi zamon",
        icon: "fa-running",
        desc: "Arab tilida fe'llar shaxs va songa qarab o'zgaradi. Masalan: Yaktubu (u yozmoqda), Aktubu (men yozmoqdaman).",
        example_ar: "يَكْتُبُ  أَكْتُبُ",
        example_tr: "Yaktubu, Aktubu"
    }
];

const arabicVocabData = [
    {
        id: "greetings",
        title: "Salomlashish",
        icon: "🤝",
        words: [
            { ar: "السَّلَامُ عَلَيْكُمْ", tr: "As-salamu alaykum", uz: "Assalomu alaykum", icon: "👋" },
            { ar: "وَعَلَيْكُمُ السَّلَام", tr: "Wa alaykumu s-salam", uz: "Va alaykum assalom", icon: "🤝" },
            { ar: "صَبَاحَ الْخَيْر", tr: "Sabahul xoyr", uz: "Xayrli tong", icon: "🌅" },
            { ar: "مَسَاءَ الْخَيْر", tr: "Masaul xoyr", uz: "Xayrli kech", icon: "🌃" },
            { ar: "مَرْحَبًا", tr: "Marhaban", uz: "Xush kelibsiz / Salom", icon: "🤗" },
            { ar: "كَيْفَ حَالُك؟", tr: "Kayfa haluk?", uz: "Ahvolingiz qanday?", icon: "❓" },
            { ar: "أَنَا بِخَيْر", tr: "Ana bixoyr", uz: "Men yaxshiman", icon: "👍" },
            { ar: "شُكْرًا", tr: "Shukran", uz: "Rahmat", icon: "🙏" },
            { ar: "عَفْوًا", tr: "Afwan", uz: "Arzimaydi / Kechirasiz", icon: "😊" },
            { ar: "مَعَ السَّلَامَة", tr: "Ma'as salama", uz: "Xayr / Salomat bo'ling", icon: "👋" }
        ]
    },
    {
        id: "family",
        title: "Oila",
        icon: "👨‍👩‍👧‍👦",
        words: [
            { ar: "أَب", tr: "Ab", uz: "Ota", icon: "👨" },
            { ar: "أُمّ", tr: "Umm", uz: "Ona", icon: "👩" },
            { ar: "أَخ", tr: "Ax", uz: "Aka / Uka", icon: "👦" },
            { ar: "أُخْت", tr: "Uxt", uz: "Opa / Singil", icon: "👧" },
            { ar: "جَدّ", tr: "Jadd", uz: "Bobo", icon: "👴" },
            { ar: "جَدَّة", tr: "Jadda", uz: "Buvi", icon: "👵" },
            { ar: "اِبْن", tr: "Ibn", uz: "O'g'il", icon: "👶" },
            { ar: "بِنْت", tr: "Bint", uz: "Qiz", icon: "👧" },
            { ar: "عَمّ", tr: "Amm", uz: "Amaki", icon: "👨" },
            { ar: "خَال", tr: "Xol", uz: "Tog'a", icon: "👨" }
        ]
    },
    {
        id: "numbers",
        title: "Sonlar",
        icon: "🔢",
        words: [
            { ar: "وَاحِد", tr: "Vahid", uz: "Bir (1)", icon: "1️⃣" },
            { ar: "اِثْنَان", tr: "Isnan", uz: "Ikki (2)", icon: "2️⃣" },
            { ar: "ثَلَاثَة", tr: "Salasa", uz: "Uch (3)", icon: "3️⃣" },
            { ar: "أَرْبَعَة", tr: "Arba'a", uz: "To'rt (4)", icon: "4️⃣" },
            { ar: "خَمْسَة", tr: "Xamsa", uz: "Besh (5)", icon: "5️⃣" },
            { ar: "سِتَّة", tr: "Sitta", uz: "Olti (6)", icon: "6️⃣" },
            { ar: "سَبْعَة", tr: "Sab'a", uz: "Yetti (7)", icon: "7️⃣" },
            { ar: "ثَمَانِيَة", tr: "Samaniya", uz: "Sakkiz (8)", icon: "8️⃣" },
            { ar: "تِسْعَة", tr: "Tis'a", uz: "To'qqiz (9)", icon: "9️⃣" },
            { ar: "عَشَرَة", tr: "Ashara", uz: "O'n (10)", icon: "🔟" }
        ]
    },
    {
        id: "days",
        title: "Hafta kunlari",
        icon: "📅",
        words: [
            { ar: "يَوْمُ الْأَحَد", tr: "Yavmul ahad", uz: "Yakshanba", icon: "☀️" },
            { ar: "يَوْمُ الِاثْنَيْن", tr: "Yavmul isnayn", uz: "Dushanba", icon: "🌙" },
            { ar: "يَوْمُ الثُّلَاثَاء", tr: "Yavmus sulasa", uz: "Seshanba", icon: "🔥" },
            { ar: "يَوْمُ الْأَرْبِعَاء", tr: "Yavmul arbi'a", uz: "Chorshanba", icon: "💧" },
            { ar: "يَوْمُ الْخَمِيس", tr: "Yavmul xamis", uz: "Payshanba", icon: "🌳" },
            { ar: "يَوْمُ الْجُمُعَة", tr: "Yavmul jumu'a", uz: "Juma", icon: "🕌" },
            { ar: "يَوْمُ السَّبْت", tr: "Yavmus sabt", uz: "Shanba", icon: "🪐" }
        ]
    },
    {
        id: "colors",
        title: "Ranglar",
        icon: "🎨",
        words: [
            { ar: "أَحْمَر", tr: "Ahmar", uz: "Qizil", icon: "🔴" },
            { ar: "أَزْرَق", tr: "Azraq", uz: "Ko'k", icon: "🔵" },
            { ar: "أَخْضَر", tr: "Axdor", uz: "Yashil", icon: "🟢" },
            { ar: "أَصْفَر", tr: "Asfar", uz: "Sariq", icon: "🟡" },
            { ar: "أَسْوَد", tr: "Aswad", uz: "Qora", icon: "⚫" },
            { ar: "أَبْيَض", tr: "Abyad", uz: "Oq", icon: "⚪" },
            { ar: "بُنِّيّ", tr: "Bunniy", uz: "Jigarrang", icon: "🟤" }
        ]
    },
    {
        id: "food",
        title: "Taomlar",
        icon: "🍽️",
        words: [
            { ar: "خُبْز", tr: "Xubz", uz: "Non", icon: "🍞" },
            { ar: "مَاء", tr: "Ma'", uz: "Suv", icon: "💧" },
            { ar: "لَحْم", tr: "Lahm", uz: "Go'sht", icon: "🥩" },
            { ar: "تُفَّاح", tr: "Tuffah", uz: "Olma", icon: "🍎" },
            { ar: "شَاي", tr: "Shay", uz: "Choy", icon: "☕" },
            { ar: "قَهْوَة", tr: "Qahwa", uz: "Qahva", icon: "☕" },
            { ar: "حَلِيب", tr: "Halib", uz: "Sut", icon: "🥛" },
            { ar: "أَرُزّ", tr: "Aruzz", uz: "Guruch", icon: "🍚" }
        ]
    },
    {
        id: "body",
        title: "Tana a'zolari",
        icon: "💪",
        words: [
            { ar: "رَأْس", tr: "Ra's", uz: "Bosh", icon: "👤" },
            { ar: "عَيْن", tr: "Ayn", uz: "Ko'z", icon: "👁️" },
            { ar: "أُذُن", tr: "Uzin", uz: "Quloq", icon: "👂" },
            { ar: "فَم", tr: "Fam", uz: "Og'iz", icon: "👄" },
            { ar: "يَد", tr: "Yad", uz: "Qo'l", icon: "✋" },
            { ar: "قَدَم", tr: "Qadam", uz: "Oyoq", icon: "🦶" },
            { ar: "قَلْب", tr: "Qalb", uz: "Yurak", icon: "❤️" }
        ]
    },
    {
        id: "nature",
        title: "Tabiat",
        icon: "🌿",
        words: [
            { ar: "شَمْس", tr: "Shams", uz: "Quyosh", icon: "☀️" },
            { ar: "قَمَر", tr: "Qamar", uz: "Oy", icon: "🌙" },
            { ar: "نَجْم", tr: "Najm", uz: "Yulduz", icon: "⭐" },
            { ar: "سَمَاء", tr: "Sama'", uz: "Osmon", icon: "🌌" },
            { ar: "أَرْض", tr: "Ard", uz: "Yer", icon: "🌍" },
            { ar: "شَجَرَة", tr: "Shajara", uz: "Daraxt", icon: "🌳" },
            { ar: "زَهْرَة", tr: "Zahra", uz: "Gul", icon: "🌸" }
        ]
    },
    {
        id: "religion",
        title: "Din",
        icon: "🕌",
        words: [
            { ar: "إِسْلَام", tr: "Islom", uz: "Islom", icon: "☪️" },
            { ar: "قُرْآن", tr: "Qur'on", uz: "Qur'on", icon: "📖" },
            { ar: "صَلَاة", tr: "Solat", uz: "Namoz", icon: "🤲" },
            { ar: "زَكَاة", tr: "Zakat", uz: "Zakot", icon: "💰" },
            { ar: "صَوْم", tr: "Sovm", uz: "Ro'za", icon: "🌙" },
            { ar: "حَجّ", tr: "Hajj", uz: "Haj", icon: "🕋" },
            { ar: "مَسْجِد", tr: "Masjid", uz: "Masjid", icon: "🕌" }
        ]
    },
    {
        id: "months",
        title: "Oylar",
        icon: "📆",
        words: [
            { ar: "يَنَايِر / كَانُونُ الثَّانِي", tr: "Yanayir / Kanunus-sani", uz: "Yanvar", icon: "❄️" },
            { ar: "فِبْرَايِر / شُبَاط", tr: "Fibrayir / Shubat", uz: "Fevral", icon: "☃️" },
            { ar: "مَارِس / آذَار", tr: "Maris / Azar", uz: "Mart", icon: "🌷" },
            { ar: "أَبْرِيل / نَيْسَان", tr: "Abril / Naysan", uz: "Aprel", icon: "🌧️" },
            { ar: "مَايُو / أَيَّار", tr: "Mayu / Ayyar", uz: "May", icon: "🌸" },
            { ar: "يُونْيُو / حَزِيرَان", tr: "Yunyu / Haziron", uz: "Iyun", icon: "☀️" },
            { ar: "يُولْيُو / تَمُّوز", tr: "Yulyu / Tammuz", uz: "Iyul", icon: "😎" },
            { ar: "أَغُسْطُس / آب", tr: "Ag'ustus / Ob", uz: "Avgust", icon: "🍉" },
            { ar: "سِبْتَمْبِر / أَيْلُول", tr: "Sibtambir / Aylül", uz: "Sentyabr", icon: "🍂" },
            { ar: "أُكْتُوبَر / تِشْرِينُ الأَوَّل", tr: "Uktubar / Tishrinul-avval", uz: "Oktyabr", icon: "🍁" },
            { ar: "نُوفَمْبَر / تِشْرِينُ الثَّانِي", tr: "Nufambar / Tishrinus-sani", uz: "Noyabr", icon: "🌧️" },
            { ar: "دِيسَمْبَر / كَانُونُ الأَوَّل", tr: "Disambar / Kanunul-avval", uz: "Dekabr", icon: "🧣" },
            { ar: "رَمَضَان", tr: "Ramazon", uz: "Ramazon oyi", icon: "🌙" }
        ]
    },
    {
        id: "clothes",
        title: "Kiyim-kechak",
        icon: "👕",
        words: [
            { ar: "قَمِيص", tr: "Qomis", uz: "Ko'ylak (erkaklar uchun)", icon: "👔" },
            { ar: "فُسْتَان", tr: "Fustan", uz: "Ko'ylak (ayollar uchun)", icon: "👗" },
            { ar: "بِنْطَال", tr: "Bintol", uz: "Shim", icon: "👖" },
            { ar: "حِذَاء", tr: "Hiza'", uz: "Oyoq kiyimi", icon: "👞" },
            { ar: "قُبَّعَة", tr: "Qubba'a", uz: "Shlyapa / Bosh kiyim", icon: "👒" },
            { ar: "مِعْطَف", tr: "Mi'tof", uz: "Palto", icon: "🧥" },
            { ar: "جَوْرَب", tr: "Javrob", uz: "Paypoq", icon: "🧦" },
            { ar: "حِزَام", tr: "Hizam", uz: "Kamar", icon: "🎗️" },
            { ar: "نَظَّارَة", tr: "Nazzora", uz: "Ko'zoynak", icon: "👓" }
        ]
    },
    {
        id: "animals",
        title: "Hayvonlar",
        icon: "🦁",
        words: [
            { ar: "قِطَّة", tr: "Qitto", uz: "Mushuk", icon: "🐱" },
            { ar: "كَلْب", tr: "Kalb", uz: "It", icon: "🐶" },
            { ar: "حِصَان", tr: "Hison", uz: "Ot", icon: "🐴" },
            { ar: "بَقَرَة", tr: "Baqoro", uz: "Sigir", icon: "🐮" },
            { ar: "خَرُوف", tr: "Xoruf", uz: "Qo'y", icon: "🐑" },
            { ar: "أَسَد", tr: "Asad", uz: "Arslon", icon: "🦁" },
            { ar: "فِيل", tr: "Fil", uz: "Fil", icon: "🐘" },
            { ar: "طَائِر", tr: "Toir", uz: "Qush", icon: "🐦" },
            { ar: "سَمَكَة", tr: "Samaka", uz: "Baliq", icon: "🐟" }
        ]
    },
    {
        id: "professions",
        title: "Kasblar",
        icon: "👨‍🏫",
        words: [
            { ar: "مُعَلِّم", tr: "Mu'allim", uz: "O'qituvchi", icon: "👨‍🏫" },
            { ar: "طَبِيب", tr: "Tobib", uz: "Shifokor", icon: "👨‍⚕️" },
            { ar: "مُهَنْدِس", tr: "Muhandis", uz: "Muhandis", icon: "👷" },
            { ar: "فَلَّاح", tr: "Fallah", uz: "Dehqon", icon: "👨‍🌾" },
            { ar: "طَبَّاخ", tr: "Tobbox", uz: "Oshpaz", icon: "👨‍🍳" },
            { ar: "شُرْطِيّ", tr: "Shurţiy", uz: "Politsiyachi", icon: "👮" },
            { ar: "طَيَّار", tr: "Toyyar", uz: "Uchuvchi", icon: "👨‍✈️" },
            { ar: "تَاجِر", tr: "Tajir", uz: "Savdogar", icon: "💼" },
            { ar: "نَجَّار", tr: "Najjor", uz: "Duradgor", icon: "🪚" }
        ]
    },
    {
        id: "transport",
        title: "Transportlar",
        icon: "🚗",
        words: [
            { ar: "سَيَّارَة", tr: "Sayyara", uz: "Avtomobil", icon: "🚗" },
            { ar: "حَافِلَة", tr: "Hafila", uz: "Avtobus", icon: "🚌" },
            { ar: "قِطَار", tr: "Qitor", uz: "Poyezd", icon: "🚂" },
            { ar: "طَائِرَة", tr: "Toira", uz: "Samolyot", icon: "✈️" },
            { ar: "سَفِينَة", tr: "Safina", uz: "Kema", icon: "🚢" },
            { ar: "دَرَّاجَة", tr: "Darroja", uz: "Velosiped", icon: "🚲" },
            { ar: "تَاكْسِي / سَيَّارَة أُجْرَة", tr: "Taksi / Sayyarato ujra", uz: "Taksi", icon: "🚕" }
        ]
    },
    {
        id: "house",
        title: "Uy jihozlari",
        icon: "🛋️",
        words: [
            { ar: "بَاب", tr: "Bob", uz: "Eshik", icon: "🚪" },
            { ar: "نَافِذَة", tr: "Nafiza", uz: "Deraza", icon: "🪟" },
            { ar: "سَرِير", tr: "Sarir", uz: "Kravat", icon: "🛏️" },
            { ar: "طَاوِلَة", tr: "Tovila", uz: "Stol", icon: "🪑" },
            { ar: "كُرْسِيّ", tr: "Kursiy", uz: "Stul", icon: "🪑" },
            { ar: "تِلْفَاز", tr: "Tilfaz", uz: "Televizor", icon: "📺" },
            { ar: "حَاسُوب", tr: "Hasub", uz: "Kompyuter", icon: "💻" },
            { ar: "ثَلَّاجَة", tr: "Sallaja", uz: "Muzlatgich", icon: "❄️" },
            { ar: "مِصْبَاح", tr: "Misboh", uz: "Chiroq", icon: "💡" }
        ]
    },
    {
        id: "weather",
        title: "Ob-havo",
        icon: "☁️",
        words: [
            { ar: "جَوّ", tr: "Javv", uz: "Ob-havo", icon: "☁️" },
            { ar: "شَمْس", tr: "Shams", uz: "Quyosh", icon: "☀️" },
            { ar: "مَطَر", tr: "Motor", uz: "Yomg'ir", icon: "🌧️" },
            { ar: "ثَلْج", tr: "Salj", uz: "Qor", icon: "❄️" },
            { ar: "رِيح", tr: "Riyh", uz: "Shamol", icon: "💨" },
            { ar: "سَحَاب", tr: "Sahab", uz: "Bulut", icon: "☁️" },
            { ar: "حَارّ", tr: "Horr", uz: "Issiq", icon: "🔥" },
            { ar: "بَارِد", tr: "Borid", uz: "Sovuq", icon: "❄️" }
        ]
    },
    {
        id: "time",
        title: "Vaqt",
        icon: "⌚",
        words: [
            { ar: "سَاعَة", tr: "Sa'a", uz: "Soat", icon: "⌚" },
            { ar: "دَقِيقَة", tr: "Saniya", uz: "Soniya", icon: "⌛" },
            { ar: "الْيَوْم", tr: "Al-yavm", uz: "Bugun", icon: "📅" },
            { ar: "أَمْس", tr: "Ams", uz: "Kecha", icon: "⬅️" },
            { ar: "غَدًا", tr: "Godan", uz: "Ertaga", icon: "➡️" },
            { ar: "أُسْبُوع", tr: "Usbu'", uz: "Hafta", icon: "🗓️" },
            { ar: "شَهْر", tr: "Shahr", uz: "Oy", icon: "🌙" }
        ]
    },
    {
        id: "animals",
        title: "Hayvonlar",
        icon: "🦁",
        words: [
            { ar: "قِطَّة", tr: "Qitto", uz: "Mushuk", icon: "🐱" },
            { ar: "كَلْب", tr: "Kalb", uz: "It", icon: "🐶" },
            { ar: "حِصَان", tr: "Hison", uz: "Ot", icon: "🐴" },
            { ar: "بَقَرَة", tr: "Baqoro", uz: "Sigir", icon: "🐮" },
            { ar: "خَرُوف", tr: "Xoruf", uz: "Qo'y", icon: "🐑" },
            { ar: "أَسَد", tr: "Asad", uz: "Arslon", icon: "🦁" },
            { ar: "فِيل", tr: "Fil", uz: "Fil", icon: "🐘" },
            { ar: "قِرْد", tr: "Qird", uz: "Maymun", icon: "🐒" }
        ]
    },
    {
        id: "professions",
        title: "Kasblar",
        icon: "👨‍🏫",
        words: [
            { ar: "مُعَلِّم", tr: "Mu'allim", uz: "O'qituvchi", icon: "👨‍🏫" },
            { ar: "طَبِيب", tr: "Tobib", uz: "Shifokor", icon: "👨‍⚕️" },
            { ar: "مُهَنْدِس", tr: "Muhandis", uz: "Muhandis", icon: "👷" },
            { ar: "طَيَّار", tr: "Toyyar", uz: "Uchuvchi", icon: "👨‍✈️" },
            { ar: "تَاجِر", tr: "Tajir", uz: "Savdogar", icon: "💼" },
            { ar: "فَلَّاح", tr: "Fallah", uz: "Dehqon", icon: "👨‍🌾" }
        ]
    }
];

let currentArabicChar = null;

window.openArabicModal = function () {
    openModal('arabic-modal');
    renderArabicAlphabet();
    renderArabicGrammar();
    renderArabicLessons();
    renderVocabCategories();
};

window.switchArabicTab = function (tab) {
    document.querySelectorAll('.arb-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.arb-section').forEach(s => s.classList.add('hidden'));

    event.currentTarget.classList.add('active');
    document.getElementById(`arabic-${tab}-section`).classList.remove('hidden');

    // Reset vocab view if switching back to vocab tab
    if (tab === 'vocab') {
        closeVocabCategory();
    }
};

function renderVocabCategories() {
    const grid = document.getElementById('vocab-categories');
    if (!grid) return;
    grid.innerHTML = '';
    arabicVocabData.forEach(category => {
        const div = document.createElement('div');
        div.className = 'vocab-category-card premium-hover';
        div.innerHTML = `
            <div class="vocab-icon-wrap">
                <span class="vocab-icon">${category.icon}</span>
            </div>
            <h4>${category.title}</h4>
            <span class="vocab-count">${category.words.length} ta so'z</span>
        `;
        div.onclick = () => openVocabCategory(category.id);
        grid.appendChild(div);
    });
}

function openVocabCategory(categoryId) {
    const category = arabicVocabData.find(c => c.id === categoryId);
    if (!category) return;

    document.getElementById('vocab-categories').classList.add('hidden');
    const wordListSection = document.getElementById('vocab-word-list');
    wordListSection.classList.remove('hidden');

    document.getElementById('vocab-category-title').innerHTML = `${category.icon} ${category.title}`;

    const grid = document.getElementById('vocab-words-grid');
    grid.innerHTML = '';

    category.words.forEach(word => {
        const div = document.createElement('div');
        div.className = 'vocab-word-card';
        div.innerHTML = `
            <div class="word-card-front">
                <span class="word-icon">${word.icon}</span>
                <span class="word-uz">${word.uz}</span>
            </div>
            <div class="word-card-right">
                <span class="word-ar">${word.ar || word['مَسَاءَ الْخَيْر']}</span>
                <span class="word-tr">[${word.tr}]</span>
            </div>
        `;
        // Simple click to copy or listen (placeholder)
        div.onclick = () => showToast(`"${word.uz}" so'zi xotiraga olindi (demo)`, "info");
        grid.appendChild(div);
    });
}

window.closeVocabCategory = function () {
    document.getElementById('vocab-categories').classList.remove('hidden');
    document.getElementById('vocab-word-list').classList.add('hidden');
};

function renderArabicAlphabet() {
    const grid = document.getElementById('arabic-grid');
    if (!grid) return;
    grid.innerHTML = '';
    arabicAlphabetData.forEach(item => {
        const div = document.createElement('div');
        div.className = 'arabic-char-card';
        div.innerHTML = `
            <div class="arb-card-visual">${item.icon}</div>
            <span class="arb-letter">${item.char}</span>
            <div class="arb-card-info">
                <span class="arb-name">${item.name}</span>
                <span class="arb-trans">[${item.trans}]</span>
            </div>
        `;
        div.onclick = () => showArabicDetail(item);
        grid.appendChild(div);
    });
}

function showArabicDetail(item) {
    currentArabicChar = item;
    document.getElementById('arabic-grid').classList.add('hidden');
    document.getElementById('arabic-detail').classList.remove('hidden');

    document.getElementById('detail-char').innerText = item.char;
    document.getElementById('detail-name').innerText = item.name;
    document.getElementById('detail-trans').innerText = `[ ${item.trans} ]`;
    document.getElementById('detail-pronunciation').innerHTML = `
        <p><strong>Talaffuz:</strong> ${item.pron}</p>
        <div class="visual-word-box">
            <span class="visual-icon">${item.icon}</span>
            <span class="visual-text">${item.visual_word}</span>
        </div>
    `;
}

window.closeArabicDetail = function () {
    document.getElementById('arabic-grid').classList.remove('hidden');
    document.getElementById('arabic-detail').classList.add('hidden');
};

function renderArabicGrammar() {
    const list = document.getElementById('grammar-list');
    if (!list) return;
    list.innerHTML = '';
    arabicGrammarData.forEach(item => {
        const div = document.createElement('div');
        div.className = 'grammar-card';
        div.innerHTML = `
            <div class="grammar-card-header">
                <div class="grammar-icon-box"><i class="fas ${item.icon}"></i></div>
                <h3>${item.title}</h3>
            </div>
            <div class="grammar-card-body">
                <p>${item.desc}</p>
                <div class="grammar-example-grid">
                    <div class="example-box">
                        <span class="example-lbl">Arabcha</span>
                        <span class="example-ar">${item.example_ar}</span>
                    </div>
                    <div class="example-box">
                        <span class="example-lbl">O'qilishi</span>
                        <span class="example-tr">${item.example_tr}</span>
                    </div>
                </div>
            </div>
        `;
        list.appendChild(div);
    });
}

const arabicLessonsData = [
    {
        id: 'alphabet-video',
        icon: '🔤',
        title: "Alifbo Darslari",
        desc: "Arab alifbosini video orqali noldan o'rganing",
        videos: [
            { title: "7 Daqiqada Arab alifbosini o'rganing", ytId: "K8N_fSJRq0U", duration: "07:15" },
            { title: "Arab alifbosi: 1-dars (Muqaddima)", ytId: "vA4o_R9S_pU", duration: "12:30" },
            { title: "Muallimi Soniy: 1-dars", ytId: "5pUuO-mS7Xw", duration: "15:45" },
            { title: "Harflar talaffuzi va yozilishi", ytId: "v8-L6QfA70o", duration: "18:00" }
        ]
    },
    {
        id: 'grammar-video',
        icon: '📖',
        title: "Grammatika Darslari",
        desc: "Arab tili grammatikasini o'zbek tilida o'rganing",
        videos: [
            { title: "Grammatika: 1-dars (Ko'rsatish olmoshi)", ytId: "q_v53P8hP8M", duration: "10:15" },
            { title: "Durusul Lug'at: 1-dars", ytId: "XjeoD8XJ5hM", duration: "11:40" },
            { title: "Ism, Fe'l va Harf tushunchasi", ytId: "kYIIfiN_T6k", duration: "13:55" },
            { title: "Mubtado va Xabar qoidalari", ytId: "o-aFqA-k-W4", duration: "16:10" }
        ]
    },
    {
        id: 'conversation-video',
        icon: '🗣️',
        title: "Suhbat Darslari",
        desc: "Arabcha so'zlashuv tilini amalda o'rganing",
        videos: [
            { title: "Salomlashish va tanishuv", ytId: "jW-8S0H-Gk8", duration: "08:00" },
            { title: "Kundalik iboralar va muloqot", ytId: "9gA4tT4T_w8", duration: "09:30" },
            { title: "O'zini tanishtirish darsi", ytId: "bCoDms_f1vI", duration: "10:20" },
            { title: "Yo'l so'rash va tushuntirish", ytId: "XjeoD8XJ5hM", duration: "09:45" }
        ]
    },
    {
        id: 'tajweed-video',
        icon: '📿',
        title: "Tajvid Darslari",
        desc: "Qur'onni to'g'ri o'qish qoidalarini o'rganing",
        videos: [
            { title: "Tajvid: Kirish va asoslar", ytId: "kYIIfiN_T6k", duration: "15:00" },
            { title: "Mad va Qalqala qoidalari", ytId: "XjeoD8XJ5hM", duration: "12:30" },
            { title: "Idgom va Ixfo qoidalari", ytId: "bCoDms_f1vI", duration: "11:50" }
        ]
    }
];

let currentLessonCategory = null;

function renderArabicLessons() {
    const grid = document.getElementById('lessons-grid');
    if (!grid) return;
    grid.innerHTML = '';
    arabicLessonsData.forEach(item => {
        const div = document.createElement('div');
        div.className = 'lesson-card premium-hover';
        div.innerHTML = `
            <div class="lesson-icon-wrap">
                <span class="lesson-icon">${item.icon}</span>
            </div>
            <div class="lesson-info">
                <h4>${item.title}</h4>
                <p>${item.desc}</p>
                <span class="lesson-video-count"><i class="fas fa-video"></i> ${item.videos.length} ta video</span>
            </div>
            <div class="lesson-action"><i class="fas fa-chevron-right"></i></div>
        `;
        div.onclick = () => openLessonCategory(item.id);
        grid.appendChild(div);
    });
}

window.openLessonCategory = function (categoryId) {
    const category = arabicLessonsData.find(c => c.id === categoryId);
    if (!category) return;
    currentLessonCategory = category;

    const grid = document.getElementById('lessons-grid');
    const detailView = document.getElementById('lesson-detail-view');
    const titleEl = document.getElementById('lesson-detail-title');
    const listEl = document.getElementById('lesson-videos-list');

    if (grid) grid.classList.add('hidden');
    if (detailView) detailView.classList.remove('hidden');
    if (titleEl) titleEl.innerHTML = `${category.icon} ${category.title}`;

    if (listEl) {
        listEl.innerHTML = '';
        category.videos.forEach((video, idx) => {
            const item = document.createElement('div');
            item.className = 'video-list-item';
            item.innerHTML = `
                <div class="vid-thumb">
                    <img src="https://img.youtube.com/vi/${video.ytId}/mqdefault.jpg" alt="${video.title}">
                    <div class="vid-play-overlay"><i class="fas fa-play"></i></div>
                </div>
                <div class="vid-info">
                    <h4>${video.title}</h4>
                    <span class="vid-duration"><i class="fas fa-clock"></i> ${video.duration}</span>
                </div>
            `;
            item.onclick = () => playLesson(idx);
            listEl.appendChild(item);
        });
    }

    // Auto load the first video (without autoplay)
    if (category.videos.length > 0) {
        setTimeout(() => playLesson(0, false), 100);
    }
};

window.playLesson = function (idx, autoplay = true) {
    const category = currentLessonCategory;
    if (!category) return;
    const video = category.videos[idx];
    if (!video) return;

    const iframe = document.getElementById('lesson-video-iframe');
    const lessonTitle = document.getElementById('lesson-video-title');
    const youtubeBtn = document.getElementById('youtube-fallback-btn');

    if (iframe) {
        const playParam = autoplay ? '1' : '0';
        // Removed origin parameter to avoid "null" issues on local file:/// access
        const newSrc = `https://www.youtube.com/embed/${video.ytId}?autoplay=${playParam}&rel=0`;

        // Only update if src is different to avoid unnecessary flickering
        if (iframe.src !== newSrc) {
            iframe.src = newSrc;
        }
    }

    if (lessonTitle) lessonTitle.textContent = video.title;
    if (youtubeBtn) {
        youtubeBtn.href = `https://www.youtube.com/watch?v=${video.ytId}`;
    }

    // Mark active item
    document.querySelectorAll('.video-list-item').forEach((el, i) => {
        el.classList.toggle('active', i === idx);
    });
};

window.backToLessonsGrid = function () {
    const grid = document.getElementById('lessons-grid');
    const detailView = document.getElementById('lesson-detail-view');
    const iframe = document.getElementById('lesson-video-iframe');

    if (iframe) iframe.src = '';
    if (detailView) detailView.classList.add('hidden');
    if (grid) grid.classList.remove('hidden');
};

window.playCurrentArabicSound = function () {
    const item = currentArabicChar;
    if (!item) return;
    showToast(`"${item.char}" (${item.name}) harfi talaffuzi tinglanmoqda...`, "info");
    // Play a generic click or visual feedback
    const btn = document.getElementById('detail-play-btn');
    if (btn) {
        btn.classList.add('pulse-active');
        setTimeout(() => btn.classList.remove('pulse-active'), 1000);
    }
};

/* ==========================================
   AI CHAT (SUHBAT) LOGIC
   ========================================== */

window.toggleAIChatSettings = function () {
    const settings = document.getElementById('chat-settings');
    settings.classList.toggle('hidden');
    // Load pre-existing key if any
    const savedKey = localStorage.getItem('GEMINI_API_KEY');
    if (savedKey) {
        document.getElementById('gemini-api-key').value = savedKey;
    }
};

window.saveAISettings = function () {
    const key = document.getElementById('gemini-api-key').value.trim();
    if (key) {
        localStorage.setItem('GEMINI_API_KEY', key);
        showToast("AI Sozlamalari saqlandi!", "success");
        toggleAIChatSettings();
    } else {
        localStorage.removeItem('GEMINI_API_KEY');
        showToast("API kalit o'chirildi. Mock rejimiga qaytildi.", "info");
        toggleAIChatSettings();
    }
};

let chatHistory = [];

function parseMarkdown(text) {
    if (!text) return "";
    let html = text
        // Escape HTML
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        // Bold: **text**
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        // Italic: *text*
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        // Inline code: `code`
        .replace(/`(.*?)`/g, '<code>$1</code>')
        // New lines to <br>
        .replace(/\n/g, '<br>')
        // Lists: - item or * item
        .replace(/^[*-]\s+(.*)/gm, '<li>$1</li>');

    // Wrap list items in <ul>
    if (html.includes('<li>')) {
        html = html.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');
    }

    return html;
}

async function callGeminiAPI(prompt) {
    const apiKey = localStorage.getItem('GEMINI_API_KEY');
    if (!apiKey) return null;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    // Build history-aware contents
    const contents = chatHistory.map(entry => ({
        role: entry.role === 'user' ? 'user' : 'model',
        parts: [{ text: entry.text }]
    }));

    // Add current prompt
    contents.push({
        role: 'user',
        parts: [{ text: prompt }]
    });

    const requestBody = {
        contents: contents,
        system_instruction: {
            parts: [{ text: 'Siz "Nur AI" ismli aqlli yordamchisiz. Foydalanuvchi bilan do\'stona va bilimdon tarzda muloqot qiling. Javoblaringizni asosan O\'zbek tilida bering. Agar foydalanuvchi arab tili haqida so\'rasa, unga darslarimiz va lug\'atlarimizni tavsiya qiling. Markdown formatidan (bold, lists) foydalaning. Arabcha so\'zlarni hamisha tarjimasi va talaffuzi bilan bering.' }]
        }
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody)
        });

        const data = await response.json();
        if (data.candidates && data.candidates[0].content.parts[0].text) {
            const aiText = data.candidates[0].content.parts[0].text;
            // Save to history
            chatHistory.push({ role: 'user', text: prompt });
            chatHistory.push({ role: 'model', text: aiText });
            // Limit history
            if (chatHistory.length > 20) chatHistory = chatHistory.slice(-20);

            return { text: aiText };
        }
        throw new Error("API'dan noto'g'ri javob keldi");
    } catch (error) {
        console.error("Gemini API Error:", error);
        return { text: "Kechirasiz, AI bilan bog'lanishda xatolik yuz berdi. API kalitini tekshiring yoki keyinroq urinib ko'ring." };
    }
}

window.sendMessage = async function () {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    // Add user message
    addMessageToChat('user', msg);
    input.value = '';

    // Show typing indicator
    const typing = document.getElementById('chat-typing');
    typing.classList.remove('hidden');
    scrollToBottom();

    const apiKey = localStorage.getItem('GEMINI_API_KEY');

    // Fetch AI response
    try {
        let response;
        if (apiKey) {
            response = await callGeminiAPI(msg);
        } else {
            // Fallback to Mock with 1.5s delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            response = getAIResponse(msg.toLowerCase());
        }

        typing.classList.add('hidden');
        addMessageToChat('ai', response.text, response.arabic);
        scrollToBottom();
    } catch (e) {
        typing.classList.add('hidden');
        addMessageToChat('ai', "Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.");
    }
};

function addMessageToChat(type, text, arabic = null) {
    const container = document.getElementById('chat-messages');
    if (!container) return;

    const div = document.createElement('div');
    div.className = `message ${type}`;

    let content = '';
    if (arabic) {
        content += `<span class="arabic-text">${arabic}</span>`;
    }

    // Use markdown parser
    const formattedText = parseMarkdown(text);
    content += `<div class="msg-text">${formattedText}</div>`;

    div.innerHTML = content;
    container.appendChild(div);
}

function scrollToBottom() {
    const container = document.getElementById('chat-messages');
    if (container) {
        container.scrollTop = container.scrollHeight;
    }
}

function getAIResponse(input) {
    const text = input.toLowerCase();

    // Language Detection (Simple)
    const isEnglish = /[a-zA-Z]/.test(text) && !text.includes('sh') && !text.includes('ch') && !text.includes('o\'') && !text.includes('g\'');
    const isRussian = /[а-яА-Я]/.test(text);
    const isUzbek = text.includes('mi') || text.includes('va') || text.includes('uchun') || text.includes('bor') || text.includes('yo\'q') || text.includes('nima');

    // 1. ISLAMIC TOPICS
    if (text.includes('namoz') || text.includes('solat') || text.includes('prayer')) {
        return {
            arabic: "الصلاة عماد الدين",
            text: "Namoz dinning ustunidir. Dasturimizning asosiy sahifasida namoz vaqtlari va 'Namoz O'qish' bo'limida o'rganish darslari mavjud."
        };
    }
    if (text.includes('zakot') || text.includes('zakat')) {
        return {
            arabic: "وآتوا الزكاة",
            text: "Zakot - islomning besh ustunidan biridir. Dasturimizda 'Zakot' kalkulyatori bor, u orqali hisoblashingiz mumkin."
        };
    }
    if (text.includes('quron') || text.includes('quran') || text.includes('oyat')) {
        return {
            arabic: "إنا نحن نزلنا الذكر",
            text: "Qur'oni Karimni 'Duolar va Suralar' bo'limida audio va tarjimasi bilan tinglashingiz mumkin."
        };
    }

    // 2. GREETINGS
    if (text.includes('salom') || text.includes('assalom') || text.includes('hello') || text.includes('привет')) {
        return {
            arabic: "أهلاً وسهلاً بك",
            text: "Assalomu alaykum! Men Nur AI — sizning aqlli yordamchingizman. Sizga qanday yordam bera olaman?"
        };
    }

    // 3. GENERAL KNOWLEDGE / CAPABILITIES
    if (text.includes('kim') || text.includes('nimasiz') || text.includes('who are you')) {
        return {
            arabic: "أنا هنا لمساعدتك",
            text: "Men Nur AI — sizning aqlli yordamchingizman. Men islomiy bilimlar, arab tili o'rganish va kunlik ibodatlaringizda yordam berish uchun yaratilganman. Qanday savolingiz bor?"
        };
    }

    if (text.includes('poytaxt') || text.includes('capital')) {
        if (text.includes('o\'zbekiston') || text.includes('uzbekistan')) {
            return { text: "O'zbekistonning poytaxti — Toshkent shahri." };
        }
        return { text: "Qaysi davlatning poytaxtini bilishni istaysiz?" };
    }

    // 4. LANGUAGE SPECIFIC MOCK (Russian/English)
    if (isRussian) {
        return {
            text: "Я понимаю русский язык. Я ваш умный помощник Нур AI. Чем я могу вам помочь?"
        };
    }
    if (isEnglish) {
        return {
            text: "I understand English. I am Nur AI, your smart assistant. How can I help you today?"
        };
    }

    // 5. RAMADAN SPECIFIC
    if (text.includes('ramazon') || text.includes('roza') || text.includes('iftar') || text.includes('suhoor')) {
        return {
            arabic: "رمضان كريم",
            text: "Ramazon oyi — rahmat va mag'firat oyidir. Ro'za tutish, duo qilish va xayrli amallar qilish vaqtidir. Taqvimimizda barcha vaqtlar aniq ko'rsatilgan."
        };
    }

    // 7. ARABIC LEARNING
    if (text.includes('arab tili') || text.includes('arabic') || text.includes('o\'rganish')) {
        return {
            arabic: "اللغة العربية لغة القرآن",
            text: "Arab tili - Qur'on tilidir. Dasturimizning 'Arab Tili' bo'limida alifbo, lug'at va video darslar orqali o'rganishingiz mumkin. Qaysi bo'limdan boshlamoqchisiz?"
        };
    }
    if (text.includes('rahmat') || text.includes('thanks') || text.includes('спасибо')) {
        return {
            arabic: "عفواً، لا شكر على واجب",
            text: "Arzimaydi! Sizga yordam berganimdan xursandman. Yana qanday savollaringiz bor?"
        };
    }

    // 8. DEFAULT RESPONSE
    return {
        text: "Xabaringizni tushundim. Hozirda muloqotni yaxshilash ustida ishlayapman. Arab tili yoki ramazon bo'yicha savollaringiz bo'lsa beravering!"
    };
}

/* ==========================================
   MOVIES (KINOLAR) LOGIC
   ========================================== */
const moviesData = {
    islamic: [
        { title: "Zamin farzandi (Abu Turob)", ytId: "yP8yJ40LIt4", duration: "1:25:00", thumb: "https://img.youtube.com/vi/yP8yJ40LIt4/mqdefault.jpg" },
        { title: "Robiya (Islomiy kino)", ytId: "vBqQ2kKXU8o", duration: "1:15:00", thumb: "https://img.youtube.com/vi/vBqQ2kKXU8o/mqdefault.jpg" },
        { title: "Istig'for", ytId: "J8aQ1XmJ4Zc", duration: "50:00", thumb: "https://img.youtube.com/vi/J8aQ1XmJ4Zc/mqdefault.jpg" },
        { title: "Bizni kechiring", ytId: "6XyZ8p_hLqo", duration: "1:10:00", thumb: "https://img.youtube.com/vi/6XyZ8p_hLqo/mqdefault.jpg" },
        { title: "Solih Gunohkor", ytId: "l8h1Xg_TQq8", duration: "45:00", thumb: "https://img.youtube.com/vi/l8h1Xg_TQq8/mqdefault.jpg" }
    ],
    series: [
        { title: "Imom Buxoriy (1-qism)", ytId: "XjeoD8XJ5hM", duration: "30:00", thumb: "https://img.youtube.com/vi/XjeoD8XJ5hM/mqdefault.jpg" },
        { title: "Umar ibn Xattob (1-qism)", ytId: "9gA4tT4T_w8", duration: "45:00", thumb: "https://img.youtube.com/vi/9gA4tT4T_w8/mqdefault.jpg" }
    ],
    cartoons: [
        { title: "Payg'ambarlar qissasi", ytId: "kYIIfiN_T6k", duration: "15:00", thumb: "https://img.youtube.com/vi/kYIIfiN_T6k/mqdefault.jpg" },
        { title: "Islom nuri (Multfilm)", ytId: "9gA4tT4T_w8", duration: "20:00", thumb: "https://img.youtube.com/vi/9gA4tT4T_w8/mqdefault.jpg" }
    ]
};

let currentMovieCategory = 'islamic';

window.openMoviesModal = function () {
    openModal('movies-modal');
    renderMovies(currentMovieCategory);
    // Auto play first movie if no youtube video is loaded
    const iframe = document.getElementById('movie-video-iframe');
    if (iframe && (!iframe.src || !iframe.src.includes('youtube.com')) && moviesData[currentMovieCategory].length > 0) {
        playMovie(moviesData[currentMovieCategory][0].ytId, moviesData[currentMovieCategory][0].title);
    }
};

window.switchMovieCategory = function (category) {
    currentMovieCategory = category;
    document.querySelectorAll('.mov-tab').forEach(t => t.classList.toggle('active', t.getAttribute('onclick').includes(category)));
    renderMovies(category);
};

window.renderMovies = function (category, filter = "") {
    const grid = document.getElementById('movie-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const movies = moviesData[category].filter(m => m.title.toLowerCase().includes(filter.toLowerCase()));

    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        const iframe = document.getElementById('movie-video-iframe');
        if (iframe && iframe.src.includes(movie.ytId)) card.classList.add('active');

        card.innerHTML = `
            <div class="movie-thumb">
                <img src="${movie.thumb}" alt="${movie.title}">
                <div class="play-small-icon"><i class="fas fa-play"></i></div>
            </div>
            <div class="movie-info">
                <h4>${movie.title}</h4>
                <span><i class="fas fa-clock"></i> ${movie.duration}</span>
            </div>
        `;
        card.onclick = () => playMovie(movie.ytId, movie.title);
        grid.appendChild(card);
    });
};

window.playMovie = function (ytId, title) {
    const iframe = document.getElementById('movie-video-iframe');
    const titleEl = document.getElementById('movie-playing-title');
    const ytLink = document.getElementById('movie-yt-link');

    if (iframe) {
        iframe.src = `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`;
    }
    if (titleEl) titleEl.textContent = title;
    if (ytLink) ytLink.href = `https://www.youtube.com/watch?v=${ytId}`;

    // Highlight active card
    document.querySelectorAll('.movie-card').forEach(card => {
        const isThis = card.querySelector('h4').textContent === title;
        card.classList.toggle('active', isThis);
    });
};

window.handleMovieSearch = function (query) {
    renderMovies(currentMovieCategory, query);
};

window.openDuas = function () {
    openModal('duas-modal');
    // Default to surahs if nothing loaded
    const grid = document.getElementById('library-list');
    if (grid && grid.children.length === 0) {
        switchDuaLibrary('surahs');
    }
    // Fix map just in case (though it's in main layout)
    if (map) map.invalidateSize();
};

window.openModal = function (id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('active-modal');
        document.body.style.overflow = 'hidden';
    }
};

window.closeModal = function (id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('active-modal');
        document.body.style.overflow = 'auto';

        // Stop video if guide modal is closed
        if (id === 'guide-modal' && videoFrame) {
            videoFrame.src = "";
        }

        // Stop video if movies modal is closed
        if (id === 'movies-modal') {
            const iframe = document.getElementById('movie-video-iframe');
            if (iframe) iframe.src = "";
        }
    }
};

window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        window.closeModal(event.target.id);
    }
};

window.openMap = function () {
    const section = document.getElementById('map-section-panel');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
};

window.locateUser = function () {
    if (!navigator.geolocation) {
        alert("Geolocation brauzeringizda qo'llab-quvvatlanmaydi.");
        return;
    }

    const routeInfo = document.getElementById('route-info');
    const statusText = document.getElementById('nearest-masjid-text');

    navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;

        if (userMarker) map.removeLayer(userMarker);
        if (userPulse) map.removeLayer(userPulse);

        // Pulsing Discovery Radius
        userPulse = L.circle([latitude, longitude], {
            radius: 500, // 500m
            className: 'user-location-pulse pulse-anim'
        }).addTo(map);

        userMarker = L.circleMarker([latitude, longitude], {
            radius: 8,
            fillColor: "#00e5ff",
            color: "#fff",
            weight: 2,
            opacity: 1,
            fillOpacity: 1
        }).addTo(map);

        map.flyTo([latitude, longitude], 14);

        // Find nearest mosque
        let nearest = null;
        let minDist = Infinity;

        mosqueData.forEach(m => {
            const dist = getDistance(latitude, longitude, m.lat, m.lng);
            if (dist < minDist) {
                minDist = dist;
                nearest = m;
            }
        });

        if (nearest) {
            routeInfo.classList.remove('hidden');
            statusText.innerHTML = `Yaqin masjid: <strong>${nearest.name}</strong> (~${minDist.toFixed(1)} km)`;

            const actions = document.getElementById('transport-actions');
            actions.innerHTML = `
                <a href="https://www.google.com/maps/dir/?api=1&destination=${nearest.lat},${nearest.lng}&travelmode=bus" target="_blank" class="nav-btn google">
                    <i class="fas fa-bus"></i> Google (Transport)
                </a>
                <a href="https://yandex.uz/maps/?rtext=~${nearest.lat},${nearest.lng}" target="_blank" class="nav-btn yandex">
                    <i class="fas fa-route"></i> Yandex Xarita
                </a>
            `;
        }
    }, () => {
        alert("Joylashuvingizni aniqlab bo'lmadi. Ruxsat berilganini tekshiring.");
    });
};

window.getRouteTo = function (lat, lng, name) {
    const routeInfo = document.getElementById('route-info');
    const statusText = document.getElementById('nearest-masjid-text');

    routeInfo.classList.remove('hidden');
    statusText.innerHTML = `Yo'nalish: <strong>${name}</strong>`;

    const actions = document.getElementById('transport-actions');
    actions.innerHTML = `
        <a href="https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}" target="_blank" class="nav-btn google">
            <i class="fas fa-directions"></i> Google Maps
        </a>
        <a href="https://yandex.uz/maps/?rtext=~${lat},${lng}" target="_blank" class="nav-btn yandex">
            <i class="fas fa-route"></i> Yandex Xarita
        </a>
    `;
};

function initHolographicTilt() {
    const panels = document.querySelectorAll('.glass-panel');

    panels.forEach(panel => {
        panel.addEventListener('mousemove', (e) => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 25;
            const rotateY = (x - centerX) / 25;

            panel.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

            // Move the gloss effect
            const gloss = panel.querySelector('.holographic-gloss');
            if (gloss) {
                gloss.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.1) 0%, transparent 60%)`;
            }
        });

        panel.addEventListener('mouseleave', () => {
            panel.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            const gloss = panel.querySelector('.holographic-gloss');
            if (gloss) {
                gloss.style.background = `transparent`;
            }
        });

        // Inject holographic gloss layer if not present
        if (!panel.querySelector('.holographic-gloss')) {
            const gloss = document.createElement('div');
            gloss.className = 'holographic-gloss';
            panel.appendChild(gloss);
        }

        // Inject neon border segments
        if (!panel.querySelector('.neon-border-pulse')) {
            const border = document.createElement('div');
            border.className = 'neon-border-pulse';
            panel.appendChild(border);
        }
    });
}

function injectHUDLabels() {
    const panels = document.querySelectorAll('.glass-panel');
    panels.forEach(panel => {
        if (!panel.querySelector('.hud-id-tag')) {
            const tag = document.createElement('div');
            tag.className = 'hud-id-tag';
            tag.innerHTML = `<span class="tag-code">REF-${Math.random().toString(36).substr(2, 4).toUpperCase()}</span>`;
            panel.appendChild(tag);
        }
    });
}

// 6. Moon Phase & Interactive Reveal
function updateMoonPhase() {
    const iconEl = document.getElementById('moon-phase-icon');
    if (!iconEl) return;

    const now = new Date();
    const day = now.getDate(); // Simple mock lunar cycle based on day of month
    const phases = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];
    const index = Math.floor((day % 30) / 3.75) % 8;
    iconEl.innerText = phases[index];
}

// Reveal panels on scroll
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Special case for map
            if (entry.target.id === 'map-section-panel' && map) {
                setTimeout(() => map.invalidateSize(), 300);
            }
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.glass-panel').forEach(panel => {
    revealObserver.observe(panel);
});

function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function initHUDCursor() {
    const cursor = document.getElementById('hud-cursor');
    const xText = document.getElementById('cursor-x');
    const yText = document.getElementById('cursor-y');

    if (!cursor) return;

    window.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        if (xText) xText.textContent = Math.round(e.clientX);
        if (yText) yText.textContent = Math.round(e.clientY);

        if (e.target.closest('.glass-panel, .glass-btn, .tasbih-bubble, .nav-btn, .city-item')) {
            cursor.style.width = '80px';
            cursor.style.height = '80px';
            cursor.style.borderColor = '#ffd700';
        } else {
            cursor.style.width = '60px';
            cursor.style.height = '60px';
            cursor.style.borderColor = '#00e5ff';
        }
    });
}

function handleUISounds() {
    const hoverSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
    const clickSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');

    hoverSound.volume = 0.05;
    clickSound.volume = 0.15;

    document.querySelectorAll('.glass-panel, .glass-btn, .tasbih-bubble, .nav-btn, .city-item, .dua-tab').forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (!globalSettings.uiSounds) return;
            hoverSound.currentTime = 0;
            hoverSound.play().catch(() => { });
        });
        el.addEventListener('click', () => {
            if (!globalSettings.uiSounds) return;
            clickSound.currentTime = 0;
            clickSound.play().catch(() => { });
        });
    });
}

function injectDataStreams() {
    const container = document.body;
    const codes = ["0x4A", "0xFF", "SYS_ALRT", "DATA_PKT", "NODE_8", "LINK_UP", "01101", "SYNC_EN", "X-77", "ID-99"];
    for (let i = 0; i < 12; i++) {
        const stream = document.createElement('div');
        stream.className = 'data-stream';
        stream.style.left = Math.random() * 100 + 'vw';
        stream.style.top = Math.random() * 100 + 'vh';
        stream.style.animation = `dataFloat ${Math.random() * 15 + 10}s linear infinite`;
        stream.style.animationDelay = `-${Math.random() * 15}s`;
        stream.textContent = codes[Math.floor(Math.random() * codes.length)];
        container.appendChild(stream);
    }
}

/* --- Global Settings & Translations --- */
/* --- Global Settings & Translations --- */
const languages = [
    { code: 'uz', name: 'O\'zbekcha', native: 'O\'zbekcha', flag: '🇺🇿' },
    { code: 'ru', name: 'Russian', native: 'Русский', flag: '🇷🇺' },
    { code: 'en', name: 'English', native: 'English', flag: '🇬🇧' },
    { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇸🇦' },
    { code: 'tr', name: 'Turkish', native: 'Türkçe', flag: '🇹🇷' },
    { code: 'fa', name: 'Persian', native: 'فارسی', flag: '🇮🇷' },
    { code: 'kk', name: 'Kazakh', native: 'Қазақша', flag: '🇰🇿' },
    { code: 'ky', name: 'Kyrgyz', native: 'Кыргызcha', flag: '🇰🇬' },
    { code: 'tk', name: 'Turkmen', native: 'Türkmençe', flag: '🇹🇲' },
    { code: 'tg', name: 'Tajik', native: 'Тоҷикӣ', flag: '🇹🇯' },
    { code: 'az', name: 'Azerbaijani', native: 'Azərbaycanca', flag: '🇦🇿' },
    { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪' },
    { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸' },
    { code: 'it', name: 'Italian', native: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', native: 'Português', flag: '🇵🇹' },
    { code: 'zh', name: 'Chinese', native: '中文', flag: '🇨🇳' },
    { code: 'ja', name: 'Japanese', native: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', native: '한국어', flag: '🇰🇷' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
    { code: 'ur', name: 'Urdu', native: 'اردو', flag: '🇵🇰' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', flag: '🇧🇩' },
    { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', flag: '🇮🇩' },
    { code: 'ms', name: 'Malay', native: 'Bahasa Melayu', flag: '🇲🇾' }
];

const translations = {
    uz: {
        title: "Nur Ramazon ✨",
        saharlik: "Saharlik vaqti",
        iftorlik: "Iftorlik vaqti",
        namoz: "Namoz O'qish",
        duolar: "Duolar va Suralar",
        arab: "Arab Tili",
        kinolar: "Kinolar",
        budilnikOn: "Budilnik: Yoqiq",
        budilnikOff: "Budilnik: O'chiq",
        sozlamalar: "TIZIM SOZLAMALARI",
        tizimTili: "Tizim Tili / System Language",
        ovozlar: "UI Ovozlar",
        digitalRain: "Digital Rain",
        saqlash: "Saqlash",
        aiSalom: "Assalomu alaykum! Men Nur AIman. Sizga qanday yordam bera olaman?"
    },
    ru: {
        title: "Нур Рамадан ✨",
        saharlik: "Время Сухура",
        iftorlik: "Время Ифтара",
        namoz: "Чтение Намаза",
        duolar: "Дуа и Суры",
        arab: "Арабский Язык",
        kinolar: "Кинофильмы",
        budilnikOn: "Будильник: Вкл",
        budilnikOff: "Будильник: Выкл",
        sozlamalar: "СИСТЕМНЫЕ НАСТРОЙКИ",
        tizimTili: "Язык Системы / System Language",
        ovozlar: "Звуки UI",
        digitalRain: "Цифровой Дождь",
        saqlash: "Сохранить",
        aiSalom: "Здравствуйте! Я Нур ИИ. Чем могу помочь?"
    },
    en: {
        title: "Nur Ramadan ✨",
        saharlik: "Suhoor Time",
        iftorlik: "Iftar Time",
        namoz: "Prayer Guide",
        duolar: "Duas & Surahs",
        arab: "Arabic Language",
        kinolar: "Movies",
        budilnikOn: "Alarm: On",
        budilnikOff: "Alarm: Off",
        sozlamalar: "SYSTEM SETTINGS",
        tizimTili: "System Language",
        ovozlar: "UI Sounds",
        digitalRain: "Digital Rain",
        saqlash: "Save",
        aiSalom: "Hello! I am Nur AI. How can I assist you today?"
    },
    ar: { title: "نور رمضان ✨", saharlik: "وقت السحور", iftorlik: "وقت الإفطار", namoz: "دليل الصلاة", duolar: "الأذكار والسور", arab: "اللغة العربية", sozlamalar: "إعدادات النظام", saqlash: "حفظ", aiSalom: "السلام عليكم! أنا نور الذكاء الاصطناعي. كيف يمكنني مساعدتك؟" },
    tr: { title: "Nur Ramazan ✨", saharlik: "Sahur Vakti", iftorlik: "İftar Vakti", namoz: "Namaz Rehberi", duolar: "Dualar ve Sureler", arab: "Arapça", sozlamalar: "SİSTEM AYARLARI", saqlash: "Kaydet", aiSalom: "Merhaba! Ben Nur AI. Size nasıl yardımcı olabilirim?" },
    fa: { title: "نور رمضان ✨", saharlik: "زمان سحر", iftorlik: "زمان افطار", namoz: "راهنمای نماز", duolar: "دعاها و سوره‌ها", arab: "زبان عربی", sozlamalar: "تنظیمات سیستم", saqlash: "ذخیره", aiSalom: "سلام! من نور هوش مصنوعی هستم. چطور می‌توانم به شما کمک کنم؟" },
    kk: { title: "Нұр Рамазан ✨", saharlik: "Сәресі уақыты", iftorlik: "Ауызашар уақыты", namoz: "Намаз оқу", duolar: "Дұғалар", sozlamalar: "ЖҮЙЕ ПАРАМЕТРЛЕРІ", saqlash: "Сақтау", aiSalom: "Сәлеметсіз бе! Мен Nur AI-мын. Сізге қалай көмектесе аламын?" },
    ky: { title: "Нур Рамазан ✨", saharlik: "Ооз жабуу убактысы", iftorlik: "Ооз ачуу убактысы", namoz: "Намаз окуу", duolar: "Дубалар", sozlamalar: "ТУТУМДУН ЖӨНДӨӨЛӨРҮ", saqlash: "Сактоо", aiSalom: "Салам! Мен Nur AIмын. Сизге кантип жардам бере алам?" },
    tk: { title: "Nur Ramazan ✨", saharlik: "Säher wagty", iftorlik: "Iftar wagty", namoz: "Namaz okamak", duolar: "Dogalar", sozlamalar: "SISTEMA SAZLAMALARY", saqlash: "Saklamak", aiSalom: "Salam! Men Nur AI. Size nädip kömek edip bilerin?" },
    tg: { title: "Нур Рамазон ✨", saharlik: "Вақти Саҳарӣ", iftorlik: "Вақти Ифтор", namoz: "Роҳнамои Намоз", duolar: "Дуоҳо", sozlamalar: "ТАНЗИМОТИ СИСТЕМА", saqlash: "Захира кардан", aiSalom: "Салом! Ман Nur AI ҳастам. Чӣ тавр ман метавонам ба шумо кӯмак кунам?" },
    az: { title: "Nur Ramazan ✨", saharlik: "Səhur vaxtı", iftorlik: "İftar vaxtı", namoz: "Namaz bələdçisi", duolar: "Dualar", sozlamalar: "SİSTEM AYARLARI", saqlash: "Yadda saxla", aiSalom: "Salam! Mən Nur AI-yam. Sizə necə kömək edə bilərəm?" },
    de: { title: "Nur Ramadan ✨", saharlik: "Suhoor-Zeit", iftorlik: "Iftar-Zeit", namoz: "Gebetsleitfaden", duolar: "Duas & Suren", arab: "Arabisch", sozlamalar: "SYSTEMEINSTELLUNGEN", saqlash: "Speichern", aiSalom: "Hallo! Ich bin Nur AI. Wie kann ich Ihnen helfen?" },
    fr: { title: "Nur Ramadan ✨", saharlik: "Heure du Suhoor", iftorlik: "Heure de l'Iftar", namoz: "Guide de prière", duolar: "Duas & Sourates", arab: "Arabe", sozlamalar: "PARAMÈTRES SYSTÈME", saqlash: "Enregistrer", aiSalom: "Bonjour ! Je suis Nur AI. Comment puis-je vous aider ?" },
    es: { title: "Nur Ramadán ✨", saharlik: "Hora del Suhoor", iftorlik: "Hora del Iftar", namoz: "Guía de oración", duolar: "Duas y Suras", arab: "Árabe", sozlamalar: "AJUSTES DEL SISTEMA", saqlash: "Guardar", aiSalom: "¡Hola! Soy Nur AI. ¿Cómo puedo ayudarte?" },
    it: { title: "Nur Ramadan ✨", saharlik: "Ora del Suhoor", iftorlik: "Ora dell'Iftar", namoz: "Guida alla preghiera", duolar: "Dua e Sure", arab: "Arabo", sozlamalar: "IMPOSTAZIONI DI SISTEMA", saqlash: "Salva", aiSalom: "Ciao! Sono Nur AI. Come posso aiutarti?" },
    pt: { title: "Nur Ramadã ✨", saharlik: "Hora do Suhoor", iftorlik: "Hora do Iftar", namoz: "Guia de oração", duolar: "Duas e Suratas", arab: "Árabe", sozlamalar: "CONFIGURAÇÕES DO SISTEMA", saqlash: "Salvar", aiSalom: "Olá! Eu sou o Nur AI. Como posso ajudá-lo?" },
    zh: { title: "努尔斋月 ✨", saharlik: "封斋时间", iftorlik: "开斋时间", namoz: "礼拜指南", duolar: "祷告语", arab: "阿拉伯语", sozlamalar: "系统设置", saqlash: "保存", aiSalom: "你好！我是 Nur AI。我能为您提供什么帮助？" },
    ja: { title: "ヌール・ラマダン ✨", saharlik: "スフールの時間", iftorlik: "イフタールの時間", namoz: "お祈りガイド", duolar: "ドゥアとスーラ", arab: "アラビア語", sozlamalar: "システム設定", saqlash: "保存", aiSalom: "こんにちは！私は Nur AI です。どのようにお手伝いできますか？" },
    ko: { title: "누르 라마단 ✨", saharlik: "수후르 시간", iftorlik: "이프타르 시간", namoz: "예배 가이드", duolar: "두아와 수라", arab: "아랍어", sozlamalar: "시스템 설정", saqlash: "저장", aiSalom: "안녕하세요! 저는 Nur AI입니다. 어떻게 도와드릴까요?" },
    hi: { title: "नूर रमज़ान ✨", saharlik: "सुहूर का समय", iftorlik: "इफ्तार का समय", namoz: "नमाज़ गाइड", duolar: "दुआ और सूरह", arab: "अरबी भाषा", sozlamalar: "सिस्टम सेटिंग्स", saqlash: "सहेजें", aiSalom: "नमस्ते! मैं नूर एआई हूँ। मैं आपकी कैसे मदद कर सकता हूँ?" },
    ur: { title: "نور رمضان ✨", saharlik: "سحری کا وقت", iftorlik: "افطاری کا وقت", namoz: "نماز گائیڈ", duolar: "دعائیں اور سورتیں", arab: "عربی زبان", sozlamalar: "سسٹم کی ترتیبات", saqlash: "محفوظ کریں", aiSalom: "اسلام علیکم! میں نور اے آئی ہوں۔ میں آپ کی کیسے مدد کر سکتا ہوں؟" },
    id: { title: "Nur Ramadan ✨", saharlik: "Waktu Sahur", iftorlik: "Waktu Iftar", namoz: "Panduan Shalat", duolar: "Doa & Surah", arab: "Bahasa Arab", sozlamalar: "PENGATURAN SISTEM", saqlash: "Simpan", aiSalom: "Halo! Saya Nur AI. Ada yang bisa saya bantu?" },
    ms: { title: "Nur Ramadan ✨", saharlik: "Waktu Sahur", iftorlik: "Waktu Iftar", namoz: "Panduan Solat", duolar: "Doa & Surah", arab: "Bahasa Arab", sozlamalar: "TETAPAN SISTEM", saqlash: "Simpan", aiSalom: "Helo! Saya Nur AI. Bagaimanakah saya boleh membantu anda?" }
};

let globalSettings = {
    lang: 'uz',
    uiSounds: true,
    digitalRain: true
};

function renderLanguageGallery() {
    const gallery = document.getElementById('language-gallery');
    if (!gallery) return;

    gallery.innerHTML = '';
    languages.forEach(lang => {
        const card = document.createElement('div');
        card.className = `lang-card ${globalSettings.lang === lang.code ? 'active' : ''}`;
        card.dataset.code = lang.code;
        card.innerHTML = `
            <span class="lang-flag">${lang.flag}</span>
            <span class="lang-name">${lang.name}</span>
            <span class="lang-native">${lang.native}</span>
        `;
        card.onclick = () => selectLanguage(lang.code);
        gallery.appendChild(card);
    });
}

function selectLanguage(code) {
    globalSettings.lang = code;
    document.querySelectorAll('.lang-card').forEach(card => {
        card.classList.toggle('active', card.dataset.code === code);
    });
    saveGlobalSettings(false); // Save without closing
}

window.filterLanguages = function () {
    const query = document.getElementById('lang-search').value.toLowerCase();
    const cards = document.querySelectorAll('.lang-card');
    cards.forEach(card => {
        const name = card.querySelector('.lang-name').textContent.toLowerCase();
        const native = card.querySelector('.lang-native').textContent.toLowerCase();
        if (name.includes(query) || native.includes(query)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

function loadGlobalSettings() {
    const saved = localStorage.getItem('globalSettings');
    if (saved) {
        globalSettings = { ...globalSettings, ...JSON.parse(saved) };
    }

    // Update UI toggles
    const soundToggle = document.getElementById('ui-sounds-toggle');
    const rainToggle = document.getElementById('digital-rain-toggle');

    if (soundToggle) soundToggle.checked = globalSettings.uiSounds;
    if (rainToggle) rainToggle.checked = globalSettings.digitalRain;

    renderLanguageGallery();
    applyGlobalSettings();
}

function openGlobalSettings() {
    document.getElementById('global-settings-modal').classList.add('active-modal');
    renderLanguageGallery(); // Ensure it's fresh
}

function closeGlobalSettings() {
    document.getElementById('global-settings-modal').classList.remove('active-modal');
}

window.saveGlobalSettings = function (close = true) {
    globalSettings.uiSounds = document.getElementById('ui-sounds-toggle').checked;
    globalSettings.digitalRain = document.getElementById('digital-rain-toggle').checked;

    localStorage.setItem('globalSettings', JSON.stringify(globalSettings));
    applyGlobalSettings();

    if (close) {
        closeGlobalSettings();
        showToast(`Sozlamalar saqlandi (${globalSettings.lang.toUpperCase()})`, 'success');
    }
}

function applyGlobalSettings() {
    // Determine translation (fallback to English if missing)
    const t = translations[globalSettings.lang] || translations['en'];
    if (!t) return;

    // Apply translations
    document.title = t.title;
    const titleEl = document.querySelector('.app-title');
    if (titleEl) titleEl.textContent = t.title;

    document.querySelectorAll('.header-actions .glass-btn').forEach(btn => {
        if (btn.innerHTML.includes('fa-book-open')) btn.innerHTML = `<i class="fas fa-book-open"></i> ${t.namoz || 'Prayer'}`;
        if (btn.innerHTML.includes('fa-star')) btn.innerHTML = `<i class="fas fa-star"></i> ${t.duolar || 'Duas'}`;
        if (btn.innerHTML.includes('fa-language')) btn.innerHTML = `<i class="fas fa-language"></i> ${t.arab || 'Arabic'}`;
        if (btn.innerHTML.includes('fa-film')) btn.innerHTML = `<i class="fas fa-film"></i> ${t.kinolar || 'Movies'}`;
    });

    const settingsModal = document.getElementById('global-settings-modal');
    if (settingsModal) {
        const h2 = settingsModal.querySelector('h2');
        if (h2) h2.innerHTML = `<i class="fas fa-cogs"></i> ${t.sozlamalar || 'SETTINGS'}`;

        const h3s = settingsModal.querySelectorAll('.setting-info h3');
        if (h3s[0]) h3s[0].innerHTML = `<i class="fas fa-globe"></i> ${t.tizimTili || 'System Language'}`;
        if (h3s[1]) h3s[1].innerHTML = `<i class="fas fa-volume-up"></i> ${t.ovozlar || 'UI Sounds'}`;
        if (h3s[2]) h3s[2].innerHTML = `<i class="fas fa-code"></i> ${t.digitalRain || 'Digital Rain'}`;

        const saveBtn = settingsModal.querySelector('.primary-btn');
        if (saveBtn) saveBtn.innerHTML = `<i class="fas fa-check"></i> ${t.saqlash || 'Save'}`;
    }

    const aiWelcome = document.querySelector('.message.system .msg-text');
    if (aiWelcome) aiWelcome.textContent = t.aiSalom;

    // Apply Visual Toggles
    const dataStreams = document.querySelectorAll('.data-stream');
    dataStreams.forEach(s => s.style.display = globalSettings.digitalRain ? 'block' : 'none');

    updateAlarmUI_Global(); // Refresh alarm text language
}

// Map size fix on window resize
window.addEventListener('resize', () => {
    if (map) map.invalidateSize();
});

// override updateAlarmUI_Global to use translations based on state
const originalUpdateAlarmUI = updateAlarmUI_Global;
window.updateAlarmUI_Global = function () {
    originalUpdateAlarmUI();
    if (!alarmToggleEl) return;
    const t = translations[globalSettings.lang];
    if (!t) return;

    if (isAlarmEnabled) {
        alarmToggleEl.innerHTML = `<i class="fas fa-bell"></i> ${t.budilnikOn}`;
    } else {
        alarmToggleEl.innerHTML = `<i class="fas fa-bell-slash"></i> ${t.budilnikOff}`;
    }
}

// Initialize the app
async function init() {
    loadGlobalSettings();
    // 1. Set initial UI

    const config = cityConfig[currentCity] || cityConfig["Tashkent"];
    if (currentCityNameEl) currentCityNameEl.textContent = config.name;

    const selectedCityNameEl = document.getElementById('selected-city-name');
    if (selectedCityNameEl) selectedCityNameEl.textContent = config.name;

    // 2. Generate Fallback Data immediately so UI isn't empty
    generateFallbackData(currentCity);
    renderCalendar();

    // 3. Start clock immediately
    updateTime();
    setInterval(updateTime, 1000);

    // 4. Set static dates
    const now = new Date();
    if (gregDateEl) {
        gregDateEl.textContent = now.toLocaleDateString('uz-UZ', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            timeZone: 'Asia/Tashkent'
        });
    }

    // 5. Update Alarm UI
    updateAlarmUI_Global();

    // 6. Update Ramadan Progress
    updateRamadanProgress();

    // 7. Fetch Official Data in Background
    fetchPrayerTimes(currentCity).catch(err => {
        console.log("Using fallback data, official fetch failed:", err);
    });

    // 8. Initialize Map
    initMap();

    // 9. Attach Map Events
    map.on('moveend', () => {
        if (map.getZoom() >= 14) updatePOIs();
    });

    // 10. Initialize Power Features
    initTasbih();
    initNames();
    fetchQuranList();
    updateMoonPhase();
    // initHolographicTilt(); // Disabled as per user request to remove 'qiyshayish'
    injectHUDLabels();
    initHUDCursor();
    handleUISounds();
    injectDataStreams();

    // 11. Arabic Module Initialization
    renderArabicLessons();
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    // 12. Premium Features Initialization
    initPremiumFeatures();
}

/**
 * --- PREMIUM FEATURES LOGIC ---
 */

// 1. Prayer Progress (Iboda Tracker)
window.togglePrayer = function (id) {
    const prayerStates = JSON.parse(localStorage.getItem('prayerTracker') || '{}');
    prayerStates[id] = !prayerStates[id];
    localStorage.setItem('prayerTracker', JSON.stringify(prayerStates));

    updateIbodaProgress();
    showToast(`${id.charAt(0).toUpperCase() + id.slice(1)} namozi holati o'zgardi`, "info");
};

window.updateIbodaProgress = function () {
    const prayerStates = JSON.parse(localStorage.getItem('prayerTracker') || '{}');
    const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    let completedCount = 0;

    prayers.forEach(id => {
        const item = document.querySelector(`.iboda-item[data-prayer="${id}"]`);
        if (item) {
            const isDone = prayerStates[id] === true;
            item.classList.toggle('complete', isDone);
            if (isDone) completedCount++;
        }
    });

    const percent = Math.round((completedCount / prayers.length) * 100);
    const ring = document.getElementById('iboda-master-ring');
    const text = document.getElementById('iboda-percent');

    if (ring) {
        // Circumference is 2*PI*R = 2*3.14*35 = 220
        const offset = 220 - (percent / 100) * 220;
        ring.style.strokeDashoffset = offset;
    }
    if (text) text.innerText = `${percent}%`;
};

// 2. Theme Manager (Theme Universe)
window.setTheme = function (themeId) {
    // Remove all theme classes first
    document.body.classList.remove('theme-midnight', 'theme-emerald', 'theme-amber', 'theme-sapphire');
    document.body.classList.add(`theme-${themeId}`);
    localStorage.setItem('selectedTheme', themeId);

    // Update active state in gallery
    document.querySelectorAll('.theme-card').forEach(card => {
        card.classList.toggle('active', card.getAttribute('data-theme') === themeId);
    });

    // Apply color variables based on theme
    const root = document.documentElement;
    const themes = {
        'midnight': { primary: '#facc15', secondary: '#00e5ff' },
        'emerald': { primary: '#10b981', secondary: '#34d399' },
        'amber': { primary: '#fbbf24', secondary: '#f59e0b' },
        'sapphire': { primary: '#3b82f6', secondary: '#60a5fa' }
    };

    const colors = themes[themeId] || themes.midnight;
    root.style.setProperty('--primary-color', colors.primary);
    root.style.setProperty('--secondary-color', colors.secondary);
};

function initPremiumFeatures() {
    updateIbodaProgress();
    const savedTheme = localStorage.getItem('selectedTheme') || 'midnight';
    setTheme(savedTheme);

    // Bind visualizer to audio events
    const surahAudio = document.getElementById('surah-audio-element');
    if (surahAudio) {
        surahAudio.addEventListener('play', () => startVisualizer('surah-visualizer'));
        surahAudio.addEventListener('pause', () => stopVisualizer('surah-visualizer'));
        surahAudio.addEventListener('ended', () => stopVisualizer('surah-visualizer'));
    }
}

window.startVisualizer = function (id) {
    const container = document.getElementById(id);
    if (!container) return;
    container.querySelectorAll('.v-bar').forEach(bar => {
        bar.classList.add('animating');
        // Randomize animation duration for a natural look
        bar.style.animationDuration = (0.4 + Math.random() * 0.4) + 's';
    });
};

window.stopVisualizer = function (id) {
    const container = document.getElementById(id);
    if (!container) return;
    container.querySelectorAll('.v-bar').forEach(bar => {
        bar.classList.remove('animating');
    });
};

init();
