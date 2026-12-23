const restaurant = {
    nameAr: 'أسماك ابن حميدو',
    nameEn: 'Ibn Hamido Fish',
    addressAr: 'حدائق حلوان - شارع جمال عبد الناصر',
    addressEn: 'Hadayek Helwan, Gamal Abdel Nasser Street',
};

const categories = [
    {
        id: 'fish',
        ar: 'ركن السمك',
        en: 'Fish',
        items: [
            { id: 'bolti', ar: 'بلطي مشوي أو مقلي', en: 'Tilapia, grilled or fried', price: 140, kind: 'fixed' },
            { id: 'bouri-sangari', ar: 'بوري مشوي أو سنجاري', en: 'Mullet, grilled or sangari', price: 320, kind: 'fixed' },
            { id: 'bouri-batarekh', ar: 'بوري مبطرخ', en: 'Mullet with bottarga', price: 320, kind: 'fixed' },
            { id: 'makreel', ar: 'ماكريل مشوي أو سنجاري', en: 'Mackerel, grilled or sangari', price: 400, kind: 'fixed' },
            { id: 'tuna', ar: 'تونة مشوي أو سنجاري', en: 'Tuna, grilled or sangari', price: 250, kind: 'fixed' },
            { id: 'morjan', ar: 'مرجان', en: 'Morjan', price: 200, kind: 'fixed' },
            { id: 'sawaridia', ar: 'سمك سواريديا', en: 'Sawaridia fish', price: 200, kind: 'fixed' },
            { id: 'macaroni-fried', ar: 'مكرونة مقلي', en: 'Fried macaroni', price: 300, kind: 'fixed' },
            { id: 'fillet-fried', ar: 'فيليه مقلي', en: 'Fried fillet', price: 460, kind: 'fixed' },
            { id: 'sepiya-fried', ar: 'سبيط مقلي', en: 'Fried cuttlefish', price: 800, kind: 'fixed' },
            { id: 'shrimp-small', ar: 'جمبري مقلي صغير', en: 'Fried shrimp, small', price: 800, kind: 'fixed' },
            { id: 'shrimp-medium', ar: 'جمبري مقلي وسط', en: 'Fried shrimp, medium', price: 1000, kind: 'fixed' },
            { id: 'shrimp-large', ar: 'جمبري مقلي كبير', en: 'Fried shrimp, large', price: 1200, kind: 'fixed' },
            { id: 'crab', ar: 'كابوريا', en: 'Crab', price: 250, price2: 280, kind: 'two' },
            { id: 'salted-fish', ar: 'سمك بحر مالح بالطلب', en: 'Salted sea fish, on request', price: null, kind: 'ask' },
        ],
    },
    {
        id: 'rice',
        ar: 'ركن الرز',
        en: 'Rice',
        items: [
            { id: 'rice-plain', ar: 'طبق رز سادة', en: 'Plain rice plate', price: 25, kind: 'from' },
            { id: 'rice-seafood', ar: 'رز سي فود', en: 'Seafood rice', price: 200, kind: 'from' },
        ],
    },
    {
        id: 'stews',
        ar: 'الطواجن والشوربة',
        en: 'Stews and soup',
        items: [
            { id: 'soup-seafood', ar: 'شوربة سي فود', en: 'Seafood soup', price: 150, kind: 'from' },
            { id: 'tagine-seafood', ar: 'طواجن سي فود', en: 'Seafood tagine', price: null, kind: 'today' },
            { id: 'tagine-pasta', ar: 'طواجن مكرونة سي فود', en: 'Seafood pasta tagine', price: 200, kind: 'from' },
        ],
    },
    {
        id: 'meals',
        ar: 'ركن الوجبات',
        en: 'Meals',
        items: [
            { id: 'meal-rice-fillet', ar: 'رز + فيليه', en: 'Rice + fillet', price: 100, kind: 'from' },
            { id: 'meal-rice-shrimp', ar: 'رز + جمبري', en: 'Rice + shrimp', price: 150, kind: 'from' },
            { id: 'meal-fish-rice', ar: 'سمكة + طبق رز', en: 'Fish + rice plate', price: 100, kind: 'from' },
            { id: 'meal-rice-fillet-shrimp', ar: 'رز + فيليه + جمبري', en: 'Rice + fillet + shrimp', price: 200, kind: 'from' },
        ],
    },
];

