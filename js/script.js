/* ==============================
   FANTECHNOLOGIES WEBSITE
   MAIN JAVASCRIPT
============================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. WEBSITE LOADED

    console.log(
        "Welcome to Fantechnologies!"
    );


    // 2. AUTOMATIC FOOTER YEAR

    const footerYear = document.querySelector(
        "#year"
    );

    if (footerYear) {
        footerYear.textContent =
            new Date().getFullYear();
    }


    // 3. BACK TO TOP BUTTON

    const backToTop = document.querySelector(
        "#backToTop"
    );

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {
                backToTop.style.display = "block";
            } else {
                backToTop.style.display = "none";
            }

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});