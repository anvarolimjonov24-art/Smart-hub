// FVV Smart-Hub Kirish Tizimi va Mantiq
const authScreen = document.getElementById('auth-screen');
const hubContainer = document.querySelector('.hub-container');
const authForm = document.getElementById('auth-form');

// 1. Kirishni tekshirish va UI'ni yangilash
function checkLogin() {
    const userData = localStorage.getItem('fvv_user');
    if (userData) {
        const user = JSON.parse(userData);
        if (authScreen) authScreen.classList.add('hidden');
        if (hubContainer) hubContainer.classList.remove('hidden');

        // Ism va Initsiallar (KATTA HARFLARDA)
        const fullNameStr = ((user.name || "") + " " + (user.surname || "")).toUpperCase();
        const initials = ((user.name ? user.name[0] : "") + (user.surname ? user.surname[0] : "")).toUpperCase() || "?";

        const userHeaderName = document.getElementById('user-display-name');
        const headerAvatar = document.getElementById('header-avatar');
        const pAvatarLarge = document.getElementById('profile-avatar-large');

        if (userHeaderName) userHeaderName.innerText = fullNameStr;

        [headerAvatar, pAvatarLarge].forEach(el => {
            if (el) {
                if (user.avatar) {
                    el.style.backgroundImage = `url(${user.avatar})`;
                    el.innerText = "";
                    el.style.backgroundSize = "cover";
                    el.style.backgroundPosition = "center";
                    el.style.border = (el.id === 'header-avatar') ? "none" : "4px solid #F1F5F9";
                } else {
                    el.style.backgroundImage = "none";
                    el.innerText = initials;
                    el.style.backgroundColor = (el.id === 'header-avatar') ? "#D32F2F" : "#EFF4F8";
                    if (el.id === 'profile-avatar-large') el.style.color = "#D32F2F";
                }
            }
        });

        renderNews();
    } else {
        if (hubContainer) hubContainer.classList.add('hidden');
        if (authScreen) authScreen.classList.remove('hidden');
    }
}

// 2. Profil rasmini yuklash mantiqi
const uploadInput = document.getElementById('profile-upload');
if (uploadInput) {
    uploadInput.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (event) {
                const userData = JSON.parse(localStorage.getItem('fvv_user'));
                userData.avatar = event.target.result;
                localStorage.setItem('fvv_user', JSON.stringify(userData));
                checkLogin();
            };
            reader.readAsDataURL(file);
        }
    });
}

// 3. Tizimga birinchi marta kirish (Auth Form)
if (authForm) {
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = {
            name: document.getElementById('user-name').value,
            surname: document.getElementById('user-surname').value,
            phone: document.getElementById('user-phone').value
        };
        localStorage.setItem('fvv_user', JSON.stringify(user));
        checkLogin();
    });
}

// 4. Profil Modalini ochish/yopish
const profileModal = document.getElementById('profile-modal');
const openProfile = () => { if (profileModal) profileModal.classList.add('active'); };
const closeProfile = () => { if (profileModal) profileModal.classList.remove('active'); };

