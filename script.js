// ========== 1. HITUNG UMUR OTOMATIS DARI TANGGAL LAHIR ==========
// (DIPERBAIKI: dulu pakai new Date("2008-03-14") yang dibaca sebagai jam UTC, bisa meleset sehari
//  di zona waktu tertentu. Sekarang pakai new Date(tahun, bulan-1, tanggal) = waktu lokal.)
// >>> UBAH TANGGAL LAHIR CUMA DI SINI <<<  format: new Date(TAHUN, BULAN-1, TANGGAL)
// Contoh: 20 Juli 2005 -> new Date(2005, 6, 20)   (Januari = 0, Juli = 6, Desember = 11)
// Umur, kalender mini, tulisan "Tanggal lahir", dan kotak "Kenalan Singkat" ikut berubah otomatis.
const tglLahir = new Date(2008, 2, 14);

// umur dalam tahun (angka saja)
function hitungUmur(tgl) {
    return hitungDetailUmur(tgl, new Date()).tahun;
}

// umur lengkap: tahun, bulan, dan hari (dipakai kalender mini)
function hitungDetailUmur(tgl, kini) {
    let tahun = kini.getFullYear() - tgl.getFullYear();
    let bulan = kini.getMonth() - tgl.getMonth();
    let hari = kini.getDate() - tgl.getDate();
    if (hari < 0) {                       // pinjam hari dari bulan sebelumnya
        bulan--;
        hari += new Date(kini.getFullYear(), kini.getMonth(), 0).getDate();
    }
    if (bulan < 0) {                      // pinjam bulan dari tahun sebelumnya
        tahun--;
        bulan += 12;
    }
    return { tahun: tahun, bulan: bulan, hari: hari };
}
document.getElementById("umur").textContent = hitungUmur(tglLahir) + " tahun";

// ========== 1B. KALENDER MINI UNTUK CEK UMUR (BARU) ==========
// Kalender biasa: bisa mundur/maju bulan, pilih bulan & tahun, dan klik tanggal
// untuk melihat umur pada tanggal itu.
const NAMA_BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const NAMA_HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

// tulisan "Tanggal lahir" di Data Pribadi ikut tglLahir (format: 2008, Maret, 14)
document.getElementById("tglLahirTeks").textContent =
    tglLahir.getFullYear() + ", " + NAMA_BULAN[tglLahir.getMonth()] + ", " + tglLahir.getDate();
const btnKalender = document.getElementById("btnKalender");
const kalenderMini = document.getElementById("kalenderMini");

