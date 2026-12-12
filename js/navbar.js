function initNavbar() {

    const navbar = document.querySelector(".navbar");
    const menuToggle = document.querySelector(".menu-toggle");
    const navItems = document.querySelector(".nav-items");

    if (!navbar || !menuToggle || !navItems) return;

    // Sticky Navbar
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Mobile Menu Toggle
    menuToggle.addEventListener("click", function () {
        navItems.classList.toggle("active");
        document.body.classList.toggle("menu-open");
    });

    // Mobile Dropdown
    const dropdowns = document.querySelectorAll(".nav-item > a");

    dropdowns.forEach((dropdown) => {
        dropdown.addEventListener("click", function (e) {

            const parent = this.parentElement;
            const submenu = parent.querySelector(".sub-menu");

            if (submenu && window.innerWidth <= 991) {

                e.preventDefault();

                document.querySelectorAll(".nav-item.open").forEach((item) => {
                    if (item !== parent) {
                        item.classList.remove("open");
                        const sub = item.querySelector(".sub-menu");
                        if (sub) sub.style.display = "none";
                    }
                });

                if (parent.classList.contains("open")) {
                    parent.classList.remove("open");
                    submenu.style.display = "none";
                } else {
                    parent.classList.add("open");
                    submenu.style.display = "block";
                }
            }

        });
    });

}