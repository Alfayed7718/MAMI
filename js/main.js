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


var recipes = [
 {name:'Tahu Goreng Bumbu',kind:'Gurih',tools:['wajan','teflon','airfryer'],ingredients:['tahu'],img:'img/menu/1.jpg',time:15,desc:'Potong tahu, bumbui garam dan merica, lalu goreng hingga keemasan. Sajikan hangat sebagai lauk atau camilan.'},
 {name:'Tempe Orek Sederhana',kind:'Gurih',tools:['wajan','teflon'],ingredients:['tempe','gula'],img:'img/menu/2.jpg',time:20,desc:'Iris tempe tipis dan goreng. Tumis sebentar bersama sedikit gula, garam, merica, dan air sampai bumbu meresap.'},
 {name:'Telur Dadar',kind:'Gurih',tools:['wajan','teflon','ricecooker'],ingredients:['telur'],img:'img/menu/3.jpg',time:10,desc:'Kocok telur bersama garam dan merica. Masak di wajan atau teflon dengan sedikit minyak hingga matang.'},
 {name:'Pisang Panggang',kind:'Camilan',tools:['oven','airfryer','teflon'],ingredients:['pisang','gula'],img:'img/menu/4.jpg',time:15,desc:'Belah pisang, taburi sedikit gula, lalu panggang sampai harum dan bagian luarnya sedikit karamel.'},
 {name:'Pisang Goreng',kind:'Camilan',tools:['wajan'],ingredients:['pisang','tepung','gula'],img:'img/menu/5.jpg',time:20,desc:'Buat adonan dari tepung, air, sedikit gula dan garam. Celupkan pisang lalu goreng sampai renyah.'},
 {name:'Bolu Pisang Praktis',kind:'Camilan',tools:['oven','airfryer'],ingredients:['pisang','telur','tepung','gula'],img:'img/menu/6.jpg',time:35,desc:'Lumatkan pisang, campur dengan telur, tepung dan gula. Tuang ke wadah tahan panas dan panggang sampai matang.'},
 {name:'Telur Kukus Rice Cooker',kind:'Gurih',tools:['ricecooker','microwave'],ingredients:['telur'],img:'img/menu/3.jpg',time:15,desc:'Kocok telur dengan sedikit air, garam dan merica. Masak dalam wadah tahan panas menggunakan rice cooker atau microwave.'},
 {name:'Smoothie Pisang',kind:'Camilan',tools:['blender'],ingredients:['pisang','gula'],img:'img/menu/4.jpg',time:5,desc:'Blender pisang dengan air dingin dan sedikit gula sampai lembut. Sajikan segera.'},
 {name:'Tahu Panggang',kind:'Gurih',tools:['oven','airfryer'],ingredients:['tahu'],img:'img/menu/1.jpg',time:18,desc:'Potong tahu, bumbui garam dan merica, lalu panggang sampai permukaannya kecokelatan.'},
 {name:'Tempe Panggang',kind:'Gurih',tools:['oven','airfryer'],ingredients:['tempe'],img:'img/menu/2.jpg',time:20,desc:'Iris tempe, bumbui garam dan merica, lalu panggang atau masak dengan air fryer hingga matang.'}
 ,{name:'Mie Kuah Rumahan',kind:'Gurih',tools:['panci','microwave'],ingredients:['mie','telur','sayur'],img:'img/menu/3.jpg',time:12,desc:'Masak mie dan sayur dalam air mendidih, tambahkan telur, lalu bumbui garam dan merica.'}
 ,{name:'Nasi Telur Rice Cooker',kind:'Gurih',tools:['ricecooker'],ingredients:['beras','telur'],img:'img/menu/3.jpg',time:25,desc:'Masak beras seperti biasa. Tambahkan telur menjelang nasi matang dan bumbui dengan garam serta merica.'}
 ,{name:'Sup Sayur Sederhana',kind:'Gurih',tools:['panci'],ingredients:['sayur','wortel','kentang'],img:'img/menu/2.jpg',time:25,desc:'Rebus sayur, wortel, dan kentang sampai empuk. Bumbui garam dan merica.'}
 ,{name:'Roti Panggang Keju',kind:'Camilan',tools:['teflon','oven','airfryer'],ingredients:['roti','keju'],img:'img/menu/5.jpg',time:8,desc:'Isi roti dengan keju lalu panggang di teflon, oven, atau air fryer sampai renyah dan kejunya meleleh.'}
 ,{name:'Pancake Sederhana',kind:'Camilan',tools:['wajan','teflon'],ingredients:['tepung','telur','gula','susu'],img:'img/menu/6.jpg',time:18,desc:'Aduk tepung, telur, susu, dan sedikit gula. Tuang ke teflon panas dan masak kedua sisi hingga matang.'}
];
var recipeSteps={
 'Tahu Goreng Bumbu':'1. Tiriskan tahu dan potong sesuai selera. 2. Bumbui dengan garam dan merica. 3. Goreng di wajan atau air fryer sampai bagian luarnya keemasan, lalu sajikan.',
 'Tempe Orek Sederhana':'1. Iris tempe kecil-kecil lalu goreng sampai matang. 2. Panaskan sedikit minyak di wajan dan masukkan tempe. 3. Tambahkan sedikit air, gula, garam, dan merica; aduk sampai bumbu meresap.',
 'Telur Dadar':'1. Pecahkan telur ke mangkuk. 2. Tambahkan garam dan merica, lalu kocok sampai rata. 3. Tuang ke wajan atau teflon panas dan masak kedua sisi sampai matang.',
 'Pisang Panggang':'1. Kupas pisang dan belah memanjang. 2. Taburi tipis dengan gula. 3. Panggang di oven, air fryer, atau teflon sampai harum dan kecokelatan.',
 'Pisang Goreng':'1. Campur tepung, sedikit gula, garam, merica, dan air sampai menjadi adonan. 2. Celupkan pisang ke adonan. 3. Goreng sampai lapisan luar renyah dan berwarna keemasan.',
 'Bolu Pisang Praktis':'1. Lumatkan pisang sampai halus. 2. Aduk dengan telur, tepung, dan gula sampai tercampur. 3. Tuang ke wadah tahan panas dan panggang sampai matang; cek bagian tengah dengan tusuk gigi.',
 'Telur Kukus Rice Cooker':'1. Kocok telur bersama sedikit air, garam, dan merica. 2. Tuang ke mangkuk tahan panas. 3. Kukus di rice cooker atau masak di microwave sampai telur set.',
 'Smoothie Pisang':'1. Kupas dan potong pisang. 2. Masukkan ke blender bersama air dingin dan sedikit gula. 3. Blender sampai lembut lalu sajikan.',
 'Tahu Panggang':'1. Tiriskan lalu potong tahu. 2. Bumbui garam dan merica. 3. Susun di loyang atau air fryer dan panggang sampai permukaan kecokelatan.',
 'Tempe Panggang':'1. Iris tempe dengan ketebalan sedang. 2. Bumbui kedua sisi dengan garam dan merica. 3. Panggang di oven atau air fryer sampai matang dan harum.',
 'Mie Kuah Rumahan':'1. Didihkan air di panci. 2. Masukkan mie dan sayur, lalu masak sampai hampir matang. 3. Tambahkan telur dan bumbui garam serta merica; masak sampai telur matang.',
 'Nasi Telur Rice Cooker':'1. Cuci beras dan tambahkan air sesuai takaran rice cooker. 2. Masak nasi sampai hampir matang. 3. Masukkan telur, tutup kembali, dan lanjutkan memasak sampai nasi serta telur matang.',
 'Sup Sayur Sederhana':'1. Potong sayur, wortel, dan kentang. 2. Didihkan air di panci lalu masukkan wortel dan kentang. 3. Setelah mulai empuk, masukkan sayur dan bumbui garam serta merica.',
 'Roti Panggang Keju':'1. Letakkan keju di antara dua lembar roti. 2. Panggang di teflon, oven, atau air fryer. 3. Balik bila perlu dan angkat setelah roti renyah serta keju meleleh.',
 'Pancake Sederhana':'1. Aduk tepung, telur, susu, sedikit gula, dan air sampai menjadi adonan. 2. Tuang satu sendok sayur ke teflon hangat. 3. Balik setelah muncul gelembung dan masak sampai kedua sisi matang.'
};
recipes.forEach(function(recipe){recipe.steps=recipeSteps[recipe.name]||recipe.desc;});
var chosenTools = new Set();
var chosenIngredients = new Set();

