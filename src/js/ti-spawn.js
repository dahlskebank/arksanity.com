// Arksanity — The Island Custom Spawn Map
// Original: 2018 by Daniel Dahl
// Ported to Eleventy layout: 2026
//
// Supported marker colors:
//		white, black, red, darkred, lightred, orange, beige, green, darkgreen, lightgreen,
//		blue, darkblue, lightblue, cadetblue, purple, darkpurple, pink, gray, lightgray

// DEFINE MAP
// ==========================================================
var mapfile = '/assets/theisland_map_min.jpg';

// TAGS
// ==========================================================
var DIVCLOSE = '</div>';
var DIVPRIM  = '<div class="text-primary dbinfohelp">';
var DIVSUCC  = '<div class="small text-success">';
var DIVINFO  = '<div class="small text-info">';
var DIVMUTE  = '<div class="small text-muted">';
var DIVWARN  = '<div class="small text-warning">';
var BR       = '<br>';

// INFOHELP
// ==========================================================
var INFOHELP =
	'<div class="dbadge color-va">Vanilla</div>'			+
	'<div class="dbadge color-rr">Ragnarok</div>'			+
	'<div class="dbadge color-ab">Aberration</div>'			+
	'<div class="dbadge color-aw">Aberration Water</div>'	+
	'<div class="dbadge color-av">Aberrant Variants</div>'	+
	'<div class="dbadge color-se">Scorched Earth</div>'		+
	'<div class="dbinfohelp">'								+
		'<div class="text-primary">'		+
		'Location Details'					+
		'</div>'							+
		'<div class="text-muted">'			+
			'Spawn Levels'					+ BR +
			'Spawn Radius'					+ BR +
			'Respawn Time (min)'			+ BR +
			'Creatures per Respawn'			+ BR +
			'Max Creatures in Radius'		+
		'</div>'							+
		'<div class="text-success">'		+
			'Eggs per Spawn'				+ BR +
			'Scan Radius'					+ BR +
			'Respawn Time (min)'			+
		'</div>'							+
		'<div class="text-warning">'		+
			'ARK PlayerPos'					+
		'</div>'							+
		'<div class="text-info">'			+
			'GPS coordinates (LAT\u2014LON)'	+
		'</div>'							+
	'</div>'
;

// =============================================================
var S01LAT   = 10.8;
var S01LON   = 12.1;
var S01C     = 'orange';
var SPAWN_01 =
	'Wyvern, Ice'									+
	DIVMUTE	+	'50-190 \u2014 20 \u2014 60 \u2014 6 \u2014 6'		+ DIVCLOSE	+
	DIVSUCC	+	'1-1 \u2014 20 \u2014 60'							+ DIVCLOSE	+
	DIVWARN +	'-318905 -313448 -7257'				+ DIVCLOSE
;

// =============================================================
var S00LAT   = 11.8;
var S00LON   = 9.6;
var S00C     = 'green';
var SPAWN_00 =
	'Aberrant Arthropluera'							+
	DIVMUTE	+	'50-150 \u2014 1 \u2014 10 \u2014 20 \u2014 20'	+ DIVCLOSE	+
	DIVWARN +	'-318905 -313448 -7257'				+ DIVCLOSE
;

// =============================================================
var S02LAT   = 10.6;
var S02LON   = 10.0;
var S02C     = 'orange';
var SPAWN_02 =
	'Polar Bear'									+ BR +
	'Yeti'											+
	DIVMUTE	+	'50-150 \u2014 5 \u2014 10 \u2014 50 \u2014 50'	+ DIVCLOSE	+
	DIVWARN +	'-318647 -313707 -7220'				+ DIVCLOSE
;

// =============================================================
var S03LAT   = 25.7;
var S03LON   = 25.2;
var S03C     = 'purple';
var SPAWN_03 =
	'Reaper King'									+ BR +
	'Reaper Queen'									+
	DIVMUTE	+	'50-150 \u2014 8 \u2014 60 \u2014 2 \u2014 2'		+ DIVCLOSE	+
	DIVWARN +	'-198203 -193869 37607'				+ DIVCLOSE
;

