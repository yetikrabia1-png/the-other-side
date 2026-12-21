"use strict";

/* =========================================
   GÜNÜN KEŞFİ
========================================= */

const discoveries = [
    {
        title: "Piramitlerin Ardındaki Sır",
        description: "Binlerce yıldır insanlığı büyüleyen Mısır piramitlerinin mimarisini ve ardındaki tarihi keşfet.",
        image: "images/egypt.jpg",
        link: "discoveries/pyramids.html"
    },
    {
        title: "Voynich El Yazması",
        description: "Hâlâ tam olarak çözülemeyen gizemli bir el yazmasının sayfalarına göz at.",
        image: "images/voynich.jpg",
        link: "mysteries/voynich.html"
    },
    {
        title: "Antikythera Mekanizması",
        description: "Antik çağda gökyüzündeki hareketleri hesaplamak için kullanılan şaşırtıcı düzeneği keşfet.",
        image: "images/antikythera.jpg",
        link: "discoveries/antikythera.html"
    },
    {
        title: "Nazca Çizgileri",
        description: "Peru çöllerine işlenmiş devasa şekillerin tarihini ve anlamları hakkındaki araştırmaları incele.",
        image: "images/nazca.jpg",
        link: "discoveries/nazca.html"
    },
    {
        title: "Uzayın Derinlikleri",
        description: "Evrenin uzak köşelerinde keşfedilmeyi bekleyen gök cisimlerini tanı.",
        image: "images/space.jpg",
        link: "discoveries/space.html"
    }
];

let currentDiscovery = 0;

function showDiscovery(index) {
    if (!discoveries.length) return;

    currentDiscovery =
        (index + discoveries.length) % discoveries.length;

    const item = discoveries[currentDiscovery];

    const title = document.getElementById("discovery-title");
    const description = document.getElementById("discovery-description");
    const image = document.getElementById("discovery-image");
    const link = document.getElementById("discovery-link");
    const number = document.getElementById("discovery-number");

    if (!title || !description || !image || !link || !number) {
        return;
    }

    title.textContent = item.title;
    description.textContent = item.description;
    image.src = item.image;
    image.alt = item.title;
    link.href = item.link;

    number.textContent =
        String(currentDiscovery + 1).padStart(2, "0") +
        " / " +
        String(discoveries.length).padStart(2, "0");
}

function changeDiscovery(direction) {
    showDiscovery(currentDiscovery + direction);
}


/* =========================================
   SİTE ARAMA VERİLERİ
========================================= */

const sitePages = [
    {
        title: "Ana Sayfa",
        description: "THE OTHER SIDE keşif platformunun ana sayfası.",
        url: "index.html",
        keywords: "ana sayfa giriş home"
    },
    {
        title: "Antik Dünya",
        description: "Eski uygarlıklar, tarih ve antik medeniyetler.",
        url: "ancient-world.html",
        keywords: "antik tarih uygarlık mısır roma yunan"
    },
    {
        title: "Gizemler",
        description: "Tarihin çözülemeyen olayları ve bilinmeyenleri.",
        url: "mysteries.html",
        keywords: "gizem sır bilinmeyen esrarengiz"
    },
    {
        title: "Voynich El Yazması",
        description: "Gizemli ve çözülememiş el yazması.",
        url: "mysteries/voynich.html",
        keywords: "voynich kitap el yazması şifre"
    },
    {
        title: "Psikoloji",
        description: "İnsan zihni, hafıza, algı ve davranışlar.",
        url: "psychology.html",
        keywords: "psikoloji zihin beyin hafıza algı davranış"
    },
    {
        title: "Astroloji",
        description: "Gökyüzü, burçlar ve semboller.",
        url: "astrology.html",
        keywords: "astroloji burç yıldız gezegen gökyüzü"
    },
    {
        title: "Dijital Müze",
        description: "THE OTHER SIDE dijital müzesini keşfet.",
        url: "museum.html",
        keywords: "müze eser sanat dijital koleksiyon"
    },
    {
        title: "Hakkımızda",
        description: "THE OTHER SIDE hakkında bilgi ve iletişim.",
        url: "about.html",
        keywords: "hakkımızda iletişim hakkında site"
    },
    {
        title: "Keşif Laboratuvarı",
        description: "Testler, deneyimler ve bilgi yarışmaları.",
        url: "quiz.html",
        keywords: "laboratuvar keşif test yarışma"
    },
    {
        title: "Hafıza Testi",
        description: "Hafızanı ve hatırlama becerilerini keşfet.",
        url: "memory.html",
        keywords: "hafıza bellek hatırlama zihin"
    },
    {
        title: "Optik İllüzyonlar",
        description: "Görsel algı ve optik yanılsamalar.",
        url: "illusions.html",
        keywords: "optik illüzyon göz görsel algı yanılsama"
    },
    {
        title: "Kişilik Testi",
        description: "Kişilik özelliklerini keşfetmeye yönelik test.",
        url: "personality.html",
        keywords: "kişilik karakter özellik kendini tanı"
    },
    {
        title: "Bilgi Yarışması",
        description: "Farklı kategorilerde bilgini test et.",
        url: "quiz.html",
        keywords: "bilgi yarışması quiz soru cevap genel kültür"
    }
];