/* ---------------- صفحة المنيو: بحث، فلاتر، فاتورة، تبديل اللغة ---------------- */

const platters = ['platter-1.jpg', 'platter-2.jpg', 'platter-3.jpg', 'platter-4.jpg'];
const sectionPhoto = { fish: 'platter-1.jpg', rice: 'platter-2.jpg' };

const words = {
    ar: {
        kicker: 'منيو المطعم',
        galleryTitle: 'من مطبخ ابن حميدو',
        galleryHint: 'اسحب لتشوف باقي الصواني',
        galleryAlt: 'صينية سي فود مشكل على الرز من مطبخ ابن حميدو',
        itemWord: 'صنف',
        search: 'دوّر على صنف',
        searchHint: 'اكتب اسم الأكلة',
        langButton: 'English',
        all: 'الكل',
        noResults: 'مفيش صنف بالاسم ده.',
        clearSearch: 'امسح البحث',
        add: 'ضيف',
        minus: 'قلل',
        plus: 'زيد',
        bill: 'الفاتورة',
        billEmpty: 'لسه مفيش حاجة في الفاتورة. دوس + على أي صنف.',
        billNote: 'الأصناف المكتوب عليها «يبدأ من» محسوبة بسعر البداية، والكابوريا محسوبة بـ250 ج.',
        total: 'الإجمالي',
        clearBill: 'امسح الفاتورة',
        menuNote: 'الأسعار من المنيو المطبوعة وقابلة للتغيير.',
        closing: 'المنيو مكتوب من صورة المنيو المطبوعة اللي وصلت في 15 ديسمبر 2026. مفيش أوردر ولا دفع من الصفحة.'
    },
    en: {
        kicker: 'The menu',
        galleryTitle: "From Ibn Hamido's kitchen",
        galleryHint: 'Swipe for the other platters',
        galleryAlt: "Mixed seafood platter over rice from Ibn Hamido's kitchen",
        itemWord: 'items',
        search: 'Search the menu',
        searchHint: 'Type a dish name',
        langButton: 'العربية',
        all: 'All',
        noResults: 'No dish matches that name.',
        clearSearch: 'Clear search',
        add: 'Add',
        minus: 'Remove one',
        plus: 'Add one',
        bill: 'Bill',
        billEmpty: 'Nothing on the bill yet. Tap + on a dish.',
        billNote: 'Dishes marked “from” are counted at their starting price, and crab at 250 EGP.',
        total: 'Total',
        clearBill: 'Clear the bill',
        menuNote: 'Prices come from the printed menu and can change.',
        closing: 'The menu is written from the printed menu photo received on 15 December 2026. Nothing is ordered or paid from this page.'
    }
};

const state = { lang: 'ar', query: '', active: 'all', cart: {} };
const totalItems = categories.reduce(function (sum, category) { return sum + category.items.length; }, 0);
const app = document.getElementById('app');

function normalize(value) {
    return String(value)
        .toLowerCase()
        .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/[ؤئ]/g, 'ء')
        .replace(/\s+/g, ' ')
        .trim();
}

function money(value, lang) {
    return lang === 'ar' ? value + ' ج' : 'EGP ' + value;
}

function priceHtml(item, lang) {
    if (item.kind === 'today') return lang === 'ar' ? 'بسعر اليوم' : "today's price";
    if (item.kind === 'ask' || item.price === null) return lang === 'ar' ? 'بالطلب' : 'on request';
    if (item.kind === 'two' && item.price2) {
        return '<span class="bcq-price-pair"><bdi>' + money(item.price, lang) + '</bdi>' +
            '<span class="bcq-or">' + (lang === 'ar' ? 'أو' : 'or') + '</span>' +
            '<bdi>' + money(item.price2, lang) + '</bdi></span>';
    }
    if (item.kind === 'from') {
        return lang === 'ar' ? 'يبدأ من ' + money(item.price, lang) : 'from ' + money(item.price, lang);
    }
    return money(item.price, lang);
}

function visibleCategories() {
    const needle = normalize(state.query);
    return categories
        .filter(function (category) { return state.active === 'all' || category.id === state.active; })
        .map(function (category) {
            return {
                id: category.id,
                ar: category.ar,
                en: category.en,
                items: category.items.filter(function (item) {
                    return needle === '' || normalize(item.ar + ' ' + item.en).indexOf(needle) !== -1;
                })
            };
        })
        .filter(function (category) { return category.items.length > 0; });
}

