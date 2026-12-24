/* =========================================================
   INVESTOR PAGE
   - Enquiry form: sends via WhatsApp or opens an email draft
   - Highlights the in-page menu link for the section in view
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {

    const WHATSAPP_NUMBER = "916200159525";
    const EMAIL = "info@siddhicoaltrading.com";

    // ---------- Enquiry form ----------
    const form = document.getElementById("investorForm");
    const errorBox = document.getElementById("investorFormError");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const value = id => document.getElementById(id).value.trim();
            const data = {
                name: value("name"),
                phone: value("phone"),
                email: value("email"),
                interest: value("interest"),
                investment: value("investment"),
                message: value("message")
            };

            // Validate required fields
            const missing = [];
            if (!data.name) missing.push("Full Name");
            if (!data.phone) missing.push("Phone Number");
            if (!data.email || !document.getElementById("email").checkValidity()) missing.push("a valid Email Address");
            if (!data.message) missing.push("Message");

            if (missing.length) {
                errorBox.textContent = "Please enter " + missing.join(", ") + ".";
                errorBox.hidden = false;
                return;
            }
            errorBox.hidden = true;

            const text =
`INVESTOR ENQUIRY - Siddhi Coal & Trading

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email}
Partnership Interest: ${data.interest}
Investment Capacity: ${data.investment}

Message:
${data.message}`;

            const sendVia = event.submitter ? event.submitter.dataset.send : "whatsapp";

            if (sendVia === "email") {
                window.location.href =
                    "mailto:" + EMAIL +
                    "?subject=" + encodeURIComponent("Investor Enquiry - " + data.name) +
                    "&body=" + encodeURIComponent(text);
            } else {
                window.open(
                    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text),
                    "_blank",
                    "noopener"
                );
            }
        });
    }

    // ---------- Highlight current section in the in-page menu ----------
    const navLinks = document.querySelectorAll(".inv-subnav a[href^='#']:not(.inv-subnav-cta)");
    const sections = Array.from(navLinks)
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link =>
                        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
                    );
                }
            });
        }, { rootMargin: "-45% 0px -50% 0px" });

        sections.forEach(section => observer.observe(section));
    }
});
