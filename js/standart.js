var width = (window.innerWidth > 0) ? window.innerWidth : screen.width;	
$(document).ready(function() {
		
	/* Photoswipe *****************************************************************/	
	if($("[data-photoswipe]").length > 0) {
		$.getScript("js/photoswipe.js", function() {});
	}
	/* Photoswipe *****************************************************************/
	
	
	
	/* Lity *****************************************************************/
	if ($("[data-lity]").length > 0) {
		$.getScript("js/lity.min.js", function() {
			
			
		//lity-giris-duyurusu	

			if ($("[data-popup]").length > 0 && localStorage.getItem("hidden-popup" + $("[data-popup]").data("popup-id"))==null) {
				setTimeout(function(){
					litypopup=lity($("[data-popup]").attr("href"));
					closeText=$("[data-popup]").data("close-text");
					$(".lity").addClass("lity-popup");
					$(".lity-container",".lity-popup").append("<div class='popup-info'><div class='gosterme' onclick='popupClose()'>Bu duyuruyu bir daha gösterme</div><div class='close-text' onclick='litypopup.close()'>"+closeText+"</div></div>");
					if($("[data-popup]").data("link")!="" && $("[data-popup]").data("link")!=undefined ) {
						$(".lity-content",".lity-popup").click(function(){
							window.open($("[data-popup]").data("link"));
						}).css("cursor","pointer");
					 };
					 
				

				}, $("[data-popup]").data("delay"));
				
				$(document).on('lity:ready', function(event, instance) {
					
					if ($("[data-image]").length==0){
					  setTimeout(function(){$(".popup-info").fadeIn();},500)
					}	
										
					$("img",".lity-content").one("load", function() {
					  setTimeout(function(){$(".popup-info").fadeIn();},500)
					}).each(function() {
					  if(this.complete) {$(this).trigger('load')};
					});
						
					if($("[data-popup]").data("custom-width")!=""){
						$(".lity-container").css("width",$("[data-popup]").data("custom-width"));
					};
				});
			
				$(document).on('lity:open', function(event, instance) {
					
					if($("[data-popup]").data("auto-close")!=""){
						setTimeout(function(){litypopup.close();},$("[data-popup]").data("auto-close"))
					};
				});	
		};
		//lity-giris-duyurusu	
		})
		
		if ($("link[href*='css/lity.min.css']").length == 0) {
			$("head").append("<link rel='stylesheet' id type='text/css' href='css/lity.min.css'>");
		}
	}
	/* Lity *****************************************************************/
	
	
	/* Swiper *****************************************************************/
	$("[data-swiper]").each(function() {
		InitSwiper("#" + $(this).attr("id"));
	})
	/* Swiper *****************************************************************/


	/* Fixed Menü ************************************************************/
	if($('.fixed-header').length>0){
		var didScroll;
		var lastScrollTop = 0;
		var delta = 5;
		var navbarHeight = $('.fixed-header').outerHeight();
		$(window).scroll(function(event){
			didScroll = true;
		});
		setInterval(function() {
			if (didScroll) {
				hasScrolled();
				didScroll = false;
			}
		}, 250);
		function hasScrolled() {
			var st = $(this).scrollTop();
			if(Math.abs(lastScrollTop - st) <= delta)
				return;
			if (st > lastScrollTop && st > navbarHeight){
				$('.fixed-header').removeClass('nav-down').addClass('nav-up');
			} else {
				if(st + $(window).height() < $(document).height()) {
					$('.fixed-header').removeClass('nav-up').addClass('nav-down');
				}
			}		
			lastScrollTop = st;
		}
	}
	/* Fixed Menü ************************************************************/	
	
	/* Geniş Galeri ************************************************************/
	if ($("[data-galeriGenis]").length > 0) {
		$('img','.galeriGenis__resimler').click(function(){		
			$('body').append('<div class="galeriGenis__bosResim"><img src="" alt=""></div>')	
			$('.galeriGenis').append('<div class="galeriGenis__kontrol"><button class="galeriGenis__kontrol--kapat profornet-kapat"></button></div>')
			$('.galeriGenis--aktif').removeClass('galeriGenis--aktif')
			$(this).addClass('galeriGenis--aktif').parent().append('<div class="galeriGenisYukleniyor"><div></div><div></div><div></div><div></div></div>')		
			var transformSol = (width-$(this).width())/2;	
			var scroll = $(window).scrollTop();
			var ustPozisyon = $(this).offset().top
			var mevcutPozisyon = ustPozisyon-scroll	
			$('img','.galeriGenis__bosResim').css({
				'width':$(this).width(),
				'left':$(this).offset().left,
				'top':mevcutPozisyon
			})		
			$('img','.galeriGenis__bosResim').attr('src',$(this).data('buyuk'))		
			.attr('alt',$(this).attr('alt'))		
			.one("load", function(){
				$('.galeriGenis__bosResim').show()
				$('img','.galeriGenis__bosResim').show()
				.animate({left:0,top:0,width:"100%"},250,"swing",function(){
					$('.galeriGenis__kontrol').show();
					$('.galeriGenisYukleniyor').hide();
					$('.galeriGenis__bosResim').css('overflow-y','scroll')
					$('body').css('overflow','hidden')
				});		
			}).one( 'error', function() {
				var hata = $('.galeriGenis').data('hata');
				$('.galeriGenisYukleniyor').remove()
				$('.galeriGenis--aktif').parent().append('<div class="galeriGenis__hata"> <i class="profornet-kapat-bold"></i> <span>'+hata+'</span></div>')
				$('.galeriGenis__hata').click(function(){
					galeriKapat()
				});
				setTimeout(function(){
					galeriKapat()
					}, 1000);		
			});							
			function galeriKapat(){		
				$('.galeriGenis__kontrol').hide()
				$('body').css('overflow','visible')
				$('.galeriGenis__bosResim').css('overflow','hidden').scrollTop(0)
				$('.galeriGenisYukleniyor').remove()					
				$('img','.galeriGenis__bosResim').animate({left:$('.galeriGenis--aktif').offset().left,top:mevcutPozisyon,width:$('.galeriGenis--aktif').width(),opacity:0},250,"swing",function(){
					$(".galeriGenis__bosResim,.galeriGenis__kontrol,.galeriGenis__hata").remove()
					$('.galeriGenis--aktif').removeClass('galeriGenis--aktif')				
				});	
			}
			$('.galeriGenis__kontrol--kapat,.galeriGenis__bosResim').click(function(){
				galeriKapat()
			});
		});
	}
	/* Geniş Galeri ************************************************************/	
		
	/* Menü ************************************************************/
		var menuIcerik = $("[data-menu]").html()
		$('.mobilmenu--menu>ul').prepend(menuIcerik)
		
		$('.profornet-menu').click(function() {
			$('.mobilmenu').addClass('menu-position');
			$('body').css("overflow","hidden")		
		});
		$('.profornet-kapat').click(function() {
			$('.mobilmenu').removeClass('menu-position');
			$('ul','.mobilmenu').animate({left:"-100%"},100)
			$('body').css("overflow","visible")
			
		});					
		$('li:has(> ul)', '.mobilmenu--menu').append('<span class="menu-kontrol"></span>');	
		$('.mobilmenu--menu>ul>li>ul').prepend('<li><a href="#" title="title" class="geriGit"><i class="profornet-sol"></i>GERİ</a></li>')
		$('.menu-kontrol').click(function(){
			$(this).siblings('ul').animate({left:0},100)
		});			
		$('.geriGit').click(function(){
			$(this).parent().parent().animate({left:"-100%"},100)
		});		  
	/* Menü ************************************************************/
	
	
	
});

	/* Swiper *****************************************************************/
	var InitSwiper=function (container) {
	  var container = container;
	  $.getScript("js/swiper.min.js", function() {
		var swiper = new Swiper(container, {
		  slidesPerView: $(container).data("slides-per-view"),
		  spaceBetween: $(container).data("space-between"),
		  loop: $(container).data("loop"),
		  threshold: $(container).data("threshold"),
		  effect: $(container).data("effect"), //"fade", "cube", "coverflow" , "flip","slide"
		  resizeReInit: true,
		  pagination: {
			el: container + ' .swiper-pagination',
			clickable: true,
		  },
		  autoplay: {
			delay: $(container).data("delay"),
		  },
		  navigation: {
			nextEl: container + ' .swiper-button-next',
			prevEl: container + ' .swiper-button-prev',
		  }

		});

	  })
	  if ($("link[href*='css/swiper.min.css']").length == 0) {
		$("head").append("<link rel='stylesheet' id type='text/css' href='css/swiper.min.css'>");
	  }
	}
	/* Swiper *****************************************************************/