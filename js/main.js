AOS.init({
    duration: 680,
    once: true,
    offset: 55
});

/* NAVBAR SCROLL & ACTIVE LINK  */
var lastScrollY = window.scrollY;
window.addEventListener('scroll', function() {
    var nav = document.getElementById('nav');
    var currentScrollY = window.scrollY;
    var navMenu = document.getElementById('navmenu');
    nav.classList.toggle('scrolled', currentScrollY > 60);

    if (currentScrollY < 90 || currentScrollY < lastScrollY - 6) {
        nav.classList.remove('nav-hidden');
    } else if (currentScrollY > lastScrollY + 6 && !navMenu.classList.contains('show')) {
        nav.classList.add('nav-hidden');
    }
    lastScrollY = currentScrollY;

    var backToTop = document.getElementById('btt');
    if (backToTop) backToTop.classList.toggle('show', window.scrollY > 300);
    document.querySelectorAll('section[id]').forEach(function(sec) {
        var top = sec.offsetTop - 110,
            bot = top + sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bot) {
            document.querySelectorAll('.nav-link').forEach(function(l) {
                l.classList.remove('active');
            });
            var lnk = document.querySelector('.nav-link[href="#' + sec.id + '"]');
            if (lnk) lnk.classList.add('active');
        }
    });
});

/*  SMOOTH SCROLL + MOBILE NAV CLOSE  */
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        if (href === '#') return;
        var t = document.querySelector(href);
        if (t) {
            e.preventDefault();
            // Close Bootstrap mobile navbar if open
            var navCollapse = document.getElementById('navmenu');
            if (navCollapse && navCollapse.classList.contains('show')) {
                var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                } else {
                    navCollapse.classList.remove('show');
                }
            }
            // Scroll after slight delay to let navbar close
            setTimeout(function() {
                window.scrollTo({
                    top: t.offsetTop - 78,
                    behavior: 'smooth'
                });
            }, 50);
        }
    });
});


var toolLabels = {
    wajan:'Wajan', teflon:'Teflon', microwave:'Microwave', panci:'Panci',
    blender:'Blender', airfryer:'Air fryer', ricecooker:'Rice cooker', oven:'Oven'
};

