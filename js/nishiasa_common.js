//////////ページトップ//////////
$(function () {
  var $win = $(window),
    $header = $('header'),
    headerHeight = $header.outerHeight(),
    startPos = 0;

  $win.on('load scroll', function () {
    var value = $(this).scrollTop();
    if (value > startPos && value > headerHeight) {
      $header.css('top', '-' + headerHeight + 'px');
    } else {
      $header.css('top', '0');
    }
    startPos = value;
  });
});

// ビューポートの高さを設定する関数
function setVh() {
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}

// 初期設定
setVh();

// ウィンドウのリサイズイベントを監視
window.addEventListener('resize', setVh);

  
//LOADING LOGOの表示
$(window).on('load',function(){
  $("#splash").delay(200).fadeOut('slow');//ローディング画面を1.5秒（1500ms）待機してからフェードアウト
  $("#splash_logo").delay(200).fadeOut('slow');//ロゴを1.2秒（1200ms）待機してからフェードアウト
});


//ドロップダウン写真付きメニュー 閉じ

$(".openbtn").click(function () {//ボタンがクリックされたら
	$(this).toggleClass('active');
    $("#g-nav").toggleClass('panelactive');
});

$("#g-nav a").click(function () {//ナビゲーションのリンクがクリックされたら
    $(".openbtn").removeClass('active');//ボタン自身に activeクラスを付与し
    $("#g-nav").removeClass('panelactive');//ナビゲーションにpanelactiveクラスを付与
});



$(".openbot").click(function () {//ボタンがクリックされたら
	$(this).toggleClass('active');
    $("#r-nav").toggleClass('panelactive');
});

$("#r-nav a").click(function () {//ナビゲーションのリンクがクリックされたら
    $(".openbot").removeClass('active');//ボタン自身に activeクラスを付与し
    $("#r-nav").removeClass('panelactive');//ナビゲーションにpanelactiveクラスを付与
});


// ムービー再生ボタン
document.addEventListener("DOMContentLoaded", function() {
    const video = document.getElementById("nishiasaVideo");
    const playButton = document.getElementById("playButton");

    function togglePlay() {
        if (video.paused || video.ended) {
            video.play();
            playButton.style.display = "none";
        } else {
            video.pause();
            playButton.style.display = "block";
        }
    }

    video.addEventListener("play", function() {
        playButton.style.display = "none";
    });

    video.addEventListener("pause", function() {
        playButton.style.display = "block";
    });

    playButton.addEventListener("click", togglePlay);
});




// スクロールイベント
window.addEventListener("scroll", function () {

  var headerElement = document.getElementById("hed_back"); // `#header`セレクタを取得
  var rect = headerElement.getBoundingClientRect(); // 
  var y = rect.top + window.pageYOffset; // Y方向 (縦)にスクロール量を取得（pageYOffset：windowオブジェクト。現在表示位置のY座標を取得）
  if (y > 160) {// 変数yの値が0よりも
    headerElement.classList.remove('hidden'); // 大きければhiddensセレクタを削除する
  } else {
    headerElement.classList.add('hidden'); // そうでなければhiddensセレクタを追加する
  }
});
//# sourceURL=pen.js



//アニメーション//

function fadeAnime() {
  // flipLeft
  $('.gallery li').each(function () {
    var elemPos = $(this).offset().top;
    var scroll = $(window).scrollTop();
    var windowHeight = $(window).height();
    if (scroll >= elemPos - windowHeight) {
      $(this).addClass('flipLeft');
    } else {
      $(this).removeClass('flipLeft');
    }
  });

  //少し回転しながら表示
  $('.flipLeftTopTrigger').each(function () { //flipLeftTopTriggerというクラス名が
    var elemPos = $(this).offset().top - 50; //要素より、50px上の
    var scroll = $(window).scrollTop();
    var windowHeight = $(window).height();
    if (scroll >= elemPos - windowHeight) {
      $(this).addClass('flipLeftTop'); // 画面内に入ったらflipLeftTopというクラス名を追記
    } else {
      $(this).removeClass('flipLeftTop'); // 画面外に出たらflipLeftTopというクラス名を外す
    }
  });
}

// 画面をスクロールをしたら動かしたい場合の記述
$(window).scroll(function () {
  fadeAnime(); /* アニメーション用の関数を呼ぶ*/
}); // ここまで画面をスクロールをしたら動かしたい場合の記述

// ページが読み込まれたらすぐに動かしたい場合の記述
$(window).on('load', function () {
  fadeAnime(); /* アニメーション用の関数を呼ぶ*/
}); // ここまでページが読み込まれたらすぐに動かしたい場合の記述







$(function () {
  $(window).scroll(function () {
    $('.interior_mov').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 50) {
        $(this).addClass('scrollin');
      }
    });
  });
});


$(function () {
  $(window).scroll(function () {
    $('.fadein-right2').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 50) {
        $(this).addClass('scrollin');
      }
    });
  });
});

$(function () {
  $(window).scroll(function () {
    $('.fadein-top').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight * 0.8) { // ここを変更
        $(this).addClass('scrollin');
      }
    });
  });
});

