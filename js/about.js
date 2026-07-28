/* JS Document */

/******************************

[Table of Contents]

1. Vars and Inits
2. Init Video
3. Init Partners Slider

Shared behaviour (header, menu, header search, accordions, milestones)
lives in js/common.js and is exposed via the global Yummy object.

******************************/

$(document).ready(function()
{
	"use strict";

	/*

	1. Vars and Inits

	*/

	Yummy.initShared();
	Yummy.initAccordions({ parallax: true });
	initVideo();
	Yummy.initMilestones();
	initPartnersSlider();

	/*

	2. Init Video

	*/

	function initVideo()
	{
		$(".vimeo").colorbox(
		{
			iframe:true,
			innerWidth:640,
			innerHeight:409,
			maxWidth: '90%'
		});
	}

	/*

	3. Init Partners Slider

	*/

	function initPartnersSlider()
	{
		if($('.partners_slider').length)
		{
			var partnersSlider = $('.partners_slider');
			partnersSlider.owlCarousel(
			{
				loop:true,
				autoplay:true,
				smartSpeed:1200,
				nav:false,
				dots:false,
				responsive:
				{
					0:
					{
						items:1
					},
					480:
					{
						items:2
					},
					720:
					{
						items:3
					},
					991:
					{
						items:4
					},
					1199:
					{
						items:6
					}
				}
			});
		}
	}

});