function makeRecipe(recipe) {
    recipe.desc = recipe.prepSteps ? recipe.prepSteps[0] : (recipe.methods ? recipe.methods[0].steps[0] : recipe.steps[0]);
    recipe.toolSets = recipe.toolSets || recipe.tools.map(function(tool) { return [tool]; });
    if (!recipe.methods) {
        var stoveTools = recipe.tools.filter(function(tool) { return tool === 'wajan' || tool === 'teflon'; });
        recipe.methods = [];
        if (stoveTools.length) {
            recipe.methods.push({label: stoveTools.map(function(tool) { return toolLabels[tool]; }).join(' / '), steps: recipe.steps});
        }
        recipe.tools.filter(function(tool) { return tool !== 'wajan' && tool !== 'teflon'; }).forEach(function(tool) {
            recipe.methods.push({label: toolLabels[tool] || tool, steps: recipe.steps});
        });
    }
    return recipe;
}
var recipes = [
    makeRecipe({
        name: 'Tahu Goreng Krispi',
        kind: 'Gurih',
        ingredients: [
            'tahu',
            'maizena',
        ],
        materials: [
            '100 g tahu putih',
            '1 sdm maizena',
            '1/8 sdt garam',
            '1/8 sdt bawang putih bubuk',
            '1/8 sdt lada bubuk',
            'sejumput kaldu bubuk',
            '1 sdm air',
            '2 sdm minyak (untuk wajan)',
        ],
        tools: [
            'wajan',
            'teflon',
            'airfryer',
        ],
        prepSteps: [
            'Potong tahu menjadi dadu.',
            'Aduk tahu dengan maizena, garam, bawang putih, lada, kaldu, dan sedikit air. Diamkan 5 menit.',
        ],
        methods: [
            {
                label: 'Wajan / teflon',
                steps: [
                    'Panaskan minyak hingga cukup panas.',
                    'Goreng tahu berlapis adonan sampai keemasan dan matang; tiriskan.',
                ]
            },
            {
                label: 'Air fryer',
                steps: [
                    'Susun tahu satu lapis di keranjang dan semprot tipis minyak.',
                    'Masak pada 190°C selama 10-14 menit, balik di tengah waktu, sampai renyah.',
                ]
            },
        ],
        time: 30,
        img: 'img/menu/Tahukres.jfif',
        steps: [
            'Potong tahu menjadi dadu.',
            'Campur tahu dengan semua bahan kecuali minyak. Adonan cenderung cair ya. Diamkan 5 menit, lalu tiriskan.',
            'Goreng tahu di minyak yang agak banyak dan sudah panas. Jika tahu sudah mulai kokoh masukkan adonan tepung setengahnya dulu. Jika sudah mulai keemasan, tuang sisanya.',
            'Goreng sampai matang dan golden brown.',
            'Tahu krispi siap disajikan.',
        ],
    }),
    makeRecipe({
        name: 'Tempe Orek Sederhana',
        kind: 'Gurih',
        ingredients: [
            'tempe',
            'cabai',
            'bawang',
            'kecap',
            'lengkuas',
        ],
        materials: [
            '75 g tempe',
            '1 cabai rawit, iris',
            '1 bawang merah, iris',
            '1/2 siung bawang putih, iris',
            '1 sdt kecap manis',
            '1 iris tipis lengkuas',
            '1 sdm minyak',
            '50 ml air',
            'garam dan gula secukupnya',
        ],
        tools: [
            'wajan',
            'teflon',
        ],
        time: 45,
        img: 'img/menu/Tempe orek sederhana.jfif',
        steps: [
            'Potong tempe kecil memanjang.',
            'Goreng tempe sampai setengah matang, lalu tiriskan.',
            'Tumis bawang putih, bawang merah, cabe rawit dan cabe besar. sampai tidak langu.',
            'Masukkan lengkuas dan tempe. Tambahkan 50 ml air, kecap, garam, dan gula.',
            'Jika dirasakan sudah pas rasanya tunggu sampai air menyusut lalu sajikan.',
        ],
    }),
    makeRecipe({
        name: 'Telur Dadar Ayam Suwir',
        kind: 'Gurih',
        ingredients: [
            'telur',
            'ayam',
            'daun bawang',
        ],
        materials: [
            '1 butir telur',
            '25 g ayam suwir matang',
            '1 sdm daun bawang iris',
            'sejumput garam dan merica',
            '1 sdt minyak',
        ],
        tools: [
            'wajan',
            'teflon',
            'ricecooker',
        ],
        methods: [
            {
                label: 'Wajan / teflon',
                steps: [
                    'Kocok telur dengan ayam suwir, daun bawang, garam, dan merica.',
                    'Panaskan minyak di wajan atau teflon.',
                    'Tuang adonan dan masak kedua sisi sampai telur matang.',
                ]
            },
            {
                label: 'Rice cooker',
                steps: [
                    'Olesi mangkuk rice cooker tahan panas dengan minyak.',
                    'Tuang campuran telur, ayam, dan daun bawang ke mangkuk.',
                    'Masak sampai telur set; bila masih cair, lanjutkan satu siklus pendek.',
                ]
            },
        ],
        time: 20,
        img: 'img/menu/Telurdadarsuwir.jfif',
        steps: [
            'Campur semua bahan. Tambahkan bumbu, aduk.',
            'Panaskan minyak masukkan dadar telurnya.',
            'Balikkan. Masak sampai matang.',
        ],
    }),
    makeRecipe({
        name: 'Pisang Panggang Susu',
        kind: 'Camilan',
        ingredients: [
            'pisang',
            'susu',
            'telur',
            'gula',
        ],
        materials: [
            '1 buah pisang',
            '30 ml susu evaporasi',
            '1 butir telur',
            '1 sdt gula',
            'sejumput vanili',
        ],
        tools: [
            'oven',
            'airfryer',
        ],
        prepSteps: [
            'Iris pisang dan susun dalam wadah kecil tahan panas.',
            'Kocok telur, susu, gula, dan vanili lalu tuang ke atas pisang.',
        ],
        methods: [
            {
                label: 'Oven',
                steps: [
                    'Tuang campuran susu dan telur ke atas pisang dalam wadah tahan panas.',
                    'Panggang pada 180°C selama 15-20 menit sampai bagian tengah set.',
                ]
            },
            {
                label: 'Air fryer',
                steps: [
                    'Gunakan wadah kecil tahan panas yang muat di keranjang.',
                    'Masak pada 170°C selama 12-16 menit sampai bagian tengah set.',
                ]
            },
        ],
        time: 60,
        img: 'img/menu/pisangpanggangsusu.jfif',
        steps: [
            'Kupas pisang dan Potong tipis tipis pisang, tata di atas aluminium foil. Sisihkan.',
            'Membuat bahan cair: siapkan mangkok, masukkan telur dan gula pasir aduk rata sampai gula larut.',
            'Tuang Susu Evaporasi, tambahkan sejumput garam dan vanili. aduk rata.',
            'Tuang bahan cair ke wadah aluminium foil diatas pisang. Sampai pisang terendam.',
            'Panggang dalam oven suhu 200°C sampai kurang lebih 45 menit. Atau menyesuaikan oven masing masing, jika menggunakan air fryer suhu 180°C dengan waktu 33 menit.',
            'Siap disajikan.',
        ],
    }),
    makeRecipe({
        name: 'Pisang Goreng',
        kind: 'Camilan',
        ingredients: [
            'pisang',
            'tepung',
            'gula',
        ],
        materials: [
            '1 buah pisang',
            '2 sdm tepung terigu',
            '1 sdt tepung tapioka',
            '1 sdt gula',
            '2-3 sdm air',
            'sejumput vanili',
            'minyak secukupnya',
        ],
        tools: [
            'wajan',
            'teflon',
        ],
        time: 25,
        img: 'img/menu/pisanggoreng.jfif',
        steps: [
            'masukkan tepung terigu, tapioka, gula dan vanili dalam mangkuk, beri air secukupnya tidak terlalu encer atau kental aduk rata.',
            'kupas pisang, lalu belah memanjang, masukkan kedalam tepung aduk rata.',
            'panaskan minyak, goreng pisang hingga kecoklatan kedua sisinya, angkat tiriskan',
            'sajikan hangat'
        ],
    }),
    makeRecipe({
        name: 'Bolu Pisang Praktis',
        kind: 'Camilan',
        ingredients: [
            'pisang',
            'telur',
            'tepung',
            'gula',
        ],
        materials: [
            '1 buah pisang matang kecil',
            '1 butir telur',
            '40 g tepung terigu',
            '25 g gula',
            '1/4 sdt baking powder',
            '1 sdt minyak atau margarin leleh',
        ],
        tools: [
            'oven',
            'airfryer',
        ],
        prepSteps: [
            'Lumatkan pisang.',
            'Aduk telur dan gula, lalu campur tepung serta baking powder. Masukkan pisang dan minyak/margarin sampai rata.',
        ],
        methods: [
            {
                label: 'Oven',
                steps: [
                    'Tuang adonan ke loyang kecil yang sudah diolesi minyak.',
                    'Panggang pada 170°C selama 20-25 menit; cek dengan tusuk gigi.',
                ]
            },
            {
                label: 'Air fryer',
                steps: [
                    'Tuang adonan ke wadah kecil tahan panas dan jangan isi lebih dari dua pertiga.',
                    'Masak pada 150°C selama 18-23 menit; cek bagian tengah dengan tusuk gigi.',
                ]
            },
        ],
        time: 60,
        img: 'img/menu/bolupisang.jfif',
        steps: [
            'lumatkan pisang didalam mangkuk',
            'kocok telur, gula dan sp sampai putih berjejak (sekitar 8 menit) dengan kecepatan tinggi.',
            'aduk bersama telur, gula, minyak, dan tepung sampai rata.',
            'setelah itu masukkan bahan kering seperti tepung terigu, baking powder, soda kue dan maizena.',
            'aduk perlahan menggunakan spatula atau mixer dengan kecepatan rendah saja setelah tercampur matikan mixer.',
            'masukkan pisang yang sudah dilumatkan, aduk perlahan dengan spatula menggunakan teknik balik, setelah rata lalu masukkan margarin dan minyak goreng lalu aduk balik kembali.',
            'siapkan loyang ukuran 18 x 18 (kalau loyang bulat pakai yang diameter 20) oles dengan margarin, tuangkan adonan lalu hentakkan beberapa kali dan beri toping sesuai selera.',
            'masukkan ke dalam oven dengan suhu 150°C dengan waktu kurang lebih 35 menit.',
            'jika di air fryer gunakan suhu 140°C selama sekitar 25-30 menit, lalu lakukan tes tusuk pada menit ke-25.',
        ],
    }),
    makeRecipe({
        name: 'nasi kuning Rice Cooker',
        kind: 'Gurih',
        ingredients: [
            'beras',
            'kunyit',
            'santan',
        ],
        materials: [
            '75 g beras',
            '120 ml air',
            '1/4 sdt kunyit bubuk',
            '1/4 sdt bumbu racik ayam goreng',
            '20 ml santan',
            '1/4 batang serai, memarkan',
            '1 lembar daun salam',
        ],
        tools: [
            'ricecooker',
            'microwave',
        ],
        prepSteps: [
            'Siapkan beras dan takar semua bahan sesuai daftar bahan satu porsi.',
        ],
        methods: [
            {
                label: 'Rice cooker',
                steps: [
                    'Cuci dan tiriskan beras.',
                    'Masukkan beras, air, kunyit, bumbu, santan, serai, dan daun salam; aduk.',
                    'Masak seperti nasi biasa. Setelah matang, diamkan 5 menit lalu aduk.',
                ]
            },
            {
                label: 'Microwave',
                steps: [
                    'Gunakan wadah microwave besar dengan tutup longgar dan ruang kosong yang cukup.',
                    'Masak daya tinggi 10-12 menit sampai mendidih, lalu aduk.',
                    'Lanjutkan pada daya sedang 12-15 menit sampai beras tanak; diamkan tertutup 5 menit.',
                ]
            },
        ],
        time: 60,
        img: 'img/menu/nasikuning.jfif',
        steps: [
            'Cuci beras seperti biasa. Tirisikan.',
            'Masukkan semua bahan utama. Aduk rata. Masak di rice cooker seperti biasa.',
            'Setelah matang, aduk rata nasi kuning yang sudah matang.',
            'Jika menggunakan microwave pilih wadah yang tepat supaya aman saat menggunakan microwave.',
            'Sisakan ruang kosong minimal setengah wadah agar air santan tidak meluap saat mendidih.',
            'Tutup wadah secara longgar (bisa memakai tutup khusus microwave yang punya lubang uap, atau plastic wrap yang ditusuk beberapa lubang kecil). Masak dengan daya tinggi (High / 800–1000W) selama 10–12 menit hingga air mendidih dan mulai menyusut.',
            'Keluarkan wadah, aduk nasi perlahan agar bumbu dan santan tidak mengendap di bawah. Tutup kembali secara longgar, lalu masak dengan daya sedang (Medium / 50%) selama 12–15 menit sampai air habis dan beras tanak.',
            'Setelah microwave mati, jangan langsung dibuka. Diamkan nasi di dalam wadah tertutup selama 5–10 menit agar uap panas menyempurnakan kematangan butiran nasi, lalu aduk rata.',
            'Nasi kuning siap disajikan',
        ],
    }),
    makeRecipe({
        name: 'Smoothie Pisang',
        kind: 'Minuman',
        ingredients: [
            'pisang',
            'cokelat',
        ],
        materials: [
            '1 buah pisang matang',
            '1 sdt cokelat bubuk',
            '100 ml air dingin atau susu',
            'es batu secukupnya',
            'gula atau madu sesuai selera',
        ],
        tools: [
            'blender',
        ],
        time: 15,
        img: 'img/menu/smoothiepisang.jfif',
        steps: [
            'Siapkan pisang matang, dan cokelat bubuk',
            'Masukkan semuanya ke dalam blender. Tambahkan es batu dan air es. Air es tidak perlu banyak. Lalu blender sampai halus.',
            'Tuang smoothie ke dalam gelas.',
            'Smoothie siap disajikan',
        ],
    }),
    makeRecipe({
        name: 'Tahu Fantasi',
        kind: 'Gurih',
        ingredients: [
            'tahu',
            'bihun',
            'telur',
            'tepung',
        ],
        materials: [
            '100 g tahu putih',
            '15 g bihun kering',
            '1/4 butir telur',
            '1 sdt tepung serbaguna',
            'sejumput garam, merica, dan kaldu jamur',
            '1 sdt air untuk pelapis',
            'minyak secukupnya',
        ],
        tools: [
            'wajan',
            'teflon',
            'airfryer',
            'panci',
        ],
        prepSteps: [
            'Tiriskan tahu dan siapkan bahan sesuai takaran. Rebus bihun hingga lunak, lalu tiriskan.',
        ],
        methods: [
            {
                label: 'Panci + wajan / teflon',
                steps: [
                    'Rebus bihun sampai lunak lalu tiriskan.',
                    'Campur bihun, tahu, telur, tepung, air, dan bumbu; bentuk satu porsi.',
                    'Kukus dalam panci bertutup sekitar 10 menit sampai set.',
                    'Goreng dalam minyak panas sampai kedua sisi keemasan.',
                ]
            },
            {
                label: 'Panci + air fryer',
                steps: [
                    'Rebus bihun sampai lunak lalu tiriskan.',
                    'Campur bihun, tahu, telur, tepung, air, dan bumbu; bentuk satu porsi.',
                    'Kukus dalam panci bertutup sekitar 10 menit sampai set.',
                    'Oles tipis minyak lalu masak di air fryer pada 190°C sekitar 8-12 menit, balik sekali.',
                ]
            },
        ],
        toolSets: [
            ['panci', 'wajan'],
            ['panci', 'teflon'],
            ['panci', 'airfryer'],
        ],
        time: 35,
        img: 'img/menu/tahufantasi.jfif',
        steps: [
            'Didihkan air dan rebus bihun selama 2 menit. Lalu angkat dan tiriskan.',
            'Peras tahu menggunakan kain bersih, agar kadar air dari tahu berkurang.',
            'Campurkan tahu, bihun, merica bubuk, garam dan kaldu jamur, aduk dengan cara diremas - remas hingga tercampur rata. Kemudian bentuk adonan bulat agak pipih atau bentuk sesuai selera.',
            'Panaskan kukusan dan masukkan tahu, masak selama 10 menit.',
            'Panaskan minyak, celupkan tahu kedalam adonan pelapis kemudian goreng hingga kedua sisi matang.',
            'Siap disajikan.',
        ],
    }),
    makeRecipe({
        name: 'Tempe kriuk',
        kind: 'Gurih',
        ingredients: [
            'tempe',
            'tepung',
            'daun bawang',
        ],
        materials: [
            '75 g tempe',
            '1 sdm tepung terigu',
            '1 sdm tepung beras',
            '1 sdt tepung sagu',
            '1 sdt tepung bumbu',
            '1/2 sdt margarin',
            'sejumput lada, ketumbar, dan kaldu bubuk',
            '2 sdm air',
            '1 sdt daun bawang iris',
            'minyak secukupnya (untuk wajan)',
        ],
        tools: [
            'teflon',
            'airfryer',
            'wajan',
        ],
        prepSteps: [
            'Iris tempe tipis. Aduk tepung, margarin, bumbu, daun bawang, dan air menjadi adonan pelapis.',
        ],
        methods: [
            {
                label: 'Wajan / teflon',
                steps: [
                    'Celupkan irisan tempe ke adonan tepung.',
                    'Goreng dalam minyak panas dengan api sedang sampai renyah dan keemasan; tiriskan.',
                ]
            },
            {
                label: 'Air fryer',
                steps: [
                    'Oles atau semprot tipis irisan tempe berbalut adonan dengan minyak.',
                    'Susun satu lapis dan masak pada 190°C sekitar 10-14 menit, balik sekali.',
                ]
            },
        ],
        time: 15,
        img: 'img/menu/tempekriuk.jfif',
        steps: [
            'Iris tipis tempe sesuai selera.',
            'Campur jadi satu bumbu balutan, aduk rata.',
            'Panaskan minyak, celupkan satu persatu irisan tempe ke dalam bumbu celupan, goreng hingga golden brown, angkat, sajikan.',
        ],
    }),
    makeRecipe({
        name: 'Mie Instan',
        kind: 'Gurih',
        ingredients: [
            'mie',
        ],
        materials: [
            '1 bungkus mie instan',
            '1 butir telur (opsional)',
            '350 ml air',
            '1 bagian bumbu kemasan',
        ],
        tools: [
            'panci',
            'wajan',
        ],
        time: 5,
        img: 'img/menu/mieinstan.jfif',
        steps: [
            'Buka bungkus mie',
            'Tuang bumbu mie ke piring',
            'Didihkan air di dalam panci atau wajan',
            'Masukkan mie, dan telur ke panci',
            'Tunggu 5 menit, lalu tiriskan',
            'Mie siap disajikan',
        ],
    }),
    makeRecipe({
        name: 'Mie Kuah Rumahan',
        kind: 'Gurih',
        ingredients: [
            'mie',
            'telur',
            'sayur',
            'cabai',
        ],
        materials: [
            '1 bungkus mie instan',
            '1 butir telur',
            '1/2 cangkir sayuran iris',
            '350 ml air',
            '1/2 cabai (opsional)',
            'bumbu secukupnya',
        ],
        tools: [
            'panci',
            'wajan',
        ],
        time: 12,
        img: 'img/menu/miekuahrumahan.jfif',
        steps: [
            'Didihkan air di panci.',
            'Masukkan mie dan sayuran, lalu masak sesuai petunjuk kemasan.',
            'Tambahkan telur dan cabai; masak sampai telur matang.',
        ],
    }),
    makeRecipe({
        name: 'Nasi Telur Rice Cooker',
        kind: 'Gurih',
        ingredients: [
            'beras',
            'telur',
            'bawang',
        ],
        materials: [
            '75 g beras',
            '1 butir telur',
            '1/4 siung bawang putih, cincang',
            '150 ml air',
            'sejumput garam dan merica',
            '1 sdt minyak',
        ],
        tools: [
            'ricecooker',
        ],
        time: 25,
        img: 'img/menu/nasitelur.jfif',
        steps: [
            'Cuci bersih beras lalu rendam beras dengan air bersih (airnya secukupnya saja ya).',
            'Iris kecil kecil bawang putih.',
            'Kemudian masukkan semuanya ke dalam rice cooker, telur dimasukkan terakhir.',
            'Tunggu hingga matang',
            'Nasi Telur siap disajikan',
        ],
    }),
    makeRecipe({
        name: 'Sup Sayur Sederhana',
        kind: 'Gurih',
        ingredients: [
            'wortel',
            'kentang',
            'kubis',
            'bawang',
        ],
        materials: [
            '1/2 wortel kecil',
            '1/2 kentang kecil',
            '1/2 cangkir kubis',
            '1 siung bawang merah',
            '1 siung bawang putih',
            '250 ml air',
            '1 sdt minyak',
            'garam, lada, dan kaldu secukupnya',
        ],
        tools: [
            'panci',
        ],
        time: 25,
        img: 'img/menu/supsayur.jfif',
        steps: [
            'Haluskan duo bawang sisihkan beri 1 sdt minyak goreng, Aduk sisihkan',
            'Siapkan panci berisi air sebanyak 3/4 panci,rebus beri tutup tunggu mendidih. Kemudian masukkan potongan wortel rebus sampai sedikit lunak. Kemudian masukkan potongan kentang, rebus juga, setelah keduanya benar-benar lunak masukkan duo bawang yg halus tadi aduk rata.',
            'Kemudian masukkan potongan kubis, tomat dan daun bawang. Tambahkan garam, lada dan kaldu ayam bubuk. Icip rasa, dan siap dinikmati selagi hangat.',
        ],
    }),
    makeRecipe({
        name: 'Roti Panggang',
        kind: 'Camilan',
        ingredients: [
            'roti',
            'keju',
        ],
        materials: [
            '1 lembar roti tawar',
            '1 lembar keju atau 1 sdm keju parut',
            '1 sdt margarin',
            '1 sdt susu kental manis (opsional)',
        ],
        tools: [
            'teflon',
            'airfryer',
        ],
        prepSteps: [
            'Oles roti dengan margarin dan siapkan keju serta susu kental manis bila digunakan.',
        ],
        methods: [
            {
                label: 'Teflon',
                steps: [
                    'Oles tipis roti dengan margarin.',
                    'Panggang di teflon api kecil, balik sampai kedua sisi renyah. Tambahkan keju dan susu kental manis.',
                ]
            },
            {
                label: 'Air fryer',
                steps: [
                    'Tambahkan keju di atas roti dan beri margarin tipis.',
                    'Masak pada 180°C sekitar 4-6 menit sampai roti renyah dan keju meleleh.',
                ]
            },
        ],
        time: 5,
        img: 'img/menu/rotipanggang.jfif',
        steps: [
            'Panaskan 1 sdm margarin.',
            'Panggang roti tawar di teflon,bolak-balik.',
            'Taburi keju cheddar parut dan skm putih sesuai selera.',
            'Roti siap disajikan.',
        ],
    }),
    makeRecipe({
        name: 'Pancake Sederhana',
        kind: 'Camilan',
        ingredients: [
            'tepung',
            'telur',
            'gula',
        ],
        materials: [
            '50 g tepung terigu',
            '1 butir telur',
            '2 sdt gula',
            '1/4 sdt baking powder',
            '40 ml air atau susu',
            'sedikit minyak untuk teflon',
        ],
        tools: [
            'teflon',
        ],
        time: 45,
        img: 'img/menu/Pancakes.jfif',
        steps: [
            'Siapkan wadah, masukkan 1 butir telur dan gula sesuai takaran.',
            'Kocok menggunakan sampai larut.',
            'Jika gula pasir sudah larut, masukkan tepung terigu, baking powder, dan air.',
            'Aduk hingga tercampur rata dan adonan lembut',
            'Diamkan sekitar 10 menit',
            'Panaskan teflon anti lengket, gunakan api kecil',
            'Masukkan 1 sendok sayur adonan ke dalam teflon. Jika adonan sudah berbuih/berongga di bagian atas dan bawah sudah berwarna coklat, boleh dibalik',
            'Jika 2 sisi sudah berwarna coklat, pancake bisa diangkat',
            'Pancake siap dinikmat selagi hangat.',
        ],
    }),
    makeRecipe({
        name: 'Nasi Goreng Telur',
        kind: 'Gurih',
        ingredients: [
            'nasi',
            'telur',
            'kecap',
        ],
        materials: [
            '1 piring kecil nasi matang (150 g)',
            '1 butir telur',
            '1 sdt kecap manis',
            '1/4 sdt garam',
            'sejumput lada',
            '1 sdt minyak',
        ],
        tools: [
            'wajan',
            'teflon',
        ],
        time: 20,
        img: 'img/menu/nasitelur.jfif',
        steps: [
            'Siapkan nasi putih tambahkan telur aduk rata sisihkan.',
            'Panaskan minyak masukkan campuran nasi aduk sebentar.',
            'Beri garam, lada bubuk dan kecap aduk hingga bumbu meresap dan nasi matang.',
            'Nasi goreng telur siap disajikan hangat.',
        ],
    }),
    makeRecipe({
        name: 'Kentang Goreng Wajan',
        kind: 'Camilan',
        ingredients: [
            'kentang',
            'tepung',
        ],
        materials: [
            '1 kentang kecil (150 g)',
            '1 sdm tepung',
            'air dingin secukupnya',
            'minyak secukupnya',
            'garam secukupnya',
        ],
        tools: [
            'wajan',
            'teflon',
        ],
        time: 25,
        img: 'img/menu/kentanggoreng.jfif',
        steps: [
            'Cuci dan potong kentang menjadi ukuran yang di inginkan.',
            'Rendam kentang di air dingin/es selama 1 jam lebih, airnya di beri garam.',
            'Keringkan kentang dan balur dengan tepung.',
            'Goreng di api yang sedang, tiriskan, dan goreng lagi. Lakukan sampai kentangnya menjadi warna yang agak kecoklatan',
            'Tiriskan dan kentang siap disajikan',
        ],
    }),
    makeRecipe({
        name: 'Capcay',
        kind: 'Gurih',
        ingredients: [
            'sayur',
            'wortel',
            'kubis',
            'bawang',
        ],
        materials: [
            '1 cangkir campuran sayuran (wortel, kubis, kembang kol)',
            '1 siung bawang putih',
            '1 bawang merah',
            '1 batang daun bawang',
            '1 sdt saus tomat',
            '1 sdt tepung maizena',
            '1 sdm air untuk melarutkan maizena',
            '100 ml air',
            'garam, lada, dan gula secukupnya',
            '1 sdt minyak',
        ],
        tools: [
            'teflon',
            'wajan',
            'panci',
        ],
        time: 30,
        img: 'img/menu/capcay.jfif',
        steps: [
            'Cuci bersih semua sayuran, lalu potong sesuai selera.',
            'Iris tipis bawang putih, bawang merah, dan daun bawang. Panaskan minyak, tumis bawang hingga harum.',
            'Tambahkan air secukupnya, lalu masukkan saus tomat atau sambal.',
            'Setelah mendidih, masukkan sayuran yang lama matang (seperti wortel, kentang).',
            'Jika sudah setengah matang, tambahkan sayuran yang cepat matang dan bakso.',
            'Bumbui dengan lada, garam, gula, dan penyedap sesuai selera. Tunggu hingga mendidih.',
            'Larutkan tepung maizena dengan sedikit air, lalu tuangkan ke dalam capcay.',
            'Aduk hingga kuah sedikit mengental. Cek rasa, masak hingga matang.',
            'Tambahkan seledri di akhir, capcay siap disajikan',
        ],
    }),
    makeRecipe({
        name: 'Sup Tahu Putih',
        kind: 'Gurih',
        ingredients: [
            'tahu',
            'kecap',
            'bawang',
            'daun bawang',
        ],
        materials: [
            '100 g tahu putih',
            '1/2 sdt kecap manis',
            '1/2 siung bawang putih',
            '250 ml air',
            '1/2 sdt kaldu bubuk',
            'sejumput garam',
            '1/2 batang daun bawang',
        ],
        tools: [
            'panci',
        ],
        time: 20,
        img: 'img/menu/suptahu.jfif',
        steps: [
            'Potong tahu berbentuk dadu dan cincang bawang putih.',
            'Siapkan panci, beri air. Lalu tambahkan bawang putih, kecap , garam dan kaldu bubuk. Masak/rebus sampai mendidih.',
            'Masukkan tahu yang sudah dipotong masak selama 5 menit.',
            'Terakhir masukkan daun bawang, masak sebentar. Jangan lupa cek rasa. Matikan kompor, angkat, dan sajikan hangat.',
        ],
    }),
    makeRecipe({
        name: 'Telur Ceplok Kecap',
        kind: 'Gurih',
        ingredients: [
            'telur',
            'kecap',
        ],
        materials: [
            '1 butir telur',
            '1 sdt kecap manis',
            '1 sdt minyak',
            'sejumput garam',
        ],
        tools: [
            'wajan',
            'teflon',
        ],
        time: 8,
        img: 'img/menu/Telor ceplok kecap.jfif',
        steps: [
            'Panaskan minyak di wajan.',
            'Pecahkan telur dan masak sampai putihnya matang; balik jika suka.',
            'Tambahkan garam dan kecap.',
            'Tunggu matang lalu angkat dan sajikan',
        ],
    }),
    makeRecipe({
        name: 'Telur Dadar Tahu Pedas',
        kind: 'Gurih',
        ingredients: [
            'telur',
            'tahu',
            'tepung',
            'daun bawang',
            'bawang',
            'cabai',
        ],
        materials: [
            '1 butir telur',
            '75 g tahu',
            '1 sdm tepung beras',
            '1 batang daun bawang',
            '1 siung bawang putih',
            '1 bawang merah',
            '1 cabai merah kecil',
            '1 cabai rawit',
            '1/4 tomat kecil',
            'sejumput garam, merica, dan kaldu',
            '1 sdt minyak',
        ],
        tools: [
            'wajan',
            'teflon',
            'blender',
        ],
        methods: [
            {
                label: 'Wajan / teflon, bumbu dicincang',
                steps: [
                    'Iris bawang dan cabai halus; hancurkan tahu.',
                    'Campur tahu, telur, tepung beras, daun bawang, bumbu iris, garam, dan merica.',
                    'Goreng adonan dengan minyak sedikit pada api kecil. Balik setelah bagian bawah set dan masak sampai matang.',
                ]
            },
            {
                label: 'Blender + wajan / teflon',
                steps: [
                    'Blender bawang, cabai, dan tomat sebentar; cincang tahu.',
                    'Campur bumbu blender dengan tahu, telur, tepung beras, daun bawang, garam, dan merica.',
                    'Goreng adonan dengan minyak sedikit pada api kecil. Balik setelah bagian bawah set dan masak sampai matang.',
                ]
            },
        ],
        toolSets: [
            ['wajan'],
            ['teflon'],
            ['blender', 'wajan'],
            ['blender', 'teflon'],
        ],
        time: 30,
        img: 'img/menu/telur dadar tahu pedas.png',
        steps: [
            'Cuci dan bersihkan telur dan tahu iris". Blend kasar bumbu.',
            'Masukkan ke dalam wadah tepung beras dan telur aduk.',
            'Beri bumbu kaldu dan garam secukupnya serta masukkan bumbu yang sudah di Blend.',
            'Kocok lepas, masukkan irisan daun bawang',
            'Tambahkan merica bubuk koreksi rasa. Goreng tahu hingga setengah matang',
            'Kucurkan telur masak hingga kuning keemasan, gunakan api kecil setelah matang di balik',
            'Angkat dan tiriskan agar minyaknya turun.',
            'Siap disajikan',
        ],
    }),
    makeRecipe({
        name: 'Sup Ayam Sayur Kuah Bening',
        kind: 'Gurih',
        ingredients: [
            'ayam',
            'kentang',
            'tomat',
            'bawang',
        ],
        materials: [
            '100 g dada ayam',
            '1/2 kentang kecil',
            '1/2 tomat',
            '1/8 bawang bombay',
            '350 ml air atau kaldu',
            '1/4 sdt garam',
            'sejumput lada dan kaldu jamur',
        ],
        tools: [
            'panci',
        ],
        time: 45,
        img: 'img/menu/sayur sop.jfif',
        steps: [
            'Potong dadu ayam dan kentang sesuai selera ukuran. Panaskan air atau kuah kaldu ayam di dalam panci.',
            'Setelah mulai hangat, masukkan potongan kentang terlebih dahulu karena kentang membutuhkan waktu paling lama untuk empuk.',
            'Setelah kuah mendidih dan kentang setengah empuk (sekitar 7-10 menit), masukkan potongan dada ayam fillet, tomat, dan bawang bombay.',
            'Koreksi rasa. Jika kurang asin bisa tambah sedikit garam sesuai selera. Sup siap disajikan hangat.',
        ],
    }),
    makeRecipe({
        name: 'Perkedel Kentang',
        kind: 'Gurih',
        ingredients: [
            'kentang',
            'telur',
            'daun bawang',
        ],
        materials: [
            '1 kentang sedang (150 g)',
            '1 sdm daun bawang iris',
            '1/4 butir telur untuk baluran',
            'sejumput kaldu, bawang putih bubuk, dan merica',
            'minyak secukupnya',
        ],
        tools: [
            'wajan',
            'teflon',
        ],
        time: 30,
        img: 'img/menu/perkedel kentang.jfif',
        steps: [
            'Kupas kulit kentang, potong potong lalu cuci bersih.',
            'Goreng kentang di api sedang hingga matang.',
            'Dalam wadah campurkan kentang yang sudah digoreng bersama garam, kaldu bubuk, bawang putih bubuk dan merica bubuk. Lalu haluskan. Setelah halus masukkan irisan bawang prei, uleni hingga adonan tercampur merata.',
            'Ambil 1 sdm adonan, bulatkan dan padatkan, kemudian pipihkan. Ulangi hingga adonan habis.',
            'Kocok lepas telur ayam. Celupkan perkedel hingga terbalur merata.',
            'Goreng dengan api kecil. Setelah 1 sisinya benar benar set balikkan. Cukup 1 kali balik saja, agar adonan tidak pecah.',
            'Perkedel siap disajikan',
        ],
    }),
    makeRecipe({
        name: 'Ayam Goreng Lengkuas',
        kind: 'Gurih',
        ingredients: [
            'ayam',
            'lengkuas',
            'serai',
            'bawang',
        ],
        materials: [
            '1 potong ayam (120-150 g)',
            '1/4 sdt bumbu ayam goreng',
            '1/4 sdt garam',
            '1/4 sdt gula',
            '1/2 batang serai',
            '1 sdm lengkuas parut',
            '1/2 lembar daun salam',
            '1/2 lembar daun jeruk',
            '1 bawang merah',
            '1 siung bawang putih',
            '1 sdt air untuk blender',
            'minyak secukupnya',
        ],
        tools: [
            'panci',
            'wajan',
            'teflon',
            'blender',
        ],
        toolSets: [
            ['blender', 'panci', 'wajan'],
            ['blender', 'panci', 'teflon'],
        ],
        methods: [
            {
                label: 'Blender + panci + wajan / teflon',
                steps: [
                    'Blender bawang merah, bawang putih, serai, lengkuas, dan sedikit air.',
                    'Lumuri satu potong ayam dengan bumbu, garam, gula, daun salam, dan daun jeruk; diamkan 15 menit.',
                    'Ungkep dalam panci tertutup dengan sedikit air sampai ayam matang dan empuk.',
                    'Goreng ayam sebentar di wajan atau teflon sampai kecokelatan. Goreng sisa bumbu sampai harum lalu sajikan bersama ayam.',
                ]
            },
        ],
        time: 30,
        img: 'img/menu/lengkuas.jfif',
        steps: [
            'Cuci bersih ayam, tusuk"Pakai garpu sisihkan. Blender bawang merah, sereh, lengkuas. Pakai air sedikit biar blender nya gampang gak seret. Lumuri ayam dengan bumbu yang sudah diblender.',
            'Tambahkan bumbu ayam kuning, garam, gula, bubuk bawang putih serta daun salam dan daun jeruk. Aduk" Sampai rata. Diamkan selama 30 menit. Agar bumbu meresap.',
            'Panaskan dandang sampai mendidih, kukus ayam serta bumbu nya selama 15menit. Setelah itu angkat.',
            'Goreng ayam dahulu tanpa bumbu, sampai kuning keemasan. Lalu goreng bumbu nya. Sampai kuning keemasan juga. Setelah itu tiriskan bumbunya, bisa ditekan" Agar minyaknya gak terlalu banyak.',
            'Ayam bumbu lengkuas siap disajikan',
        ],
    }),
    makeRecipe({
        name: 'Omelet Sayur',
        kind: 'Gurih',
        ingredients: [
            'telur',
            'sayur',
        ],
        materials: [
            '1 butir telur',
            '1/4 cangkir sayur cincang',
            '1 sdt minyak',
            'sejumput garam dan merica',
        ],
        tools: [
            'wajan',
            'teflon',
        ],
        time: 12,
        img: 'img/menu/omlet sayur.jfif',
        steps: [
            'Cuci dan cincang sayuran kecil-kecil.',
            'Kocok telur bersama sayur, garam, dan merica.',
            'Masak di teflon berminyak dengan api kecil sampai kedua sisi matang.',
        ],
    }),
    makeRecipe({
        name: 'Tahu Telur Sederhana',
        kind: 'Gurih',
        ingredients: [
            'tahu',
            'telur',
        ],
        materials: [
            '75 g tahu',
            '1 butir telur',
            '1 sdt minyak',
            'sejumput garam dan merica',
        ],
        tools: [
            'wajan',
            'teflon',
        ],
        time: 15,
        img: 'img/menu/tahu telur.jfif',
        steps: [
            'Hancurkan tahu kasar dan kocok bersama telur.',
            'Tambahkan garam serta merica, lalu aduk rata.',
            'Goreng adonan seperti dadar sampai kedua sisi matang.',
        ],
    }),
    makeRecipe({
        name: 'Roti Telur Teflon',
        kind: 'Gurih',
        ingredients: [
            'roti',
            'telur',
        ],
        materials: [
            '1 lembar roti',
            '1 butir telur',
            '1 sdt margarin atau minyak',
            'sejumput garam',
        ],
        tools: [
            'teflon',
            'wajan',
        ],
        time: 10,
        img: 'img/menu/roti telur.jfif',
        steps: [
            'Kocok telur dengan sedikit garam di piring lebar.',
            'Celupkan roti ke telur hingga kedua sisinya terlapisi.',
            'Masak dengan margarin di teflon sampai roti kecokelatan dan telur matang.',
        ],
    }),
];
var chosenTools = new Set();
var chosenIngredients = new Set();

