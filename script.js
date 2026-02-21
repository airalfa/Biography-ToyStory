// Fungsi Scroll Reveal (Menampilkan elemen perlahan saat di-scroll)
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add("reveal-active");
        }
    });
}
window.addEventListener("scroll", reveal);
window.onload = reveal;

// Fungsi Tombol Start Journey (Nyalakan Musik + Scroll)
function startJourney() {
    // 1. Ambil elemen audio
    const music = document.getElementById("bgMusic");
    
    // 2. Play musik
    music.volume = 0.5; // Setel volume di 50%
    music.play().catch(error => {
        console.log("Autoplay dicegah browser, klik tombol play lagi.");
    });

    // 3. Scroll ke bagian 'about' dengan smooth
    const aboutSection = document.getElementById("about");
    aboutSection.scrollIntoView({ behavior: 'smooth' });
}

