document.addEventListener("DOMContentLoaded", function () {

    // Load Header D:\siddhicoaltrading.com\components\footer.html
    fetch("components/header.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to load header.html");
            }

            return response.text();
        })
        .then(data => {
            document.getElementById("header-placeholder").innerHTML = data;

            // Highlight the nav link for the current page
            const currentPage = window.location.pathname.split("/").pop() || "index.html";
            document.querySelectorAll(".main-nav a").forEach(link => {
                if (link.getAttribute("href") === currentPage) {
                    link.classList.add("active");
                }
            });

            // Mobile menu toggle
            const menuToggle = document.querySelector(".menu-toggle");
            const mainNav = document.querySelector(".main-nav");
            if (menuToggle && mainNav) {
                menuToggle.addEventListener("click", () => {
                    const isOpen = mainNav.classList.toggle("open");
                    menuToggle.setAttribute("aria-expanded", isOpen);
                });
                mainNav.querySelectorAll("a").forEach(link => {
                    link.addEventListener("click", () => {
                        mainNav.classList.remove("open");
                        menuToggle.setAttribute("aria-expanded", "false");
                    });
                });
            }
        })
        .catch(error => {
            console.error("Header loading error:", error);
        });


    // Load Footer
    fetch("components/footer.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to load footer.html");
            }

            return response.text();
        })
        .then(data => {
            document.getElementById("footer-placeholder").innerHTML = data;
        })
        .catch(error => {
            console.error("Footer loading error:", error);
        });

});