function matchingRecipes() {
    var ranked = recipes.map(function(recipe) {
        var missingIngredients = recipe.ingredients.filter(function(ingredient) {
            return !chosenIngredients.has(ingredient);
        });
        var missingToolNames = chosenTools.size
            ? recipe.toolSets.map(function(toolSet) {
                return toolSet.filter(function(tool) { return !chosenTools.has(tool); });
            }).sort(function(a, b) { return a.length - b.length; })[0]
            : [];
        return {
            recipe: recipe,
            missingIngredients: chosenIngredients.size ? missingIngredients : [],
            missingTools: missingToolNames.length,
            missingToolNames: missingToolNames,
            matchedIngredients: recipe.ingredients.filter(function(ingredient) {
                return chosenIngredients.has(ingredient);
            }).length
        };
    }).sort(function(a, b) {
        return (a.missingIngredients.length + a.missingTools) - (b.missingIngredients.length + b.missingTools);
    });

    var candidates = ranked.filter(function(match) {
        return match.missingIngredients.length <= 5 &&
            (!chosenIngredients.size || match.matchedIngredients > 0);
    });
    if (!candidates.length) candidates = ranked.slice(0, 3);
    return candidates;
}

function renderRecipes() {
    var markup = matchingRecipes().map(function(match) {
        var recipe = match.recipe;
        var warning = '';
        if (match.missingIngredients.length && match.missingIngredients.length <= 5) {
            warning += '<button type="button" class="recipe-warning" disabled>Kurang ' +
                match.missingIngredients.length + ' bahan: ' + match.missingIngredients.join(', ') + '</button>';
        } else if (match.missingIngredients.length > 5) {
            warning += '<button type="button" class="recipe-warning" disabled>Bahan utama yang dipilih belum cocok</button>';
        }
        if (match.missingTools) {
            warning += '<button type="button" class="recipe-warning" disabled>Perlu alat: ' +
                match.missingToolNames.map(function(tool) { return toolLabels[tool] || tool; }).join(', ') + '</button>';
        }
        return '<div class="col-sm-6 col-lg-4 mwrap"><article class="recipe-card">' +
            '<img src="' + recipe.img + '" alt="' + recipe.name + '">' +
            '<div class="recipe-card-body"><span class="mcat">' + recipe.kind + ' · ' + recipe.time + ' menit</span>' +
            '<h3>' + recipe.name + '</h3>' +
            '<p>Bahan utama: ' + recipe.ingredients.join(', ') + '</p>' +
            warning +
            '<p>' + recipe.desc + '</p><div class="recipe-card-actions">' +
            '<button type="button" class="recipe-detail-trigger" data-open-recipe="' + recipe.name + '">' +
            '<i class="fas fa-book-open"></i> Detail</button>' +
            '<button type="button" class="recipe-save" data-save="' + recipe.name + '" aria-label="Simpan ' + recipe.name + '">' +
            '<i class="far fa-heart"></i> Simpan</button></div></div></article></div>';
    }).join('');

    var flowResults = document.getElementById('flowResults');
    flowResults.innerHTML = markup || '<div class="col-12"><p class="recipe-empty">Belum ada resep yang cocok dengan pilihan ini. Coba bahan lain.</p></div>';

    document.querySelectorAll('[data-save]').forEach(function(button) {
        button.onclick = function() { toggleWishlist(button.dataset.save); };
    });
    document.querySelectorAll('[data-open-recipe]').forEach(function(button) {
        button.onclick = function() { openRecipeDetail(button.dataset.openRecipe); };
    });
    updateRecipeSaveButtons();
}

