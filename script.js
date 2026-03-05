
const webAppUrl = 'https://script.google.com/macros/s/AKfycbwZvfPq7WPDG0WhIeU-mcA6YZScReGc2yoreCkaqZs8rB9XTNGYcuWoj_WChyaUOCLD9w/exec';
function initSite(){

    const tabNotary = document.getElementById("tab-notary");
    const tabAds = document.getElementById("tab-ads");

    const modeNotary = document.getElementById("mode-notary");
    const modeAds = document.getElementById("mode-ads");

    tabNotary.addEventListener("click", function(){
        tabNotary.classList.add("active");
        tabAds.classList.remove("active");
        modeNotary.style.display="block";
        modeAds.style.display="none";
    });

    tabAds.addEventListener("click", function(){
        tabAds.classList.add("active");
        tabNotary.classList.remove("active");
        modeAds.style.display="block";
        modeNotary.style.display="none";
    });

    tabNotary.addEventListener("touchstart", function(e){
        e.preventDefault();
        tabNotary.classList.add("active");
        tabAds.classList.remove("active");
        modeNotary.style.display="block";
        modeAds.style.display="none";
    });
    tabAds.addEventListener("touchstart", function(e){
        e.preventDefault();
        tabAds.classList.add("active");
        tabNotary.classList.remove("active");
        modeAds.style.display="block";
        modeNotary.style.display="none";
    });

    const spots = document.querySelectorAll(".ad-spot");
    const inputSpot = document.getElementById("spotInput");
    const priceBox = document.getElementById("totalPrice");
    const quantity = document.getElementById("quantity");

    let selectedSpot = null;

    spots.forEach(spot => {
        spot.addEventListener("click", function(){
            spots.forEach(s => s.classList.remove("selected"));
            spot.classList.add("selected");
            selectedSpot = spot;
            inputSpot.value = spot.id;
            calcPrice();
        });
    });

    function calcPrice(){
        if(!selectedSpot) return;
        let base = parseInt(selectedSpot.dataset.base);
        let qty = parseInt(quantity.value);
        let price = base;
        if(qty == 500) price = base * 0.9;
        if(qty == 1000) price = base * 0.8;
        priceBox.innerText = "₴ " + Math.round(price);
    }

    if(quantity){
        quantity.addEventListener("change", calcPrice);
    }

    // Language switcher setup
    const btnUa = document.getElementById("btn-ua");
    const btnRu = document.getElementById("btn-ru");
    const translations = { 
        "ua": {
            "n-hero-h1": "Ексклюзивне забезпечення Вашої канцелярії",
            "n-hero-p": "Отримуйте преміальні брендовані папки безкоштовно.",
            "n-title-benefits": "Переваги для Вашого кабінету",
            "n-b1-t": "0 грн інвестицій",
            "n-b1-p": "Повністю безкоштовне постачання канцелярії.",
            "n-b2-t": "Статус та естетика",
            "n-b2-p": "Папки підкреслюють преміальність Ваших послуг.",
            "n-b3-t": "Лояльність клієнтів",
            "n-b3-p": "Клієнти цінують турботу про збереження документів.",
            "n-b4-t": "Порядок у документах",
            "n-b4-p": "Надійне зберігання захищає папери від пошкоджень.",
            "n-b5-t": "Довготривалий контакт",
            "n-b5-p": "Ваші контакти на папці стають «візитівкою» клієнта.",
            "n-b6-t": "Екологічність",
            "n-b6-p": "Висока якість матеріалів, які приємно тримати.",
            "n-ph-name": "ПІБ Нотаріуса",
            "n-ph-address": "Адреса кабінету",
            "n-btn": "Подати заявку",
            "a-hero-h1": "Реклама, яку неможливо проігнорувати",
            "a-hero-p": "Ваш бренд у руках клієнта в момент найвищої довіри.",
            "a-title-benefits": "Переваги для Вашого бізнесу",
            "a-b1-t": "Цільова аудиторія",
            "a-b1-p": "Контакт з тими, хто купують нерухомість.",
            "a-b2-t": "Ефект поради",
            "a-b2-p": "Сприймається як рекомендація нотаріуса.",
            "a-b3-t": "Довговічність",
            "a-b3-p": "Зберігаються в архівах по 5-10 років.",
            "a-b4-t": "Монополія",
            "a-b4-p": "Лише одна компанія Вашої ніші на тираж.",
            "a-b5-t": "Контакт 24/7",
            "a-b5-p": "Логотип видно кожного разу при роботі з паперами.",
            "a-b6-t": "Гео-таргетинг",
            "a-b6-p": "Вибирайте конкретні райони для охоплення.",
            "a-title-map": "Оберіть місце на папці",
            "a-ph-name": "Назва компанії",
            "a-ph-biz": "Сфера діяльності",
            "a-dist-title": "Оберіть район Львова",
            "d-1": "Галицький",
            "d-2": "Франківський",
            "d-3": "Шевченківський",
            "d-4": "Личаківський",
            "d-5": "Сихівський",
            "d-6": "Залізничний",
            "a-btn": "Забронювати ексклюзив",
            "title": "CityFolder | Елітна реклама та безкоштовні папки"
        },
        "ru": {
            "n-hero-h1": "Эксклюзивное обеспечение вашей канцелярии",
            "n-hero-p": "Получайте премиальные брендированные папки бесплатно.",
            "n-title-benefits": "Преимущества для вашего кабинета",
            "n-b1-t": "0 грн инвестиций",
            "n-b1-p": "Полностью бесплатное обеспечение канцелярии.",
            "n-b2-t": "Статус и эстетика",
            "n-b2-p": "Папки подчеркивают премиальность ваших услуг.",
            "n-b3-t": "Лояльность клиентов",
            "n-b3-p": "Клиенты ценят заботу о сохранности документов.",
            "n-b4-t": "Порядок в документах",
            "n-b4-p": "Надежное хранение защищает бумаги от повреждений.",
            "n-b5-t": "Долговременный контакт",
            "n-b5-p": "Ваши контакты на папке становятся «визиткой» клиента.",
            "n-b6-t": "Экологичность",
            "n-b6-p": "Высокое качество материалов, которые приятно держать.",
            "n-ph-name": "ФИО нотариуса",
            "n-ph-address": "Адрес нотариуса",
            "n-btn": "Отправить заявку",
            "a-hero-h1": "Реклама, которую невозможно проигнорировать",
            "a-hero-p": "Ваш бренд в руках клиента в момент наивысшего доверия.",
            "a-title-benefits": "Преимущества для вашего бизнеса",
            "a-b1-t": "Целевая аудитория",
            "a-b1-p": "Контакт с теми, кто покупает недвижимость.",
            "a-b2-t": "Эффект порады",
            "a-b2-p": "Воспринимается как рекомендация нотариуса.",
            "a-b3-t": "Долговечность",
            "a-b3-p": "Хранятся в архивах по 5-10 лет.",
            "a-b4-t": "Монополия",
            "a-b4-p": "Лишь одна компания вашей нищи на тираже.",
            "a-b5-t": "Контакт 24/7",
            "a-b5-p": "Логотип виден каждый раз при работе с бумагами.",
            "a-b6-t": "Гео-таргетинг",
            "a-b6-p": "Выбирайте конкретные районы для охвата.",
            "a-title-map": "Выберите место на папке",
            "a-ph-name": "Название компании",
            "a-ph-biz": "Сфера деятельности",
            "a-dist-title": "Выберите район Львова",
            "d-1": "Галицкий",
            "d-2": "Франковский",
            "d-3": "Шевченковский",
            "d-4": "Лычаковский",
            "d-5": "Сыховский",
            "d-6": "Железнодорожный",
            "a-btn": "Забронировать эксклюзив",
            "title": "CityFolder | Элитная реклама и бесплатные папки"
        }
    };
    function setLanguage(lang) {
        document.documentElement.lang = (lang == "ru") ? "ru" : "uk";
        if (lang === "ru") { btnRu.classList.add("active"); btnUa.classList.remove("active"); }
        else { btnUa.classList.add("active"); btnRu.classList.remove("active"); }
        document.title = translations[lang].title;
        document.querySelectorAll("[data-tr]").forEach(el => {
            const key = el.getAttribute("data-tr");
            if (translations[lang][key]) el.textContent = translations[lang][key];
        });
        document.querySelectorAll("[data-placeholder]").forEach(el => {
            const key = el.getAttribute("data-placeholder");
            if (translations[lang][key]) el.setAttribute("placeholder", translations[lang][key]);
        });
        document.querySelectorAll("option[data-tr]").forEach(option => {
            const key = option.getAttribute("data-tr");
            if (translations[lang][key]) {
                option.textContent = translations[lang][key];
                option.value = translations[lang][key];
            }
        });
    }
    btnUa.addEventListener("click", () => setLanguage("ua"));
    btnRu.addEventListener("click", () => setLanguage("ru"));
    btnUa.addEventListener("touchstart", () => setLanguage("ua"));
    btnRu.addEventListener("touchstart", () => setLanguage("ru"));
    // Initial language setup
    setLanguage("ua");

    const successModal = document.getElementById("successModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    closeModalBtn.addEventListener("click", function(){
        successModal.style.display = "none";
    });
    successModal.addEventListener("click", function(e){
        if(e.target === successModal) successModal.style.display = "none";
    });

    const formNotary = document.getElementById("formNotary");
    const formAds = document.getElementById("formAds");
    if(formNotary){
        formNotary.addEventListener("submit", function(e){
            e.preventDefault();
            const form = e.target;
            const formData = new FormData(form);
            fetch(webAppUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
                body: new URLSearchParams(formData)
            })
            .then(response => {
                successModal.style.display = 'flex';
                form.reset();
            })
            .catch(error => console.error('Error!', error.message));
        });
    }
    if(formAds){
        formAds.addEventListener("submit", function(e){
            e.preventDefault();
            const form = e.target;
            const formData = new FormData(form);
            fetch(webAppUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
                body: new URLSearchParams(formData)
            })
            .then(response => {
                successModal.style.display = 'flex';
                form.reset();
                spots.forEach(s => s.classList.remove("selected"));
                selectedSpot = null;
                priceBox.innerText = '₴ 0';
                inputSpot.value = '';
            })
            .catch(error => console.error('Error!', error.message));
        });
    }
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSite);
} else {
    initSite();
}