$(function () {
  $(window).scroll(function () {
    $('.fadein-right').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight * 0.8) { // ここを変更
        $(this).addClass('scrollin');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.fadein-left').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight * 0.8) { // ここを変更
        $(this).addClass('scrollin');
      }
    });
  });
});

$(function () {
  $(window).scroll(function () {
    $('.fadein-bottom').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight * 0.8) { // ここを変更
        $(this).addClass('scrollin');
      }
    });
  });
});

$(function () {
  $(window).scroll(function () {
    $('.fadein-top2').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 50) {
        $(this).addClass('scrollin');
      }
    });
  });
});

$(function () {
  $(window).scroll(function () {
    $('.navmove').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('scrollin');
      }
    });
  });
});

$(function () {
  $(window).scroll(function () {
    $('.fadein').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('scrollin');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.toprojectstop').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('topproject_go');
      }
    });
  });
});

$(function () {
  $('.cocAnime').each(function () { //flipLeftTopTriggerというクラス名が
    var elemPos = $(this).offset().top + 100; //要素より、50px上の
    var scroll = $(window).scrollTop();
    var windowHeight = $(window).height();
    if (scroll >= elemPos - windowHeight) {
      $(this).addClass('scrollin'); // 画面内に入ったらflipLeftTopというクラス名を追記
    } else {
      $(this).removeClass('scrollin'); // 画面外に出たらflipLeftTopというクラス名を外す
    }
  });
});

$(function () {
  $(window).scroll(function () {
    $('.anime1').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart2_anime1');
      } 
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.anime2').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart2_anime2');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.anime3').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart2_anime3');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.anime4').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart2_anime4');
      }else {
      $(this).removeClass('chart2_anime4'); // 画面外に出たらflipLeftTopというクラス名を外す
    } 
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.anime5').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart3_anime1');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.anime6').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart3_anime2');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.anime7').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart3_anime3');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.anime8').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart3_anime4');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.anime9').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart3_anime5');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.anime10').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart3_anime6');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.anime11').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('chart3_anime7');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.aboutus_chart_mask').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('about_chart_mask_anime');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.aboutus_chart3_mask').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('about_chart3_mask_anime');
      }
    });
  });
});


$(function () {
  $(window).scroll(function () {
    $('.cocanime1').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('mask1');
      }
    });
        $('.cocanime2').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('mask2');
      }
    });
            $('.cocanime3').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('mask3');
      }
    });
            $('.cocanime4').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('mask4');
      }
    });
  });
});


$(function () {
  $(window).scroll(function () {
    $('.mask_boxs1').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('mask1');
      }
    });
      $('.mask_boxs2').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('mask2');
      }
    });
      $('.mask_boxs3').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('mask3');
      }
    });
      $('.mask_boxs4').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 20) {
        $(this).addClass('mask4');
      }
    });
  });
});

function slideAnime() {
  //====SP用上から下===
  $('.mask_Topto_wrap').each(function () {
    var elemPos = $(this).offset().top - 50;
    var scroll = $(window).scrollTop();
    var windowHeight = $(window).height();
    if (scroll >= elemPos - windowHeight) {
      //左から右へ表示するクラスを付与
      //テキスト要素を挟む親要素（左側）とテキスト要素を元位置でアニメーションをおこなう
      $(this).addClass("mask_to_bottom"); //要素を左枠外にへ移動しCSSアニメーションで左から元の位置に移動
      $(this).children(".mask_Topto_nner").addClass("mask_to_top"); //子要素は親要素のアニメーションに影響されないように逆の指定をし元の位置をキープするアニメーションをおこなう
    } else {
      //左から右へ表示するクラスを取り除く
      $(this).removeClass("mask_to_bottom");
      $(this).children(".mask_Topto_nner").removeClass("mask_to_top");

    }
  });

}
// 画面をスクロールをしたら動かしたい場合の記述
$(window).scroll(function () {
  slideAnime(); /* アニメーション用の関数を呼ぶ*/
}); // ここまで画面をスクロールをしたら動かしたい場合の記述

// 画面が読み込まれたらすぐに動かしたい場合の記述
$(window).on('load', function () {
  slideAnime(); /* アニメーション用の関数を呼ぶ*/
}); // ここまで画面が読み込まれたらすぐに動かしたい場合の記述


/*
 $(document).ready(function(){

	// hide #back-top first
	$(".header").hide();
	
	// fade in #back-top
	$(function () {
		$(window).scroll(function () {
			if ($(this).scrollTop() > 1080 ) {
				$('.header').fadeIn();
			} else {
				$('.header').fadeOut();
			}
		});
	});
});
*/
/*20230921追加メディカルアニメーション*/
$(function () {
  $(window).scroll(function () {
    $('.medic_container_anime').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 50) {
        $(this).addClass('scrollin');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.medic_box_anime').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 50) {
        $(this).addClass('scrollin');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.fadein-blur').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 50) {
        $(this).addClass('scrollin');
      }
    });
  });
});
$(function () {
  $(window).scroll(function () {
    $('.fadein-zoom').each(function () {
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 50) {
        $(this).addClass('scrollin');
      }
    });
  });
});