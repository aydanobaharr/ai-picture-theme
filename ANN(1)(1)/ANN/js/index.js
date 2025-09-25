
jQuery('.brands-slider').owlCarousel({
	loop: true,
	autoplay: true,
	margin: 10,
	rtl: true,
	nav: false,
	dots: true,
	responsiveClass: true,
	responsive: {
		0: {
			items: 1,
		},
		600: {
			items: 2,
		},
		1000: {
			items: 3,
		}
	}
});


jQuery('.slider-text').owlCarousel({
	loop: true,
	autoplay: true,
	margin: 10,
	rtl: true,
	dots: false,
	responsiveClass: true,
	responsive: {
		0: {
			items: 1,
		},
		600: {
			items: 1,
		},
		1000: {
			items: 1,
		}
	}
});


$('.video-bg').owlCarousel({
	loop: true,
	autoplay: false,
	margin: 10,
	rtl: true,
	dots: false,
	responsiveClass: true,
	responsive: {
		0: {
			items: 1,
		},
		600: {
			items: 1,
		},
		1000: {
			items: 1,
		}
	}
});

jQuery(window).scroll(function () {
	var scrlmenu = jQuery(window).scrollTop()
	if (scrlmenu>300) {
		jQuery(".main-menu").addClass("fixtop");
	}
	else {
		jQuery(".main-menu").removeClass("fixtop");
	}
});


jQuery(window).scroll(function () {
	var wst = jQuery(window).scrollTop();
	if (wst > 200) {
		jQuery(".gotop").show();
	}
	else {
		jQuery(".gotop").hide();
	}
});


jQuery(".gotop").click(function () {
	jQuery("body,html").animate({ scrollTop: 0 }, 2000);
});


jQuery('.responsive-menu-container ul li').find('ul').hide();

jQuery('.responsive-menu-container ul li').has('ul').append("<span class='sp-icon'><i class='bi bi-caret-down-fill text-white-50'></i></span>");

jQuery('.responsive-menu-container ul li .sp-icon').click(function () {
	jQuery(this).prev('ul').slideToggle();
	jQuery(this).find('i').toggleClass('bi-caret-down-fill');
	jQuery(this).find('i').toggleClass('bi-caret-up-fill');
});


jQuery('.show-menu-resp-btn i').click(function () {
	jQuery('.responsive-menu-container').addClass('responsive-menu-container-show');
	jQuery('body').addClass('overflow-hidden-body');
});

jQuery('.hide-responsive-menu i').click(function () {
	jQuery('.responsive-menu-container').removeClass('responsive-menu-container-show');
	jQuery('body').removeClass('overflow-hidden-body');
});


function Respansive_Menu_Handler() {
	var win_width = jQuery(window).width();
	if (win_width > 768) {
		jQuery('.responsive-menu-container').removeClass('responsive-menu-container-show');
		jQuery('body').removeClass('overflow-hidden-body');
	}
	
}

Respansive_Menu_Handler();

jQuery(window).resize(function () {
	Respansive_Menu_Handler();
});