function updateRecipeSaveButtons() {
    document.querySelectorAll('#flowResults [data-save]').forEach(function(button) {
        var saved = wishlist.some(function(item) { return item.name === button.dataset.save; });
        button.classList.toggle('saved', saved);
        button.innerHTML = '<i class="' + (saved ? 'fas' : 'far') + ' fa-heart"></i> ' +
            (saved ? 'Tersimpan' : 'Simpan');
        button.setAttribute('aria-pressed', String(saved));
    });

    var detailButton = document.getElementById('detailSave');
    if (detailButton && detailButton.dataset.save) {
        var detailSaved = wishlist.some(function(item) { return item.name === detailButton.dataset.save; });
        detailButton.classList.toggle('saved', detailSaved);
        detailButton.innerHTML = '<i class="' + (detailSaved ? 'fas' : 'far') + ' fa-heart"></i> ' +
            (detailSaved ? 'Tersimpan di Buku Resep' : 'Simpan ke Buku Resep');
        detailButton.setAttribute('aria-pressed', String(detailSaved));
    }
}

function updateSelectedToolsText() {
    var selectedNames = Array.from(chosenTools).map(function(tool) { return toolLabels[tool]; });
    document.getElementById('selectedToolsText').textContent = selectedNames.length
        ? 'Dipilih: ' + selectedNames.join(', ')
        : 'Belum ada alat dipilih.';
}

