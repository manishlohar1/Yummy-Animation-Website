/* JS Document */

/******************************

[Table of Contents]

1. Vars and Inits

Shared behaviour (header, menu, header search, colorbox) lives in
js/common.js and is exposed via the global Yummy object.

******************************/

$(document).ready(function()
{
	"use strict";

	/*

	1. Vars and Inits

	*/

	Yummy.initShared();
	Yummy.initColorbox();

});
