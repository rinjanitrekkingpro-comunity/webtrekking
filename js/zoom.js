/*
 * zoom.js
 * Klik foto atau peta di halaman paket untuk melihatnya besar (layar penuh).
 * Tutup dengan klik di mana saja, tombol X, atau tombol Esc.
 */
(function () {
    var images = document.querySelectorAll("main img");
    if (!images.length) {
        return;
    }

    var overlay = document.createElement("div");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.style.cssText = [
        "position:fixed",
        "inset:0",
        "z-index:9999",
        "display:none",
        "flex-direction:column",
        "align-items:center",
        "justify-content:center",
        "background:rgba(15,23,42,0.92)",
        "padding:16px",
        "cursor:zoom-out"
    ].join(";");

    var bigImage = document.createElement("img");
    bigImage.style.cssText = [
        "max-width:96vw",
        "max-height:84vh",
        "object-fit:contain",
        "border-radius:12px",
        "box-shadow:0 10px 40px rgba(0,0,0,0.5)",
        "background:#fff"
    ].join(";");

    var caption = document.createElement("p");
    caption.style.cssText = [
        "color:#e2e8f0",
        "font-size:14px",
        "text-align:center",
        "margin-top:12px",
        "max-width:90vw",
        "font-family:Poppins,sans-serif"
    ].join(";");

    var closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close");
    closeButton.innerHTML = "&times;";
    closeButton.style.cssText = [
        "position:absolute",
        "top:12px",
        "right:16px",
        "width:44px",
        "height:44px",
        "border:none",
        "border-radius:9999px",
        "background:rgba(255,255,255,0.15)",
        "color:#fff",
        "font-size:30px",
        "line-height:44px",
        "cursor:pointer"
    ].join(";");

    overlay.appendChild(closeButton);
    overlay.appendChild(bigImage);
    overlay.appendChild(caption);
    document.body.appendChild(overlay);

    function openImage(source, text) {
        bigImage.src = source;
        bigImage.alt = text;
        caption.textContent = text;
        overlay.style.display = "flex";
        document.body.style.overflow = "hidden";
    }

    function closeImage() {
        overlay.style.display = "none";
        bigImage.src = "";
        document.body.style.overflow = "";
    }

    overlay.addEventListener("click", closeImage);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeImage();
        }
    });

    images.forEach(function (image) {
        // Foto yang sudah berupa link tidak diubah.
        if (image.closest("a")) {
            return;
        }
        image.style.cursor = "zoom-in";
        image.addEventListener("click", function () {
            openImage(image.currentSrc || image.src, image.alt || "");
        });
    });
})();