// =============================================================
var S06LAT   = 41.0;
var S06LON   = 41.0;
var S06C     = 'red';
var SPAWN_06 =
	'Mantis'										+ BR +
	'Thorny Dragon'									+ BR +
	'Vulture'										+
	DIVMUTE	+	'50-150 \u2014 13 \u2014 60 \u2014 40 \u2014 40'	+ DIVCLOSE +
	DIVWARN +	'-71592 -71280 31131'				+ DIVCLOSE
;

// =============================================================
var S07LAT   = 42.0;
var S07LON   = 39.0;
var S07C     = 'red';
var SPAWN_07 =
	'Rock Elemental'								+
	DIVMUTE	+	'50-150 \u2014 5 \u2014 60 \u2014 3 \u2014 3'		+ DIVCLOSE +
	DIVWARN +	'-87303 -63657 36399'				+ DIVCLOSE
;

// =============================================================
var S09LAT   = 36.6;
var S09LON   = 59.0;
var S09C     = 'orange';
var SPAWN_09 =
	'Griffin'										+
	DIVMUTE	+	'50-150 \u2014 20 \u2014 60 \u2014 8 \u2014 8'	+ DIVCLOSE +
	DIVWARN +	'72032 -106752 24112'				+ DIVCLOSE
;

// =============================================================
var S10LAT   = 16.1;
var S10LON   = 83.2;
var S10C     = 'purple';
var SPAWN_10 =
	'Basilisk'										+ BR +
	'Ravager'										+ BR +
	'Seeker'										+
	DIVMUTE	+	'50-150 \u2014 36 \u2014 60 \u2014 40 \u2014 40'	+ DIVCLOSE +
	DIVWARN +	'266170 -270494 -7916'				+ DIVCLOSE
;

// =============================================================
var S11LAT   = 54.7;
var S11LON   = 81.4;
var S11C     = 'purple';
var SPAWN_11 =
	'Karkinos'										+
	DIVMUTE	+	'50-150 \u2014 36 \u2014 60 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'252027 38293 -11822'				+ DIVCLOSE
;

// =============================================================
var S12LAT   = 56.7;
var S12LON   = 47.5;
var S12C     = 'purple';
var SPAWN_12 =
	'Bulbdog'										+ BR +
	'Featherlight'									+ BR +
	'Glowtail'										+ BR +
	'Ravager'										+ BR +
	'Roll Rat'										+ BR +
	'Seeker'										+ BR +
	'Shinehorn'										+
	DIVMUTE	+	'50-150 \u2014 36 \u2014 60 \u2014 50 \u2014 100'	+ DIVCLOSE +
	DIVWARN +	'-19023 53745 15021'				+ DIVCLOSE
;

// =============================================================
var S13LAT   = 83.1;
var S13LON   = 24.7;
var S13C     = 'red';
var SPAWN_13 =
	'Jerboa'										+ BR +
	'Jug Bug (Oil)'									+ BR +
	'Jug Bug (Water)'								+ BR +
	'Lymantria'										+ BR +
	'Mantis'										+ BR +
	'Morellatops'									+ BR +
	'Thorny Dragon'									+ BR +
	'Vulture'										+
	DIVMUTE	+	'50-150 \u2014 36 \u2014 60 \u2014 50 \u2014 100'	+ DIVCLOSE +
	DIVWARN +	'-202227 265126 -4276'				+ DIVCLOSE
;

// =============================================================
var S15LAT   = 58.1;
var S15LON   = 12.6;
var S15C     = 'darkpurple';
var SPAWN_15 =
	'Aberrant Anglerfish'							+ BR +
	'Aberrant Cnidaria'								+ BR +
	'Aberrant Electrophorus'						+ BR +
	'Aberrant Manta'								+ BR +
	'Aberrant Piranha'								+ BR +
	'Lamprey'										+
	DIVPRIM	+	'Caverns of Lost Faith'				+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 8 \u2014 60 \u2014 50 \u2014 100'	+ DIVCLOSE +
	DIVWARN +	'-298537 65677 -39089'				+ DIVCLOSE
;

// =============================================================
var S21LAT   = 16.1;
var S21LON   = 80.2;
var S21C     = 'purple';
var SPAWN_21 =
	'Alpha Basilisk'								+
	DIVMUTE	+	'1-5 \u2014 15 \u2014 60 \u2014 2 \u2014 2'		+ DIVCLOSE +
	DIVWARN +	'266170 -270494 -7916'				+ DIVCLOSE
;

