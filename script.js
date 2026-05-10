// TEMPELKAN URL WEB APP ANDA DI SINI
        const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxImmnwLzkpZ8lwZ5P0_wCuiLpMQkT5-t3Y9Jueul7FAjaWtuDajIpVpt7UY3zt7MGe/exec";

        // Database Gabungan Lengkap dengan Visual
        const materiDatabase = [
            {
                kelas: "Kelas 1",
                bab: [
                    {
                        judulBab: "Bab 1: Ayo Membilang dan Pasangan Bilangan",
                        subBab: [
                            {
                                judulSubBab: "A. Menghitung dan Memisahkan Bilangan",
                                uraian: `<p>Satu bilangan utuh dapat dipisahkan (diurai) menjadi dua bilangan yang lebih kecil, dan sebaliknya. Contoh: sekumpulan 7 bola dapat dipisahkan menjadi pasangan 3 bola hijau dan 4 bola merah.</p>
                                <div class="visual-box">
                                    <div class="visual-item">🟢🟢🟢<br>🔴🔴🔴🔴<div class="visual-label">7 Bola</div></div>
                                    <div class="visual-item" style="font-size: 2rem;">👉</div>
                                    <div class="visual-item">🟢🟢🟢<div class="visual-label">3 Hijau</div></div>
                                    <div class="visual-item" style="font-size: 1.5rem;">dan</div>
                                    <div class="visual-item">🔴🔴🔴🔴<div class="visual-label">4 Merah</div></div>
                                </div>`
                            }
                        ]
                    },
                    {
                        judulBab: "Bab 2: Oper Hitung Dasar",
                        subBab: [
                            { judulSubBab: "A. Cerita Penjumlahan", uraian: `<p>Penjumlahan didefinisikan secara sederhana sebagai proses <b>"menggabungkan bersama"</b>.</p>
                                <div class="visual-box">
                                    <div class="visual-item">🐦🐦🐦🐦<div class="visual-label">4 Burung</div></div>
                                    <div class="visual-item" style="font-size: 2rem;">+</div>
                                    <div class="visual-item">🐦🐦<div class="visual-label">2 Burung</div></div>
                                    <div class="visual-item" style="font-size: 2rem;">=</div>
                                    <div class="visual-item">🐦🐦🐦🐦🐦🐦<div class="visual-label">6 Burung</div></div>
                                </div>` 
                            },
                            { judulSubBab: "B. Cerita Pengurangan", uraian: `<p>Pengurangan diperkenalkan sebagai pemisahan kuantitas atau "jumlah yang berkurang".</p>
                                <div class="visual-box">
                                    <div class="visual-item">🍎🍎🍎🍏🍏<div class="visual-label">5 Apel (2 Dimakan)</div></div>
                                    <div class="visual-item" style="font-size: 2rem;">-</div>
                                    <div class="visual-item">🍏🍏<div class="visual-label">2 Apel</div></div>
                                    <div class="visual-item" style="font-size: 2rem;">=</div>
                                    <div class="visual-item">🍎🍎🍎<div class="visual-label">Sisa 3 Apel</div></div>
                                </div>` 
                            }
                        ]
                    },
                    {
                        judulBab: "Bab 3: Mengenal Bentuk Dasar",
                        subBab: [
                            { judulSubBab: "A. Mengidentifikasi Bentuk", uraian: `<p>Siswa mendeskripsikan dan mengelompokkan benda ke dalam bentuk dasar.</p>
                                <div class="visual-box">
                                    <div class="visual-item"><div style="width:60px;height:60px;background:#e53935;"></div><div class="visual-label">Segi Empat</div></div>
                                    <div class="visual-item"><div style="width:60px;height:60px;background:#1e88e5;border-radius:50%;"></div><div class="visual-label">Lingkaran</div></div>
                                    <div class="visual-item"><div style="width:0;height:0;border-left:30px solid transparent;border-right:30px solid transparent;border-bottom:60px solid #43a047;"></div><div class="visual-label">Segitiga</div></div>
                                </div>` 
                            }
                        ]
                    },
                    {
                        judulBab: "Bab 4: Membandingkan & Mengukur",
                        subBab: [
                            { judulSubBab: "A. Membandingkan Visual", uraian: `<p>Melatih intuisi spasial dengan membandingkan objek panjang pendek.</p>
                                <div class="visual-box" style="flex-direction: column; align-items: flex-start; padding-left: 40px;">
                                    <div style="display:flex; align-items:center; gap:10px;"><div style="width:200px; height:20px; background:#FFC107; border-radius:10px;"></div> <span>✏️ Pensil Panjang</span></div>
                                    <div style="display:flex; align-items:center; gap:10px; margin-top:10px;"><div style="width:100px; height:20px; background:#FFC107; border-radius:10px;"></div> <span>✏️ Pensil Pendek</span></div>
                                </div>` 
                            }
                        ]
                    },
                    {
                        judulBab: "Bab 5: Mengenal Diagram",
                        subBab: [
                            { judulSubBab: "A. Tabel Data", uraian: `<p>Menyusun benda menjadi data tabel.</p>
                                <div class="visual-box">
                                    <table style="width:auto; min-width:250px; text-align:center;">
                                        <tr><th style="text-align:center;">Benda</th><th style="text-align:center;">Turus</th><th style="text-align:center;">Jumlah</th></tr>
                                        <tr><td>Mobil 🚗</td><td>|||</td><td>3</td></tr>
                                        <tr><td>Bola ⚽</td><td>||||</td><td>4</td></tr>
                                    </table>
                                </div>` 
                            }
                        ]
                    }
                ]
            },
            {
                kelas: "Kelas 2",
                bab: [
                    {
                        judulBab: "Bab 1: Bilangan Cacah sampai 1.000",
                        subBab: [ { judulSubBab: "Ratusan", uraian: `<p>Memahami posisi <b>Ratusan</b>, Puluhan, dan Satuan.</p>
                            <div class="visual-box">
                                <div class="visual-item"><div style="font-size:3rem; color:#f44336;">3</div><div class="visual-label">Ratusan (300)</div></div>
                                <div class="visual-item"><div style="font-size:3rem; color:#2196F3;">4</div><div class="visual-label">Puluhan (40)</div></div>
                                <div class="visual-item"><div style="font-size:3rem; color:#4CAF50;">5</div><div class="visual-label">Satuan (5)</div></div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 2: Pengukuran Lanjutan",
                        subBab: [ { judulSubBab: "Mengukur Berat", uraian: `<p>Menggunakan timbangan jungkat-jungkit untuk menentukan mana yang lebih berat.</p>
                            <div class="visual-box">
                                <div class="visual-item" style="font-size:3rem;">🍉 <br><small style="font-size:1rem;">Lebih Berat</small></div>
                                <div class="visual-item" style="font-size:4rem;">⚖️</div>
                                <div class="visual-item" style="font-size:2rem; padding-bottom:30px;">🍎 <br><small style="font-size:1rem;">Lebih Ringan</small></div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 3: Bentuk Geometri",
                        subBab: [ { judulSubBab: "Bangun Datar dan Ruang", uraian: `<p>Membedakan bangun datar (2D) dan bangun ruang (3D).</p>
                            <div class="visual-box">
                                <div class="visual-item">🟩<div class="visual-label">Bangun Datar (2D)</div></div>
                                <div class="visual-item" style="margin-left:30px;">🧊<div class="visual-label">Bangun Ruang (3D)</div></div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 4: Data dan Diagram Turus",
                        subBab: [ { judulSubBab: "Turus (Tally)", uraian: `<p>Mencatat data di mana 5 data diikat menjadi satu agar mudah dihitung.</p>
                            <div class="visual-box">
                                <div class="visual-item" style="font-size:2rem; letter-spacing: 5px; font-weight:bold;"><s>||||</s> ||<div class="visual-label">Angka 7 dalam Turus</div></div>
                            </div>` 
                        } ]
                    }
                ]
            },
            {
                kelas: "Kelas 3",
                bab: [
                    {
                        judulBab: "Bab 1: Bilangan Cacah",
                        subBab: [ { judulSubBab: "Membaca Bilangan", uraian: `<p>Memahami komparasi lebih besar (>) dan lebih kecil (<).</p>
                            <div class="visual-box">
                                <div class="visual-item">450</div>
                                <div class="visual-item" style="color:var(--danger);">&gt;</div>
                                <div class="visual-item">210</div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 2: Oper Hitung Dasar",
                        subBab: [ { judulSubBab: "Penjumlahan Bersusun", uraian: `<p>Operasi penjumlahan menggunakan teknik menyimpan.</p>
                            <div class="visual-box" style="font-family:monospace; font-size:2rem; text-align:right;">
                                <div>&nbsp;1&nbsp;&nbsp;<br>&nbsp;45<br>+27<br>---<br>&nbsp;72</div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 3: Perkalian dan Pembagian",
                        subBab: [ { judulSubBab: "Dinamika Operasi", uraian: `<p>Perkalian diajarkan sebagai penjumlahan berulang.</p>
                            <div class="visual-box">
                                <div class="visual-item">📦📦<div class="visual-label">2</div></div>
                                <div class="visual-item">+</div>
                                <div class="visual-item">📦📦<div class="visual-label">2</div></div>
                                <div class="visual-item">+</div>
                                <div class="visual-item">📦📦<div class="visual-label">2</div></div>
                                <div class="visual-item">=</div>
                                <div class="visual-item">6<div class="visual-label">3 x 2 = 6</div></div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 4: Pengenalan Pecahan",
                        subBab: [ { judulSubBab: "Pecahan Sederhana", uraian: `<p>Mengenalkan pecahan sederhana seperti 1/2, 1/3, dan 1/4.</p>
                            <div class="visual-box">
                                <div class="visual-item"><div class="fraction-circle" style="background: conic-gradient(var(--secondary) 0% 50%, #ddd 50% 100%);"></div><div class="visual-label">1/2</div></div>
                                <div class="visual-item" style="margin-left:20px;"><div class="fraction-circle" style="background: conic-gradient(var(--secondary) 0% 25%, #ddd 25% 100%);"></div><div class="visual-label">1/4</div></div>
                            </div>` 
                        } ]
                    }
                ]
            },
            {
                kelas: "Kelas 4",
                bab: [
                    {
                        judulBab: "Bab 1: Bilangan Cacah sampai 10.000",
                        subBab: [
                            { judulSubBab: "Pembagian Porogapit", uraian: `<p>Pembagian dengan cara bersusun panjang (porogapit).</p>
                                <div class="visual-box" style="font-family:monospace; font-size:1.5rem;">
                                    &nbsp;&nbsp;&nbsp;12<br>&nbsp;----<br>4| 48<br>&nbsp;&nbsp;-4<br>&nbsp;&nbsp;--<br>&nbsp;&nbsp;&nbsp;08<br>&nbsp;&nbsp;-&nbsp;8<br>&nbsp;&nbsp;--<br>&nbsp;&nbsp;&nbsp;&nbsp;0
                                </div>` 
                            }
                        ]
                    },
                    {
                        judulBab: "Bab 2: Pecahan",
                        subBab: [ { judulSubBab: "Pecahan Senilai", uraian: `<p>Pecahan senilai memiliki nilai yang sama meski angkanya berbeda.</p>
                            <div class="visual-box">
                                <div class="visual-item"><div class="fraction-circle" style="background: conic-gradient(var(--secondary) 0% 50%, #ddd 50% 100%);"></div><div class="visual-label">1/2</div></div>
                                <div class="visual-item" style="font-size:2rem;">=</div>
                                <div class="visual-item"><div class="fraction-circle" style="background: conic-gradient(var(--secondary) 0% 25%, #ddd 25% 50%, var(--secondary) 50% 75%, #ddd 75% 100%);"></div><div class="visual-label">2/4</div></div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 3: Pola Bilangan",
                        subBab: [ { judulSubBab: "Urutan Angka", uraian: `<p>Menerapkan logika pola pada urutan angka.</p>
                            <div class="visual-box">
                                <div>2</div> <div>👉 (+2)</div> <div>4</div> <div>👉 (+2)</div> <div>6</div> <div>👉 (+2)</div> <div style="color:var(--danger); font-weight:bold;">8</div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 4: Luas dan Volume",
                        subBab: [ { judulSubBab: "Pengukuran Luas", uraian: `<p>Luas diartikan sebagai banyaknya satuan persegi yang menutupi area datar.</p>
                            <div class="visual-box">
                                <div style="display:grid; grid-template-columns:repeat(3, 40px); grid-gap:2px; background:#ddd; border:2px solid #555;">
                                    <div style="height:40px; background:var(--secondary);"></div><div style="height:40px; background:var(--secondary);"></div><div style="height:40px; background:var(--secondary);"></div>
                                    <div style="height:40px; background:var(--secondary);"></div><div style="height:40px; background:var(--secondary);"></div><div style="height:40px; background:var(--secondary);"></div>
                                </div>
                                <div class="visual-label" style="width:100%;">Luas = 3 kotak x 2 kotak = 6 Satuan Persegi</div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 5: Bangun Datar",
                        subBab: [ { judulSubBab: "Segi Banyak", uraian: `<p>Membedakan sifat Segitiga dan Segi Empat (Jajargenjang, dll).</p>` } ]
                    },
                    {
                        judulBab: "Bab 6: Diagram Batang",
                        subBab: [ { judulSubBab: "Grafik Data", uraian: `<p>Menyajikan data frekuensi ke dalam Diagram Batang.</p>
                            <div class="visual-box">
                                <div class="bar-chart-container">
                                    <div class="bar" style="height:40%;">4</div><div class="bar" style="height:80%; background:#2196F3;">8</div><div class="bar" style="height:60%; background:#f44336;">6</div>
                                </div>
                            </div>` 
                        } ]
                    }
                ]
            },
            {
                kelas: "Kelas 5",
                bab: [
                    {
                        judulBab: "Bab 1: Bilangan sampai 1.000.000",
                        subBab: [ { judulSubBab: "Membaca Jutaan", uraian: `<p>Penggunaan tanda titik sebagai pemisah sangat ditekankan.</p>
                            <div class="visual-box"><div style="font-size:2.5rem; letter-spacing:2px;">1<b style="color:var(--danger);">.</b>250<b style="color:var(--danger);">.</b>000</div></div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 2: KPK dan FPB",
                        subBab: [ { judulSubBab: "Pohon Faktor", uraian: `<p>Mencari FPB dan KPK dengan Pohon Faktor.</p>
                            <div class="visual-box" style="flex-direction:column; gap:5px;">
                                <div><b>12</b></div><div>/ &nbsp; \\</div><div><b style="color:var(--danger);">2</b> &nbsp;&nbsp; 6</div><div>&nbsp;&nbsp;&nbsp;&nbsp; / &nbsp; \\</div><div>&nbsp;&nbsp;&nbsp; <b style="color:var(--danger);">2</b> &nbsp;&nbsp; <b style="color:var(--danger);">3</b></div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 3: Pecahan dan Desimal",
                        subBab: [ { judulSubBab: "Penjumlahan Beda Penyebut", uraian: `<p>Wajib menyamakan penyebutnya terlebih dahulu menggunakan KPK.</p>` } ]
                    },
                    {
                        judulBab: "Bab 4 & 5: Keliling dan Luas",
                        subBab: [ { judulSubBab: "Konsep Keliling vs Luas", uraian: `<p>Keliling garis luar, Luas isi dalam.</p>
                            <div class="visual-box">
                                <div style="width:150px; height:80px; border:4px dashed var(--danger); background:#ffebee; display:flex; align-items:center; justify-content:center; font-weight:bold; color:#d32f2f;">Luas (Dalam)</div>
                                <div class="visual-label" style="width:100%; color:var(--danger);">Garis Putus-Putus Merah = Keliling (Luar)</div>
                            </div>` 
                        } ]
                    }
                ]
            },
            {
                kelas: "Kelas 6",
                bab: [
                    {
                        judulBab: "Bab 1: Operasi Pecahan",
                        subBab: [ { judulSubBab: "Mengubah Desimal ke Pecahan", uraian: `<p>Pecahan perseratusan = bentuk desimal = persentase.</p>
                            <div class="visual-box"><div class="visual-item">25/100</div><div class="visual-item" style="font-size:2rem;">=</div><div class="visual-item">0,25</div><div class="visual-item" style="font-size:2rem;">=</div><div class="visual-item">25%</div></div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 2: Rasio",
                        subBab: [ { judulSubBab: "Konsep Rasio", uraian: `<p>Perbandingan jumlah barang. Misal resep kue.</p>
                            <div class="visual-box"><div class="visual-item">☕☕<div class="visual-label">2 Tepung</div></div><div class="visual-item" style="font-size:2.5rem; font-weight:bold; color:var(--secondary);">:</div><div class="visual-item">🧂<div class="visual-label">1 Gula</div></div></div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 3: Geometri Spasial",
                        subBab: [ { judulSubBab: "Visualisasi Koordinat 2D", uraian: `<p>Sistem titik koordinat (X, Y) peta.</p>
                            <div class="visual-box" style="flex-direction:column; align-items:flex-start;">
                                <div style="font-family:monospace; font-size:1.2rem; line-height:1.5;">3 | - - 🎯<br>2 | - - -<br>1 | - - -<br>0 + 1 2 3</div>
                            </div>` 
                        } ]
                    },
                    {
                        judulBab: "Bab 4: Teori Peluang",
                        subBab: [ { judulSubBab: "Skala Peluang Dasar", uraian: `<p>Peluang kemungkinan suatu kejadian.</p>
                            <div class="visual-box"><div class="visual-item">🎲<div class="visual-label">Peluang Muncul 5 <br>adalah <b style="color:var(--danger);">1/6</b></div></div><div class="visual-item" style="margin-left:30px;">🪙<div class="visual-label">Peluang Muncul Garuda <br>adalah <b style="color:var(--danger);">1/2</b></div></div></div>` 
                        } ]
                    }
                ]
            }
        ];

        // Aplikasi State & Variabel Game Multiplayer Serentak
        let activeClassIndex = 0;
        let userData = { mapel: 'Matematika', sekolah: '', kelas: '', babTitle: '', totalSoalPerPemain: 0 };
        
        let players = []; 
        let firstToFinishId = null;
        let isPlayingTTS = false; 

        // Warna Khas untuk Tim Permainan
        const hexColors = ['#f44336', '#2196F3', '#4CAF50', '#9C27B0']; 

        // Array Gradient Warna Warni untuk Kartu Kelas
const cardColors = [
                'linear-gradient(135deg, #FF9800, #F57F17)', // Oranye
                'linear-gradient(135deg, #2196F3, #1565C0)', // Biru
                'linear-gradient(135deg, #4CAF50, #2E7D32)', // Hijau
                'linear-gradient(135deg, #9C27B0, #6A1B9A)', // Ungu
                'linear-gradient(135deg, #F44336, #C62828)', // Merah
                'linear-gradient(135deg, #00BCD4, #00838F)' // Cyan
            ];
            
            const chapterColors = [
                ['linear-gradient(135deg, #FF9800, #F57F17)', 'linear-gradient(135deg, #FFB300, #FF8F00)', 'linear-gradient(135deg, #FFCA28, #FFC107)', 'linear-gradient(135deg, #FFD54F, #FFC107)', 'linear-gradient(135deg, #FFE082, #FFCA28)'],
                ['linear-gradient(135deg, #2196F3, #1565C0)', 'linear-gradient(135deg, #42A5F5, #2196F3)', 'linear-gradient(135deg, #64B5F6, #42A5F5)', 'linear-gradient(135deg, #90CAF9, #64B5F6)', 'linear-gradient(135deg, #BBDEFB, #90CAF9)'],
                ['linear-gradient(135deg, #4CAF50, #2E7D32)', 'linear-gradient(135deg, #66BB6A, #4CAF50)', 'linear-gradient(135deg, #81C784, #66BB6A)', 'linear-gradient(135deg, #A5D6A7, #81C784)', 'linear-gradient(135deg, #C8E6C9, #A5D6A7)'],
                ['linear-gradient(135deg, #9C27B0, #6A1B9A)', 'linear-gradient(135deg, #BA68C8, #9C27B0)', 'linear-gradient(135deg, #CE93D8, #BA68C8)', 'linear-gradient(135deg, #E1BEE7, #CE93D8)', 'linear-gradient(135deg, #F3E5F5, #E1BEE7)'],
                ['linear-gradient(135deg, #F44336, #C62828)', 'linear-gradient(135deg, #EF5350, #F44336)', 'linear-gradient(135deg, #E57373, #EF5350)', 'linear-gradient(135deg, #EF9A9A, #E57373)', 'linear-gradient(135deg, #FFCDD2, #EF9A9A)'],
                ['linear-gradient(135deg, #00BCD4, #00838F)', 'linear-gradient(135deg, #26C6DA, #00BCD4)', 'linear-gradient(135deg, #4DD0E1, #26C6DA)', 'linear-gradient(135deg, #80DEEA, #4DD0E1)', 'linear-gradient(135deg, #B2EBF2, #80DEEA)']
            ];

        // Fitur Text-to-Speech (Membaca Materi)
        function toggleTTS() {
            let btn = document.getElementById('btn-tts-toggle');
            if (isPlayingTTS) {
                window.speechSynthesis.cancel();
                isPlayingTTS = false;
                btn.innerHTML = '🔊 Dengarkan Materi';
            } else {
                let contentText = document.getElementById('materi-content-body').innerText; 
                if (!contentText) return;

                let utterance = new SpeechSynthesisUtterance(contentText);
                utterance.lang = 'id-ID'; 
                utterance.rate = 0.85; 
                
                let voices = window.speechSynthesis.getVoices();
                let idVoice = voices.find(v => v.lang.includes('id'));
                if(idVoice) utterance.voice = idVoice;

                utterance.onend = function() {
                    isPlayingTTS = false;
                    btn.innerHTML = '🔊 Dengarkan Materi';
                };

                window.speechSynthesis.speak(utterance);
                isPlayingTTS = true;
                btn.innerHTML = '⏹️ Hentikan Suara';
            }
        }

        // Fungsi khusus untuk menghentikan TTS secara paksa
        function stopTTS() {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
                isPlayingTTS = false;
                let btn = document.getElementById('btn-tts-toggle');
                if (btn) btn.innerHTML = '🔊 Dengarkan Materi';
            }
        }

        // Fungsi Putar/Hentikan Musik Manual
        function toggleMusic() {
            let bgm = document.getElementById('bgm-indonesia-raya');
            if (bgm.paused) {
                bgm.volume = 0.8;
                let playPromise = bgm.play();
                if (playPromise !== undefined) {
                    playPromise.catch(err => {
                        console.log("Audio play error (manual toggle):", err);
                    });
                }
            } else {
                bgm.pause();
            }
        }

        // Fungsi Modal Konfirmasi
        function showKeluarModal() {
            document.getElementById('custom-confirm-modal').classList.add('active');
        }

        function confirmKeluar(isYes) {
            document.getElementById('custom-confirm-modal').classList.remove('active');
            if (isYes) {
                showScreen('screen-kuis-setup');
            }
        }

        // Navigasi UI
        function showScreen(screenId) {
            // Hentikan suara TTS jika pengguna berpindah layar
            stopTTS();

            document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
            document.getElementById(screenId).classList.add('active');

            // Menyembunyikan header utama saat di area permainan
            if (screenId === 'screen-game') {
                document.querySelector('header').style.display = 'none';
            } else {
                document.querySelector('header').style.display = 'block';
            }

            // Hentikan lagu jika keluar dari layar hasil kuis
            if (screenId !== 'screen-result') {
                let bgm = document.getElementById('bgm-indonesia-raya');
                if (bgm) {
                    bgm.pause();
                    bgm.currentTime = 0;
                }
            }
        }

        function renderDashboard() {
            const container = document.getElementById('class-cards-container');
            container.innerHTML = '';
            
            const logoUrl = 'https://images2.imgbox.com/4b/66/NcyQCbE8_o.png';
            
            materiDatabase.forEach((item, index) => {
                const card = document.createElement('div');
                card.className = 'class-card';
                card.style.background = cardColors[index % cardColors.length];
                card.innerHTML = `
                    <div class="class-card-badge">📖 ${item.bab.length} Bab</div>
                    <div class="class-icon-container">
                        <img src="${logoUrl}" class="card-logo-img" alt="Logo">
                    </div>
                    <div class="class-card-text">
                        <h3>${item.kelas}</h3>
                        <p>Materi & Kuis Interaktif</p>
                    </div>
                `;
                card.onclick = () => openChapterList(index);
                container.appendChild(card);
            });
        }

        function openChapterList(index) {
            activeClassIndex = index;
            document.getElementById('chapter-list-title').textContent = "Materi " + materiDatabase[index].kelas;
            const container = document.getElementById('chapter-cards-container');
            container.innerHTML = '';
            const classColors = chapterColors[index % chapterColors.length];
            materiDatabase[index].bab.forEach((babItem, babIndex) => {
                const card = document.createElement('div');
                card.className = 'chapter-card';
                card.style.background = classColors[babIndex % classColors.length];
                card.innerHTML = `<h3>${babItem.judulBab}</h3><p>Membaca ${babItem.subBab.length} sub-bab.</p>`;
                card.onclick = () => openMateriReading(babIndex);
                container.appendChild(card);
            });
            showScreen('screen-chapter-list');
        }

        function openMateriReading(babIndex) {
            const babData = materiDatabase[activeClassIndex].bab[babIndex];
            document.getElementById('reading-chapter-title').textContent = babData.judulBab;
            const contentBody = document.getElementById('materi-content-body');
            contentBody.innerHTML = '';
            babData.subBab.forEach(sub => {
                contentBody.innerHTML += `<div class="subbab-block"><h3>${sub.judulSubBab}</h3><div class="content-body">${sub.uraian}</div></div>`;
            });
            showScreen('screen-materi-reading');
        }

        // Setup Kuis Multiplayer Dinamis
        function openKuisSetup() {
            const dataKelas = materiDatabase[activeClassIndex];
            document.getElementById('setup-kelas-label').textContent = dataKelas.kelas;
            const selectBab = document.getElementById('select-bab');
            selectBab.innerHTML = '<option value="all">Semua Bab (Campuran)</option>';
            dataKelas.bab.forEach((babItem, babIndex) => {
                const opt = document.createElement('option');
                opt.value = babIndex; opt.textContent = babItem.judulBab; selectBab.appendChild(opt);
            });
            renderPlayerInputs();
            showScreen('screen-kuis-setup');
        }

        function renderPlayerInputs() {
            const numPlayers = parseInt(document.getElementById('select-jumlah-pemain').value);
            const container = document.getElementById('player-inputs-container');
            container.innerHTML = '';
            
            for(let i=1; i<=numPlayers; i++) {
                let defaultName = i === 1 ? 'Fudak Winduko' : `Pemain ${i}`;
                container.innerHTML += `
                <div class="form-group">
                    <label style="font-weight:bold; color: ${hexColors[i-1]};">Nama Pemain ${i} <span style="font-size:12px; color:#aaa;">(Warna Tim)</span></label>
                    <input type="text" id="input-nama-p${i}" placeholder="Contoh: ${defaultName}" style="border-left: 4px solid ${hexColors[i-1]};" required>
                </div>`;
            }
        }

        // Generator Soal Mengambil dari Bank Soal (bank_soal.js)
        function generateQuestions(kelasIdx, babIdx, jumlah) {
            let generated = [];
            
            // Jika memilih "Semua Bab (Campuran)"
            if (babIdx === "all") {
                let t_bank = window.BANK_SOAL_GLOBAL[kelasIdx];
                let mixed = [];
                // Kumpulkan semua soal dari seluruh bab di kelas ini
                for(let b=0; b < t_bank.length; b++) {
                    mixed = mixed.concat(t_bank[b]);
                }
                // Acak dan ambil
                mixed.sort(() => Math.random() - 0.5);
                generated = mixed.slice(0, jumlah);
            } else {
                // Pilih spesifik bab
                let currentBabIdx = parseInt(babIdx);
                let t_bank_bab = [...window.BANK_SOAL_GLOBAL[kelasIdx][currentBabIdx]]; // clone array
                
                // Acak urutan 25 soal di bab tersebut
                t_bank_bab.sort(() => Math.random() - 0.5);
                
                // Ambil sesuai jumlah yang diminta (misal 15, 20, 25)
                generated = t_bank_bab.slice(0, Math.min(jumlah, t_bank_bab.length));
            }
            
            return generated;
        }

        // ALUR KUIS MULTIPLAYER SERENTAK
        function startQuiz() {
            const numPlayers = parseInt(document.getElementById('select-jumlah-pemain').value);
            userData.sekolah = document.getElementById('input-sekolah').value;
            userData.kelas = document.getElementById('input-kelas-manual').value;
            userData.totalSoalPerPemain = parseInt(document.getElementById('select-jumlah').value);
            
            let babIdx = document.getElementById('select-bab').value;
            userData.babTitle = document.getElementById('select-bab').options[document.getElementById('select-bab').selectedIndex].text;

            if(!userData.sekolah || !userData.kelas) { alert("Isi asal sekolah dan kelas!"); return; }

            players = [];
            firstToFinishId = null;

            for(let i=1; i<=numPlayers; i++) {
                let pName = document.getElementById(`input-nama-p${i}`).value;
                if(!pName) { alert(`Isi nama pemain ${i}!`); return; }
                
                players.push({
                    id: i, name: pName, color: hexColors[i-1],
                    scoreBenar: 0, scoreSalah: 0, finalScore: 0,
                    currentQuestionRound: 0, isFinished: false, gotBonus: false,
                    questions: generateQuestions(activeClassIndex, babIdx, userData.totalSoalPerPemain),
                    history: []
                });
            }

            renderGameBoards();
            showScreen('screen-game');
        }

        // MENGGAMBAR GRID PEMAIN
        function renderGameBoards() {
            const container = document.getElementById('game-area-grid');
            container.innerHTML = '';
            
            if (players.length === 1) { container.style.gridTemplateColumns = '1fr'; }
            else if (players.length === 2) { container.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))'; }
            else if (players.length === 4) { container.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))'; }

            players.forEach((p, i) => {
                container.innerHTML += `
                    <div class="player-game-board" style="border-top-color: ${p.color};">
                        <h3 style="color: ${p.color}; margin-bottom: 10px; font-weight:bold; letter-spacing:1px;">${p.name}</h3>
                        <div class="flag-container">
                            <div class="pole">
                                <div class="flag" id="bendera-p${p.id}" style="background: url('https://images2.imgbox.com/08/74/gJgPWxlg_o.png') no-repeat center center / 100% 100%;"></div>
                            </div>
                            <div class="pole-base" style="background: ${p.color}"></div>
                        </div>
                        <div class="quiz-section" id="quiz-p${p.id}"></div>
                    </div>
                `;
            });
            
            players.forEach(p => loadPlayerQuestion(p));
        }

        function loadPlayerQuestion(player) {
            const quizSection = document.getElementById(`quiz-p${player.id}`);
            
            if (player.currentQuestionRound >= userData.totalSoalPerPemain) {
                player.isFinished = true;
                quizSection.innerHTML = `<div style="text-align:center; font-weight:bold; color:${player.color}; padding: 20px; font-size:1.2rem;">🏁 Soal selesai!<br>Skor Sementara: ${player.scoreBenar} Benar<br><br><span style="font-size:0.9rem; color:#888;">Menunggu pemain lain...</span></div>`;
                checkAllFinished();
                return;
            }

            let q = player.questions[player.currentQuestionRound];
            
            let html = `
                <div class="status-bar">
                    <span style="color: var(--secondary);">Soal: ${player.currentQuestionRound + 1} / ${userData.totalSoalPerPemain}</span>
                </div>
                <div class="question-text">${q.soal}</div>
                <div class="options">
            `;
            
            const huruf = ['A', 'B', 'C', 'D'];
            q.pilihan.forEach((opt, index) => {
                let escapedOpt = typeof opt === 'string' ? opt.replace(/'/g, "\\'") : opt;
                html += `<button class="option-btn" onclick="answerQuestion(${player.id}, ${index})"><b style="color:var(--danger);">${huruf[index]}.</b> ${opt}</button>`;
            });
            
            html += `</div>`;
            quizSection.innerHTML = html;
        }

        function answerQuestion(playerId, optIndex) {
            let player = players.find(p => p.id === playerId);
            if (!player || player.isFinished) return;
            
            let q = player.questions[player.currentQuestionRound];
            let selectedAns = q.pilihan[optIndex];
            let isCorrect = (selectedAns === q.jawabanBenar);
            
            if (isCorrect) {
                player.scoreBenar++;
                let posisiBendera = (player.scoreBenar / userData.totalSoalPerPemain) * 100;
                
                if (player.scoreBenar === userData.totalSoalPerPemain && !firstToFinishId) {
                    firstToFinishId = player.id;
                    player.gotBonus = true;
                    posisiBendera = 100; 
                } else if (posisiBendera > 95) {
                    posisiBendera = 95;
                }
                
                document.getElementById(`bendera-p${player.id}`).style.bottom = `${posisiBendera}%`;
            } else {
                player.scoreSalah++;
            }

            player.history.push({ 
                no: player.currentQuestionRound + 1, soal: q.soal, 
                kunci: q.jawabanBenar, jawab: selectedAns, 
                status: isCorrect ? "Benar" : "Salah" 
            });

            player.currentQuestionRound++;
            loadPlayerQuestion(player);
        }

        function checkAllFinished() {
            if (players.every(p => p.isFinished)) {
                finishQuiz();
            }
        }

        // HITUNG HASIL
        function finishQuiz() {
            let resultContainer = document.getElementById('result-grid-container');
            resultContainer.innerHTML = '';
            
            // Persiapan Data untuk dikirim ke Google Sheets
            let payloadSheet = {
                sekolah: userData.sekolah,
                kelas: userData.kelas,
                mapel: userData.mapel,
                bab: userData.babTitle,
                jumlahSoal: userData.totalSoalPerPemain
            };
            
            players.forEach((p, idx) => {
                if (userData.totalSoalPerPemain === 15) { p.finalScore = (p.scoreBenar * 20) / 3; } 
                else if (userData.totalSoalPerPemain === 20) { p.finalScore = p.scoreBenar * 5; } 
                else if (userData.totalSoalPerPemain === 25) { p.finalScore = p.scoreBenar * 4; }

                if (p.gotBonus) { p.finalScore += 10; }
                p.finalScore = Math.round(p.finalScore * 100) / 100; 

                // Menambahkan data pemain ke objek yang akan dikirim
                let playerIndex = idx + 1;
                payloadSheet[`pemain${playerIndex}`] = p.name;
                payloadSheet[`nilai${playerIndex}`] = p.finalScore;

                let bonusHtml = p.gotBonus ? `<div style="color:#D84315; font-weight:bold; margin-top:5px; background:rgba(255,193,7,0.3); padding:5px; border-radius:5px;">🏆 Bendera Puncak (+10 Poin)</div>` : '';

                resultContainer.innerHTML += `
                    <div class="player-result-card" style="border-color: ${p.color}">
                        <h3 style="color: ${p.color}; text-transform:uppercase;">${p.name}</h3>
                        <div class="score-display">${p.finalScore}</div>
                        ${bonusHtml}
                        <div class="result-stats" style="margin-top:15px;">
                            <div style="color: #2E7D32; font-weight:bold;">✅ Benar: ${p.scoreBenar}</div>
                            <div style="color: #c62828; font-weight:bold;">❌ Salah: ${p.scoreSalah}</div>
                        </div>
                    </div>
                `;
            });

            showScreen('screen-result');

            // MENGIRIM DATA KE GOOGLE SPREADSHEET SECARA OTOMATIS
            simpanKeGoogleSheets();

            // Mainkan lagu Indonesia Raya saat hasil keluar
            let bgm = document.getElementById('bgm-indonesia-raya');
            if (bgm) {
                bgm.volume = 0.8;
                let playPromise = bgm.play();
                if (playPromise !== undefined) {
                    playPromise.catch(err => {
                        console.log("Menunggu interaksi pengguna untuk memutar musik secara manual.", err);
                    });
                }
            }
        }

        // FUNGSI EXPORT WORD UNTUK SEMUA PEMAIN
        function downloadWord() {
            let playersHtml = players.map(p => {
                let tabelRincian = p.history.map(h => {
                    let color = h.status === 'Benar' ? 'green' : 'red';
                    return `
                    <tr>
                        <td style="border: 1px solid black; padding: 5px; text-align: center;">${h.no}</td>
                        <td style="border: 1px solid black; padding: 5px;">${h.soal}</td>
                        <td style="border: 1px solid black; padding: 5px; text-align: center;">${h.kunci}</td>
                        <td style="border: 1px solid black; padding: 5px; text-align: center;">${h.jawab}</td>
                        <td style="border: 1px solid black; padding: 5px; text-align: center; color: ${color}; font-weight: bold;">${h.status}</td>
                    </tr>`;
                }).join('');

                return `
                <div style="page-break-after: always; font-family: Arial, sans-serif;">
                    <h2 style="text-align: center; color: #2E7D32;">Laporan Hasil Kuis Matematika SD</h2>
                    <h4 style="text-align: center;">${materiDatabase[activeClassIndex].kelas} - ${userData.babTitle}</h4>
                    <hr>
                    <h3>A. Data Siswa</h3>
                    <table style="border-collapse: collapse; width: 100%; margin-bottom: 20px;">
                        <tr><td style="width: 150px; font-weight: bold;">Nama Lengkap</td><td>: ${p.name}</td></tr>
                        <tr><td style="font-weight: bold;">Mata Pelajaran</td><td>: ${userData.mapel}</td></tr>
                        <tr><td style="font-weight: bold;">Asal Sekolah</td><td>: ${userData.sekolah}</td></tr>
                        <tr><td style="font-weight: bold;">Kelas</td><td>: ${userData.kelas}</td></tr>
                    </table>

                    <h3>B. Rekapitulasi Nilai</h3>
                    <table style="border-collapse: collapse; width: 50%; margin-bottom: 20px; border: 1px solid black;">
                        <tr><td style="border: 1px solid black; padding: 8px; font-weight: bold; background-color: #f2f2f2;">Jumlah Soal</td><td style="border: 1px solid black; padding: 8px; text-align: center;">${userData.totalSoalPerPemain}</td></tr>
                        <tr><td style="border: 1px solid black; padding: 8px; font-weight: bold; background-color: #e8f5e9;">Jawaban Benar</td><td style="border: 1px solid black; padding: 8px; text-align: center;">${p.scoreBenar}</td></tr>
                        <tr><td style="border: 1px solid black; padding: 8px; font-weight: bold; background-color: #ffebee;">Jawaban Salah</td><td style="border: 1px solid black; padding: 8px; text-align: center;">${p.scoreSalah}</td></tr>
                        <tr><td style="border: 1px solid black; padding: 8px; font-weight: bold; font-size: 1.2em; background-color: #fff8e1;">NILAI AKHIR</td><td style="border: 1px solid black; padding: 8px; text-align: center; font-size: 1.2em; font-weight: bold;">${p.finalScore} ${p.gotBonus ? '(Termasuk +10 Poin)' : ''}</td></tr>
                    </table>

                    <h3>C. Rincian Jawaban</h3>
                    <table style="border-collapse: collapse; width: 100%; border: 1px solid black;">
                        <tr style="background-color: #4CAF50; color: white;">
                            <th style="border: 1px solid black; padding: 8px;">No</th><th style="border: 1px solid black; padding: 8px;">Soal</th><th style="border: 1px solid black; padding: 8px;">Jawaban Benar</th><th style="border: 1px solid black; padding: 8px;">Jawaban Kamu</th><th style="border: 1px solid black; padding: 8px;">Status</th>
                        </tr>
                        ${tabelRincian}
                    </table>
                    <br><p style="text-align: right; font-style: italic;">Dicetak oleh: Aplikasi Matematika Pintar</p>
                </div>
                `;
            }).join('');

            let htmlContent = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Hasil Kuis Multiplayer</title></head><body>${playersHtml}</body></html>`;

            let blob = new Blob(['\ufeff', htmlContent], { type: 'application/msword' });
            let url = URL.createObjectURL(blob); let link = document.createElement('a'); link.href = url;
            let dateStr = new Date().toISOString().slice(0,10);
            link.download = `Hasil_Kuis_Multiplayer_${dateStr}.doc`;
            document.body.appendChild(link); link.click(); document.body.removeChild(link);
        }

        // Integrasi Rangkuman dari File Eksternal
        function integrasiRangkuman() {
            function prosesRangkuman(dataRangkuman, namaKelas) {
                if (typeof dataRangkuman !== 'undefined') {
                    const kelasData = materiDatabase.find(k => k.kelas === namaKelas);
                    if (kelasData) {
                        const daftarBab = dataRangkuman.bab || dataRangkuman.rangkuman;
                        if (!daftarBab) return;

                        daftarBab.forEach((rangkumanBab, index) => {
                            if (kelasData.bab[index]) {
                                let uraianHtml = `
                                <div style="background-color: #f9f9f9; padding: 15px; border-radius: 10px; margin-top: 20px; border-left: 5px solid var(--secondary);">
                                    <p style="font-weight: bold; color: var(--secondary); margin-bottom: 10px;">Ringkasan: ${rangkumanBab.ringkasan || rangkumanBab.bab}</p>
                                `;
                                
                                const poinList = rangkumanBab.poinPenting || rangkumanBab.materi;
                                
                                poinList.forEach((poin, i) => {
                                    let penjelasanHtml = poin.penjelasan;
                                    let contohHtml = poin.contoh || '';
                                    let angkaHtml = poin.angka || '';
                                    
                                    if (poin.uraianLengkap) {
                                        penjelasanHtml += '<br><br><strong>Uraian Lengkap:</strong><ul style="margin-top:5px; margin-left: 20px;">' + poin.uraianLengkap.map(u => `<li>${u}</li>`).join('') + '</ul>';
                                    }
                                    if (poin.contohBenda) {
                                        contohHtml = '<ul style="margin-left: 20px;">' + poin.contohBenda.map(b => `<li>${b}</li>`).join('') + '</ul>';
                                    }
                                    if (poin.contohAngka) {
                                        angkaHtml = '<ul style="margin-left: 20px;">' + poin.contohAngka.map(a => `<li>${a}</li>`).join('') + '</ul>';
                                    }

                                    let gambarHtml = '';
                                    if (poin.gambar) {
                                        if (poin.gambar.startsWith('http') || poin.gambar.startsWith('/')) {
                                            gambarHtml = `<img src="${poin.gambar}" alt="${poin.judul}" style="width: 60px; height: 60px; margin-bottom: 5px;">`;
                                        } else {
                                            gambarHtml = `<div style="font-size: 2.5rem; margin-bottom: 5px;">${poin.gambar}</div>`;
                                        }
                                    }
                                    
                                    uraianHtml += `
                                    <div style="margin-top: 15px; padding: 15px; border: 1px solid #ddd; border-radius: 8px; background-color: #fff;">
                                        <h4 style="color: #333; margin-bottom: 8px;">⭐ ${i + 1}. ${poin.judul}</h4>
                                        <div style="margin-bottom: 8px; color: #555; line-height: 1.5;"><strong>Penjelasan:</strong> ${penjelasanHtml}</div>
                                        <div style="margin-bottom: 8px; color: #555; line-height: 1.5;"><strong>Contoh:</strong> ${contohHtml}</div>
                                        <div class="visual-box" style="margin-top: 15px; display: flex; align-items: center; justify-content: center; gap: 15px;">
                                            <div class="visual-item" style="text-align: center;">
                                                ${gambarHtml}
                                                <div class="visual-label" style="font-weight: bold; color: var(--danger); font-size: 1.1rem;">${angkaHtml}</div>
                                            </div>
                                        </div>
                                    </div>
                                    `;
                                });
                                
                                uraianHtml += `</div>`;
                                
                                kelasData.bab[index].subBab.push({
                                    judulSubBab: "Rangkuman Bab",
                                    uraian: uraianHtml
                                });
                            }
                        });
                    }
                }
            }

            if (typeof rangkumanKelas1 !== 'undefined') prosesRangkuman(rangkumanKelas1, "Kelas 1");
            if (typeof rangkumanKelas2 !== 'undefined') prosesRangkuman(rangkumanKelas2, "Kelas 2");
            if (typeof rangkumanKelas3 !== 'undefined') prosesRangkuman(rangkumanKelas3, "Kelas 3");
            if (typeof rangkumanKelas4 !== 'undefined') prosesRangkuman(rangkumanKelas4, "Kelas 4");
            if (typeof rangkumanKelas5 !== 'undefined') prosesRangkuman(rangkumanKelas5, "Kelas 5");
            if (typeof rangkumanKelas6 !== 'undefined') prosesRangkuman(rangkumanKelas6, "Kelas 6");
        }

        integrasiRangkuman();
        renderDashboard();

        // ============================================================
        // FUNGSI: Simpan Hasil Kuis ke Google Sheets
        // ============================================================
        async function simpanKeGoogleSheets() {
            // Cek apakah data pemain sudah ada
            if (!players || players.length === 0) {
                alert('Tidak ada data pemain untuk disimpan!');
                return;
            }

            // Cek apakah URL Google Script sudah diset
            if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes('YOUR_SCRIPT')) {
                alert('URL Google Apps Script belum diisi! Buka index.html dan tempel URL Web App Anda pada variabel GOOGLE_SCRIPT_URL.');
                return;
            }

            // Update tampilan status loading
            const btnSimpan = document.getElementById('btn-simpan-sheets');
            const statusArea = document.getElementById('sheets-status-area');
            const btnBukaSheets = document.getElementById('btn-buka-sheets');

            if (btnSimpan) {
                btnSimpan.disabled = true;
                btnSimpan.textContent = '⏳ Menyimpan data...';
                btnSimpan.style.background = '#888';
                btnSimpan.style.boxShadow = 'none';
            }

            statusArea.style.display = 'block';
            statusArea.style.background = '#e3f2fd';
            statusArea.style.border = '2px solid #1a73e8';
            statusArea.style.color = '#1a73e8';
            statusArea.innerHTML = '⏳ Sedang mengirim data ke Google Sheets... Mohon tunggu.';

            // Siapkan data pemain yang akan dikirim
            // Tentukan peringkat berdasarkan nilai
            const sortedPlayers = [...players].sort((a, b) => b.finalScore - a.finalScore);
            const pemainData = players.map(p => {
                const rank = sortedPlayers.findIndex(sp => sp.name === p.name) + 1;
                const rankLabel = rank === 1 ? '🥇 Juara 1' : rank === 2 ? '🥈 Juara 2' : rank === 3 ? '🥉 Juara 3' : `Ke-${rank}`;
                return {
                    nama: p.name,
                    benar: p.scoreBenar,
                    salah: p.scoreSalah,
                    nilai: p.finalScore,
                    peringkat: rankLabel
                };
            });

            // Payload data yang dikirim ke Apps Script
            const payload = {
                sekolah: userData.sekolah || 'Tidak diisi',
                kelas: materiDatabase[activeClassIndex] ? materiDatabase[activeClassIndex].kelas : 'Umum',
                bab: userData.babTitle || 'Tidak diisi',
                jumlahSoal: userData.totalSoalPerPemain || 0,
                pemain: pemainData
            };

            try {
                // Kirim data menggunakan fetch ke Google Apps Script
                const response = await fetch(GOOGLE_SCRIPT_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    mode: 'no-cors' // Google Apps Script butuh no-cors
                });

                // Karena no-cors, kita tidak bisa baca response langsung
                // Anggap berhasil jika tidak ada error
                statusArea.style.background = '#e8f5e9';
                statusArea.style.border = '2px solid #4CAF50';
                statusArea.style.color = '#2E7D32';
                statusArea.innerHTML = `
                    ✅ <b>Data berhasil dikirim ke Google Sheets!</b><br>
                    <span style="font-size:0.9rem; font-weight:normal;">
                        Data ${pemainData.length} pemain dari <b>${payload.sekolah}</b> (${payload.kelas}) telah tersimpan.
                    </span>`;

                // Tampilkan tombol buka spreadsheet
                btnBukaSheets.style.display = 'block';
                btnBukaSheets.href = `https://docs.google.com/spreadsheets/`;

                // Reset tombol simpan (jika ada)
                if (btnSimpan) {
                    btnSimpan.textContent = '✅ Data Tersimpan!';
                    btnSimpan.style.background = '#4CAF50';
                    btnSimpan.style.boxShadow = '0 4px 0 #2E7D32';
                }

            } catch (error) {
                // Tangani error koneksi
                statusArea.style.background = '#ffebee';
                statusArea.style.border = '2px solid #f44336';
                statusArea.style.color = '#c62828';
                statusArea.innerHTML = `
                    ❌ <b>Gagal mengirim data.</b><br>
                    <span style="font-size:0.9rem; font-weight:normal;">
                        Periksa koneksi internet Anda dan pastikan URL Google Script sudah benar.<br>
                        Error: ${error.message}
                    </span>`;

                // Reset tombol agar bisa dicoba lagi (jika ada)
                if (btnSimpan) {
                    btnSimpan.disabled = false;
                    btnSimpan.textContent = '🔄 Coba Lagi Simpan ke Google Sheets';
                    btnSimpan.style.background = '#f44336';
                    btnSimpan.style.boxShadow = '0 4px 0 #b71c1c';
                }
            }
        }

        // FUNGSI: Cek Password Admin
        function checkAdminPassword() {
            const password = prompt("Masukkan password Admin:");
            if (password === "nirmala0903") {
                window.open("https://docs.google.com/spreadsheets/d/e/2PACX-1vSKiE2isGQONtHiGeA8yDYSOF_rLnz7ez8aDzFsXifWhRwnlU_3xSxXF9R9uFJzH36yJYvjOGv0H8Eh/pubhtml", "_blank");
            } else if (password !== null) {
                alert("Password salah!");
            }
        }