document.querySelectorAll('.kitchen-hit').forEach(function(button) {
    var applianceId = button.dataset.tool;
    var tool = applianceId === 'ricecooker' ? 'ricecooker' : applianceId;
    var appliance = document.querySelector('[data-appliance="' + applianceId + '"]');
    button.setAttribute('aria-pressed', 'false');

    button.addEventListener('mouseenter', function() { appliance.classList.add('preview'); });
    button.addEventListener('mouseleave', function() { appliance.classList.remove('preview'); });
    button.addEventListener('focus', function() { appliance.classList.add('preview'); });
    button.addEventListener('blur', function() { appliance.classList.remove('preview'); });
    button.addEventListener('click', function() {
        if (chosenTools.has(tool)) chosenTools.delete(tool);
        else chosenTools.add(tool);

        var selected = chosenTools.has(tool);
        appliance.classList.toggle('selected', selected);
        button.setAttribute('aria-pressed', String(selected));
        updateSelectedToolsText();
    });
});

document.getElementById('continueTools').addEventListener('click', function() {
    if (!chosenTools.size) {
        document.getElementById('selectedToolsText').textContent = 'Pilih setidaknya satu alat pada gambar dapur.';
        return;
    }
    chosenIngredients.clear();
    renderFlowIngredients();
    showFlowStep('ingredients');
});