// =============================================================
var S24LAT   = 45.7;
var S24LON   = 73.3;
var S24C     = 'blue';
var SPAWN_24 =
	'Spino'											+
	DIVMUTE	+	'50-150 \u2014 10 \u2014 60 \u2014 2 \u2014 2'	+ DIVCLOSE +
	DIVWARN +	'187243 -33910 -10558'				+ DIVCLOSE
;

// =============================================================
var S27LAT   = 54.7;
var S27LON   = 85.4;
var S27C     = 'purple';
var SPAWN_27 =
	'Glowbug'										+
	DIVMUTE	+	'1-150 \u2014 36 \u2014 60 \u2014 40 \u2014 40'	+ DIVCLOSE +
	DIVWARN +	'252027 38293 -11822'				+ DIVCLOSE
;

// =============================================================
var S28LAT   = 10.9;
var S28LON   = 21.8;
var S28C     = 'purple';
var SPAWN_28 =
	'Nameless'										+
	DIVPRIM	+	'Underwater Resource Cave'			+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 3 \u2014 60 \u2014 2 \u2014 2'		+ DIVCLOSE +
	DIVWARN +	'-225610 -312409 -40113'			+ DIVCLOSE
;

// =============================================================
var S29LAT   = 33.8;
var S29LON   = 78.9;
var S29C     = 'red';
var SPAWN_29 =
	'Wyvern, Poison'								+
	DIVMUTE	+	'50-190 \u2014 20 \u2014 60 \u2014 3 \u2014 3'	+ DIVCLOSE	+
	DIVSUCC	+	'1-1 \u2014 20 \u2014 60'							+ DIVCLOSE 	+
	DIVWARN +	'231541 -129447 25210'				+ DIVCLOSE
;

// =============================================================
var S30LAT   = 71.1;
var S30LON   = 86.4;
var S30C     = 'green';
var SPAWN_30 =
	'Aberrant Araneo'								+
	DIVMUTE	+	'50-150 \u2014 6 \u2014 60 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'291532 169224 -14010'				+ DIVCLOSE
;

// =============================================================
var S32LAT   = 16.2;
var S32LON   = 11.0;
var S32C     = 'purple';
var SPAWN_32 =
	'Nameless'										+
	DIVPRIM	+	'Underwater Resource Cave'			+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 1 \u2014 60 \u2014 2 \u2014 2'		+ DIVCLOSE +
	DIVWARN +	'-311733 -270109 -35674'			+ DIVCLOSE
;

// =============================================================
var S33LAT   = 10.7;
var S33LON   = 40.4;
var S33C     = 'purple';
var SPAWN_33 =
	'Nameless'										+
	DIVPRIM	+	'Underwater Resource Cave'			+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 1 \u2014 60 \u2014 2 \u2014 2'		+ DIVCLOSE +
	DIVWARN +	'-76356 -314102 -40349'				+ DIVCLOSE
;

// =============================================================
var S36LAT   = 67.4;
var S36LON   = 57.2;
var S36C     = 'green';
var SPAWN_36 =
	'Aberrant Pulmonoscorpius'						+ BR +
	'Aberrant Raptor'								+
	DIVPRIM	+	'Upper South Cave'					+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 3 \u2014 60 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'58143 139416 -13154'				+ DIVCLOSE
;

// =============================================================
var S37LAT   = 33.8;
var S37LON   = 76.9;
var S37C     = 'green';
var SPAWN_37 =
	'Aberrant Arthropluera'							+
	DIVMUTE	+	'50-150 \u2014 3 \u2014 10 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'231541 -129447 25210'				+ DIVCLOSE
;

// =============================================================
var S38LAT   = 54.7;
var S38LON   = 83.4;
var S38C     = 'purple';
var SPAWN_38 =
	'Alpha Karkinos'								+
	DIVMUTE	+	'1-5 \u2014 36 \u2014 60 \u2014 2 \u2014 2'		+ DIVCLOSE +
	DIVWARN +	'252027 38293 -11822'				+ DIVCLOSE
;

// =============================================================
var S39LAT   = 36.6;
var S39LON   = 57.0;
var S39C     = 'blue';
var SPAWN_39 =
	'Onyc'											+
	DIVMUTE	+	'50-150 \u2014 6 \u2014 10 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'72032 -106752 24112'				+ DIVCLOSE
;