function tanggalHariIni() {
    const k = new Date();
    return new Date(k.getFullYear(), k.getMonth(), k.getDate());
}
function samaTanggal(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function teksTanggal(d) {
    return NAMA_HARI[d.getDay()] + ", " + d.getDate() + " " + NAMA_BULAN[d.getMonth()] + " " + d.getFullYear();
}

let tglPilih = tanggalHariIni();           // tanggal yang sedang dipilih (awalnya hari ini)
let tahunTampil = tglPilih.getFullYear();  // bulan & tahun yang sedang dilihat
let bulanTampil = tglPilih.getMonth();

// Umur di tabel Data Pribadi mengikuti tanggal yang dipilih di kalender
// (kalender ditutup -> kembali ke umur hari ini)
function perbaruiUmurTabel() {
    const el = document.getElementById("umur");
    let teks;
    if (tglPilih < tglLahir) teks = "belum lahir";
    else teks = hitungDetailUmur(tglLahir, tglPilih).tahun + " tahun";
    el.textContent = teks;
    if (!samaTanggal(tglPilih, tanggalHariIni())) {
        const cat = document.createElement("small");
        cat.className = "umur-catatan";
        cat.textContent = " (pada " + teksTanggal(tglPilih) + ")";
        el.appendChild(cat);
    }
}

// saat bulan/tahun diganti, tanggal terpilih ikut pindah (hari yang sama, atau akhir bulan kalau bulan lebih pendek)
function sinkronTanggalPilih() {
    const maks = new Date(tahunTampil, bulanTampil + 1, 0).getDate();
    tglPilih = new Date(tahunTampil, bulanTampil, Math.min(tglPilih.getDate(), maks));
}

function gambarKalender(fokus) {
    const hariIni = tanggalHariIni();
    perbaruiUmurTabel();

    // ---- daftar pilihan tahun (dari 3 tahun sebelum lahir sampai 70 tahun ke depan) ----
    let opsiTahun = "";
    for (let t = tglLahir.getFullYear() - 3; t <= hariIni.getFullYear() + 70; t++) {
        opsiTahun += '<option value="' + t + '"' + (t === tahunTampil ? " selected" : "") + ">" + t + "</option>";
    }
    let opsiBulan = "";
    NAMA_BULAN.forEach(function (n, i) {
        opsiBulan += '<option value="' + i + '"' + (i === bulanTampil ? " selected" : "") + ">" + n + "</option>";
    });

    // ---- sel tanggal (minggu dimulai hari Senin) ----
    const awal = (new Date(tahunTampil, bulanTampil, 1).getDay() + 6) % 7;
    const jumlahHari = new Date(tahunTampil, bulanTampil + 1, 0).getDate();
    let sel = "";
    for (let i = 0; i < awal; i++) sel += "<span></span>";
    for (let t = 1; t <= jumlahHari; t++) {
        const tgl = new Date(tahunTampil, bulanTampil, t);
        let kelas = "";
        if (t === tglLahir.getDate() && bulanTampil === tglLahir.getMonth()) kelas += " lahir";
        if (samaTanggal(tgl, hariIni)) kelas += " hari-ini";
        if (samaTanggal(tgl, tglPilih)) kelas += " terpilih";
        sel += '<button type="button" class="' + kelas.trim() + '" data-tgl="' + t + '">' + t + "</button>";
    }

    // ---- umur pada tanggal yang dipilih ----
    let teksUmur;
    if (tglPilih < tglLahir) {
        teksUmur = "belum lahir";
    } else if (samaTanggal(tglPilih, tglLahir)) {
        teksUmur = "hari lahir 🎉";
    } else {
        const u = hitungDetailUmur(tglLahir, tglPilih);
        teksUmur = u.tahun + " tahun " + u.bulan + " bulan " + u.hari + " hari";
    }
    const labelUmur = samaTanggal(tglPilih, hariIni) ? "Umur hari ini" : "Umur pada tanggal itu";

    // ---- ulang tahun berikutnya (dihitung dari hari ini) ----
    const ultah = new Date(hariIni.getFullYear(), tglLahir.getMonth(), tglLahir.getDate());
    if (ultah < hariIni) ultah.setFullYear(ultah.getFullYear() + 1);
    const sisaHari = Math.round((ultah - hariIni) / 86400000);
    const infoUltah = sisaHari === 0
        ? "Hari ini ulang tahunnya! 🎉"
        : "Ulang tahun ke-" + (ultah.getFullYear() - tglLahir.getFullYear()) + ": " + sisaHari + " hari lagi";

    kalenderMini.innerHTML =
        '<div class="kal-kepala">' +
            '<button type="button" data-aksi="sebelum" aria-label="Bulan sebelumnya">‹</button>' +
            '<select data-aksi="bulan" aria-label="Pilih bulan">' + opsiBulan + "</select>" +
            '<select data-aksi="tahun" aria-label="Pilih tahun">' + opsiTahun + "</select>" +
            '<button type="button" data-aksi="sesudah" aria-label="Bulan berikutnya">›</button>' +
        "</div>" +
        '<div class="kal-grid kal-hari"><span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span></div>' +
        '<div class="kal-grid">' + sel + "</div>" +
        '<div class="kal-legenda"><i class="titik-lahir"></i> lahir <i class="titik-hari"></i> hari ini <i class="titik-pilih"></i> dipilih</div>' +
        '<div class="kal-info">' +
            "<div>Tanggal dipilih: <b>" + teksTanggal(tglPilih) + "</b></div>" +
            "<div>" + labelUmur + ": <b>" + teksUmur + "</b></div>" +
            "<div>Lahir: <b>" + teksTanggal(tglLahir) + "</b></div>" +
            "<div>" + infoUltah + "</div>" +
            '<button type="button" data-aksi="hariini" class="kal-tombol">Kembali ke hari ini</button>' +
        "</div>";

    if (fokus) {                       // kembalikan fokus keyboard ke elemen yang tadi dipakai
        const el = kalenderMini.querySelector(fokus);
        if (el) el.focus();
    }
}

function geserBulan(selisih) {
    bulanTampil += selisih;
    if (bulanTampil < 0) { bulanTampil = 11; tahunTampil--; }
    if (bulanTampil > 11) { bulanTampil = 0; tahunTampil++; }
}

function bukaKalender(buka) {
    if (buka) {                        // tiap dibuka: mulai dari hari ini, umur dihitung ulang
        tglPilih = tanggalHariIni();
        tahunTampil = tglPilih.getFullYear();
        bulanTampil = tglPilih.getMonth();
        gambarKalender();
    }
    else {                             // ditutup: umur di tabel kembali ke umur hari ini
        tglPilih = tanggalHariIni();
        perbaruiUmurTabel();
    }
    kalenderMini.hidden = !buka;
    btnKalender.setAttribute("aria-expanded", buka);
}

btnKalender.addEventListener("click", function () { bukaKalender(kalenderMini.hidden); });

// klik tombol di dalam kalender: pilih tanggal, mundur/maju bulan, kembali ke hari ini
kalenderMini.addEventListener("click", function (e) {
    const tombol = e.target.closest("button");
    if (!tombol) return;
    if (tombol.dataset.tgl) {                         // klik sebuah tanggal
        tglPilih = new Date(tahunTampil, bulanTampil, Number(tombol.dataset.tgl));
        gambarKalender('[data-tgl="' + tombol.dataset.tgl + '"]');
    } else if (tombol.dataset.aksi === "sebelum") {
        geserBulan(-1);
        sinkronTanggalPilih();
        gambarKalender('[data-aksi="sebelum"]');
    } else if (tombol.dataset.aksi === "sesudah") {
        geserBulan(1);
        sinkronTanggalPilih();
        gambarKalender('[data-aksi="sesudah"]');
    } else if (tombol.dataset.aksi === "hariini") {
        tglPilih = tanggalHariIni();
        tahunTampil = tglPilih.getFullYear();
        bulanTampil = tglPilih.getMonth();
        gambarKalender('[data-aksi="hariini"]');
    }
});

// ganti bulan / tahun lewat pilihan dropdown
kalenderMini.addEventListener("change", function (e) {
    const aksi = e.target.dataset.aksi;
    if (aksi === "bulan") bulanTampil = Number(e.target.value);
    if (aksi === "tahun") tahunTampil = Number(e.target.value);
    sinkronTanggalPilih();
    gambarKalender('[data-aksi="' + aksi + '"]');
});

// tutup kalender: klik di luar, atau tekan Esc
// (pakai composedPath: setelah kalender digambar ulang, e.target sudah lepas dari halaman,
//  jadi e.target.closest() tidak bisa dipakai -- itu yang bikin kalender dulu menutup sendiri)
document.addEventListener("click", function (e) {
    const wadah = btnKalender.parentElement;
    if (!kalenderMini.hidden && !e.composedPath().includes(wadah)) bukaKalender(false);
});
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !kalenderMini.hidden) { bukaKalender(false); btnKalender.focus(); }
});

