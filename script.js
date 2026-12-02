
/* ==============================
   MUHAMMAD HASSAN PORTFOLIO
   Vanilla JavaScript
================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Navbar scroll effect
    const header = document.querySelector(".header");

    function updateHeader() {
        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader);


    // Mobile navigation
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-link");

    function closeMenu() {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Open navigation" : "Close navigation"
        );

        navLinks.classList.toggle("open", !isOpen);
        document.body.classList.toggle("menu-open", !isOpen);
    });

    navItems.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) {
            closeMenu();
        }
    });


    // Scroll reveal animation
    const revealElements = document.querySelectorAll(".reveal");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !prefersReducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // Active navigation section
    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {

                        const currentId = entry.target.getAttribute("id");

                        navItems.forEach(link => {
                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") === `#${currentId}`
                            );
                        });
                    }
                });
            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    // Project filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            projectCards.forEach(card => {

                const category = card.dataset.category;

                const shouldShow =
                    selectedFilter === "all" ||
                    selectedFilter === category;

                card.classList.toggle("hidden", !shouldShow);

            });

        });

    });


    // Project details expand / collapse
    const detailButtons = document.querySelectorAll(".details-btn");

    detailButtons.forEach(button => {

        button.addEventListener("click", () => {

            const projectName = button.dataset.project;
            const details = document.querySelector(
                `#details-${projectName}`
            );

            const isOpen = details.classList.contains("open");

            details.classList.toggle("open", !isOpen);

            button.textContent = isOpen ? "Details +" : "Details −";

        });

    });


    // Contact form: validate and prepare mailto
    const contactForm = document.querySelector("#contact-form");
    const feedback = document.querySelector("#form-feedback");

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const subject = document.querySelector("#subject").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (!name || !email || !subject || !message) {
            feedback.textContent = "Please complete all fields.";
            return;
        }

        const recipient = "hassanvirak66@gmail.com";

        const emailSubject = encodeURIComponent(subject);
        const emailBody = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        const mailtoLink =
            `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

        feedback.textContent =
            "Your email application should open. Review the message and send it from there.";

        window.location.href = mailtoLink;

    });


    // Dynamic copyright year
    const yearElement = document.querySelector("#year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
