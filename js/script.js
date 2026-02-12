// Welcome message in console
console.log("Selamat datang di halaman kontak kami!");

// Welcome message for visitor
window.addEventListener('DOMContentLoaded', function() {
    let visitorName = prompt('Selamat datang di IkhsanF Company! Siapa nama Anda?');
    
    if (!visitorName || visitorName.trim() === '') {
        visitorName = 'Guest';
    }
    
    const welcomeEl = document.getElementById('welcome-speech');
    if (welcomeEl) {
        welcomeEl.innerHTML = `Halo, ${visitorName}! Selamat datang di IkhsanF Company.`;
    }
});

// Form Validation and Submission Handling
document.addEventListener('DOMContentLoaded', function() {
    const submitBtn = document.getElementById('submitBtn');
    if (!submitBtn) return;

    submitBtn.addEventListener('click', function() {
        // Input values 
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validation checks
        if (name === '') {
            alert('Nama harus diisi!');
            return;
        }
        if (email === '') {
            alert('Email harus diisi!');
            return;
        }
        if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
            alert('Masukkan email yang valid (contoh: nama@email.com)');
            return;
        }
        if (message === '') {
            alert('Pesan tidak boleh kosong!');
            return;
        }
        if (phone !== '' && !/^\d+$/.test(phone)) {
            alert('Nomor telepon hanya boleh berisi angka!');
            return;
        }

        // Prepare result display data
        let phoneDisplay = phone === '' ? '-' : phone;
        let currentTime = new Date().toLocaleString('id-ID', { 
            dateStyle: 'full', 
            timeStyle: 'short' 
        });

        const resultHTML = `
            <p><strong>Nama:</strong> ${escapeHTML(name)}</p>
            <p><strong>Email:</strong> ${escapeHTML(email)}</p>
            <p><strong>Telepon:</strong> ${escapeHTML(phoneDisplay)}</p>
            <p><strong>Pesan:</strong> ${escapeHTML(message)}</p>
            <p class="text-gray-500 text-sm mt-2">Dikirim pada: ${escapeHTML(currentTime)}</p>
        `;

        // Display result in container
        const resultContent = document.getElementById('resultContent');
        const resultContainer = document.getElementById('resultContainer');
        
        if (resultContent && resultContainer) {
            resultContent.innerHTML = resultHTML;
            resultContainer.classList.remove('hidden'); // tampilkan container
        }

        // Options: Clear form after submission
        document.getElementById('contactForm').reset();
    });
});

// Function to escape HTML to prevent XSS
function escapeHTML(text) {
    if (!text) return '';
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}