// ========== 2. JAM & TANGGAL HARI INI DI HEADER ==========
function updateJam() {
    const sekarang = new Date();
    const opsi = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
    document.getElementById("jam").textContent =
        sekarang.toLocaleDateString("id-ID", opsi) + " - " + sekarang.toLocaleTimeString("id-ID");
}
updateJam();
setInterval(updateJam, 1000); // perbarui tiap 1 detik

// ========== 3. TOMBOL GANTI MODE TERANG/GELAP ==========
const btnTema = document.getElementById("btnTema");
btnTema.addEventListener("click", function () {
    document.body.classList.toggle("gelap");
    const gelap = document.body.classList.contains("gelap");
    btnTema.textContent = gelap ? "☀️ Mode Terang" : "🌙 Mode Gelap";
});

// ========== 4. TIMELINE INTERAKTIF RIWAYAT PENDIDIKAN ==========
const tombolTl = document.querySelectorAll(".tl-btn");
tombolTl.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const item = btn.parentElement;
        const terbuka = item.classList.toggle("buka"); // buka/tutup detail
        btn.setAttribute("aria-expanded", terbuka);
    });
});

// tombol buka semua / tutup semua detail timeline
function aturSemuaTimeline(buka) {
    tombolTl.forEach(function (btn) {
        btn.parentElement.classList.toggle("buka", buka);
        btn.setAttribute("aria-expanded", buka);
    });
}
document.getElementById("bukaSemua").addEventListener("click", function () { aturSemuaTimeline(true); });
document.getElementById("tutupSemua").addEventListener("click", function () { aturSemuaTimeline(false); });

