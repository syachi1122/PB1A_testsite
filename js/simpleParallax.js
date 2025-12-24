document.addEventListener('DOMContentLoaded', (event) => {
    // スライドショーの初期化
    const slideshowContainers = document.querySelectorAll('.slideshow-container');

    slideshowContainers.forEach(container => {
        let index = 0;
        const slides = container.querySelectorAll('.mySlides');

        function showSlides() {
            slides.forEach(slide => slide.classList.remove('show'));
            index++;
            if (index > slides.length) {
                index = 1;
            }
            slides[index - 1].classList.add('show');
            setTimeout(showSlides, 4000); // 4秒ごとにスライドを切り替え
        }

        showSlides();
    });

    // リクルート最終メッセージ文字の移動など
    var message = document.querySelector('.message');
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                console.log('Message is intersecting'); // デバッグ用ログ
                message.classList.add('animate');
            } else {
                console.log('Message is not intersecting'); // デバッグ用ログ
                message.classList.remove('animate');
            }
        });
    }, { threshold: 0.1 });

    observer.observe(message);
});

// ここからパララックス効果のスクリプト
function smoothParallax() {
    var elements = document.querySelectorAll('.wideimg');

    elements.forEach(function(element) {
        if (!element.__parallaxState) return;

        var state = element.__parallaxState;
        var currentParallax = state.currentParallax;
        var targetParallax = state.targetParallax;

        // 緩やかに遅れる動きを実現するための補間
        state.currentParallax = currentParallax + (targetParallax - currentParallax) * 0.02;

        var img = element.querySelector('img');
        var maxTranslateY = element.offsetHeight - img.offsetHeight;

        // 画像がwideimgの下辺を超えないように制限を設ける
        if (state.currentParallax > 0) {
            state.currentParallax = 0;
        } else if (state.currentParallax < maxTranslateY) {
            state.currentParallax = maxTranslateY;
        }

        img.style.transform = 'translateY(' + state.currentParallax + 'px)';
    });

    requestAnimationFrame(smoothParallax);
}

// 初期状態を設定する
document.querySelectorAll('.wideimg').forEach(function(element) {
    element.__parallaxState = {
        currentParallax: 0,
        targetParallax: 0
    };
});

// スクロールイベントでtargetParallaxを更新する
window.addEventListener('scroll', function() {
    var elements = document.querySelectorAll('.wideimg');

    elements.forEach(function(element) {
        var rect = element.getBoundingClientRect();
        var windowHeight = window.innerHeight;
        
        var img = element.querySelector('img');
        var maxTranslateY = element.offsetHeight - img.offsetHeight;

        // 画面の位置に応じて画像の位置を調整
        if (rect.bottom > 0 && rect.top < windowHeight) { // 画面内に表示されている場合
            var scrollRatio = (rect.top + rect.height / 2 - windowHeight / 2) / (windowHeight / 2);

            if (scrollRatio < -1) {
                scrollRatio = -1;
            } else if (scrollRatio > 1) {
                scrollRatio = 1;
            }

            element.__parallaxState.targetParallax = maxTranslateY * scrollRatio;
        }
    });
});

// パララックスアニメーションを開始する
smoothParallax();

// 使命ページの食卓
document.addEventListener('DOMContentLoaded', function() {
    var imageSwitcher = document.querySelector('.image-switcher');

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                imageSwitcher.classList.add('in-view');
            } else {
                imageSwitcher.classList.remove('in-view');
            }
        });
    }, { threshold: 0.1 });

    observer.observe(imageSwitcher);
});


// こだわりページアニメ
document.addEventListener('DOMContentLoaded', function() {
    const procurementSections = document.querySelectorAll('.procurement');

    function handleScroll() {
        procurementSections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const triggerPoint = window.innerHeight - (window.innerHeight * 0.25);

            if (sectionTop < triggerPoint) {
                section.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();
});


$('.slider').slick({
		autoplay: false,//自動的に動き出すか。初期値はfalse。true
		infinite: true,//スライドをループさせるかどうか。初期値はtrue。
		speed: 1000,//スライドのスピード。初期値は300。
		slidesToShow: 3,//スライドを画面に3枚見せる
		slidesToScroll: 1,//1回のスクロールで1枚の写真を移動して見せる
		prevArrow: '<div class="slick-prev"></div>',//矢印部分PreviewのHTMLを変更
		nextArrow: '<div class="slick-next"></div>',//矢印部分NextのHTMLを変更
		centerMode: true,//要素を中央ぞろえにする
		variableWidth: true,//幅の違う画像の高さを揃えて表示
		dots: true,//下部ドットナビゲーションの表示
	});
