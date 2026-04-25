// Floating WhatsApp Button Kontrolü
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    const whatsappBtn = document.getElementById("whatsapp-btn");
    // Sayfa 300px'den fazla aşağı kaydırıldığında butonu göster
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        whatsappBtn.style.opacity = "1";
        whatsappBtn.style.pointerEvents = "auto";
    } else {
        whatsappBtn.style.opacity = "0";
        whatsappBtn.style.pointerEvents = "none";
    }
}

// Navbar Collapse Kapama (Mobil için linke tıklayınca menü kapansın)
const navLinks = document.querySelectorAll('.nav-link');
const menuToggle = document.getElementById('navbarNav');
const bsCollapse = new bootstrap.Collapse(menuToggle, {toggle:false});

navLinks.forEach((l) => {
    l.addEventListener('click', () => { 
        if (window.innerWidth < 992) { // Sadece mobil görünümde
            bsCollapse.hide(); 
        }
    });
});