// ========== 5. DATA KEAHLIAN (ARRAY OBJEK) + PERULANGAN ==========
const hardSkill = [
    { nama: "HTML", level: 5 },
    { nama: "CSS", level: 10 },
    { nama: "JavaScript", level: 5 },
    { nama: "Jaringan Komputer", level: 75 },
    { nama: "Desain (Canva)", level: 30 }
];
const softSkill = ["Kooperatif", "open minded", "Empati yang tinggi", "Kerja sama tim", "Manajemen waktu", "melakukan tugas lebih awal" ];


const bahasa = [
    { nama: "Indonesia (bahasa ibu, pasif)", level: 100 },
    { nama: "Inggris (aktif)", level: 80 }
];
const perangkatLunak = [
    { nama: "Microsoft Office", level: 100 },
    { nama: "Cisco Packet Tracer", level: 100 },
    { nama: "Cramping Cabel LAN", level: 100 },
    { nama: "sambung jaringan ke mikrotik dan virtual box", level: 90 }
];

// fungsi bantu: tampilkan skill lengkap dengan bar persentase
function isiSkill(idElemen, data) {
    const wadah = document.getElementById(idElemen);
    data.forEach(function (s) {
        wadah.innerHTML +=
            '<div class="skill-item"><b>' + s.nama + '</b> - ' + s.level + '%' +
            '<div class="bar"><span style="width:' + s.level + '%"></span></div></div>';
    });
}
isiSkill("daftarSkill", hardSkill);
isiSkill("daftarBahasa", bahasa);
isiSkill("daftarSoftware", perangkatLunak);

// fungsi bantu: isi <ul> dari array
function isiList(idElemen, data) {
    const ul = document.getElementById(idElemen);
    for (let i = 0; i < data.length; i++) {
        ul.innerHTML += "<li>" + data[i] + "</li>";
    }
}
isiList("daftarSoft", softSkill);

// ========== 6. VALIDASI FORM (pesan tampil di halaman, bukan alert) ==========
const form = document.getElementById("formKontak");
const pesanForm = document.getElementById("pesanForm");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // cegah halaman reload
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const subjek = document.getElementById("subjek").value.trim();
    const pesan = document.getElementById("pesan").value.trim();
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // format email sederhana

    pesanForm.className = "error";
    if (nama === "" || email === "" || subjek === "" || pesan === "") {
        pesanForm.textContent = "Semua kolom wajib diisi ya, Darling!";
    } else if (!polaEmail.test(email)) {
        pesanForm.textContent = "Format email belum benar, sayang. (contoh: nama@email.com).";
    } else {
        pesanForm.className = "sukses";
        pesanForm.textContent = "Terima kasih, " + nama + "! Pesanmu berhasil dikirim.";
        form.reset();
    }
});

// ========== TOMBOL "KEMBALI KE ATAS" ==========
const btnAtas = document.getElementById("btnAtas");
window.addEventListener("scroll", function () {
    btnAtas.style.display = window.scrollY > 300 ? "block" : "none";
});
btnAtas.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
