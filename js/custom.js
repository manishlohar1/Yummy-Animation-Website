/* JS Document */

/******************************

[Table of Contents]

1. Vars and Inits
2. Init Home Slider

Shared behaviour (header, menu, header search, milestones) lives in
js/common.js and is exposed via the global Yummy object.

******************************/

$(document).ready(function()
{
	"use strict";

	/*

	1. Vars and Inits

	*/

	Yummy.initShared();
	initHomeSlider();
	Yummy.initMilestones();

	/*

	2. Init Home Slider

	*/

	function initHomeSlider()
	{
		if($('.home_slider').length)
		{
			var homeSlider = $('.home_slider');
			homeSlider.owlCarousel(
			{
				items:1,
				loop:true,
				autoplay:true,
				nav:false,
				dots:false,
				smartSpeed:1200
			});

			if($('.home_slider_prev').length)
			{
				var prev = $('.home_slider_prev');
				prev.on('click', function()
				{
					homeSlider.trigger('prev.owl.carousel');
				});
			}

			if($('.home_slider_next').length)
			{
				var next = $('.home_slider_next');
				next.on('click', function()
				{
					homeSlider.trigger('next.owl.carousel');
				});
			}
		}
	}

});
