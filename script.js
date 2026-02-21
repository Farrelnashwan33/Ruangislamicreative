document.addEventListener("DOMContentLoaded", () => {
    const progressBar = document.getElementById("progress-bar");
    const loaderWrapper = document.getElementById("loader-wrapper");
    let width = 0;

    // Simulasi Progress Bar
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                // Animasi keluar: slide ke atas
                loaderWrapper.style.transform = "translateY(-100%)";
            }, 500);
        } else {
            width += Math.random() * 15; // Kecepatan acak biar natural
            if (width > 100) width = 100;
            progressBar.style.width = width + "%";
        }
    }, 150);
});