function renderFlowIngredients() {
    var ingredients = [...new Set(recipes.reduce(function(allIngredients, recipe) {
        return allIngredients.concat(recipe.ingredients);
    }, []))];
    var groups = [
        {name:'Sayuran', items:['sayur','wortel','kubis','kentang','tomat']},
        {name:'Buah', items:['pisang']},
        {name:'Protein', items:['ayam','tahu','tempe','telur']},
        {name:'Karbohidrat', items:['beras','nasi','mie','bihun','roti','tepung','maizena']},
        {name:'Susu dan olahannya', items:['susu','keju']},
        {name:'Bumbu dan pelengkap', items:['bawang','daun bawang','cabai','serai','lengkuas','kunyit','kecap','gula']},
        {name:'Lainnya', items:['cokelat']}
    ];
    var assigned = new Set();
    var markup = groups.map(function(group) {
        var available = group.items.filter(function(item) {
            return ingredients.includes(item);
        });
        available.forEach(function(item) { assigned.add(item); });
        if (!available.length) return '';
        var buttons = available.map(function(ingredient) {
            var label = ingredient.charAt(0).toUpperCase() + ingredient.slice(1);
            return '<button type="button" class="flow-ingredient" data-flow-ingredient="' + ingredient + '">' +
                '<i class="far fa-circle-check"></i>' + label + '</button>';
        }).join('');
        return '<section class="ingredient-group"><h3>' + group.name + '</h3><div class="ingredient-group-options">' +
            buttons + '</div></section>';
    }).join('');
    var ungrouped = ingredients.filter(function(item) { return !assigned.has(item); });
    if (ungrouped.length) {
        markup += '<section class="ingredient-group"><h3>Bahan lainnya</h3><div class="ingredient-group-options">' +
            ungrouped.map(function(ingredient) {
                return '<button type="button" class="flow-ingredient" data-flow-ingredient="' + ingredient + '">' +
                    '<i class="far fa-circle-check"></i>' + ingredient + '</button>';
            }).join('') + '</div></section>';
    }

    document.getElementById('flowIngredients').innerHTML = markup +
        '<p class="flow-pantry">Garam dan merica selalu dianggap tersedia.</p>';
    document.querySelectorAll('[data-flow-ingredient]').forEach(function(button) {
        button.addEventListener('click', function() {
            var ingredient = button.dataset.flowIngredient;
            if (chosenIngredients.has(ingredient)) chosenIngredients.delete(ingredient);
            else chosenIngredients.add(ingredient);
            button.classList.toggle('selected', chosenIngredients.has(ingredient));
        });
    });
}