/* =========================================
   ARAMA
========================================= */

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

const categorySection = document.getElementById("categories");
const laboratorySection = document.getElementById("laboratory");
const discoverySection = document.getElementById("discovery");

const categoryCards = document.querySelectorAll(".category-card");
const testCards = document.querySelectorAll(".test-card");

function normalizeText(value) {
    return String(value || "").toLocaleLowerCase("tr-TR").trim();
}

function closeSearchResults() {
    if (!searchResults || !searchInput) return;

    searchResults.classList.remove("show");
    searchInput.setAttribute("aria-expanded", "false");
}

function openSearchResults() {
    if (!searchResults || !searchInput) return;

    searchResults.classList.add("show");
    searchInput.setAttribute("aria-expanded", "true");
}

function createSearchResult(item) {
    const link = document.createElement("a");

    link.className = "search-result-item";
    link.href = item.url;

    const title = document.createElement("strong");
    title.textContent = item.title;

    const description = document.createElement("span");
    description.textContent = item.description;

    link.appendChild(title);
    link.appendChild(description);

    return link;
}

function displaySearchResults(results) {
    if (!searchResults) return;

    searchResults.replaceChildren();

    if (results.length === 0) {
        const empty = document.createElement("div");

        empty.className = "search-empty";
        empty.textContent =
            "Aradığın içerik bulunamadı. Farklı bir kelime deneyebilirsin.";

        searchResults.appendChild(empty);
        openSearchResults();
        return;
    }

    results.slice(0, 8).forEach(item => {
        searchResults.appendChild(createSearchResult(item));
    });

    openSearchResults();
}

function searchSite() {
    if (!searchInput) return;

    const query = normalizeText(searchInput.value);

    /* Arama boşsa ana sayfayı eski görünümüne döndür. */

    if (!query) {
        categoryCards.forEach(card => {
            card.style.display = "";
        });

        testCards.forEach(card => {
            card.style.display = "";
        });

        if (categorySection) categorySection.style.display = "";
        if (laboratorySection) laboratorySection.style.display = "";
        if (discoverySection) discoverySection.style.display = "";

        closeSearchResults();

        if (searchResults) searchResults.replaceChildren();

        return;
    }

    /* Kategori kartlarını filtrele. */

    let categoryFound = false;

    categoryCards.forEach(card => {
        const content = normalizeText(card.textContent);
        const match = content.includes(query);

        card.style.display = match ? "" : "none";

        if (match) categoryFound = true;
    });

    if (categorySection) {
        categorySection.style.display = categoryFound ? "" : "none";
    }

    /* Test kartlarını filtrele. */

    let testFound = false;

    testCards.forEach(card => {
        const content = normalizeText(card.textContent);
        const match = content.includes(query);

        card.style.display = match ? "" : "none";

        if (match) testFound = true;
    });

    if (laboratorySection) {
        laboratorySection.style.display = testFound ? "" : "none";
    }

    /* Günün keşfi eşleşmelerini bul. */

    const discoveryMatches = discoveries
        .map((item, index) => ({
            title: item.title,
            description: item.description,
            url: item.link,
            index: index,
            searchable: normalizeText(
                item.title + " " + item.description
            )
        }))
        .filter(item => item.searchable.includes(query));

    if (discoverySection) {
        if (discoveryMatches.length > 0) {
            discoverySection.style.display = "";
            showDiscovery(discoveryMatches[0].index);
        } else {
            discoverySection.style.display = "none";
        }
    }

    /* Diğer sayfaları ara. */

    const pageMatches = sitePages.filter(item => {
        const searchable = normalizeText(
            item.title + " " +
            item.description + " " +
            item.keywords
        );

        return searchable.includes(query);
    });

    /* Keşifleri de arama sonuçlarına ekle. */

    const allResults = [
        ...pageMatches,
        ...discoveryMatches
    ];

    /* Aynı bağlantıyı iki kez gösterme. */

    const uniqueResults = [];
    const usedUrls = new Set();

    allResults.forEach(item => {
        if (!usedUrls.has(item.url)) {
            usedUrls.add(item.url);
            uniqueResults.push(item);
        }
    });

    displaySearchResults(uniqueResults);
}

