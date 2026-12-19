// Source-pixel landmarks. Draw facial layers inside the figure's silhouette.
(function(root){
  "use strict";
  // left eye, right eye, mouth centre, smile width, original mouth height, skin
  // Original costume sheets use a shared skin sample per actor.
  const skin=["#ffb997","#f8cdc7","#df8d5b","#fad0ae","#e9a679","#f5c0b4","#f7bd90","#f5b39b","#f1ad92","#c37c55","#ffccb4","#f7cbbc","#ffc49c","#d98c62","#efd1b9","#b57250","#f3ab79","#ec9b77"];
  // Costume marks are relative to the face reference window. Final optional
  // flag preserves the painted eyelids for poses with eyes shut or winking.
  const poses={
    breeze:[
      [100,95,151,73,143,122,29,21],
      [96,105,150,84,137,129,28,0],
      [73,106,123,85,113,130,34,15],
      [87,81,141,58,126,102,28,0],
      [82,107,132,80,121,130,32,12],
      [78,130,135,107,119,157,28,0],
      [55,96,110,76,99,124,41,29],
      [86,115,140,93,124,144,28,0],
      [66,93,105,70,97,115,29,9],
      [91,99,138,78,125,124,25,5],
      [66,114,105,91,99,135,24,0,1],
      [91,104,140,82,131,130,25,0],
      [85,107,142,88,123,133,26,0],
      [71,75,112,64,105,103,31,6],
      [74,82,117,69,108,111,29,0],
      [87,75,126,64,117,100,38,7]
    ],
    prestige:[
      [103,102,155,78,146,129,30,20],
      [96,105,150,84,137,129,28,0],
      [73,106,123,85,113,130,34,15],
      [87,81,141,58,126,102,28,0],
      [88,111,138,83,130,130,30,7],
      [78,130,135,107,119,157,28,0],
      [66,93,121,73,109,121,41,27],
      [80,110,124,89,108,139,26,0],
      [66,93,105,70,97,115,29,9],
      [91,99,138,78,125,124,25,5],
      [75,106,126,84,115,130,27,15],
      [97,100,147,80,135,128,23,0],
      [85,107,142,88,123,133,26,0],
      [71,75,112,64,105,103,31,6],
      [74,82,117,69,108,111,29,0],
      [87,75,126,64,117,100,38,7]
    ],
    maid:[
      [133,119,178,99,170,142,26,21],
      [109,125,155,109,140,145,19,0],
      [118,113,162,90,155,131,33,14],
      [111,127,158,108,148,149,23,0],
      [115,116,163,97,150,137,30,5],
      [115,124,162,105,149,145,22,0],
      [84,117,137,97,122,142,31,22,1],
      [105,126,150,114,131,150,19,0],
      [110,116,153,97,142,137,27,7],
      [115,120,160,105,146,144,23,4],
      [96,114,139,98,128,137,21,0],
      [123,127,170,110,157,152,22,0],
      [127,127,175,108,161,146,20,0],
      [117,90,155,76,152,114,30,5],
      [62,153,112,140,101,182,32,0,1],
      [79,85,118,71,110,109,37,5]
    ],
    bunny:[
      [146,128,191,108,185,150,26,20],
      [113,128,161,111,146,147,22,0,1],
      [119,121,160,100,154,138,34,14],
      [111,127,158,108,148,149,23,0],
      [126,116,173,96,163,136,30,5],
      [110,131,155,111,142,150,22,0],
      [92,120,140,101,128,144,30,24],
      [115,126,156,114,140,150,19,0],
      [110,116,153,97,142,137,27,7],
      [108,122,149,103,139,142,22,5],
      [123,122,164,105,155,144,22,0],
      [125,128,171,112,159,153,21,0],
      [127,127,175,108,161,146,20,0],
      [125,118,159,102,157,140,33,6],
      [103,127,147,108,136,153,33,4],
      [103,120,141,104,136,142,36,6,1]
    ],
    lounge:[
      [135,108,184,86,176,132,27,22],
      [109,124,155,108,140,145,20,0],
      [106,111,149,90,142,131,34,13],
      [126,126,171,108,164,149,23,0],
      [107,102,154,82,141,121,29,5],
      [114,107,163,87,149,126,23,0,1],
      [94,104,141,83,131,126,30,23],
      [106,132,150,118,134,154,20,0],
      [110,116,153,97,142,137,27,7],
      [113,99,153,84,144,120,20,0],
      [101,109,146,90,136,133,24,0],
      [121,113,166,96,156,140,23,0],
      [134,138,185,117,173,161,24,0],
      [112,129,132,113,134,145,24,5],
      [64,113,111,88,107,137,37,4],
      [25,106,63,86,62,125,39,8]
    ],
    lace:[
      [135,108,184,86,176,132,27,22],
      [109,124,155,108,140,145,20,0],
      [111,99,151,79,146,117,33,13],
      [118,117,166,101,154,142,24,0],
      [107,102,154,82,141,121,29,0],
      [113,106,160,85,147,126,23,0],
      [94,104,141,83,131,126,30,23],
      [105,126,149,113,134,150,19,0],
      [110,116,153,97,142,137,27,7],
      [113,99,153,84,144,120,20,0],
      [101,109,146,90,136,133,24,0],
      [121,113,166,96,156,140,23,0],
      [127,114,177,94,162,136,23,0],
      [113,97,150,81,149,121,34,6],
      [65,134,114,107,110,160,35,0],
      [73,86,112,70,107,108,38,7]
    ],
    dance:[
      [117,116,168,93,160,140,30,24],
      [109,124,155,108,140,145,20,0],
      [119,104,158,81,155,120,33,13],
      [116,119,164,98,153,142,26,0],
      [102,98,149,77,137,117,31,4],
      [113,106,160,85,147,126,23,0],
      [95,107,142,86,132,129,31,23],
      [105,126,149,113,134,150,19,0],
      [110,116,153,97,142,137,27,7],
      [112,120,152,102,142,141,23,5],
      [104,106,148,87,139,131,23,0],
      [119,128,165,111,156,153,22,0],
      [127,114,177,94,162,136,23,0],
      [109,89,149,76,142,115,34,5],
      [71,124,108,108,102,144,26,3,1],
      [74,82,113,67,109,104,36,4,1]
    ]
  };
  // Native transparent sprites from the Lantern Festival atlas.
  const lantern={
    "tina-breeze.webp":[264,208,345,176,326,246,43,32,"#f1af84"],
    "marlene-breeze.webp":[285,176,364,155,335,223,38,0,"#f2ad89"],
    "shion-breeze.webp":[227,221,305,185,283,267,42,20,"#f4b998"],
    "kohaku-breeze.webp":[350,173,430,204,388,250,47,0,"#bb713f"],
    "tina-gala.webp":[270,208,346,176,326,242,36,0,"#f4b892",1],
    "marlene-gala.webp":[283,191,361,168,336,236,38,0,"#f4b18d"],
    "tina-festival.webp":[264,208,345,176,326,246,43,32,"#f1af84"],
    "marlene-festival.webp":[285,176,364,155,335,223,38,0,"#f2ad89"],
    "shion-festival.webp":[244,198,311,166,293,238,35,0,"#f1b994"],
    "kohaku-festival.webp":[347,157,420,189,377,235,58,33,"#c47546"]
  };
  // Source pixels, sternum fit, optional left/right strand lengths.
  const atelier={
    "mio-voyage.webp":[[614,305,718,280,686,374,57,35,"#ffb997"],[-0.08,3.7,1.68,-4,0.14],[3.6,1.61]],
    "luna-voyage.webp":[[606,298,682,295,644,373,39,0,"#f8cdc7"],[0.28,4.31,1.85,6,0.25],[5.8,2.01]],
    "rhea-voyage.webp":[[546,263,642,233,610,318,69,22,"#df8d5b"],[0.33,3.45,1.68,-7,0.13],[4.2,5.42]],
    "iris-voyage.webp":[[509,293,615,289,566,364,61,0,"#fad0ae"],[0.07,3.9,1.84,0,0],[5.5,5.3]],
    "faye-voyage.webp":[[477,289,567,249,555,339,65,0,"#e9a679"],[0.52,3.52,1.65,7,0.11],[2.03,2.46]],
    "selene-voyage.webp":[[495,380,587,344,558,430,50,0,"#f5c0b4"],[0.52,3.57,1.72,-5,0.12],[4.73,5.07]],
    "nora-voyage.webp":[[443,277,562,240,530,351,94,56,"#f7bd90"],[0.27,3.39,1.59,7,0.09],[4.52,2.63]],
    "rin-voyage.webp":[[362,307,460,288,416,376,47,0,"#f5b39b"],[-0.44,4.13,1.47,-8,-0.23],[2.3,5.9]],
    "vera-voyage.webp":[[500,240,596,197,566,300,72,0,"#f1ad92"],[-0.26,3.76,1.71,-8,-0.21],[3.43,3.12]],
    "astra-voyage.webp":[[510,257,612,228,573,325,57,0,"#c37c55"],[-0.51,3.51,1.48,-6,-0.27],[1.63,1.48]],
    "hana-voyage.webp":[[604,259,704,224,675,321,49,0,"#ffccb4"],[-0.41,3.81,1.36,-7,-0.19],[5.87,3.65]],
    "yuki-voyage.webp":[[522,296,613,260,605,355,44,0,"#f7cbbc"],[-0.06,3.8,1.46,2,0.12],[5.85,5.21]],
    "claire-voyage.webp":[[418,338,548,297,512,402,85,35,"#ffc49c"],[0.14,3.44,0,6,0],[2.6,5.6]],
    "kael-voyage.webp":[[463,235,553,208,533,299,75,11,"#d98c62"],[-0.18,3.38,0,-3,0],[1.42,1.56]],
    "lucien-voyage.webp":[[469,206,561,185,536,273,66,0,"#efd1b9"],[-0.21,3.47,0,-1,0],[1.89,4.44]],
    "rajin-voyage.webp":[[449,226,541,201,517,289,95,15,"#b57250"],[0.16,3.62,0,-3,0],[1.49,1.24]],
    "tina-voyage.webp":[[468,326,590,289,550,393,82,39,"#f3ab79"],[0.44,3.42,0,4,0],[2.17,1.89]],
    "marlene-voyage.webp":[[562,252,673,227,627,323,64,0,"#ec9b77"],[0.25,3.38,1.53,6,0.19],[3.23,1.61]],
    "shion-voyage.webp":[[438,303,537,258,501,364,46,0,"#f4b998"],[0.08,3.53,1.49,-4,-0.09],[2.15,1.96]],
    "kohaku-voyage.webp":[[579,269,690,313,626,381,90,46,"#bd6d3d"],[-0.51,3.35,1.41,5,0.19],[4.8,1.9]],
    "pip-voyage.webp":[[434,275,526,241,466,328,25,0,"#fac69a"],[0.72,3.7,0,6,0],[5.67,5.9]],
    "brinna-voyage.webp":[[320,226,398,215,368,274,48,0,"#ffccb3"],[0.63,3.58,0,1,0],[2.65,4]],
    "brinna-breeze.webp":[[487,189,559,187,525,239,46,5,"#ffcfb6"],[0.03,3.4,0,0,0],[5.3,3.8]],
    "brinna-dive.webp":[[507,194,576,184,549,239,41,0,"#ffcfb6"],[0.02,3.23,0,2,0],[5.77,4.42]],
    "brinna-smith.webp":[[489,277,564,259,526,327,30,0,"#ffceb5"],[-0.48,3.66,0,3,0],[5.1,3.82]],
    "brinna-rabbit.webp":[[257,275,324,271,292,334,39,24,"#ffccb5"],[1.11,3.24,0,-5,0],[2.25,3.58]],
    "brinna-sleep.webp":[[466,279,556,261,520,328,49,0,"#ffccb2"],[-0.05,3.7,0,1,0],[5.3,3.16]],
    "brinna-winter.webp":[[648,208,705,198,692,252,28,5,"#ffcfba"],[-0.31,3.6,0,2,0],[3.32,4.61]],
    "brinna-sand.webp":[[486,189,559,187,524,239,52,13,"#ffcfb6"],[0.03,3.25,0,0,0],[5.25,4.08]],
    "brinna-gala.webp":[[487,193,559,192,525,246,48,19,"#ffcfb6"],[0.03,3.14,0,0,0],[5.32,3.86]],
    "brinna-festival.webp":[[420,198,489,196,452,248,15,4,"#ffcfbd"],[0.45,3.53,0,-4,0],[2.8,4.58]],
    "brinna-silk.webp":[[576,233,632,217,614,271,35,0,"#ffd1ba"],[0.49,3.83,0,-8,0],[4.5,2.57]],
    "brinna-scarf.webp":[[486,189,559,187,524,239,0,0,"#ffcfb6"],[0.03,3.25,0,0,0],[5.25,4.08]],
    "mio-silk.webp":[[446,309,550,268,531,364,65,0,"#ffbb94"],[1.37,4.15,1.73,7,0.12,0.96],[5.5,1.75]],
    "luna-silk.webp":[[500,302,600,258,585,346,62,0,"#ffcdbf"],[1.85,3.9,1.81,-1,0.1,1.07],[5.7,2.4]],
    "rhea-silk.webp":[[468,355,585,311,558,416,74,0,"#f59469"],[0.71,3.48,1.41,-6,0.04,0.96],[4.6,4.2]],
    "iris-silk.webp":[[475,320,572,276,547,371,61,0,"#ffbd9a"],[1.35,4.01,2.07,5,0.09,1.15],[5.2,3.8]],
    "faye-silk.webp":[[445,254,537,213,514,304,58,0,"#ffc293"],[2.23,4.04,1.54,6,0.18,0.99],[2.17,1.69]],
    "selene-silk.webp":[[452,386,537,318,542,414,59,0,"#fed1b8"],[2.69,3.47,1.6,-14,0.15,0.94],[5.6,5.4]],
    "nora-silk.webp":[[418,259,521,214,500,312,74,0,"#ffc89d"],[1.9,4.04,1.69,6,0.19,1.02],[6.2,1.86]],
    "rin-silk.webp":[[418,319,507,279,480,370,53,0,"#ffc4a0"],[-2,4,1.09,1,-0.48,0.92],[2.25,5.6]],
    "vera-silk.webp":[[371,279,489,221,475,337,75,0,"#f9b390"],[1.22,3.83,1.62,-4,0.08,1.16],[4.5,2]],
    "astra-silk.webp":[[437,353,538,305,512,397,62,0,"#cf764d"],[1.53,3.45,1.64,9,0.12,1.05],[1.65,1.7]],
    "hana-silk.webp":[[439,278,532,227,519,332,57,0,"#ffc7ab"],[2.73,4.29,1.65,1,0.22,1.11],[4.6,2.7]],
    "yuki-silk.webp":[[450,268,542,220,529,319,57,0,"#ffcdc1"],[2.51,4.05,1.51,-2,0.12,0.95],[5.8,3.6]],
    "claire-silk.webp":[[417,304,529,269,492,356,66,0,"#ffbe9f"],[1.01,3.35,0,3,0.12],[2.7,3.5]],
    "kael-silk.webp":[[392,216,476,181,465,269,72,8,"#d8906d"],[-0.38,4.18,2.06,-3,0.1],[1.7,1.4]],
    "lucien-silk.webp":[[395,216,487,182,471,276,68,0,"#ffccad"],[0.49,4.1,2.12,3,0.04],[1.72,2.6]],
    "rajin-silk.webp":[[425,235,515,198,500,286,86,0,"#cb724c"],[0.54,4.17,2.09,2,0.05],[1.42,1.5]],
    "tina-silk.webp":[[453,319,564,271,535,365,55,0,"#ffba94"],[0.64,3.55,0,2,0.12],[1.65,1.6]],
    "marlene-silk.webp":[[416,303,509,257,479,360,54,0,"#eca076"],[0.44,3.34,0,9,0],[1.8,2.75]],
    "shion-silk.webp":[[370,308,456,249,444,355,56,0,"#ffbd99"],[-0.31,3.59,1.81,-6,-0.04,1.07],[1.9,2.6]],
    "kohaku-silk.webp":[[519,313,612,361,562,405,56,0,"#d67c4d"],[1.77,3.74,1.71,-5,0.15,0.99],[4.3,1.7]],
    "pip-silk.webp":[[435,299,552,255,502,344,30,0,"#ffd1b2"],[0.28,3.28,0,2,0.12],[4.99,5.26]],
    "vera-regatta.webp":[[440,246,533,205,506,297,69,0,"#fcc49a"],[1.32,4.25,1.84,1,0.09,1.09],[5.5,2.3]],
    "astra-regatta.webp":[[444,265,543,223,514,315,59,0,"#d4835b"],[0.9,3.81,1.91,3,0.1,1.08],[1.5,1.45]],
    "marlene-regatta.webp":[[481,287,580,253,547,344,56,0,"#f3a479"],[1.04,4.29,2.1,6,0.12,1.17],[5,2.7]],
    "shion-regatta.webp":[[443,249,529,207,500,298,45,0,"#ffc39c"],[1.1,4.23,1.95,1,0.12,1.14],[1.45,1.35]],
    "mio-gala.webp":[[227,152,291,132,272,179,32,7,"#fac69a"],[0.75,3.17,1.73,2,0.14],null],
    "luna-gala.webp":[[201,142,260,120,247,166,31,0,"#fac69a"],[0.53,3.55,1.73,0,0.1],null],
    "rhea-gala.webp":[[197,153,254,133,238,182,30,0,"#fac69a"],[0.32,3.51,1.73,-1,0.06],null],
    "iris-gala.webp":[[187,159,246,135,230,184,30,0,"#fac69a"],[0.69,3.26,1.73,2,0.12],null],
    "faye-gala.webp":[[198,147,249,122,239,173,31,0,"#fac69a"],[0.5,3.88,1.73,0,0.09],null],
    "selene-gala.webp":[[199,150,257,125,240,176,28,0,"#fac69a"],[0.67,3.44,1.73,1,0.12],null],
    "nora-gala.webp":[[189,129,246,106,231,157,36,14,"#fac69a"],[1.11,3.86,1.73,5,0.2],null],
    "rin-gala.webp":[[177,141,238,116,220,168,30,0,"#fac69a"],[0.82,3.43,1.73,3,0.15],null],
    "vera-gala.webp":[[172,149,224,123,211,180,34,0,"#fac69a"],[0.8,3.76,1.73,2,0.14],null],
    "astra-gala.webp":[[169,146,227,122,211,176,30,0,"#fac69a"],[0.73,3.52,1.73,2,0.13],null],
    "hana-gala.webp":[[172,154,234,136,215,185,30,0,"#fac69a"],[0.41,3.25,1.73,-1,0.07],null],
    "yuki-gala.webp":[[175,152,237,131,221,183,29,0,"#fac69a"],[0.71,3.26,1.73,2,0.13],null],
    "claire-gala.webp":[[167,152,227,130,210,175,34,9,"#fac69a"],[0.61,3.35,1.73,1,0.11],null],
    "kael-gala.webp":[[181,131,238,113,224,166,39,7,"#fac69a"],[0.35,3.89,2.12,-1,0.06],null],
    "lucien-gala.webp":[[170,125,230,109,215,163,36,0,"#fac69a"],[0.34,3.83,2.12,-1,0.06],null],
    "rajin-gala.webp":[[184,125,239,110,222,160,50,12,"#fac69a"],[0.32,4.1,2.12,-1,0.06],null],
    "mio-festival.webp":[[228,139,280,118,269,165,29,8,"#fac69a"],[0.59,4.03,1.73,1,0.11],null],
    "luna-festival.webp":[[191,128,245,110,235,155,29,0,"#fac69a"],[0.68,4.1,1.73,1,0.12],null],
    "rhea-festival.webp":[[186,141,246,123,228,168,29,8,"#fac69a"],[0.46,3.56,1.73,0,0.08],null],
    "iris-festival.webp":[[170,131,227,113,217,160,29,0,"#fac69a"],[0.48,3.89,1.73,0,0.09],null],
    "faye-festival.webp":[[191,133,241,110,233,157,29,0,"#fac69a"],[0.6,4.1,1.73,1,0.11],null],
    "selene-festival.webp":[[175,133,235,110,214,159,29,0,"#fac69a"],[0.5,3.63,1.73,0,0.09],null],
    "nora-festival.webp":[[183,120,238,99,228,151,34,18,"#fac69a"],[0.92,4.1,1.73,3,0.17],null],
    "rin-festival.webp":[[167,128,222,104,206,154,29,0,"#fac69a"],[0.28,3.98,1.73,-2,0.05],null],
    "vera-festival.webp":[[201,136,259,113,246,168,31,0,"#fac69a"],[0.67,3.69,1.73,1,0.12],null],
    "astra-festival.webp":[[180,128,238,108,222,160,26,0,"#fac69a"],[0.66,3.86,1.73,1,0.12],null],
    "hana-festival.webp":[[178,136,238,118,222,168,29,0,"#fac69a"],[0.58,3.64,1.73,1,0.1],null],
    "yuki-festival.webp":[[175,131,235,113,217,160,26,0,"#fac69a"],[0.48,3.72,1.73,0,0.09],null],
    "claire-festival.webp":[[173,133,235,112,217,164,31,10,"#fac69a"],[0.54,3.55,1.73,0,0.1],null],
    "kael-festival.webp":[[183,120,235,102,222,159,31,0,"#fac69a"],[0.39,4.1,2.12,-1,0.07],null],
    "lucien-festival.webp":[[175,120,230,104,212,157,34,0,"#fac69a"],[0.32,4.1,2.12,-1,0.06],null],
    "rajin-festival.webp":[[180,131,240,107,224,157,42,10,"#fac69a"],[0.38,3.65,2.12,-1,0.07],null],
    "tina-prestige.webp":[[207,154,259,131,246,182,30,0,"#fac69a"],[1.21,3.73,1.73,6,0.22],null],
    "marlene-prestige.webp":[[200,137,256,114,235,166,30,0,"#fac69a"],[0.8,3.79,1.73,2,0.14],null],
    "shion-prestige.webp":[[176,152,234,127,211,184,24,0,"#fac69a"],[1.03,3.41,1.73,4,0.19],null],
    "kohaku-prestige.webp":[[242,129,297,155,266,187,40,0,"#fac69a"],[-0.41,3.5,1.73,-7,-0.07],null],
    "tina-maid.webp":[[206,161,264,139,247,193,30,0,"#fac69a"],[0.91,3.3,1.73,3,0.16],null],
    "marlene-maid.webp":[[200,144,262,124,238,179,31,0,"#fac69a"],[0.78,3.39,1.73,2,0.14],null],
    "shion-maid.webp":[[187,164,239,141,224,197,22,0,"#fac69a"],[0.86,3.56,1.73,3,0.15],null],
    "kohaku-maid.webp":[[243,132,303,159,266,194,40,0,"#fac69a"],[-0.52,3.18,1.73,-8,-0.09],null],
    "tina-bunny.webp":[[212,199,264,178,246,225,29,0,"#fac69a"],[0.63,2.97,1.73,1,0.11],null],
    "marlene-bunny.webp":[[196,170,251,152,235,201,29,0,"#fac69a"],[0.68,3.35,1.73,1,0.12],null],
    "shion-bunny.webp":[[186,196,243,175,228,225,29,0,"#fac69a"],[0.72,2.82,1.73,2,0.13],null],
    "kohaku-bunny.webp":[[240,168,298,194,258,222,29,0,"#fac69a"],[-0.47,2.82,1.73,-8,-0.08],null],
    "tina-lounge.webp":[[207,146,261,125,243,172,29,0,"#fac69a"],[0.71,3.78,1.73,2,0.13],null],
    "marlene-lounge.webp":[[196,120,251,99,235,157,31,0,"#fac69a"],[0.83,4.1,1.73,3,0.15],null],
    "shion-lounge.webp":[[188,149,243,125,228,178,29,0,"#fac69a"],[0.71,3.63,1.73,2,0.13],null],
    "kohaku-lounge.webp":[[243,123,295,151,258,172,26,0,"#fac69a"],[-0.32,3.69,1.73,-7,-0.06],null],
    "tina-lace.webp":[[201,142,254,121,237,166,26,0,"#fac69a"],[1.39,3.92,1.73,7,0.25],null],
    "marlene-lace.webp":[[190,119,246,101,226,150,27,0,"#fac69a"],[1.07,4.1,1.73,5,0.19],null],
    "shion-lace.webp":[[183,141,236,117,218,172,23,0,"#fac69a"],[1.58,3.88,1.73,9,0.28],null],
    "kohaku-lace.webp":[[229,117,282,139,251,171,30,0,"#fac69a"],[0.25,3.95,1.73,-2,0.05],null],
    "tina-dance.webp":[[203,140,256,120,237,167,26,0,"#fac69a"],[1.57,3.97,1.73,9,0.28],null],
    "marlene-dance.webp":[[191,123,244,105,226,154,28,0,"#fac69a"],[1.22,4.1,1.73,6,0.22],null],
    "shion-dance.webp":[[187,140,240,118,221,174,23,0,"#fac69a"],[1.71,3.93,1.73,10,0.31],null],
    "kohaku-dance.webp":[[233,115,287,138,256,166,29,0,"#fac69a"],[0.25,3.89,1.73,-2,0.05],null],
    "tina-veil.webp":[[204,190,271,161,249,226,0,0,"#fac69a"],[1.38,3.22,1.73,7,0.25],null],
    "marlene-veil.webp":[[200,165,272,136,243,199,0,0,"#fac69a"],[0.98,3.35,1.73,4,0.18],null],
    "shion-veil.webp":[[203,192,271,165,243,231,0,0,"#fac69a"],[1.25,3.17,1.73,6,0.23],null],
    "kohaku-veil.webp":[[278,150,350,179,307,209,0,0,"#fac69a"],[0.16,3.17,1.73,-3,0.03],null],
    "shion-gala.webp":[[193,188,265,157,243,222,32,0,"#fac69a"],[1.22,3.04,1.73,6,0.22],null],
    "kohaku-gala.webp":[[271,150,343,182,309,213,32,0,"#fac69a"],[0.36,3.11,1.73,-1,0.06],null],
    "pip-rain.webp":[[154,151,204,128,186,174,29,0,"#fac69a"],[0.84,2.82,0,3,0.15],[4.85,4.62]],
    "pip-camp.webp":[[183,115,239,109,233,136,13,0,"#fac69a"],[0.46,3.15,0,0,0.08],[4.85,4.62]],
    "pip-bakery.webp":[[154,163,204,151,191,192,12,0,"#fac69a"],[0.86,2.82,0,3,0.15],[4.85,4.62]],
    "pip-hoodie.webp":[[149,154,200,136,187,180,18,0,"#fac69a"],[0.91,2.82,0,3,0.16],[4.85,4.62]],
    "pip-cloud.webp":[[150,149,205,126,190,170,31,0,"#fac69a",1],[0.96,2.82,0,4,0.17],[4.85,4.62]],
    "pip-stargazer.webp":[[182,124,233,117,226,150,12,0,"#fac69a"],[0.52,3.28,0,0,0.09],[4.85,4.62]],
    "pip-desert.webp":[[152,148,200,126,190,170,33,10,"#fac69a"],[0.74,2.88,0,2,0.13],[4.85,4.62]],
    "pip-stars.webp":[[146,140,196,115,179,160,27,0,"#fac69a"],[1.21,2.89,0,6,0.22],[4.85,4.62]],
    "pip-festival.webp":[[138,156,179,143,167,186,12,0,"#fac69a"],[0.74,3.25,0,2,0.13],[4.85,4.62]],
    "pip-scarf.webp":[[169,152,224,136,192,177,0,0,"#fac69a"],[0.91,2.82,0,3,0.16],[4.85,4.62]]};
  function landmarks(hero,file){
    if(atelier[file]){
      const [points,fit,hair]=atelier[file];
      return Object.assign([...points],{fit,hair});
    }
    if(lantern[file])return lantern[file];
    const tier=file.split("-").pop().split(".")[0];
    const veil=tier==="veil",pose=poses[veil?"dance":tier]?.[hero];
    if(!pose)return null;
    const [x,y,u,v,m,n,w,h,closed]=pose;
    const origin=tier==="prestige"||tier==="breeze"?700:135;
    return [x+origin,y,u+origin,v,m+origin,n,veil?0:w,h,skin[hero],!veil&&closed];
  }
  // The landmarks above are in the original painting. Articulate the lip
  // pixels along the face normal. Never cover the face with a skin swatch.
  function lipLayer(image,id,mark){
    const [x,y,u,v,m,n,w,h]=mark;
    if(!w)return null; // Face covering
    const angle=Math.atan2(v-y,u-x),cos=Math.cos(angle),sin=Math.sin(angle);
    const smile=h>0&&![8,9,14,17].includes(id)&&!(id===15&&h===4);
    const radius=Math.ceil(w*.85)+3,side=radius*2,S=3,N=side*S;
    const plate=document.createElement("canvas");
    plate.width=plate.height=N;
    const brush=plate.getContext("2d",{willReadFrequently:true});
    brush.setTransform(S*cos,-S*sin,S*sin,S*cos,N/2-S*(cos*m+sin*n),N/2+S*(sin*m-cos*n));
    brush.drawImage(image,0,0);
    const pixels=brush.getImageData(0,0,N,N).data;
    // Trace the original ink from corner to corner once. A light prior and
    // a smooth fit bridge gaps in fine, broken smile lines.
    const seams=new Float32Array(N);
    if(!smile){
      // Fit a parabola rather than following the jagged edges of each
      // pixel. The samples are symmetric, so the odd term is independent.
      const halfSpan=Math.floor(w*.46*S);
      let a=0,b=0,c=0,s2=0,s4=0;
      for(let j=-halfSpan;j<=halfSpan;j++){
        const t=j/halfSpan,col=j+N/2;
        const center=id===17?-2:id===8?-.5:0;
        let best=Infinity,ink=center;
        for(let row=N/2-5*S;row<=N/2+5*S;row++){
          const i=(row*N+col)*4,d=(row+.5-N/2)/S;
          const luma=.35*pixels[i]+.55*pixels[i+1]+.1*pixels[i+2];
          const score=luma+2*(d-center)**2;
          if(score<best){best=score;ink=d}
        }
        a+=ink;b+=ink*t;c+=ink*t*t;
        s2+=t*t;s4+=t**4;
      }
      const count=2*halfSpan+1,curve=(count*c-s2*a)/(count*s4-s2*s2);
      for(let col=0;col<N;col++){
        const t=(col-N/2)/halfSpan;
        seams[col]=(a-s2*curve)/count+b/s2*t+curve*t*t;
      }
    }
    const frames=new Map();
    function build(step){
      const level=step/12,frame=document.createElement("canvas");
      frame.width=frame.height=N;
      const g=frame.getContext("2d"),part=g.createImageData(N,N);
      for(let col=0;col<N;col++){
        const dx=(col+.5-N/2)/S,t=dx/(w*.5),edge=Math.abs(t);
        if(edge>=1.32)continue;
        const influence=Math.min(1,(1.32-edge)/.27);
        const gap=Math.max(0,1-(t/.9)**2)*w*((id===14||id===17) ? .22 : .30)*level;
        const seam=seams[col];
        const top=seam-gap*.24,bottom=seam+gap*.76;
        const stretch=1+influence*((h<=8?1.45:1)*level+.25*(1-level)-1);
        const half=h*.5+1;
        for(let row=0;row<N;row++){
          const i=(row*N+col)*4,dy=(row+.5-N/2)/S;
          let original=dy;
          if(smile){
            // Preserve the actual teeth, tongue and painted corners. Keep
            // extra space around the corners so they travel with the lips.
            const sign=dy<0?-1:1,r=Math.abs(dy),limit=half+Math.min(w*.27,10);
            if(r>=limit)continue;
            original=sign*(r<=half*stretch?r/stretch:
              half+(r-half*stretch)*(limit-half)/(limit-half*stretch));
          }else{
            if(!gap)continue;
            if(dy>top&&dy<bottom){
              const d=(dy-top)/gap;
              const tongue=Math.min(1,Math.max(0,(d-.56-.54*t*t)*10));
              const shade=Math.min(1,Math.min(d,1-d)*10);
              const tone=(id===8||id===17) ? .84 : 1;
              part.data[i]=(94+24*shade+101*tongue)*tone;
              part.data[i+1]=(34+6*shade+84*tongue)*tone;
              part.data[i+2]=(46+8*shade+68*tongue)*tone;
              // Feather the lip edge at source resolution, even on high DPI.
              part.data[i+3]=255*Math.min(1,(dy-top)*1.6,(bottom-dy)*1.6);
              continue;
            }
            const border=dy<=top?top:bottom;
            const range=w*(dy<=top ? .22 : .46);
            const weight=Math.max(0,1-Math.abs(dy-border)/range);
            // Tuck the single line just inside the opening so the dark
            // stroke cannot be copied to both the top and the bottom.
            const tuck=Math.min(gap*.62,(id===8||id===17) ? .55 : 1.35);
            original+=(seam-border+(dy<=top?-tuck:tuck))*weight;
          }
          const pos=Math.min(N-1,Math.max(0,original*S+N*.5-.5));
          const k=Math.floor(pos),a=(k*N+col)*4,b=Math.min(a+4*N,pixels.length-4),f=pos-k;
          for(let channel=0;channel<3;channel++)
            part.data[i+channel]=(1-f)*pixels[a+channel]+f*pixels[b+channel];
          part.data[i+3]=Math.min(1,Math.abs(original-dy)*3)*255;
        }
      }
      g.putImageData(part,0,0);
      return frame;
    }
    function draw(ctx,open){
      const step=Math.round(Math.min(1,Math.max(0,open))*12);
      if(smile?step===12&&h>8:step===0)return;
      if(!frames.has(step))frames.set(step,build(step));
      ctx.save();ctx.translate(m,n);ctx.rotate(angle);
      ctx.imageSmoothingQuality="high";
      ctx.globalCompositeOperation="source-atop";
      ctx.drawImage(frames.get(step),-radius,-radius,side,side);ctx.restore();
    }
    // An open, painted smile cannot become a frown by scaling it shut.
    // Sample the skin beside this particular mouth in face-local coordinates,
    // then animate a downturned contour on the same jaw plane as normal speech.
    let restPlate;
    function relaxed(){
      const sheet=document.createElement("canvas");
      sheet.width=sheet.height=N;
      const g=sheet.getContext("2d"),out=g.createImageData(N,N);
      const halfWidth=w*.58+1.5,halfHeight=Math.max(w*.22,h*.58+2,4.5);
      // Median sampling avoids dragging the nose, chin or outlines into the lip.
      const tones=[[],[],[]];
      for(let j=0;j<64;j++){
        const a=2*Math.PI*j/64;
        const col=Math.round(N/2+S*Math.cos(a)*halfWidth*1.05);
        const row=Math.round(N/2+S*Math.sin(a)*halfHeight*1.15);
        const offset=(row*N+col)*4;
        if(pixels[offset+3]>240)tones.forEach((t,i)=>t.push(pixels[offset+i]));
      }
      const skin=tones.map(t=>t.sort((a,b)=>a-b)[t.length>>1]);
      if(!skin[0])return sheet;
      for(let row=0;row<N;row++)for(let col=0;col<N;col++){
        const i=(row*N+col)*4;
        const a=Math.abs((col+.5-N/2)/S/halfWidth),b=Math.abs((row+.5-N/2)/S/halfHeight);
        const r=(a**3+b**3)**(1/3);
        if(r>=1.27)continue;
        for(let k=0;k<3;k++)out.data[i+k]=skin[k];
        out.data[i+3]=255*Math.min(1,(1.27-r)/.32);
      }
      g.putImageData(out,0,0);
      return sheet;
    }
    draw.injured=(ctx,open,fallen,impact)=>{
      restPlate??=relaxed();
      const unit=Math.hypot(u-x,v-y),span=Math.max(unit*.14,Math.min(w*.4,unit*.24));
      ctx.save();ctx.translate(m,n);ctx.rotate(angle);
      ctx.globalCompositeOperation="source-atop";
      ctx.drawImage(restPlate,-radius,-radius,side,side);
      const gap=unit*(Math.min(1,open)*.145+impact*.043);
      const arch=span*(fallen?.19:.17);
      ctx.lineCap="round";ctx.lineJoin="round";
      ctx.beginPath();ctx.moveTo(-span,arch*.58);
      ctx.quadraticCurveTo(-span*.12,-1.36*arch-gap*.56,span,arch*.53);
      if(gap>unit*.008){
        ctx.quadraticCurveTo(span*.03,-1.22*arch+1.42*gap,-span,arch*.58);
        ctx.fillStyle="#832f3c";ctx.fill();
      }
      ctx.lineWidth=unit*.026;ctx.strokeStyle="#6c3032";ctx.stroke();
      ctx.beginPath();ctx.moveTo(-span*.27,arch*.9+gap*.74);
      ctx.lineTo(span*.22,arch*.9+gap*.74);
      ctx.lineWidth=unit*.023;ctx.strokeStyle="rgba(255,222,196,.63)";ctx.stroke();
      ctx.restore();
    };
    // Narrow, tooth-bearing smiles also stretch above their resting height.
    draw.neutral=smile?(h<=8 ? .625 : 1):0;
    return draw;
  }
  // Lighter fabrics settle slightly later than structured coats.
  const drape={voyage:.58,breeze:.82,prestige:.76,maid:.71,bunny:.6,lounge:.91,lace:.86,dance:1,veil:1,gala:.57,festival:.67,silk:.9,regatta:.72};
  function create(canvas){
    const layer=document.createElement("canvas"),ctx=layer.getContext("2d"),output=canvas.getContext("2d");
    const motion=root.CQMotion.animation();
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let source,hero,rig,model,clip,lips,awake=false,blink=0,volume=0,timer,frame,mesh,pivot,meter,previous=0;
    let settling=false,cloth=.7,support=0;
    let expressionUntil=0,health="idle",hitAt=-Infinity;
    function condition(next){
      if(health===next)return;
      health=next;hitAt=-Infinity;
      paint();
    }
    function impactAt(now){
      const elapsed=now-hitAt;
      return reduced.matches?0:Math.max(0,Math.min(1,(2900-elapsed)/820));
    }
    function distress(impact){
      const [x,y,u,v]=rig,d=Math.hypot(u-x,v-y);
      const fell=health==="loss",low=health==="low";
      ctx.save();ctx.translate((x+u)/2,(y+v)/2);ctx.rotate(model.angle);ctx.scale(d,d);
      ctx.globalCompositeOperation="source-atop";
      const shade=ctx.createRadialGradient(0,-.14,0,0,-.14,1.21);
      shade.addColorStop(0,"#211936");shade.addColorStop(1,"#30245100");
      ctx.fillStyle=shade;ctx.globalAlpha=fell?.43:low?.26:.065+.085*impact;
      ctx.fillRect(-1.25,-1.25,2.5,2.5);
      ctx.restore();
      glisten({sorrow:(model.soft?1:.68)*(fell?.94:low?.86:.33+.6*impact),
        tearTravel:fell||low?1:.4+.35*impact});
    }
    function glisten(pose){
      // Small highlights stay attached to the lower eyelids even on tilt.
      const [x,y,u,v]=rig,d=Math.hypot(u-x,v-y);
      ctx.save();ctx.translate((x+u)/2,(y+v)/2);ctx.rotate(model.angle);ctx.scale(d,d);
      ctx.globalCompositeOperation="source-atop";
      for(const side of [-1,1]){
        const f=pose.sorrow*(side<0?.92:.76);
        ctx.save();ctx.translate(side*.694,.113);
        ctx.globalAlpha=f;
        ctx.beginPath();ctx.ellipse(0,0,.082,.034,-side*.18,0,Math.PI*2);
        ctx.fillStyle="#d7f6ff";ctx.fill();
        ctx.fillStyle="#fff";
        ctx.beginPath();ctx.arc(side*.073,.014,.024,0,Math.PI*2);ctx.fill();
        if(!model.veiled&&side===1){
          ctx.fillStyle="rgba(181,224,255,.72)";
          ctx.beginPath();ctx.ellipse(.057,.018+pose.tearTravel*.26,.034,.03+.031*f,0,0,Math.PI*2);ctx.fill();
          ctx.beginPath();ctx.arc(.048,.018+pose.tearTravel*.26,.014,0,Math.PI*2);ctx.fillStyle="white";ctx.fill();
        }
        ctx.restore();
      }
      ctx.restore();
    }
    function paint(){
      if(!awake||!source?.naturalWidth||!ctx||!output)return;
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(!w||!h)return;
      const px=Math.min(2,devicePixelRatio||1);
      if(canvas.width!==Math.round(w*px))canvas.width=Math.round(w*px);
      if(canvas.height!==Math.round(h*px))canvas.height=Math.round(h*px);
      if(layer.width!==canvas.width)layer.width=canvas.width;
      if(layer.height!==canvas.height)layer.height=canvas.height;
      const H=source.naturalHeight,wide=w>h*1.65;
      const cx=rig?(rig[0]+rig[2])/2:clip.center;
      const cy=rig?(rig[1]+rig[3])/2:H*.23;
      // Frame tall illustrations by eye spacing so raised arms do not shrink the face.
      const fullHeight=rig&&/-(silk|regatta)\.webp$/.test(source.dataset.file);
      const expedition=rig&&hero!==21&&model.tier==="voyage";
      const locksmith=hero===21&&rig;
      // Let the face move off center just enough to keep the working hand and prop in view.
      const reach=locksmith&&({winter:815,silk:1024})[model.tier];
      const framing=expedition?Math.max(800,model.source[2]*7.15):locksmith?Math.max(reach||690,model.source[2]*7.8):fullHeight?
        Math.hypot(rig[2]-rig[0],rig[3]-rig[1])*6.4:rig?.fit?source.naturalWidth:hero>15?580:400;
      // Leave room for the lower edge of the moving surface in the
      // tighter chat layout. Keep the same crop throughout a gesture.
      const tall=fullHeight&&model?.mobility;
      const limit=tall?h*.94/(cy+model.source[2]*(model.sy+.66*model.height)):Infinity;
      const cropHeight=expedition?Math.max(760,cy*3.04,model.source[2]*7.26):locksmith?Math.max(cy*3.35,model.source[2]*8.6):cy*2.85;
      const scale=rig?Math.max(h/H,Math.min(w/framing,h/cropHeight,limit)):h/H;
      const offset=tall?Math.max(-.115*w,Math.min(.115*w,model.sx*model.source[2]*scale*.44)):0;
      const focus=reach?source.naturalWidth-reach*.5:
        (expedition||locksmith)?cx+Math.max(-framing*.12,Math.min(framing*.12,source.naturalWidth*.5-cx)):cx;
      const x=w*(wide?.69:.5)-focus*scale-offset;
      const y=Math.min(0,Math.max(h-H*scale,h*.31-cy*scale));
      pivot={model,x:(x+cx*scale)*px,y:(y+cy*scale)*px,
        d:rig?Math.hypot(rig[2]-rig[0],rig[3]-rig[1])*scale*px:h*.12*px};
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.save();
      ctx.setTransform(canvas.width/w*scale,0,0,canvas.height/h*scale,x*canvas.width/w,y*canvas.height/h);
      ctx.clip(clip.path,"evenodd");
      ctx.drawImage(source,0,0);
      const now=performance.now();
      // Reduced motion keeps a single static facial pose, even on mute.
      const pose=rig&&(!reduced.matches||health!=="idle")?
        motion.pose(reduced.matches?0:now,hero,blink,volume,cloth,support,model,health,impactAt(now),reduced.matches):null;
      if(pose?.blush){
        const [a,b,c,e]=rig,r=Math.hypot(c-a,e-b);
        ctx.save();ctx.translate((a+c)/2,(b+e)/2);ctx.rotate(model.angle);ctx.scale(r,r*.48);
        ctx.globalCompositeOperation="source-atop";ctx.globalAlpha=.37*pose.blush;
        for(const s of [-.59,.59]){
          const pink=ctx.createRadialGradient(s,.59,0,s,.59,.37);
          pink.addColorStop(0,"#ff506b");pink.addColorStop(1,"#ff506b00");
          ctx.fillStyle=pink;ctx.fillRect(s-.38,.2,.76,.78);
        }
        ctx.restore();
      }
      if(rig&&health!=="idle"){
        const impact=impactAt(now);
        lips?.injured(ctx,meter?volume:0,health==="loss",impact);
        distress(impact);
      }else if(pose&&lips&&(meter||settling||pose.sorrow)){
        if(pose.sorrow)glisten(pose);
        const level=meter||settling?volume:lips.neutral;
        lips(ctx,level*(1-.87*(pose.sorrow||0)));
      }
      ctx.restore();
      present(now,true,pose);
    }
    function present(now,dirty,prepared){
      if(!pivot||!awake||!canvas.width||!canvas.height)return;
      let image=layer,pose=prepared;
      output.clearRect(0,0,canvas.width,canvas.height);
      if((prepared||!reduced.matches)&&rig&&canvas.isConnected){
        if(mesh===undefined){
          try{mesh=root.CQMotion.createMesh()}catch{mesh=null}
          canvas.dataset.motion=mesh?"motion3":"canvas2d";
        }
        pose??=motion.pose(now,hero,blink,volume,cloth,support,model,health,impactAt(now));
        if(mesh)image=mesh(layer,pivot,pose,dirty);
        if(image===layer&&pose.chest){
          mesh=root.CQMotion.software();
          canvas.dataset.motion="canvas2d";
          image=mesh(layer,pivot,pose,true);
        }
      }
      output.drawImage(image,0,0,canvas.width,canvas.height);
      if(pose?.lids){
        output.save();
        output.lineCap=output.lineJoin="round";
        output.strokeStyle="#392436";
        output.lineWidth=pivot.d*.034;
        for(const points of pose.lids){
          output.beginPath();
          points.forEach(([x,y],i)=>output[i?"lineTo":"moveTo"](x*canvas.width,y*canvas.height));
          output.stroke();
        }
        output.restore();
      }
    }
    let blinkStart=-Infinity;
    function tick(now){
      frame=0;
      if(!awake||!canvas.isConnected||document.hidden||reduced.matches)return;
      if(now-previous>=32){
        const ms=now-blinkStart;
        blink=ms<0||ms>214?0:Math.min(1,ms/72,(214-ms)/112);
        if(meter||settling){
          const target=meter?Math.min(1,Math.max(0,meter())):lips.neutral;
          volume+=(target-volume)*(meter ? .65 : .46);
          if(settling&&Math.abs(target-volume)<.04){settling=false;volume=0}
          paint();
        }else if(expressionUntil){
          if(now>=expressionUntil)expressionUntil=0;
          paint();
        }else present(now,false);
        previous=now;
      }
      frame=requestAnimationFrame(tick);
    }
    function run(){
      if(!frame&&awake&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(tick);
    }
    function schedule(){
      clearTimeout(timer);blinkStart=-Infinity;
      if(!rig||rig[9]||!awake||reduced.matches||document.hidden)return;
      const next=()=>{
        blinkStart=performance.now();
        timer=setTimeout(next,3350+Math.random()*3900);
      };
      timer=setTimeout(next,2700+Math.random()*3000);
    }
    function rest(){
      settling=!!(awake&&lips&&(meter||settling)&&!reduced.matches&&!document.hidden);
      meter=null;
      if(settling)run();
      else{volume=0;paint()}
    }
    function talk(level){
      if(!rig||!awake||reduced.matches)return;
      motion.speak();
      if(!rig[6])return;
      settling=false;meter=level;run();
    }
    function set(index,look,initial="idle"){
      health=initial;hitAt=-Infinity;
      const wardrobe=root.CQWardrobe,file=wardrobe.artwork(look);
      expressionUntil=0;awake=true;hero=wardrobe.idOf(look)??index;rig=landmarks(hero,file);
      blink=0;volume=0;meter=null;settling=false;motion.reset();schedule();run();
      if(source?.dataset.file===file){paint();return}
      pivot=null;lips=null;output.clearRect(0,0,canvas.width,canvas.height);
      const image=source=new Image(),base=wardrobe.leads[hero].file+"-voyage.webp";
      function load(name){
        const shape=root.CQClips[name];
        if(!shape){if(name!==base)load(base);return}
        const [left,right,path]=shape;
        clip={center:(left+right)/2,path:new Path2D(path)};
        if(name===base){rig=landmarks(hero,base);schedule()}
        model=rig&&root.CQPortraitRig.profile(hero,name,rig);
        image.dataset.file=name;
        cloth=drape[name.split("-").pop().split(".")[0]]??.7;
        support=(model?.mobility||0)*cloth;
        image.onload=()=>{
          if(source!==image)return;
          if(rig&&rig[6]){
            try{lips=lipLayer(image,hero,rig)}catch{lips=null}
          }
          paint();
        };
        image.onerror=()=>{
          if(source===image&&name!==base)load(base);
        };
        image.src=wardrobe.artUrl(name);
      }
      load(file);
    }
    new ResizeObserver(paint).observe(canvas);
    function reset(){
      blink=0;volume=0;settling=false;motion.reset();paint();schedule();run();
    }
    reduced.addEventListener("change",reset);
    document.addEventListener("visibilitychange",reset);
    return {set,condition,talk,rest,react(cue){
      if(awake&&!reduced.matches){
        if(cue==="hurt"||cue==="low"){
          hitAt=performance.now();expressionUntil=hitAt+2900;
        }else if(hero===20)expressionUntil=Math.max(expressionUntil,performance.now()+2500);
        motion.react(health==="loss"?"loss":cue);
        paint();
      }
    },hide(){
      awake=false;rest();clearTimeout(timer);cancelAnimationFrame(frame);frame=0;
    }};
  }
  root.CQPortraitStage=create;
})(window);