// =============================================================
var S40LAT   = 61.0;
var S40LON   = 21.3;
var S40C     = 'purple';
var SPAWN_40 =
	'Rock Drake'									+
	DIVPRIM	+	'Caverns of Lost Faith'				+ DIVCLOSE +
	DIVMUTE	+	'100-190 \u2014 4 \u2014 60 \u2014 6 \u2014 6'	+ DIVCLOSE +
	DIVSUCC	+	'1-1 \u2014 8 \u2014 60'							+ DIVCLOSE +
	DIVWARN +	'-228972 88501 -25137'				+ DIVCLOSE
;

// =============================================================
var S41LAT   = 61.2;
var S41LON   = 22.7;
var S41C     = 'green';
var SPAWN_41 =
	'Aberrant Sarco'								+
	DIVPRIM	+	'Caverns of Lost Faith'				+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 4 \u2014 60 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'-217716 90019 -26896'				+ DIVCLOSE
;

// =============================================================
var S42LAT   = 59.0;
var S42LON   = 20.7;
var S42C     = 'green';
var SPAWN_42 =
	'Aberrant Megalosaurus'							+
	DIVPRIM	+	'Caverns of Lost Faith'				+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 4 \u2014 60 \u2014 6 \u2014 6'		+ DIVCLOSE +
	DIVWARN +	'-233597 72250 -26856'				+ DIVCLOSE
;

// =============================================================
var S43LAT   = 60.5;
var S43LON   = 16.2;
var S43C     = 'green';
var SPAWN_43 =
	'Aberrant Megalania'							+
	DIVPRIM	+	'Caverns of Lost Faith'				+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 4 \u2014 60 \u2014 6 \u2014 6'		+ DIVCLOSE +
	DIVWARN +	'-270292 83512 -26954'				+ DIVCLOSE
;

// =============================================================
var S44LAT   = 61.8;
var S44LON   = 16.1;
var S44C     = 'green';
var SPAWN_44 =
	'Aberrant Araneo'							+
	DIVPRIM	+	'Caverns of Lost Faith'				+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 1 \u2014 60 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'-271258 94613 -26749'				+ DIVCLOSE
;

// =============================================================
var S45LAT   = 59.9;
var S45LON   = 21.4;
var S45C     = 'green';
var SPAWN_45 =
	'Aberrant Titanboa'								+
	DIVPRIM	+	'Caverns of Lost Faith'				+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 2 \u2014 60 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'-228425 79287 -23982'				+ DIVCLOSE
;

// =============================================================
var S46LAT   = 61.3;
var S46LON   = 20.3;
var S46C     = 'green';
var SPAWN_46 =
	'Aberrant Arthropluera'							+
	DIVPRIM	+	'Caverns of Lost Faith'				+ DIVCLOSE +
	DIVMUTE	+	'50-150 \u2014 2 \u2014 10 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'-229418 90563 -25226'				+ DIVCLOSE
;

// =============================================================
var S47LAT   = 20.3;
var S47LON   = 53.9;
var S47C     = 'green';
var SPAWN_47 =
	'Aberrant Arthropluera'							+
	DIVMUTE	+	'50-150 \u2014 1 \u2014 10 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'24104 -237458 32897'				+ DIVCLOSE
;

// =============================================================
var S48LAT   = 20.3;
var S48LON   = 51.9;
var S48C     = 'red';
var SPAWN_48 =
	'Wyvern, Lightning'								+
	DIVMUTE	+	'50-190 \u2014 20 \u2014 60 \u2014 3 \u2014 3'	+ DIVCLOSE +
	DIVSUCC	+	'1-1 \u2014 20 \u2014 60'							+ DIVCLOSE +
	DIVWARN +	'24104 -237458 32897'				+ DIVCLOSE
;

// =============================================================
var S49LAT   = 24.2;
var S49LON   = 28.2;
var S49C     = 'green';
var SPAWN_49 =
	'Aberrant Arthropluera'							+
	DIVMUTE	+	'50-150 \u2014 1 \u2014 10 \u2014 20 \u2014 20'	+ DIVCLOSE +
	DIVWARN +	'-174398 -205869 30562'				+ DIVCLOSE
;