function matchingRecipes() {
    return recipes.filter(function(recipe) {
        var hasSelectedTool = !chosenTools.size || recipe.tools.some(function(tool) {
            return chosenTools.has(tool);
        });
        var hasSelectedIngredient = !chosenIngredients.size || recipe.ingredients.some(function(ingredient) {
            return chosenIngredients.has(ingredient);
        });
        return hasSelectedTool && hasSelectedIngredient;
    });
}

function renderRecipes() {
    var markup = matchingRecipes().map(function(recipe) {
        return '<div class="col-sm-6 col-lg-4 mwrap"><article class="recipe-card">' +
            '<img src="' + recipe.img + '" alt="' + recipe.name + '">' +
            '<div class="recipe-card-body"><span class="mcat">' + recipe.kind + ' · ' + recipe.time + ' menit</span>' +
            '<h3>' + recipe.name + '</h3>' +
            '<p>Bahan: ' + recipe.ingredients.join(', ') + ', garam, merica</p>' +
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
}

var toolLabels = {
    wajan:'Wajan', teflon:'Teflon', microwave:'Microwave', panci:'Panci',
    blender:'Blender', airfryer:'Air fryer', ricecooker:'Rice cooker', oven:'Oven'
};

function updateSelectedToolsText() {
    var selectedNames = Array.from(chosenTools).map(function(tool) { return toolLabels[tool]; });
    document.getElementById('selectedToolsText').textContent = selectedNames.length
        ? 'Dipilih: ' + selectedNames.join(', ')
        : 'Belum ada alat dipilih.';
}

document.querySelectorAll('.kitchen-hit').forEach(function(button) {
    var tool = button.dataset.tool;
    var appliance = document.querySelector('[data-appliance="' + tool + '"]');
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
    var options = ingredients.map(function(ingredient) {
        var label = ingredient.charAt(0).toUpperCase() + ingredient.slice(1);
        return '<button type="button" class="flow-ingredient" data-flow-ingredient="' + ingredient + '">' +
            '<i class="far fa-circle-check"></i>' + label + '</button>';
    }).join('');

    document.getElementById('flowIngredients').innerHTML = options +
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
        : 'Alat: ' + Array.from(chosenTools).join(', ') + ' · Bahan: ' + Array.from(chosenIngredients).join(', ');
    if (!choosingIngredients) renderRecipes();
}

function closeFlow() {
    var modal = document.getElementById('flowModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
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
                '<p>Bahan: ' + (item.ingredients || []).join(', ') + ', garam, merica</p>' +
                '<p>' + (item.steps || item.desc) + '</p>' +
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
    document.querySelectorAll('[data-save]').forEach(function(button) {
        var saved = wishlist.some(function(item) { return item.name === button.dataset.save; });
        button.classList.toggle('saved', saved);
        button.innerHTML = '<i class="' + (saved ? 'fas' : 'far') + ' fa-heart"></i> ' + (saved ? 'Tersimpan' : 'Simpan');
    });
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
    wishlistLastScroll = 0;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
});

function closeWishlist() {
    var modal = document.getElementById('wishlistModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modal.querySelector('.wishlist-head').classList.remove('scroll-hidden');
    document.body.classList.remove('modal-open');
}

var wishlistModal = document.getElementById('wishlistModal');
var wishlistLastScroll = 0;
wishlistModal.addEventListener('scroll', function() {
    var currentScroll = wishlistModal.scrollTop;
    var header = wishlistModal.querySelector('.wishlist-head');
    if (currentScroll < 36 || currentScroll < wishlistLastScroll - 4) {
        header.classList.remove('scroll-hidden');
    } else if (currentScroll > wishlistLastScroll + 4) {
        header.classList.add('scroll-hidden');
    }
    wishlistLastScroll = currentScroll;
});
document.getElementById('closeWishlist').addEventListener('click',closeWishlist);
document.getElementById('wishlistModal').addEventListener('click',function(event){if(event.target===this)closeWishlist();});
renderRecipes();
updateWishlist();
function openRecipeDetail(name){
 var recipe=recipes.find(function(item){return item.name===name;});
 if(!recipe)return;
 var modal=document.getElementById('recipeDetailModal');
 document.getElementById('detailImage').src=recipe.img;
 document.getElementById('detailImage').alt=recipe.name;
 document.getElementById('detailTitle').textContent=recipe.name;
 document.getElementById('detailMeta').textContent=recipe.kind+' · '+recipe.time+' menit';
 document.getElementById('detailIngredients').textContent=recipe.ingredients.join(', ')+', garam, merica';
 document.getElementById('detailSteps').textContent=recipe.steps||recipe.desc;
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









