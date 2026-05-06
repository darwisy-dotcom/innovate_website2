// script.js
(function () {
    'use strict';

    // ============ 1. COUNTDOWN TIMER ============
    const targetDate = new Date(2026, 7, 3, 10, 0, 0); // 3 Ogos 2026

    function updateCountdown() {
        const now = new Date();
        const diff = targetDate - now;

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (!daysEl) return;

        if (diff <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        daysEl.textContent = String(d).padStart(2, '0');
        hoursEl.textContent = String(h).padStart(2, '0');
        minutesEl.textContent = String(m).padStart(2, '0');
        secondsEl.textContent = String(s).padStart(2, '0');
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // ============ 2. AMBIL DATA PESERTA (KOLUM B) ============
    async function fetchParticipants() {
        const csvUrl = `https://docs.google.com/spreadsheets/d/e/2PACX-1vS67lK7EUmpq2LMzi_N1ydwGYwY3BGhOLWvF5iAM43EwAvZeiMY0pIAtdnafNVYyaftXHPYVhaE9aFr/pub?gid=1196016018&single=true&output=csv`;
        const listContainer = document.getElementById('participant-list');

        if (!listContainer) return;

        try {
            const response = await fetch(csvUrl);
            const data = await response.text();
            
            // Tukar CSV kepada Array
            const rows = data.split('\n').map(row => {
                return row.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
            });
            
            // Buang header (baris 1)
            const participants = rows.slice(1);
            listContainer.innerHTML = ''; 

            let count = 0;
            participants.forEach((row) => {
                const name = row[1]; // Mengambil nama dari Kolum B
                
                if (name && name.trim() !== "" && name !== '""') {
                    count++;
                    const cleanName = name.replace(/"/g, '').trim();
                    const item = document.createElement('div');
                    item.className = 'participant-item';

                    // --- MULA BAHAGIAN WORD CLOUD ---
                    
                    // 1. Pilih saiz font secara rawak
                    const sizes = ['1.2rem', '1.8rem', '2.5rem', '3.2rem', '4rem'];
                    const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
                    
                    // 2. Pilih warna rawak dari tema robotik anda
                    const colors = ['#00d4ff', '#ffffff', '#f0a500', '#ff6b35', '#a0b4c8'];
                    const randomColor = colors[Math.floor(Math.random() * colors.length)];

                    // 3. Logik Putaran: 20% peluang untuk jadi menegak (seperti gambar)[cite: 3]
                    if (Math.random() > 0.8) {
                        item.classList.add('rotate-vertical');
                    }

                    // 4. Gunakan gaya inline untuk saiz dan warna
                    item.style.fontSize = randomSize;
                    item.style.color = randomColor;
                    item.style.margin = '10px'; // Jarak antara nama supaya tidak bertindih
                    
                    // --- TAMAT BAHAGIAN WORD CLOUD ---

                    item.innerHTML = `<span class="participant-name">${cleanName}</span>`;
                    listContainer.appendChild(item);
                }
            });

            const totalEl = document.getElementById('total-count');
            if (totalEl) {
            totalEl.textContent = `Jumlah peserta: ${count}`;
            }

            if (count === 0) {
                listContainer.innerHTML = '<div class="loading-text">Tiada peserta berdaftar ditemui.</div>';
            }
        } catch (error) {
            console.error('Ralat:', error);
            listContainer.innerHTML = '<div class="loading-text">Gagal memuatkan data. Sila cuba lagi.</div>';
        }
    }

    fetchParticipants();
    setInterval(function() {
        console.log('Mengemas kini senarai peserta...');
        fetchParticipants();
    }, 60000);

    // ============ 3. SMOOTH SCROLL ============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    console.log('✅ Laman Web PIR 2026 Sedia!');
})();