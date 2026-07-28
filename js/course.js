/* JS Document */

/******************************

[Table of Contents]

1. Vars and Inits
2. Init Tabs
3. Init Dropdowns

Shared behaviour (header, menu, header search, accordions) lives in
js/common.js and is exposed via the global Yummy object.

******************************/

$(document).ready(function()
{
	"use strict";

	/*

	1. Vars and Inits

	*/

	Yummy.initShared();
	initTabs();
	Yummy.initAccordions();
	initDropdowns();

	/*

	2. Init Tabs

	*/

	function initTabs()
	{
		if($('.tab').length)
		{
			$('.tab').on('click', function()
			{
				$('.tab').removeClass('active');
				$(this).addClass('active');
				var clickedIndex = $('.tab').index(this);

				var panels = $('.tab_panel');
				panels.removeClass('active');
				$(panels[clickedIndex]).addClass('active');
			});
		}
	}

	/*

	3. Init Dropdowns

	*/

	function initDropdowns()
	{
		if($('.dropdowns li').length)
		{
			var dropdowns = $('.dropdowns li');

			dropdowns.each(function()
			{
				var dropdown = $(this);
				if(dropdown.hasClass('has_children'))
				{
					if(dropdown.hasClass('active'))
					{
						Yummy.togglePanel($(dropdown.find('> ul')));
					}

					dropdown.find(' > .dropdown_item').on('click', function()
					{
						dropdown.toggleClass('active');
						Yummy.togglePanel($(dropdown.find('> ul')));
					});
				}
			});
		}
	}

});
