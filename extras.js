(function () {
    var uid = 0;
    var TINTA = "#4a3a52";

    // ---------- wajah lucu ----------
    function wajah(cx, cy, jarak, tutup) {
        var j = jarak || 9;
        var mata = tutup
            ? '<path d="M' + (cx - j - 4) + ' ' + cy + ' Q' + (cx - j) + ' ' + (cy + 4) + ' ' + (cx - j + 4) + ' ' + cy +
              '" stroke="' + TINTA + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
              '<path d="M' + (cx + j - 4) + ' ' + cy + ' Q' + (cx + j) + ' ' + (cy + 4) + ' ' + (cx + j + 4) + ' ' + cy +
              '" stroke="' + TINTA + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
            : '<circle cx="' + (cx - j) + '" cy="' + cy + '" r="3.2" fill="' + TINTA + '"/>' +
              '<circle cx="' + (cx + j) + '" cy="' + cy + '" r="3.2" fill="' + TINTA + '"/>' +
              '<circle cx="' + (cx - j + 1) + '" cy="' + (cy - 1) + '" r="1" fill="#fff"/>' +
              '<circle cx="' + (cx + j + 1) + '" cy="' + (cy - 1) + '" r="1" fill="#fff"/>';
        return mata +
            '<ellipse cx="' + (cx - j - 6) + '" cy="' + (cy + 7) + '" rx="5" ry="3" fill="#ff8fb3" opacity=".6"/>' +
            '<ellipse cx="' + (cx + j + 6) + '" cy="' + (cy + 7) + '" rx="5" ry="3" fill="#ff8fb3" opacity=".6"/>' +
            '<path d="M' + (cx - 4) + ' ' + (cy + 6) + ' Q' + cx + ' ' + (cy + 11) + ' ' + (cx + 4) + ' ' + (cy + 6) +
            '" stroke="' + TINTA + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    }

    function titikBintang(cx, cy, R, r) {
        var p = [];
        for (var i = 0; i < 10; i++) {
            var rad = (i % 2 === 0 ? R : r);
            var a = -Math.PI / 2 + i * Math.PI / 5;
            p.push((cx + rad * Math.cos(a)).toFixed(1) + "," + (cy + rad * Math.sin(a)).toFixed(1));
        }
        return p.join(" ");
    }

    // ---------- koleksi karakter ----------
    var KARAKTER = {
        bintang: function () {
            return '<polygon points="' + titikBintang(50, 54, 44, 21) + '" fill="#ffd86b" stroke="#f2b03c" stroke-width="4" stroke-linejoin="round"/>' + wajah(50, 55);
        },
        bulan: function () {
            var id = "mb" + (++uid);
            return '<mask id="' + id + '"><rect width="100" height="100" fill="#fff"/><circle cx="74" cy="36" r="31" fill="#000"/></mask>' +
                '<circle cx="46" cy="54" r="39" fill="#ffd86b" mask="url(#' + id + ')"/>' +
                wajah(27, 60, 7, true) +
                '<polygon points="' + titikBintang(80, 76, 9, 4) + '" fill="#ffe9a0" stroke="#f2b03c" stroke-width="1.5" stroke-linejoin="round"/>';
        },
        kelinci: function () {
            return '<g transform="rotate(-8 35 30)"><ellipse cx="35" cy="26" rx="10" ry="22" fill="#fff" stroke="#e3a3c0" stroke-width="3"/><ellipse cx="35" cy="28" rx="4.5" ry="14" fill="#ffc2d8"/></g>' +
                '<g transform="rotate(8 65 30)"><ellipse cx="65" cy="26" rx="10" ry="22" fill="#fff" stroke="#e3a3c0" stroke-width="3"/><ellipse cx="65" cy="28" rx="4.5" ry="14" fill="#ffc2d8"/></g>' +
                '<ellipse cx="50" cy="66" rx="35" ry="28" fill="#fff" stroke="#e3a3c0" stroke-width="3"/>' +
                '' + wajah(50, 62, 12);
        },
        awan: function () {
            var bentuk = '<circle cx="32" cy="58" r="18"/><circle cx="52" cy="46" r="23"/><circle cx="74" cy="58" r="17"/><rect x="14" y="56" width="76" height="26" rx="13"/>';
            return '<g fill="#b9a7e8" stroke="#b9a7e8" stroke-width="7" stroke-linejoin="round">' + bentuk + '</g><g fill="#fff">' + bentuk + '</g>' + wajah(52, 64);
        },
        hati: function () {
            return '<path d="M50 88 C8 58 6 28 28 21 C40 17 48 25 50 31 C52 25 60 17 72 21 C94 28 92 58 50 88Z" fill="#ff9fc0" stroke="#f0699a" stroke-width="4" stroke-linejoin="round"/>' + wajah(50, 50);
        },
        bunga: function () {
            var k = "";
            for (var i = 0; i < 5; i++) {
                var a = -Math.PI / 2 + i * 2 * Math.PI / 5;
                k += '<circle cx="' + (50 + 26 * Math.cos(a)).toFixed(1) + '" cy="' + (52 + 26 * Math.sin(a)).toFixed(1) + '" r="16" fill="#ffb8d2" stroke="#f58db4" stroke-width="2.5"/>';
            }
            return k + '<circle cx="50" cy="52" r="19" fill="#ffe28a" stroke="#f2b03c" stroke-width="2.5"/>' + wajah(50, 52, 7);
        },
        planet: function () {
            return '<circle cx="50" cy="50" r="27" fill="#c9a7ff" stroke="#9c74e6" stroke-width="3.5"/>' +
                '<ellipse cx="50" cy="52" rx="45" ry="11" transform="rotate(-20 50 52)" fill="none" stroke="#ffd86b" stroke-width="5" stroke-linecap="round" stroke-dasharray="70 60"/>' +
                wajah(50, 50, 9);
        },
        kilau: function () {
            return '<path d="M50 4 Q55 45 96 50 Q55 55 50 96 Q45 55 4 50 Q45 45 50 4Z" fill="#c9a7ff" stroke="#9c74e6" stroke-width="3" stroke-linejoin="round"/>' +
                '<circle cx="42" cy="38" r="3" fill="#fff" opacity=".8"/>';
        },
        komet: function () {
            var id = "kg" + (++uid);
            return '<defs><linearGradient id="' + id + '" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffd86b" stop-opacity="0"/><stop offset="1" stop-color="#ffd86b"/></linearGradient></defs>' +
                '<path d="M8 92 L52 40 L66 56Z" fill="url(#' + id + ')"/>' +
                '<polygon points="' + titikBintang(66, 38, 28, 13) + '" fill="#ffd86b" stroke="#f2b03c" stroke-width="3.5" stroke-linejoin="round"/>' + wajah(66, 39, 6);
        }
    };
    var NAMA = Object.keys(KARAKTER);
    var penunjuk = 0;
    function berikutnya() { var n = NAMA[penunjuk % NAMA.length]; penunjuk += 1; return n; }

    function svgDari(nama) {
        return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + KARAKTER[nama]() + '</svg>';
    }
    function karakter(nama, kelip, tunda) {
        var s = document.createElement("span");
        s.className = "kar" + (kelip ? " kelip" : "");
        if (tunda) s.style.animationDelay = tunda + "s";
        s.innerHTML = svgDari(nama);
        return s;
    }
    function kolom(jumlah, kecil) {
        var d = document.createElement("div");
        d.className = "deko-kolom" + (kecil ? " kecil" : "");
        for (var i = 0; i < jumlah; i++) d.appendChild(karakter(berikutnya(), kecil, (i * 0.7).toFixed(1)));
        return d;
    }
    function dataUri(nama) {
        return 'url("data:image/svg+xml,' + encodeURIComponent(svgDari(nama)) + '")';
    }

    // ---------- 1. HEADER ----------
    var header = document.querySelector("header");
    if (header) {
        var langit = document.createElement("div");
        langit.className = "bintang-header";
        // bintang jatuh: banyak, tersebar di seluruh header pink
        var posisiX = [12, 24, 36, 47, 58, 68, 78, 88, 97, 18, 52, 83];
        for (var i = 0; i < posisiX.length; i++) {
            var b = document.createElement("i");
            b.className = "bj";
            b.style.setProperty("--x", posisiX[i] + "%");
            b.style.setProperty("--d", (2.6 + (i % 4) * 0.5) + "s");
            b.style.setProperty("--t", (i * 0.55).toFixed(2) + "s");
            langit.appendChild(b);
        }
        // bintang kecil berkelip: menyebar di seluruh header
        var kerlip = [[4,12],[14,60],[22,25],[31,75],[40,15],[48,55],[56,80],[64,20],[72,65],[80,30],[88,78],[95,18],[8,85],[44,35],[76,10],[60,45]];
        kerlip.forEach(function (p, i) {
            var k = document.createElement("i");
            k.className = "kerlip-bg";
            k.style.setProperty("--x", p[0] + "%");
            k.style.setProperty("--y", p[1] + "%");
            k.style.setProperty("--t", (i * 0.4) + "s");
            langit.appendChild(k);
        });
        header.insertBefore(langit, header.firstChild);

        var mini = document.createElement("aside");
        mini.className = "mini-biodata";
        mini.innerHTML =
            '<table><caption>✦ Kenalan Singkat ✦</caption>' +
            '<tr><td>Nama</td><td>: Azzra Zalfa Kotala</td></tr>' +
            '<tr><td>Umur</td><td>: ' + hitungUmur(tglLahir) + ' Tahun</td></tr>' +
            '<tr><td>NIM</td><td>: 265830340028</td></tr>' +
            '<tr><td>Kampus</td><td>: Politeknik Amamapare</td></tr>' +
            '<tr><td>Program study</td><td>: Teknologi Rekayasa Internet</td></tr>' +
            '<tr><td>Hobi</td><td>: Nyanyi &amp; Desain</td></tr></table>';
        header.appendChild(mini);
    }

    // ---------- 2. IKON DI KIRI-KANAN JUDUL TIAP KARTU ----------
    var pasangan = [["bintang", "bulan"], ["kelinci", "awan"], ["hati", "bunga"], ["planet", "kilau"], ["komet", "bintang"], ["bulan", "kelinci"]];
    document.querySelectorAll("section > h2").forEach(function (h2, i) {
        var p = pasangan[i % pasangan.length];
        h2.style.setProperty("--ikon-kiri", dataUri(p[0]));
        h2.style.setProperty("--ikon-kanan", dataUri(p[1]));
    });

    // ---------- 3. FOTO PRIBADI: karakter kiri & kanan ----------
    var pribadi = document.getElementById("pribadi");
    if (pribadi) {
        ["kiri", "kanan"].forEach(function (sisi) {
            var d = document.createElement("div");
            d.className = "pribadi-deko " + sisi;
            d.appendChild(karakter(berikutnya()));
            d.appendChild(karakter(berikutnya()));
            pribadi.appendChild(d);
        });
    }

    // (dekorasi di dalam tabel/data/timeline sengaja dihapus: isi data dibiarkan putih bersih)
})();
