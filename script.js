// Contoh fungsi interaksi sederhana
document.addEventListener('DOMContentLoaded', function() {
    // Efek klik pada menu navigasi
    const menuLinks = document.querySelectorAll('nav a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            alert('Anda membuka halaman: ' + this.textContent);
        });
    });

    // Pesan selamat datang saat halaman dimload
    console.log("Website milik Siti Talha B Leway siap digunakan!");
});