if (searchInput) {
    searchInput.addEventListener("input", searchSite);

    searchInput.addEventListener("focus", () => {
        if (searchInput.value.trim()) {
            searchSite();
        }
    });

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            searchInput.value = "";
            searchSite();
            searchInput.blur();
        }

        if (event.key === "Enter") {
            const firstResult =
                searchResults?.querySelector(".search-result-item");

            if (firstResult) {
                window.location.href = firstResult.href;
            }
        }
    });
}

/* Sonuçların dışına tıklanınca kapat. */

document.addEventListener("click", event => {
    const searchWrap = document.querySelector(".search-wrap");

    if (searchWrap && !searchWrap.contains(event.target)) {
        closeSearchResults();
    }
});


/* =========================================
   FAVORİ BUTONU
========================================= */

const favoriteBtn = document.getElementById("favoriteBtn");

if (favoriteBtn) {
    favoriteBtn.addEventListener("click", function () {
        const isFavorite = this.classList.toggle("active");

        this.textContent = isFavorite ? "♥" : "♡";

        this.setAttribute(
            "aria-label",
            isFavorite ? "Favorilerden çıkar" : "Favorilere ekle"
        );

        alert(
            isFavorite
                ? "THE OTHER SIDE favorilerine eklendi!"
                : "Favorilerden çıkarıldı."
        );
    });
}


/* =========================================
   E-POSTA ABONELİĞİ
========================================= */

/*
   Formspree hesabından alacağın form adresini
   aşağıdaki alana yerleştirmen gerekiyor.

   Örnek biçim:
   https://formspree.io/f/abcdefgh

   Gerçek adresini almadan abonelik çalışmaz.
*/

const FORM_ENDPOINT = "https://formspree.io/f/mvkrwgog";

const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterButton = document.getElementById("newsletterButton");
const newsletterMessage = document.getElementById("newsletterMessage");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = newsletterEmail.value.trim();

        if (!email) {
            showNewsletterMessage(
                "Lütfen e-posta adresini yaz.",
                "error"
            );
            return;
        }

        if (
            !FORM_ENDPOINT.startsWith("https://formspree.io/f/") ||
            FORM_ENDPOINT.includes("BURAYA")
        ) {
            showNewsletterMessage(
                "Abonelik sistemi henüz bağlanmadı. Formspree bağlantısı eklenmeli.",
                "error"
            );
            return;
        }

        newsletterButton.disabled = true;
        newsletterButton.textContent = "Gönderiliyor...";

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    source: "THE OTHER SIDE ana sayfa aboneliği"
                })
            });

            if (!response.ok) {
                throw new Error("Gönderim başarısız.");
            }

            showNewsletterMessage(
                "Teşekkürler! Abonelik isteğin başarıyla gönderildi.",
                "success"
            );

            newsletterForm.reset();

        } catch (error) {
            showNewsletterMessage(
                "Gönderim sırasında bir sorun oluştu. Lütfen daha sonra tekrar dene.",
                "error"
            );

        } finally {
            newsletterButton.disabled = false;
            newsletterButton.innerHTML = 'Abone ol <span>↗</span>';
        }
    });
}

function showNewsletterMessage(message, type) {
    if (!newsletterMessage) return;

    newsletterMessage.textContent = message;
    newsletterMessage.className =
        "newsletter-message " + type;
}


/* =========================================
   SAYFA AÇILIŞI
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    showDiscovery(0);
});
/* MOBİL MENÜ */
const menuToggle = document.getElementById("menuToggle");
const mainNavbar = document.getElementById("mainNavbar");

if (menuToggle && mainNavbar) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNavbar.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Menüyü kapat" : "Menüyü aç"
        );
    });

    mainNavbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNavbar.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Menüyü aç");
        });
    });
}