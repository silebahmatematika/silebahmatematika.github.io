// kerangka procedural untuk membuat 675 soal secara instan!
function generateBankSoal() {
    let bank = [];

    // HELPER FUNCTION: Buat pilihan acak jika jawabannya berupa angka
    function createOptions(ans, customWrong = []) {
        if (typeof ans === "string") {
            let opts = [ans, ...customWrong];
            return opts.sort(() => Math.random() - 0.5);
        }

        let opts = [ans];
        let attempts = 0;
        while(opts.length < 4 && attempts < 50) {
            let wrong = ans + Math.floor(Math.random() * 15) - 7;
            if(ans > 20) wrong = ans + Math.floor(Math.random() * 30) - 15;
            if(ans < 5) wrong = ans + Math.floor(Math.random() * 6);
            if (wrong >= 0 && !opts.includes(wrong)) {
                opts.push(wrong);
            }
            attempts++;
        }
        return opts.sort(() => Math.random() - 0.5);
    }



    // --- KELAS 1 (Index 0, 5 Bab) ---
    let kelas1 = [];
    for(let b=0; b<5; b++) {
        let arr = [];
        if (typeof window !== 'undefined' && window.userK1 && window.userK1[b] && window.userK1[b].length > 0) {
            let babData = window.userK1[b];
            for(let j=0; j<25; j++) {
                let q = babData[j];
                if (q) {
                    arr.push({
                        soal: q.pertanyaan,
                        jawabanBenar: q.pilihan[q.jawabanBenar],
                        pilihan: q.pilihan
                    });
                }
            }
        } else {
            // Fallback otomatis jika data manual tidak ada
            for(let j=0; j<25; j++) {
                let qText = `[Otomatis] Berapa hasil dari ${j} + ${b+1}?`;
                let ans = j + b + 1;
                arr.push({soal: qText, jawabanBenar: ans, pilihan: createOptions(ans)});
            }
        }
        kelas1.push(arr);
    }
    bank.push(kelas1);

    // --- KELAS 2 (Index 1, 4 Bab) ---
    let kelas2 = [];
    for(let b=0; b<4; b++) {
        let arr = [];
        if (typeof window !== 'undefined' && window.userK2 && window.userK2[b] && window.userK2[b].length > 0) {
            let babData = window.userK2[b];
            for(let j=0; j<25; j++) {
                let q = babData[j];
                if (q) {
                    arr.push({
                        soal: q.pertanyaan,
                        jawabanBenar: q.pilihan[q.jawabanBenar],
                        pilihan: q.pilihan
                    });
                }
            }
        } else {
            for(let j=0; j<25; j++) {
                let qText = ""; let ans = null; let opts = [];
                if(b===0) {
                    // Bilangan Cacah s/d 1000
                    let r = Math.floor(Math.random()*8)+1; let p = Math.floor(Math.random()*9); let s = Math.floor(Math.random()*9);
                    qText = `Angka yang terdiri dari ${r} ratusan, ${p} puluhan, dan ${s} satuan ditulis menjadi?`;
                    ans = (r*100) + (p*10) + s;
                } else if(b===1) {
                    // Pengukuran Lanjutan
                    if(j % 2 === 0){ qText = `Alat timbangan yang satu sisinya turun ke bawah menandakan bahwa benda di sisi tersebut lebih?`; ans = "Berat"; opts = createOptions("Berat", ["Ringan", "Kecil", "Sama"]); }
                    else { 
                        let w1 = Math.floor(Math.random()*50)+10; let w2 = w1 + Math.floor(Math.random()*20)+5;
                        qText = `Semangka seberat ${w2} kg jika dibandingkan melon sebesar ${w1} kg, maka melon tersebut lebih?`;
                        ans = "Ringan"; opts = createOptions("Ringan", ["Berat", "Panjang", "Kecil"]);
                    }
                } else if(b===2) {
                    // Bentuk Geometri (Datar vs Ruang)
                    if(j%2===0){ qText = `Benda seperti papan tulis dan kertas adalah contoh dari bangun?`; ans = "Datar (2D)"; opts = createOptions("Datar (2D)", ["Ruang (3D)", "Panjang", "Titik"]); }
                    else { qText = `Benda seperti dadu, bola, dan kotak kardus adalah contoh dari bangun?`; ans = "Ruang (3D)"; opts = createOptions("Ruang (3D)", ["Datar (2D)", "Coretan", "Persegi"]); }
                } else if(b===3) {
                    // Turus (Tally) IIIII
                    let t = Math.floor(Math.random()*4)+1; let sisa = Math.floor(Math.random()*4);
                    let hitung = (t*5) + sisa;
                    qText = `Simbol turus (tally) terdiri dari kumpulan berisi berapa garis miring (beserta 1 coretan melintang)?`;
                    ans = 5;
                    if(j%2!==0) { qText = `Terdapat ${t} ikat turus (isi 5) dan ${sisa} garis sisa. Berapa total datanya?`; ans = hitung; }
                }
                if(opts.length === 0) opts = createOptions(ans);
                arr.push({soal: qText, jawabanBenar: ans, pilihan: opts});
            }
        }
        kelas2.push(arr);
    }
    bank.push(kelas2);

    // --- KELAS 3 (Index 2, 4 Bab) ---
    let kelas3 = [];
    for(let b=0; b<4; b++) {
        let arr = [];
        if (typeof window !== 'undefined' && window.userK3 && window.userK3[b] && window.userK3[b].length > 0) {
            let babData = window.userK3[b];
            for(let j=0; j<25; j++) {
                let q = babData[j];
                if (q) {
                    arr.push({
                        soal: q.pertanyaan,
                        jawabanBenar: q.pilihan[q.jawabanBenar],
                        pilihan: q.pilihan
                    });
                }
            }
        } else {
            for(let j=0; j<25; j++) {
                let qText = ""; let ans = null; let opts = [];
                if(b===0) {
                    let n1 = Math.floor(Math.random()*300)+150; let d = Math.floor(Math.random()*50)+10;
                    let n2 = j%2===0 ? n1+d : n1-d;
                    qText = `Antara bilangan ${n1} dan ${n2}, manakah yang lebih ${n1>n2 ? "kecil":"besar"}?`;
                    ans = n2;
                } else if(b===1) {
                    let a = Math.floor(Math.random()*50)+20; let bb = Math.floor(Math.random()*40)+30;
                    qText = `Hasil dari penjumlahan bersusun ${a} + ${bb} adalah?`;
                    ans = a+bb;
                } else if(b===2) {
                    let n1 = Math.floor(Math.random()*8)+2; let n2 = Math.floor(Math.random()*8)+3;
                    if(j%2===0){ qText = `Hasil perkalian ${n1} x ${n2} sama dengan adalah penjumlahan berulang angka ${n1} sebanyak ... kali?`; ans = n2; }
                    else { qText = `Hasil hitung dari ${n1} x ${n2} adalah?`; ans = n1*n2; }
                } else if(b===3) {
                    let arrF = [{str: "Setengah (1/2)", nm: 2}, {str: "Sepertiga (1/3)", nm: 3}, {str: "Seperempat (1/4)", nm: 4}];
                    let cV = arrF[Math.floor(Math.random()*arrF.length)];
                    qText = `Sebuah kue dipotong menjadi ${cV.nm} bagian sama besar. Maka satu buah porsinya bernilai pecahan?`;
                    ans = cV.str; 
                    opts = createOptions(ans, ["Sepersatu (1/1)", "Setengah (1/2)", "Sepertiga (1/3)", "Seperempat (1/4)"].filter(x => x!==ans));
                }
                if(opts.length === 0) opts = createOptions(ans);
                arr.push({soal: qText, jawabanBenar: ans, pilihan: opts});
            }
        }
        kelas3.push(arr);
    }
    bank.push(kelas3);

    // --- KELAS 4 (Index 3, 6 Bab) ---
    let kelas4 = [];
    for(let b=0; b<6; b++) {
        let arr = [];
        if (typeof window !== 'undefined' && window.userK4 && window.userK4[b] && window.userK4[b].length > 0) {
            let babData = window.userK4[b];
            for(let j=0; j<25; j++) {
                let q = babData[j];
                if (q) {
                    arr.push({
                        soal: q.pertanyaan,
                        jawabanBenar: q.pilihan[q.jawabanBenar],
                        pilihan: q.pilihan
                    });
                }
            }
        } else {
            for(let j=0; j<25; j++) {
                let qText = ""; let ans = null; let opts = [];
                if(b===0) { 
                    let divisor = Math.floor(Math.random()*7)+3; let ansVal = Math.floor(Math.random()*30)+11;
                    qText = `Dengan metode porogapit, hasil pembagian ${divisor * ansVal} dibagi ${divisor} adalah?`;
                    ans = ansVal;
                } else if(b===1) {
                    let p = Math.floor(Math.random()*3)+1; let base = Math.floor(Math.random()*3)+2; 
                    let m = Math.floor(Math.random()*3)+2;
                    qText = `Pecahan yang senilai dengan ${p}/${p+base} jika dikalikan ${m} pada pembilang dan penyebutnya adalah?`;
                    ans = `${p*m}/${(p+base)*m}`;
                    let w1 = `${(p*m)+1}/${(p+base)*m}`; let w2 = `${p*m}/${(p+base)*m + 2}`; let w3 = `${p*m + 1}/${(p+base)*m + 1}`;
                    opts = createOptions(ans, [w1, w2, w3]);
                } else if(b===2) {
                    let start = Math.floor(Math.random()*10)+2; let step = Math.floor(Math.random()*5)+2;
                    qText = `Jika suatu pola bilangan adalah ${start}, ${start+step}, ${start+step*2}, maka angka berikutnya adalah?`;
                    ans = start+step*3;
                } else if(b===3) {
                    let w = Math.floor(Math.random()*10)+5; let h = Math.floor(Math.random()*8)+3;
                    qText = `Persegi panjang yang dibentuk dari kotak satuan berukuran lebar ${w} kotak dan panjang ${h} kotak memiliki luas sebesar?`;
                    ans = w*h;
                } else if(b===4) {
                    let names = ["Segitiga", "Segi Empat", "Segi Lima"];
                    let val = Math.floor(Math.random()*3);
                    qText = `Berapakah jumlah sisi pada bangun datar ${names[val]}?`;
                    ans = val+3;
                } else if(b===5) {
                    let val = Math.floor(Math.random()*20)+5;
                    qText = `Dalam diagram batang, ada balok yang tingginya mencapai angka ${val}. Jika diwakili dengan siswa yang suka melukis, maka jumlah siswa pelukis adalah?`;
                    ans = val;
                }
                if(opts.length === 0) opts = createOptions(ans);
                arr.push({soal: qText, jawabanBenar: ans, pilihan: opts});
            }
        }
        kelas4.push(arr);
    }
    bank.push(kelas4);

    // --- KELAS 5 (Index 4, 4 Bab) ---
    let kelas5 = [];
    for(let b=0; b<4; b++) {
        let arr = [];
        if (typeof window !== 'undefined' && window.userK5 && window.userK5[b] && window.userK5[b].length > 0) {
            let babData = window.userK5[b];
            for(let j=0; j<25; j++) {
                let q = babData[j];
                if (q) {
                    arr.push({
                        soal: q.pertanyaan,
                        jawabanBenar: q.pilihan[q.jawabanBenar],
                        pilihan: q.pilihan
                    });
                }
            }
        } else {
            for(let j=0; j<25; j++) {
                let qText = ""; let ans = null; let opts = [];
                if(b===0) { 
                    let raw = Math.floor(Math.random()*800)+100;
                    qText = `Penulisan bilangan desimal sejuta yang benar untuk nilai ${raw} ribu adalah?`;
                    ans = `${raw}.000`;
                    opts = createOptions(ans, [`${raw}00`, `${raw}.00`, `${raw}000.0`]);
                } else if(b===1) {
                    let v1 = Math.floor(Math.random()*4)+2; let v2 = v1 * (Math.floor(Math.random()*3)+2);
                    if(j%2===0){ qText = `Melihat dari pohon faktor, KPK dari ${v1} dan ${v2} selalu sama dengan angka terbesarnya yaitu?`; ans = v2; }
                    else { qText = `FPB atau Faktor Persekutuan Terbesar dari angka ${v1} dan ${v2} adalah?`; ans = v1; }
                } else if(b===2) {
                    if(j%2===0){ qText = `Sebelum menjumlahkan pecahan beda penyebut, kita harus menyamakan penyebutnya menggunakan nilai?`; ans = "KPK"; opts = createOptions("KPK", ["FPB", "Faktorisasi", "Kuadrat"]); }
                    else {
                        let peny = Math.floor(Math.random()*3)+2; let num = peny * 2;
                        qText = `Bentuk desimal dari bilangan pecahan 1/${peny} kira-kira diawali dengan 0,...?`;
                        ans = peny===2 ? 0.5 : peny===4 ? 0.25 : peny===5 ? 0.2 : 0.33; 
                    }
                } else if(b===3) {
                    let s = Math.floor(Math.random()*10)+5;
                    if(j%2===0){ qText = `Hitung keliling sebuah persegi yang panjang satu sisinya adalah ${s} cm!`; ans = s*4; }
                    else { qText = `Hitunglah Luas (isi dalam) sebuah ruangan persegi kecil dengan sisi ${s} cm!`; ans = s*s; }
                }
                if(opts.length === 0) opts = createOptions(ans);
                arr.push({soal: qText, jawabanBenar: ans, pilihan: opts});
            }
        }
        kelas5.push(arr);
    }
    bank.push(kelas5);

    // --- KELAS 6 (Index 5, 4 Bab) ---
    let kelas6 = [];
    for(let b=0; b<4; b++) {
        let arr = [];
        if (typeof window !== 'undefined' && window.userK6 && window.userK6[b] && window.userK6[b].length > 0) {
            let babData = window.userK6[b];
            for(let j=0; j<25; j++) {
                let q = babData[j];
                if (q) {
                    arr.push({
                        soal: q.pertanyaan,
                        jawabanBenar: q.pilihan[q.jawabanBenar],
                        pilihan: q.pilihan
                    });
                }
            }
        } else {
            for(let j=0; j<25; j++) {
                let qText = ""; let ans = null; let opts = [];
                if(b===0) { 
                    let pt = Math.floor(Math.random()*85)+5;
                    qText = `Jika ada pecahan ${pt}/100, maka bilamana diubah menjadi persentase akan bernilai?`;
                    ans = `${pt}%`; opts = createOptions(ans, [`${pt}0%`, `0.${pt}%`, `${pt+10}%`]);
                } else if(b===1) {
                    let z = Math.floor(Math.random()*5)+2; let r1 = z; let r2 = z* (Math.floor(Math.random()*3)+2);
                    qText = `Rasio perbandingan gula dan air dari ${r1} : ${r2} gram bisa disederhanakan menjadi 1 : ?`;
                    ans = r2 / r1;
                } else if(b===2) {
                    let px = Math.floor(Math.random()*5)+1; let py = Math.floor(Math.random()*5)+1;
                    qText = `Dalam sebuah bidang ruang atau graf, letak titik dideskripsikan berpasangan dalam koordinat X (mendatar) dan ... (ke atas)?`;
                    ans = "Y"; opts = createOptions("Y", ["X", "Z", "A"]);
                    if(j%2===0) { qText = `Jika kita berjalan ${px} langkah ke kanan, dan ${py} langkah ke atas, bentuk koordinatnya ditulis?`; ans = `(${px}, ${py})`; opts = createOptions(ans, [`(${py}, ${px})`, `(${px*2}, ${py})`, `(0, ${py})`]); }
                } else if(b===3) {
                    if(j%2===0){ qText = `Peluang mutlak koin yang dilempar memunculkan gambar Garuda adalah sejajar (setengah) yaitu pecahan?`; ans = "1/2"; opts = createOptions("1/2", ["1/4", "1/6", "1/3"]); }
                    else { qText = `Pada pelemparan satu buah dadu (bermata 1 s/d 6), peluang muncul tepat angka 5 ada sebanyak?`; ans = "1/6"; opts = createOptions("1/6", ["1/2", "5/6", "1/5"]); }
                }
                if(opts.length === 0) opts = createOptions(ans);
                arr.push({soal: qText, jawabanBenar: ans, pilihan: opts});
            }
        }
        kelas6.push(arr);
    }
    bank.push(kelas6);

    return bank;
}

// Inisialisasi Bank Soal ke dalam window / global saat dimuat!
window.BANK_SOAL_GLOBAL = generateBankSoal();
