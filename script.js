
// MENAMPILKAN TAHUN OTOMATIS DI FOOTER
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// MENUTUP MENU NAVBAR SETELAH DIKLIK (MOBILE)
const navLinks = document.querySelectorAll(".nav-link");
const navbarMenu = document.getElementById("navbarNav");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {

        if (navbarMenu.classList.contains("show")) {
            bootstrap.Collapse
                .getOrCreateInstance(navbarMenu)
                .hide();
        }

    });
});


// MEMBERIKAN EFEK MENU AKTIF SESUAI SECTION
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function() {

    let current = "home";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});
