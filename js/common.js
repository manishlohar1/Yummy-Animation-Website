/* JS Document */

/******************************

[Table of Contents]

Shared utilities used across all page scripts.

1. Header
2. Menu
3. Header Search
4. Accordions
5. Colorbox
6. Milestones
7. ScrollMagic Controller

******************************/

(function(window, $)
{
	"use strict";

	var Yummy = {};

	/*

	1. Header

	Adds/removes the "scrolled" class on the header based on scroll position
	and keeps it in sync on resize and scroll.

	*/

	function setHeader()
	{
		var header = $('.header');
		if($(window).scrollTop() > 100)
		{
			header.addClass('scrolled');
		}
		else
		{
			header.removeClass('scrolled');
		}
	}

	Yummy.initHeader = function()
	{
		setHeader();

		$(window).on('resize', function()
		{
			setHeader();
		});

		$(document).on('scroll', function()
		{
			setHeader();
		});
	};

	/*

	2. Menu

	*/

	Yummy.initMenu = function()
	{
		if($('.menu').length)
		{
			var menu = $('.menu');
			var burger = $('.hamburger');
			var menuActive = false;

			function openMenu()
			{
				menu.addClass('active');
				menuActive = true;
			}

			function closeMenu()
			{
				menu.removeClass('active');
				menuActive = false;
			}

			if(burger.length)
			{
				burger.on('click', function()
				{
					if(menuActive)
					{
						closeMenu();
					}
					else
					{
						openMenu();

						$(document).one('click', function cls(e)
						{
							if($(e.target).hasClass('menu_mm'))
							{
								$(document).one('click', cls);
							}
							else
							{
								closeMenu();
							}
						});
					}
				});
			}
		}
	};

	/*

	3. Header Search

	*/

	Yummy.initHeaderSearch = function()
	{
		if($('.search_button').length)
		{
			$('.search_button').on('click', function()
			{
				if($('.header_search_container').length)
				{
					$('.header_search_container').toggleClass('active');
				}
			});
		}
	};

	/*

	4. Accordions

	Pass { parallax: true } to trigger a parallax resize after each toggle.

	*/

	function togglePanel(panel)
	{
		if(panel.css('max-height') == "0px")
		{
			panel.css('max-height', panel.prop('scrollHeight') + "px");
		}
		else
		{
			panel.css('max-height', "0px");
		}
	}

	Yummy.togglePanel = togglePanel;

	Yummy.initAccordions = function(options)
	{
		var parallax = options && options.parallax;

		if($('.accordion').length)
		{
			var accs = $('.accordion');

			accs.each(function()
			{
				var acc = $(this);

				function toggle()
				{
					togglePanel($(acc.next()));
					if(parallax)
					{
						$(window).trigger('resize.px.parallax');
					}
				}

				if(acc.hasClass('active'))
				{
					toggle();
				}

				acc.on('click', function()
				{
					acc.toggleClass('active');
					toggle();
				});
			});
		}
	};

	/*

	5. Colorbox

	*/

	Yummy.initColorbox = function()
	{
		if($('.gallery_item').length)
		{
			$('.colorbox').colorbox(
			{
				rel:'colorbox',
				photo: true,
				maxWidth: '90%'
			});
		}
	};

	/*

	6. Milestones

	*/

	Yummy.initMilestones = function()
	{
		if($('.milestone_counter').length)
		{
			var ctrl = Yummy.getController();
			var milestoneItems = $('.milestone_counter');

			milestoneItems.each(function(i)
			{
				var ele = $(this);
				var endValue = ele.data('end-value');
				var eleValue = ele.text();

				/* Use data-sign-before and data-sign-after to add signs
				infront or behind the counter number */
				var signBefore = "";
				var signAfter = "";

				if(ele.attr('data-sign-before'))
				{
					signBefore = ele.attr('data-sign-before');
				}

				if(ele.attr('data-sign-after'))
				{
					signAfter = ele.attr('data-sign-after');
				}

				new ScrollMagic.Scene({
					triggerElement: this,
					triggerHook: 'onEnter',
					reverse:false
				})
				.on('start', function()
				{
					var counter = {value:eleValue};
					TweenMax.to(counter, 4,
					{
						value: endValue,
						roundProps:"value",
						ease: Circ.easeOut,
						onUpdate:function()
						{
							document.getElementsByClassName('milestone_counter')[i].innerHTML = signBefore + counter.value + signAfter;
						}
					});
				})
				.addTo(ctrl);
			});
		}
	};

	/*

	7. ScrollMagic Controller

	Lazily creates and reuses a single ScrollMagic controller.

	*/

	var controller = null;

	Yummy.getController = function()
	{
		if(!controller)
		{
			controller = new ScrollMagic.Controller();
		}
		return controller;
	};

	/*

	Convenience initializer for the header, menu and search elements that
	every page shares.

	*/

	Yummy.initShared = function()
	{
		Yummy.initHeader();
		Yummy.initMenu();
		Yummy.initHeaderSearch();
	};

	window.Yummy = Yummy;

})(window, jQuery);