// =============================================================
var S50LAT   = 24.2;
var S50LON   = 30.2;
var S50C     = 'red';
var SPAWN_50 =
	'Alpha Wyvern, Fire'							+ BR +
	'Wyvern, Fire'									+
	DIVMUTE	+	'50-190 \u2014 20 \u2014 60 \u2014 3 \u2014 3'	+ DIVCLOSE +
	DIVSUCC	+	'1-1 \u2014 20 \u2014 60'							+ DIVCLOSE +
	DIVWARN +	'-174398 -205869 30562'				+ DIVCLOSE
;



// PLACEMENT ON MAP
// ===================================================
var mark = [
	[S01LAT, S01LON, '',		S01C,		SPAWN_01],
	[S00LAT, S00LON, '',		S00C,		SPAWN_00],
	[S02LAT, S02LON, '',		S02C,		SPAWN_02],
	[S03LAT, S03LON, '',		S03C,		SPAWN_03],
	[S06LAT, S06LON, '',		S06C,		SPAWN_06],
	[S07LAT, S07LON, '',		S07C,		SPAWN_07],
	[S09LAT, S09LON, '',		S09C,		SPAWN_09],
	[S10LAT, S10LON, '',		S10C,		SPAWN_10],
	[S11LAT, S11LON, '',		S11C,		SPAWN_11],
	[S12LAT, S12LON, '',		S12C,		SPAWN_12],
	[S13LAT, S13LON, '',		S13C,		SPAWN_13],
	[S15LAT, S15LON, '',		S15C,		SPAWN_15],
	[S21LAT, S21LON, '',		S21C,		SPAWN_21],
	[S24LAT, S24LON, '',		S24C,		SPAWN_24],
	[S27LAT, S27LON, '',		S27C,		SPAWN_27],
	[S28LAT, S28LON, '',		S28C,		SPAWN_28],
	[S29LAT, S29LON, '',		S29C,		SPAWN_29],
	[S30LAT, S30LON, '',		S30C,		SPAWN_30],
	[S32LAT, S32LON, '',		S32C,		SPAWN_32],
	[S33LAT, S33LON, '',		S33C,		SPAWN_33],
	[S36LAT, S36LON, '',		S36C,		SPAWN_36],
	[S37LAT, S37LON, '',		S37C,		SPAWN_37],
	[S38LAT, S38LON, '',		S38C,		SPAWN_38],
	[S39LAT, S39LON, '',		S39C,		SPAWN_39],
	[S40LAT, S40LON, '',		S40C,		SPAWN_40],
	[S41LAT, S41LON, '',		S41C,		SPAWN_41],
	[S42LAT, S42LON, '',		S42C,		SPAWN_42],
	[S43LAT, S43LON, '',		S43C,		SPAWN_43],
	[S44LAT, S44LON, '',		S44C,		SPAWN_44],
	[S45LAT, S45LON, '',		S45C,		SPAWN_45],
	[S46LAT, S46LON, '',		S46C,		SPAWN_46],
	[S47LAT, S47LON, '',		S47C,		SPAWN_47],
	[S48LAT, S48LON, '',		S48C,		SPAWN_48],
	[S49LAT, S49LON, '',		S49C,		SPAWN_49],
	[S50LAT, S50LON, '',		S50C,		SPAWN_50],
	[90.0, 90.0, 'info',		'black',	INFOHELP],
];


// =================================================================== //
// DEFINE THE MAP
var map = L.map('ark-spawn-map', {
	crs: L.CRS.Simple,
	zoomControl: true,
	minZoom: 2,
	maxZoom: 5,
	closePopupOnClick: false,
	doubleClickZoom: false,
	fadeAnimation: false,
	dragging: true
});


// DEFINE THE BACKGROUND OF THE MAP
var bounds = [[0,0], [100,100]];
var image = L.imageOverlay(mapfile, bounds).addTo(map);


// PLACE STANDARD PINS
var fLen = mark.length;
for (var i = 0; i < fLen; i++) {
	L.marker([100-mark[i][0], mark[i][1]], {
		icon: L.AwesomeMarkers.icon({icon: mark[i][2], prefix: 'fa', markerColor: mark[i][3]})
	}).addTo(map).bindPopup(
		mark[i][4] + '<div class="small text-info">' + mark[i][0].toFixed(1) + ' \u2014 ' + mark[i][1].toFixed(1) + '</div>'
	);
}


// SET INITIAL MAP VIEW
map.setView([50,50], 3);