function showFlowStep(step) {
    var modal = document.getElementById('flowModal');
    var choosingIngredients = step === 'ingredients';
    modal.querySelector('.fullscreen-head').classList.remove('scroll-hidden');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    document.getElementById('flowIngredients').classList.toggle('hidden', !choosingIngredients);
    document.getElementById('flowResults').classList.toggle('hidden', choosingIngredients);
    document.getElementById('showFlowRecipes').classList.toggle('hidden', !choosingIngredients);
    document.getElementById('flowBack').textContent = choosingIngredients ? 'Tutup' : 'Ubah Bahan';
    document.getElementById('flowTitle').textContent = choosingIngredients
        ? 'Bahan apa yang tersedia?' : 'Resep yang bisa kamu buat';
    document.getElementById('flowSubtitle').textContent = choosingIngredients
        ? 'Pilih satu atau beberapa bahan yang ada di rumah.'
        : 'Alat: ' + Array.from(chosenTools).map(function(tool) { return toolLabels[tool] || tool; }).join(', ') +
            ' · Bahan tersedia: ' + Array.from(chosenIngredients).join(', ');
    if (!choosingIngredients) renderRecipes();
}

function closeFlow() {
    var modal = document.getElementById('flowModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modal.querySelector('.fullscreen-head').classList.remove('scroll-hidden');
    document.body.classList.remove('modal-open');
}
document.querySelectorAll('[data-close-flow]').forEach(function(button) {
    button.addEventListener('click', closeFlow);
});
document.getElementById('flowBack').addEventListener('click', function() {
    if (document.getElementById('flowResults').classList.contains('hidden')) closeFlow();
    else showFlowStep('ingredients');
});
document.getElementById('showFlowRecipes').addEventListener('click', function() {
    if (!chosenIngredients.size) {
        document.getElementById('flowSubtitle').textContent = 'Pilih setidaknya satu bahan untuk melanjutkan.';
        return;
    }
    showFlowStep('recipes');
});
document.getElementById('flowModal').addEventListener('click', function(event) {
    if (event.target === this) closeFlow();
});

var wishlist=[];try{wishlist=JSON.parse(localStorage.getItem('mamiWishlist')||'[]');}catch(e){wishlist=[];}
function updateWishlist() {
    try {
        localStorage.setItem('mamiWishlist', JSON.stringify(wishlist));
    } catch (error) {}

    document.getElementById('wishlistCount').textContent = wishlist.length;
    document.getElementById('wishlistHeadingCount').textContent = '(' + wishlist.length + ')';
    document.getElementById('wishlistItems').innerHTML = wishlist.length
        ? wishlist.map(function(item) {
            return '<article class="wishlist-item">' +
                '<img src="' + item.img + '" alt="">' +
                '<div><span class="mcat">' + item.kind + ' · ' + item.time + ' menit</span>' +
                '<h3>' + item.name + '</h3>' +
                '<p>Bahan utama: ' + (item.ingredients || []).join(', ') + '</p>' +
                '<p>' + (item.desc || '') + '</p>' +
                '<button type="button" class="recipe-detail-trigger" data-open-recipe="' + item.name + '">' +
                '<i class="fas fa-book-open"></i> Detail</button></div>' +
                '<button type="button" class="wishlist-remove" data-remove="' + item.name + '" ' +
                'aria-label="Hapus ' + item.name + ' dari wishlist"><i class="fas fa-trash"></i></button>' +
                '</article>';
        }).join('')
        : '<p class="recipe-empty">Belum ada resep tersimpan. Ketuk ikon hati pada resep untuk menyimpannya.</p>';

    document.querySelectorAll('#wishlistItems [data-open-recipe]').forEach(function(button) {
        button.onclick = function() { openRecipeDetail(button.dataset.openRecipe); };
    });
    document.querySelectorAll('#wishlistItems [data-remove]').forEach(function(button) {
        button.addEventListener('click', function() {
            wishlist = wishlist.filter(function(item) { return item.name !== button.dataset.remove; });
            updateWishlist();
        });
    });
    updateRecipeSaveButtons();
}

function toggleWishlist(name) {
    var recipe = recipes.find(function(item) { return item.name === name; });
    if (!recipe) return;

    var savedIndex = wishlist.findIndex(function(item) { return item.name === name; });
    if (savedIndex >= 0) wishlist.splice(savedIndex, 1);
    else wishlist.push(recipe);
    updateWishlist();
}

document.getElementById('wishlistBtn').addEventListener('click', function() {
    var navCollapse = document.getElementById('navmenu');
    if (navCollapse.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
    updateWishlist();
    var modal = document.getElementById('wishlistModal');
    modal.scrollTop = 0;
    modal.querySelector('.fullscreen-head').classList.remove('scroll-hidden');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
});

function closeWishlist() {
    var modal = document.getElementById('wishlistModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modal.querySelector('.fullscreen-head').classList.remove('scroll-hidden');
    document.body.classList.remove('modal-open');
}

var wishlistModal = document.getElementById('wishlistModal');
document.querySelectorAll('.fullscreen-modal').forEach(function(modal) {
    var header = modal.querySelector('.fullscreen-head');
    var previousScrollTop = 0;
    modal.addEventListener('scroll', function() {
        var currentScrollTop = modal.scrollTop;
        if (currentScrollTop < 36 || currentScrollTop < previousScrollTop - 5) {
            header.classList.remove('scroll-hidden');
        } else if (currentScrollTop > previousScrollTop + 5) {
            header.classList.add('scroll-hidden');
        }
        previousScrollTop = currentScrollTop;
    });
    modal.addEventListener('click', function(event) {
        if (event.target.closest('.fullscreen-head')) header.classList.remove('scroll-hidden');
    });
});
document.getElementById('closeWishlist').addEventListener('click',closeWishlist);
document.getElementById('wishlistModal').addEventListener('click',function(event){if(event.target===this)closeWishlist();});
renderRecipes();
updateWishlist();
function openRecipeDetail(name){
 var recipe=recipes.find(function(item){return item.name===name;});
 if(!recipe)return;
 var modal=document.getElementById('recipeDetailModal');
 modal.scrollTop=0;
 modal.querySelector('.fullscreen-head').classList.remove('scroll-hidden');
 document.getElementById('detailImage').src=recipe.img;
 document.getElementById('detailImage').alt=recipe.name;
 document.getElementById('detailTitle').textContent=recipe.name;
 document.getElementById('detailMeta').textContent=recipe.kind+' · '+recipe.time+' menit';
 document.getElementById('detailIngredients').innerHTML='<ul>'+recipe.materials.map(function(item){return '<li>'+item+'</li>';}).join('')+'</ul><small>Takaran bisa disesuaikan. Garam, merica, dan minyak digunakan secukupnya bila tidak tercantum.</small>';
 var methodMarkup=(recipe.prepSteps?'<h4>Persiapan</h4><ol>'+recipe.prepSteps.map(function(step){return '<li>'+step+'</li>';}).join('')+'</ol>':'')+
    recipe.methods.map(function(method){return '<h4>'+method.label+'</h4><ol>'+method.steps.map(function(step){return '<li>'+step+'</li>';}).join('')+'</ol>';}).join('');
 document.getElementById('detailSteps').innerHTML=methodMarkup;
 var detailWarning=document.getElementById('detailWarning');
 var missingIngredients=chosenIngredients.size?recipe.ingredients.filter(function(ingredient){return !chosenIngredients.has(ingredient);}):[];
 var missingToolNames=chosenTools.size?recipe.toolSets.map(function(set){return set.filter(function(tool){return !chosenTools.has(tool);});}).sort(function(a,b){return a.length-b.length;})[0]:[];
 var warningText=[];
 if(missingIngredients.length&&missingIngredients.length<=5)warningText.push('Kurang '+missingIngredients.length+' bahan: '+missingIngredients.join(', ')+'.');
 else if(missingIngredients.length>5)warningText.push('Bahan yang dipilih belum mencakup bahan utama resep.');
 if(missingToolNames.length)warningText.push('Alat yang diperlukan: '+missingToolNames.map(function(tool){return toolLabels[tool]||tool;}).join(', ')+'.');
 detailWarning.textContent=warningText.join(' ');
 detailWarning.hidden=!warningText.length;
 document.getElementById('detailSave').dataset.save=recipe.name;
 updateWishlist();
 modal.classList.add('open');
 modal.setAttribute('aria-hidden','false');
 document.body.classList.add('modal-open');
}
document.getElementById('detailSave').addEventListener('click', function() {
    if (this.dataset.save) toggleWishlist(this.dataset.save);
});
function closeRecipeDetail(){
 var modal=document.getElementById('recipeDetailModal');
 modal.classList.remove('open');
 modal.setAttribute('aria-hidden','true');
 if(!document.getElementById('flowModal').classList.contains('open')&&!document.getElementById('wishlistModal').classList.contains('open'))document.body.classList.remove('modal-open');
}
document.getElementById('closeRecipeDetail').addEventListener('click',closeRecipeDetail);
document.getElementById('recipeDetailModal').addEventListener('click',function(event){if(event.target===this)closeRecipeDetail();});
/*  ESC key closes everything */
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeRecipeDetail();
        closeFlow();
        closeWishlist();
        if (typeof $.magnificPopup !== 'undefined') $.magnificPopup.close();
    }
});


new Swiper('.tesSwiper', {
    slidesPerView: 1,
    spaceBetween: 22,
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    breakpoints: {
        640: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        }
    }
});


/*  NUMBER COUNTER ANIMATION*/
var numAnimated = false;
window.addEventListener('scroll', function() {
    var hero = document.getElementById('hero');
    if (!numAnimated && hero && window.scrollY > hero.offsetHeight - 300) {
        numAnimated = true;
        document.querySelectorAll('.snum').forEach(function(el) {
            var txt = el.textContent;
            var num = parseInt(txt);
            var suf = txt.replace(/[0-9]/g, '');
            if (isNaN(num)) return;
            var start = 0;
            var step = Math.ceil(num / 55);
            var iv = setInterval(function() {
                start += step;
                if (start >= num) {
                    start = num;
                    clearInterval(iv);
                }
                el.textContent = start + suf;
            }, 1400 / 55);
        });
    }
});