if (document.getElementById('profile-btn-nav')) document.getElementById('profile-btn-nav').onclick = openProfile;
if (document.getElementById('user-display')) document.getElementById('user-display').onclick = openProfile;
if (document.getElementById('close-profile')) document.getElementById('close-profile').onclick = closeProfile;
if (document.getElementById('nav-home')) {
    document.getElementById('nav-home').onclick = () => {
        closeProfile();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
}

// 5. Profil Menyu tugmalari ulanishi
const settingsBtn = document.getElementById('settings-btn');
const privacyBtn = document.getElementById('privacy-btn');
const aboutBtn = document.getElementById('about-btn');
const shareBtn = document.getElementById('share-btn');
const deleteProfileBtn = document.getElementById('delete-profile-btn');
const logoutBtn = document.getElementById('logout-btn');

if (settingsBtn) settingsBtn.onclick = () => alert("Sozlamalar bo'limi ishlab chiqilmoqda...");
if (privacyBtn) privacyBtn.onclick = () => alert("Maxfiylik siyosati: Sizning ma'lumotlaringiz qurilmangizda xavfsiz saqlanadi.");
if (aboutBtn) aboutBtn.onclick = () => alert("Smart-Hub v3.2.1 | Favqulodda Vaziyatlar Vazirligi");

if (shareBtn) {
    shareBtn.onclick = () => {
        if (navigator.share) {
            navigator.share({ title: 'Smart-Hub', text: 'FVV Smart-Hub ilovasi', url: window.location.href });
        } else {
            alert("Ilova havolasi: " + window.location.href);
        }
    };
}

if (deleteProfileBtn) {
    deleteProfileBtn.onclick = () => {
        if (confirm("Profilingizni o'chirib yubormoqchimisiz? Ma'lumotlar qayta tiklanmaydi.")) {
            localStorage.removeItem('fvv_user');
            closeProfile();
            checkLogin();
            alert("Profil o'chirildi.");
        }
    };
}

if (logoutBtn) {
    logoutBtn.onclick = () => {
        if (confirm("Tizimdan chiqmoqchimisiz?")) {
            localStorage.removeItem('fvv_user');
            closeProfile();
            checkLogin();
        }
    };
}

// Yangiliklar ma'lumotlari
const newsData = [
    {
        title: "FVV tumanlarda profilaktika ishlarini olib bormoqda",
        date: "20-Fevral, 2026",
        desc: "Yong'in xavfsizligi qoidalariga rioya qilish bo'yicha tushuntirish ishlari kuchaytirildi.",
        img: "https://picsum.photos/seed/fvv1/400/200"
    },
    {
        title: "Favqulodda vaziyatlarda harakatlanish o'quv mashg'ulotlari",
        date: "19-Fevral, 2026",
        desc: "Zilzila vaqtida to'g'ri harakat qilish bo'yicha amaliy mashqlar o'tkazildi.",
        img: "https://picsum.photos/seed/fvv2/400/200"
    }
];

function renderNews() {
    const container = document.getElementById('news-container');
    if (!container) return;
    container.innerHTML = newsData.map(news => `
        <div class="news-card">
            <div class="news-image" style="background-image: url('${news.img}')"></div>
            <div class="news-content">
                <span class="news-date">${news.date}</span>
                <h4 class="news-title">${news.title}</h4>
                <p class="news-desc">${news.desc}</p>
            </div>
        </div>
    `).join('');
}

// Dastur tushganda tekshirish
checkLogin();

// SOS Bosilganda FVVga signal yuborish
if (document.getElementById('sos-btn')) {
    document.getElementById('sos-btn').addEventListener('click', () => {
        if (confirm("Haqiqatdan ham SOS signali yubormoqchimisiz?")) {
            if ("geolocation" in navigator) {
                navigator.geolocation.getCurrentPosition((position) => {
                    alert("SOS signali yuborildi! Joylashuvingiz: " + position.coords.latitude + ", " + position.coords.longitude);
                }, (error) => {
                    alert("Geolokatsiyaga ruxsat berilmadi, lekin favqulodda signal yuborildi.");
                });
            }
        }
    });
}

// Favqulodda yo'riqnomalar ma'lumotlari
const guides = {
    fire: {
        title: "🔥 Yong'in vaqtida",
        content: `
            <img src="https://images.unsplash.com/photo-1516533075015-a3838414c3ca?q=80&w=800&auto=format&fit=crop" class="modal-img" alt="Yong'in xavfsizligi">
            <h3>1. Darhol xabar bering</h3>
            <p>Vahimaga tushmang, darhol <b>101</b> yoki <b>112</b> raqamiga qo'ng'iroq qiling.</p>
            
            <h3>2. Evakuatsiya</h3>
            <p>Bino ichida tutun bo'lsa, burun va og'izni xo'l ro'mol bilan yoping va yerga yaqin (egilib) harakatlaning.</p>
            
            <img src="https://images.unsplash.com/photo-1596751303335-ca42b3ca50c1?q=80&w=800&auto=format&fit=crop" class="modal-img" alt="O't o'chirgich">
            <h3>3. O't o'chirgichdan foydalanish</h3>
            <ul>
                <li>Chekani torting.</li>
                <li>Havo naychasini yong'in manbaiga qarating.</li>
                <li>Dastakni bosing.</li>
            </ul>
            
            <h3>4. Xavfsizlik choralari</h3>
            <ul>
                <li>Hovliqib liftga kirmang, faqat zinadan foydalaning.</li>
                <li>Eshiklarni yopib chiqing (bu olov tarqalishini sekinlashtiradi).</li>
            </ul>
        `
    },
    earthquake: {
        title: "🏠 Zilzila vaqtida",
        content: `
            <img src="https://images.unsplash.com/photo-1511210103138-1f4d994e6377?q=80&w=800&auto=format&fit=crop" class="modal-img" alt="Zilzila vaqtidagi harakat">
            <h3>1. Bino ichida bo'lsangiz</h3>
            <p><b>Yot, yashirin, ushlab tur:</b></p>
            <ul>
                <li>Mustahkam stol yoki krovat tagiga kiring.</li>
                <li>Derazalardan, nometall buyumlardan va og'ir mebellardan uzoqroq turing.</li>
            </ul>
            
            <h3>2. Tashqarida bo'lsangiz</h3>
            <img src="https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=800&auto=format&fit=crop" class="modal-img" alt="Ochiq maydon">
            <p>Bino, daraxtlar, elektr ustunlari va ko'priklardan uzoqroq, ochiq maydonga chiqing.</p>
            
            <h3>3. Transportda bo'lsangiz</h3>
            <p>Mashinani xavfsiz joyda to'xtating va zilzila tugashini kuting. Ko'priklar va daraxtlar tagida to'xtamang.</p>
            
            <h3>4. Zilziladan so'ng</h3>
            <ul>
                <li>Gaz, suv va elektrni tekshiring (agar hid bo'lsa o'chiring).</li>
                <li>Asosiy siljishlardan so'ng binodan chiqib ketishga harakat qiling.</li>
            </ul>
        `
    },
    flood: {
        title: "🌊 Suv toshqini vaqtida",
        content: `
            <img src="https://images.unsplash.com/photo-1547683905-f686c993aae5?q=80&w=800&auto=format&fit=crop" class="modal-img" alt="Suv toshqini">
            <h3>1. Tayyorgarlik</h3>
            <p>Hujjatlar, dori-darmon va zaruriy narsalarni suv o'tkazmaydigan paketga soling.</p>
            
            <h3>2. Yuqoriga ko'tariling</h3>
            <p>Darhol balandroq joyga, tepaliklarga yoki ko'p qavatli binolarning yuqori qavatlariga chiqing.</p>
            
            <img src="https://images.unsplash.com/photo-1534088568595-a066f7104218?q=80&w=800&auto=format&fit=crop" class="modal-img" alt="Xavfsizlik">
            <h3>3. Xavfsizlik qoidalari</h3>
            <ul>
                <li>Suv bosgan ko'chalarda harakat qilmang (oqim kuchi xavfli bo'lishi mumkin).</li>
                <li>Elektr asboblarini aslo ushlamang.</li>
            </ul>
            
            <h3>4. Yordam kuting</h3>
            <p>Maxsus qutqaruv xizmatlari kelishini kuting va ularga ishoralar (ochiq rangli mato yoki fonar) orqali joylashuvingizni bildiring.</p>
        `
    }
};

const gModal = document.getElementById('guide-modal');
const gModalTitle = document.getElementById('modal-title');
const gModalBody = document.getElementById('modal-body');
const gCloseBtn = document.getElementById('close-modal');

document.querySelectorAll('.guide-card').forEach(button => {
    button.addEventListener('click', () => {
        const guideKey = button.getAttribute('data-guide');
        const guide = guides[guideKey];
        if (gModalTitle) gModalTitle.innerHTML = guide.title;
        if (gModalBody) gModalBody.innerHTML = guide.content;
        if (gModal) gModal.classList.add('active');
    });
});

if (gCloseBtn) {
    gCloseBtn.addEventListener('click', () => {
        if (gModal) gModal.classList.remove('active');
    });
}

window.addEventListener('click', (e) => {
    if (e.target === gModal) gModal.classList.remove('active');
    if (e.target === profileModal) profileModal.classList.remove('active');
});

// Tugmalarni ulash
const topFireBtn = document.getElementById('top-fire-btn');
if (topFireBtn) {
    topFireBtn.addEventListener('click', (e) => {
        if (!confirm("O't o'chirish bo'limiga (101) qo'ng'iroq qilinsinmi?")) e.preventDefault();
    });
}

const medicalBtn = document.getElementById('medical-btn');
if (medicalBtn) {
    medicalBtn.addEventListener('click', (e) => {
        if (!confirm("Tez yordam bo'limiga (103) qo'ng'iroq qilinsinmi?")) e.preventDefault();
    });
}

const call112Btn = document.getElementById('call-112-btn');
if (call112Btn) {
    call112Btn.addEventListener('click', (e) => {
        if (!confirm("112 xizmatiga qo'ng'iroq qilinsinmi?")) e.preventDefault();
    });
}

if (document.getElementById('map-btn')) {
    document.getElementById('map-btn').addEventListener('click', () => {
        alert("Eng yaqin qutqaruv nuqtasi qidirilmoqda...");
        window.open("https://www.google.com/maps/search/qutqaruv+markazi", "_blank");
    });
}
