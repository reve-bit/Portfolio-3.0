document.addEventListener("DOMContentLoaded", function () {
    const lightbox = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeBtn = document.querySelector(".close-btn");

    // Dynamic target binding for all zoomable asset triggers
    document.querySelectorAll(".zoomable").forEach(element => {
        element.addEventListener("click", function (event) {
            event.stopPropagation();
            
            let sourcePath = "";
            let descriptiveText = "";

            if (this.tagName.toLowerCase() === "img") {
                sourcePath = this.getAttribute("src");
                descriptiveText = this.getAttribute("alt") || "Portfolio Reference View";
            } else {
                const innerImg = this.querySelector("img");
                if (innerImg) {
                    sourcePath = innerImg.getAttribute("src");
                    descriptiveText = innerImg.getAttribute("alt") || "Portfolio Reference View";
                }
            }

            if (sourcePath) {
                lightboxImg.setAttribute("src", sourcePath);
                lightboxCaption.textContent = descriptiveText;
                lightbox.style.display = "flex";
                document.body.style.overflow = "hidden"; // Prevents layout shifting on overlay view
            }
        });
    });

    // Close Actions
    closeBtn.addEventListener("click", hideLightbox);
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) hideLightbox();
    });
    window.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && lightbox.style.display === "flex") hideLightbox();
    });

    function hideLightbox() {
        lightbox.style.display = "none";
        lightboxImg.setAttribute("src", "");
        document.body.style.overflow = "auto";
    }
});