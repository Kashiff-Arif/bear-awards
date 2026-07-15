$(document).ready(function () {
    BearAwards.init({
        select2: $(".selectpicker").map(function () {
            if ($(this).data("no-search")) {
                return $(this).select2({
                    minimumResultsForSearch: Infinity,
                });
            } else {
                return $(this).select2();
            }
        }),
    });
});

var self1;
var advisoryBoard;
var members;

var BearAwards = {
    init: function (options) {
        this.settings = options;

        self1 = this;

        this.utilities();
        this.stickyHeader();
        this.configureModal();
    },

    stickyHeader: function () {
        $(window).scroll(function () {
            if ($(this).scrollTop() > 40) {
                $(".header").addClass("sticky");
            } else {
                $(".header").removeClass("sticky");
            }
        });
    },

    utilities: function () {
        $(".header__menuIcon").on("click", function () {
            $("html").toggleClass("overflow-hidden");
            $("body").toggleClass("menu-active");
        });
        AOS.init();

        const links = document.querySelectorAll('.header__inner a[href^="#"]');
const sections = document.querySelectorAll('div[id]');

const offset = 80;
let isScrolling = false;

// CLICK
links.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (!targetSection) return;

        setActive(this);

        // close menu
        document.documentElement.classList.remove("overflow-hidden");
        document.body.classList.remove("menu-active");

        // stop scroll listener conflict
        isScrolling = true;

        smoothScrollTo(
            targetSection.offsetTop - offset,
            1800 // 👈 balanced smooth speed (3000 is too slow/laggy feel)
        );

        // re-enable scroll spy after animation
        setTimeout(() => {
            isScrolling = false;
        }, 1900);
    });
});

// SCROLL (optimized)
window.addEventListener('scroll', () => {
    if (isScrolling) return; // prevent conflict during animation

    let scrollPos = window.scrollY;

    sections.forEach(section => {
        const top = section.offsetTop - offset - 10;
        const bottom = top + section.offsetHeight;

        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < bottom) {
            const activeLink = document.querySelector(
                `.header__inner a[href="#${id}"]`
            );

            if (activeLink) setActive(activeLink);
        }
    });
});

// ACTIVE
function setActive(activeLink) {
    links.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

// SMOOTH SCROLL (IMPROVED EASING)
function smoothScrollTo(target, duration = 2000) {
    const start = window.scrollY;
    const distance = target - start;
    let startTime = null;

    function animate(currentTime) {
        if (!startTime) startTime = currentTime;

        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);

        // smoother easing (premium feel)
        const ease = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(0, start + distance * ease);

        if (timeElapsed < duration) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}
    },


    configureModal: function () {
        $("body").on("click", "*[data-toggle='custom-modal']", function (e) {
            e.preventDefault();

            $(".custom-modal").removeClass("large");

            var url = $(this).attr("data-path");

            var size = $(this).attr("data-size");

            var class_name = $(this).attr("data-class");

            $(".custom-modal").removeClass("large");

            $(".custom-modal").removeClass("medium");

            $(".custom-modal").removeClass("small");

            $.get(url, function (data) {
                $(".custom-modal").modal("show");

                $(".custom-modal .modal-body").html(data);

                if (size) {
                    $(".custom-modal").addClass(size);
                }

                if (class_name) {
                    $(".custom-modal").attr("id", class_name);
                }

                setTimeout(function () {
                    $(".custom-modal .modal-body").addClass("show");
                }, 200);

                $("body").addClass("remove-scroll");
            });
        });

        $(".modal").on("hidden.bs.modal", function () {
            $(".custom-modal .modal-body").removeClass("show");

            $(".custom-modal .modal-body").empty();

            $(".custom-modal").removeClass("account-modal");

            $("body").removeClass("remove-scroll");

            $(".custom-modal").removeClass("large");

            $(".custom-modal").removeClass("medium");

            $(".custom-modal").removeClass("small");

            $(".custom-modal").removeAttr("id");
        });
    },
};


// =========================
// GSAP SETUP
// =========================
// document.addEventListener("DOMContentLoaded", () => {
//     gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

//     ScrollSmoother.create({
//         wrapper: "#smooth-wrapper",
//         content: "#smooth-content",
//         smooth: 1.6,
//         effects: true,
//     });
// });

window.addEventListener('load', function () {
    document.querySelector('.header__logo a').classList.add('active');
});