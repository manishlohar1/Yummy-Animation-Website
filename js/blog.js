/* JS Document */

/******************************

[Table of Contents]

1. Vars and Inits
2. Init Masonry

Shared behaviour (header, menu, header search) lives in js/common.js and
is exposed via the global Yummy object.

******************************/

$(document).ready(function()
{
	"use strict";

	/*

	1. Vars and Inits

	*/

	Yummy.initShared();
	initMasonry();

	/*

	2. Init Masonry

	*/

	function initMasonry()
	{
		if($('.blog_post_container').length)
		{
			$('.blog_post_container').masonry(
			{
				itemSelector:'.blog_post',
				columnWidth:'.blog_post',
				gutter:30
			});
		}
	}

});