function billLines() {
    const found = [];
    categories.forEach(function (category) {
        category.items.forEach(function (item) {
            const qty = state.cart[item.id];
            if (qty && item.price !== null) found.push({ item: item, qty: qty, line: item.price * qty });
        });
    });
    return found;
}

function shell() {
    const t = words[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = state.lang === 'ar' ? 'منيو أسماك ابن حميدو' : 'Ibn Hamido Fish — Menu';

    app.innerHTML = '' +
        '<header class="bcq-hero">' +
            '<p class="bcq-kicker">' + t.kicker + '</p>' +
            '<h1 class="bcq-name">' + (state.lang === 'ar' ? restaurant.nameAr : restaurant.nameEn) + '</h1>' +
            '<div class="bcq-rule" aria-hidden="true"></div>' +
            '<p class="bcq-address">' + (state.lang === 'ar' ? restaurant.addressAr : restaurant.addressEn) + '</p>' +
            '<p class="bcq-count-line">' + totalItems + ' ' + t.itemWord + '</p>' +
        '</header>' +
        '<section class="bcq-gallery" aria-label="' + t.galleryTitle + '">' +
            '<div class="bcq-gallery-head">' +
                '<p class="bcq-gallery-title">' + t.galleryTitle + '</p>' +
                '<p class="bcq-gallery-hint">' + t.galleryHint + '</p>' +
            '</div>' +
            '<ul class="bcq-strip">' +
                platters.map(function (src, index) {
                    return '<li class="bcq-strip-item"><img src="' + src + '" alt="' + t.galleryAlt + ' (' + (index + 1) + '/' + platters.length + ')" loading="lazy"></li>';
                }).join('') +
            '</ul>' +
        '</section>' +
        '<div class="bcq-body">' +
            '<div class="bcq-toolbar">' +
                '<label class="bcq-search">' +
                    '<span class="bcq-search-label">' + t.search + '</span>' +
                    '<input id="q" type="search" placeholder="' + t.searchHint + '" aria-label="' + t.search + '">' +
                '</label>' +
                '<button type="button" class="bcq-lang" data-lang>' + t.langButton + '</button>' +
            '</div>' +
            '<div class="bcq-chips" id="chips" role="group" aria-label="' + t.kicker + '"></div>' +
            '<p class="bcq-running" id="running" hidden></p>' +
            '<div id="list"></div>' +
            '<p class="bcq-menu-note">' + t.menuNote + '</p>' +
        '</div>' +
        '<section class="bcq-bill" id="bill"></section>' +
        '<p class="bcq-closing">' + t.closing + '</p>';

    document.getElementById('q').value = state.query;
    renderChips();
    renderList();
    renderBill();
}

function renderChips() {
    const t = words[state.lang];
    const chips = [{ id: 'all', label: t.all, count: totalItems }].concat(
        categories.map(function (category) {
            return { id: category.id, label: state.lang === 'ar' ? category.ar : category.en, count: category.items.length };
        })
    );
    document.getElementById('chips').innerHTML = chips.map(function (chip) {
        const active = state.active === chip.id;
        return '<button type="button" class="bcq-chip' + (active ? ' is-active' : '') + '" data-chip="' + chip.id + '" aria-pressed="' + active + '">' +
            chip.label + '<span class="bcq-chip-count">' + chip.count + '</span></button>';
    }).join('');
}

function renderList() {
    const t = words[state.lang];
    const list = document.getElementById('list');
    const visible = visibleCategories();
    const html = visible.map(function (category) {
        const head = (state.lang === 'ar' ? category.ar : category.en);
        const thumb = sectionPhoto[category.id]
            ? '<img class="bcq-section-thumb" src="' + sectionPhoto[category.id] + '" alt="" loading="lazy">'
            : '';
        const cards = category.items.map(function (item) {
            const name = state.lang === 'ar' ? item.ar : item.en;
            const qty = state.cart[item.id] || 0;
            let control = '';
            if (item.price !== null) {
                control = qty > 0
                    ? '<div class="bcq-stepper">' +
                        '<button type="button" class="bcq-step" data-take="' + item.id + '" aria-label="' + t.minus + ': ' + name + '">−</button>' +
                        '<span class="bcq-qty">' + qty + '</span>' +
                        '<button type="button" class="bcq-step" data-add="' + item.id + '" aria-label="' + t.plus + ': ' + name + '">+</button>' +
                      '</div>'
                    : '<button type="button" class="bcq-add" data-add="' + item.id + '" aria-label="' + t.add + ': ' + name + '">+</button>';
            }
            return '<li class="bcq-card">' +
                '<div class="bcq-card-text">' +
                    '<p class="bcq-item-name">' + name + '</p>' +
                    '<p class="bcq-item-price">' + priceHtml(item, state.lang) + '</p>' +
                '</div>' + control +
            '</li>';
        }).join('');
        return '<section class="bcq-section">' +
            '<div class="bcq-section-head">' +
                '<h2>' + thumb + head + '</h2>' +
                '<span class="bcq-section-count">' + category.items.length + '</span>' +
            '</div>' +
            '<ul class="bcq-grid">' + cards + '</ul>' +
        '</section>';
    }).join('');

    list.innerHTML = html || (
        '<div class="bcq-empty"><p>' + t.noResults + '</p>' +
        '<button type="button" class="bcq-clear" data-clear>' + t.clearSearch + '</button></div>'
    );
}

function renderBill() {
    const t = words[state.lang];
    const lines = billLines();
    const total = lines.reduce(function (sum, entry) { return sum + entry.line; }, 0);
    const pieces = lines.reduce(function (sum, entry) { return sum + entry.qty; }, 0);

    const running = document.getElementById('running');
    if (pieces > 0) {
        running.hidden = false;
        running.textContent = t.bill + ': ' + pieces + ' ' + t.itemWord + ' · ' + money(total, state.lang);
    } else {
        running.hidden = true;
        running.textContent = '';
    }

    const body = lines.length === 0
        ? '<p class="bcq-muted">' + t.billEmpty + '</p>'
        : '<ul class="bcq-bill-lines">' + lines.map(function (entry) {
                return '<li class="bcq-bill-row">' +
                    '<span class="bcq-bill-name">' + (state.lang === 'ar' ? entry.item.ar : entry.item.en) + '</span>' +
                    '<span class="bcq-bill-qty">' + entry.qty + ' × ' + money(entry.item.price || 0, state.lang) + '</span>' +
                    '<span class="bcq-bill-line">' + money(entry.line, state.lang) + '</span>' +
                '</li>';
            }).join('') + '</ul>' +
            '<div class="bcq-bill-total"><span>' + t.total + '</span><strong>' + money(total, state.lang) + '</strong></div>' +
            '<p class="bcq-note">' + t.billNote + '</p>' +
            '<button type="button" class="bcq-clear" data-clearbill>' + t.clearBill + '</button>';

    document.getElementById('bill').innerHTML =
        '<div class="bcq-section-head"><h2>' + t.bill + '</h2>' +
        '<span class="bcq-section-count">' + pieces + '</span></div>' + body;
}

app.addEventListener('click', function (event) {
    const target = event.target.closest('[data-add],[data-take],[data-chip],[data-lang],[data-clear],[data-clearbill]');
    if (!target) return;
    if (target.hasAttribute('data-add')) {
        const id = target.getAttribute('data-add');
        state.cart[id] = (state.cart[id] || 0) + 1;
        renderList();
        renderBill();
    } else if (target.hasAttribute('data-take')) {
        const id = target.getAttribute('data-take');
        const qty = (state.cart[id] || 0) - 1;
        if (qty > 0) state.cart[id] = qty; else delete state.cart[id];
        renderList();
        renderBill();
    } else if (target.hasAttribute('data-chip')) {
        state.active = target.getAttribute('data-chip');
        renderChips();
        renderList();
    } else if (target.hasAttribute('data-lang')) {
        state.lang = state.lang === 'ar' ? 'en' : 'ar';
        shell();
    } else if (target.hasAttribute('data-clear')) {
        state.query = '';
        state.active = 'all';
        shell();
    } else if (target.hasAttribute('data-clearbill')) {
        state.cart = {};
        renderList();
        renderBill();
    }
});

app.addEventListener('input', function (event) {
    if (event.target && event.target.id === 'q') {
        state.query = event.target.value;
        renderList();
    }
});

shell();
