// Source-pixel landmarks. Draw facial layers inside the figure's silhouette.
(function(root){
  "use strict";
  // left eye, right eye, mouth centre, smile width, original mouth height, skin
  // One per-outfit set of facial landmarks, torso framing and hair lengths.
  const atelier={
    "mio-veil.webp":[[497,303,611,252,584,363,0,0,"#ffb997"],[-0.25,3.28,1.48,-1,-0.04],[3.6,1.61]],
    "luna-veil.webp":[[536,312,653,279,614,378,0,0,"#f8cdc7"],[-0.5,3.27,1.42,-3,-0.09],[5.8,2.01]],
    "rhea-veil.webp":[[530,321,638,285,614,381,0,0,"#df8d5b"],[0.27,3.57,1.25,-6,0.04],[4.2,5.42]],
    "iris-veil.webp":[[536,306,656,297,614,393,0,0,"#fad0ae"],[-0.5,3.28,1.49,-1,-0.03],[5.5,5.3]],
    "faye-veil.webp":[[476,285,590,240,554,342,0,0,"#e9a679"],[-0.13,3.3,1.5,-1,-0.02],[2,1.8]],
    "selene-veil.webp":[[455,285,581,285,518,375,0,0,"#f5c0b4"],[-0.04,3.3,1.52,0,-0.01],[4.6,5]],
    "nora-veil.webp":[[476,297,587,258,560,360,0,0,"#f7bd90"],[-0.12,3.29,1.5,-1,-0.02],[3.6,1.8]],
    "rin-veil.webp":[[443,348,557,312,518,417,0,0,"#f5b39b"],[0.07,3.24,1.51,0,0.01],[2.5,4.6]],
    "vera-veil.webp":[[482,327,593,285,563,399,0,0,"#f1ad92"],[-0.16,3.26,1.5,-1,-0.03],[4.7,2]],
    "astra-veil.webp":[[485,306,611,273,572,378,0,0,"#c37c55"],[0.09,3.39,1.52,8,0.01],[2,1.9]],
    "hana-veil.webp":[[485,288,599,252,563,357,0,0,"#ffccb4"],[-0.19,3.3,1.49,-1,-0.03],[3.5,1.7]],
    "yuki-veil.webp":[[434,297,551,282,497,381,0,0,"#f7cbbc"],[0.12,3.3,1.51,0,-0.02],[5.1,4.7]],
    "claire-veil.webp":[[479,336,605,288,566,399,0,0,"#ffc49c"],[-0.16,3.24,0,-1,-0.03],[3.7,5]],
    "kael-veil.webp":[[458,270,560,234,545,339,0,0,"#d98c62"],[0.02,3.33,0,0,0],[1.5,1.5]],
    "lucien-veil.webp":[[419,303,524,282,491,387,0,0,"#efd1b9"],[0.27,3.27,0,0,-0.01],[2.6,1.5]],
    "rajin-veil.webp":[[461,264,566,249,527,345,0,0,"#b57250"],[-0.01,3.35,0,3,0.11],[1.5,1.4]],
    "mio-lounge.webp":[[512,348,635,348,575,441,63,36,"#ffb997"],[-0.36,3.28,0,0,0],[3.6,1.61]],
    "luna-lounge.webp":[[446,309,578,306,518,399,48,0,"#f8cdc7"],[0,3.26,0,0,0],[5.8,2.01]],
    "rhea-lounge.webp":[[452,297,557,258,530,360,54,18,"#df8d5b"],[0.05,3.3,0,0,0.01],[4.2,5.42]],
    "iris-lounge.webp":[[458,288,584,288,524,387,51,0,"#fad0ae"],[-0.05,3.33,0,0,0],[5.5,5.3]],
    "faye-lounge.webp":[[440,294,569,291,509,387,60,0,"#e9a679"],[0.04,3.28,0,0,0.01],[2,1.8]],
    "selene-lounge.webp":[[446,288,569,243,533,354,48,15,"#f5c0b4"],[0.03,3.29,0,0,0],[4.6,5]],
    "nora-lounge.webp":[[452,321,575,321,512,417,57,30,"#f7bd90"],[-0.01,3.32,0,0,0],[3.6,1.8]],
    "rin-lounge.webp":[[452,369,584,369,518,456,42,0,"#f5b39b"],[-0.03,3.2,0,0,-0.01],[2.5,4.6]],
    "mio-lace.webp":[[612,318,714,286,684,382,60,33,"#ffb997"],[0.38,4.01,1.18,5,0.05],[3.6,1.61]],
    "luna-lace.webp":[[503,321,629,282,593,384,42,12,"#f8cdc7"],[-0.3,3.25,1.46,-2,-0.05],[5.8,2.01]],
    "rhea-lace.webp":[[476,282,590,282,530,369,63,21,"#df8d5b"],[0.23,3.81,1.3,0,0.03],[4.2,5.42]],
    "iris-lace.webp":[[446,282,584,279,521,375,54,0,"#fad0ae"],[0.08,3.26,1.52,0,0.01],[5.5,5.3]],
    "faye-lace.webp":[[461,312,584,267,551,375,54,0,"#e9a679"],[0.55,3.16,1.51,1,0.07],[2,1.8]],
    "selene-lace.webp":[[497,279,611,261,575,357,45,9,"#f5c0b4"],[0.52,3.93,1.38,0,0.07],[4.6,5]],
    "nora-lace.webp":[[461,285,584,285,524,375,54,30,"#f7bd90"],[-0.06,3.3,1.52,0,-0.01],[3.6,1.8]],
    "rin-lace.webp":[[440,366,554,327,518,429,45,0,"#f5b39b"],[0.58,3.41,1.51,5,0.08],[2.5,4.6]],
    "vera-lounge.webp":[[458,306,569,267,539,372,48,12,"#f1ad92"],[-0.01,3.28,0,0,0],[4.7,2]],
    "astra-lounge.webp":[[476,294,590,294,533,387,54,0,"#c37c55"],[-0.13,3.33,0,0,0],[2,1.9]],
    "hana-lounge.webp":[[455,294,587,294,524,384,51,0,"#ffccb4"],[-0.05,3.28,0,0,-0.01],[3.5,1.7]],
    "yuki-lounge.webp":[[449,291,566,249,533,360,42,0,"#f7cbbc"],[0.03,3.29,0,0,0],[5.1,4.7]],
    "vera-lace.webp":[[464,294,584,294,524,390,51,15,"#f1ad92"],[-0.07,3.33,1.38,0,0],[4.7,2]],
    "astra-lace.webp":[[452,285,578,282,518,372,51,0,"#c37c55"],[-0.02,3.29,1.53,0,0],[2,1.9]],
    "hana-lace.webp":[[500,291,617,249,584,357,45,18,"#ffccb4"],[0.56,3.59,1.47,1,0.07],[3.5,1.7]],
    "yuki-lace.webp":[[470,300,596,300,533,390,54,12,"#f7cbbc"],[0,3.52,1.33,0,0],[5.1,4.7]],
    "claire-lounge.webp":[[470,366,590,366,533,456,45,0,"#ffc49c"],[-0.11,3.24,0,0,0],[3.7,5]],
    "kael-lounge.webp":[[458,270,575,264,521,366,72,9,"#d98c62"],[-0.03,3.32,0,0,-0.01],[1.5,1.5]],
    "lucien-lounge.webp":[[434,249,530,210,518,315,54,0,"#efd1b9"],[0.21,3.35,0,1,0.04],[2.6,1.5]],
    "rajin-lounge.webp":[[473,246,575,246,524,336,69,15,"#b57250"],[-0.08,3.39,0,0,0],[1.5,1.4]],
    "claire-lace.webp":[[431,303,566,303,503,396,51,0,"#ffc49c"],[0.3,3.32,0,0,0],[3.7,5]],
    "kael-lace.webp":[[425,273,524,228,515,333,66,12,"#d98c62"],[0.26,3.32,0,1,0.05],[1.5,1.5]],
    "lucien-lace.webp":[[473,249,578,249,524,348,66,0,"#efd1b9"],[-0.09,3.36,0,0,0],[2.6,1.5]],
    "rajin-lace.webp":[[461,276,581,270,524,372,78,15,"#b57250"],[-0.06,3.31,0,0,-0.01],[1.5,1.4]],
    "mio-dance.webp":[[497,303,611,252,584,363,63,45,"#ffb997"],[-0.25,3.28,1.48,-1,-0.04],[3.6,1.61]],
    "luna-dance.webp":[[536,312,653,279,614,378,42,18,"#f8cdc7"],[-0.5,3.27,1.42,-3,-0.09],[5.8,2.01]],
    "rhea-dance.webp":[[530,321,638,285,614,381,66,21,"#df8d5b"],[0.27,3.57,1.25,-6,0.04],[4.2,5.42]],
    "iris-dance.webp":[[536,306,656,297,614,393,51,0,"#fad0ae"],[-0.5,3.28,1.49,-1,-0.03],[5.5,5.3]],
    "faye-dance.webp":[[476,285,590,240,554,342,57,12,"#e9a679"],[-0.13,3.3,1.5,-1,-0.02],[2,1.8]],
    "selene-dance.webp":[[455,285,581,285,518,375,51,0,"#f5c0b4"],[-0.04,3.3,1.52,0,-0.01],[4.6,5]],
    "nora-dance.webp":[[476,297,587,258,560,360,60,48,"#f7bd90"],[-0.12,3.29,1.5,-1,-0.02],[3.6,1.8]],
    "rin-dance.webp":[[443,348,557,312,518,417,48,0,"#f5b39b"],[0.07,3.24,1.51,0,0.01],[2.5,4.6]],
    "vera-dance.webp":[[482,327,593,285,563,399,54,12,"#f1ad92"],[-0.16,3.26,1.5,-1,-0.03],[4.7,2]],
    "astra-dance.webp":[[485,309,611,276,572,378,60,3,"#c37c55"],[0.09,3.36,1.52,8,0.01],[2,1.9]],
    "hana-dance.webp":[[485,288,599,252,563,357,45,18,"#ffccb4"],[-0.19,3.3,1.49,-1,-0.03],[3.5,1.7]],
    "yuki-dance.webp":[[434,297,551,282,497,381,42,0,"#f7cbbc"],[0.12,3.3,1.51,0,-0.02],[5.1,4.7]],
    "claire-dance.webp":[[479,336,605,288,566,399,51,0,"#ffc49c"],[-0.16,3.24,0,-1,-0.03],[3.7,5]],
    "kael-dance.webp":[[458,270,560,234,545,339,69,18,"#d98c62"],[0.02,3.33,0,0,0],[1.5,1.5]],
    "lucien-dance.webp":[[419,303,524,282,491,387,57,0,"#efd1b9"],[0.27,3.27,0,0,-0.01],[2.6,1.5]],
    "rajin-dance.webp":[[461,264,566,249,527,345,69,12,"#b57250"],[-0.01,3.35,0,3,0.11],[1.5,1.4]],
    "mio-maid.webp":[[515,309,629,264,596,369,63,45,"#ffb997"],[-0.36,3.27,0,-2,-0.07],[3.6,1.61]],
    "luna-maid.webp":[[485,312,602,276,566,375,45,18,"#f8cdc7"],[-0.19,3.27,0,-1,-0.03],[5.8,2.01]],
    "rhea-maid.webp":[[473,318,587,267,563,378,72,27,"#df8d5b"],[-0.11,3.26,0,-1,-0.02],[4.2,5.42]],
    "iris-maid.webp":[[479,333,596,294,563,402,51,12,"#fad0ae"],[-0.15,3.25,0,-1,-0.03],[5.5,5.3]],
    "faye-maid.webp":[[476,324,599,279,557,387,60,18,"#e9a679"],[-0.14,3.25,0,-1,-0.03],[2,1.8]],
    "selene-maid.webp":[[446,330,569,288,536,399,48,9,"#f5c0b4"],[0.03,3.25,0,0,0],[4.6,5]],
    "nora-maid.webp":[[458,354,590,354,530,456,69,42,"#f7bd90"],[-0.07,3.21,0,0,0],[3.6,1.8]],
    "rin-maid.webp":[[431,351,551,321,506,423,42,0,"#f5b39b"],[0.13,3.23,0,1,0.02],[2.5,4.6]],
    "mio-bunny.webp":[[545,408,668,369,635,477,63,48,"#ffb997"],[0.33,3.28,1.42,1,0.04],[3.6,1.61]],
    "luna-bunny.webp":[[527,417,650,387,611,492,45,18,"#f8cdc7"],[0.1,3.3,1.47,1,0.01],[5.8,2.01]],
    "rhea-bunny.webp":[[464,381,587,378,530,474,81,21,"#df8d5b"],[0.11,3.52,1.51,0,0.01],[4.2,5.42]],
    "iris-bunny.webp":[[449,402,569,363,530,471,51,0,"#fad0ae"],[0.56,3.68,1.53,1,0.07],[5.5,5.3]],
    "faye-bunny.webp":[[476,408,602,360,572,468,60,18,"#e9a679"],[0.36,3.63,1.5,-3,0.05],[2,1.8]],
    "selene-bunny.webp":[[461,438,584,438,524,528,51,18,"#f5c0b4"],[-0.06,3.14,1.48,0,0],[4.6,5]],
    "nora-bunny.webp":[[449,420,569,381,536,486,63,42,"#f7bd90"],[0.78,3.75,1.53,-6,0.1],[3.6,1.8]],
    "rin-bunny.webp":[[434,444,548,414,509,510,51,0,"#f5b39b"],[-0.29,3.54,1.51,-2,-0.04],[2.5,4.6]],
    "vera-maid.webp":[[461,318,566,276,542,384,57,15,"#f1ad92"],[-0.01,3.27,0,0,0],[4.7,2]],
    "astra-maid.webp":[[518,330,638,294,596,396,45,18,"#c37c55"],[-0.39,3.25,0,-2,-0.07],[2,1.9]],
    "hana-maid.webp":[[455,315,578,273,545,384,45,12,"#ffccb4"],[-0.03,3.26,0,0,0],[3.5,1.7]],
    "yuki-maid.webp":[[476,342,596,306,560,414,48,9,"#f7cbbc"],[-0.14,3.24,0,-1,-0.03],[5.1,4.7]],
    "vera-bunny.webp":[[500,414,614,399,566,498,54,12,"#f1ad92"],[0.68,3.65,1.49,1,0.09],[4.7,2]],
    "astra-bunny.webp":[[476,405,596,372,554,474,51,18,"#c37c55"],[0.3,3.24,1.51,1,0.04],[2,1.9]],
    "hana-bunny.webp":[[500,456,614,426,578,522,51,24,"#ffccb4"],[0.08,3.03,1.46,0,0.01],[3.5,1.7]],
    "yuki-bunny.webp":[[566,399,680,420,608,495,51,0,"#f7cbbc"],[-0.69,3.25,1.29,-5,-0.2],[5.1,4.7]],
    "claire-maid.webp":[[464,321,581,279,542,381,39,15,"#ffc49c"],[-0.06,3.26,0,0,-0.01],[3.7,5]],
    "kael-maid.webp":[[485,273,593,270,542,369,87,18,"#d98c62"],[-0.18,3.31,0,0,0],[1.5,1.5]],
    "lucien-maid.webp":[[434,285,557,255,521,372,60,0,"#efd1b9"],[0.1,3.29,0,0,0.02],[2.6,1.5]],
    "rajin-maid.webp":[[440,264,548,231,518,333,63,15,"#b57250"],[0.12,3.33,0,1,0.02],[1.5,1.4]],
    "claire-bunny.webp":[[443,420,560,381,521,480,45,0,"#ffc49c"],[0.06,3.16,0,0,0.01],[3.7,5]],
    "kael-bunny.webp":[[470,333,575,330,530,423,75,15,"#d98c62"],[-0.07,3.26,0,0,0],[1.5,1.5]],
    "lucien-bunny.webp":[[473,372,575,372,527,459,60,0,"#efd1b9"],[-0.08,3.23,0,0,0],[2.6,1.5]],
    "rajin-bunny.webp":[[494,399,587,369,566,465,72,15,"#b57250"],[-0.22,3.21,0,-1,-0.04],[1.5,1.4]],
    "faye-breeze.webp":[[458,318,593,318,527,414,63,0,"#e9a679"],[-0.07,3.25,1.52,0,0],[2,1.8]],
    "luna-prestige.webp":[[485,312,599,276,566,378,51,15,"#f8cdc7"],[-0.19,3.27,1.49,-1,-0.03],[5.8,2.01]],
    "rin-prestige.webp":[[437,315,554,273,521,384,48,0,"#f5b39b"],[0.1,3.27,1.51,0,0.02],[2.5,4.6]],
    "yuki-prestige.webp":[[428,294,557,276,509,378,48,0,"#f7cbbc"],[0.11,3.28,1.51,1,0.02],[5.1,4.7]],
    "mio-breeze.webp":[[605,327,719,321,674,408,57,33,"#ffb997"],[-0.95,3.28,1.36,-4,-0.14],[3.6,1.61]],
    "luna-breeze.webp":[[551,243,671,207,638,309,60,21,"#f8cdc7"],[-0.58,3.34,1.4,-3,-0.11],[5.8,2.01]],
    "rhea-breeze.webp":[[533,288,644,249,617,339,75,24,"#df8d5b"],[-0.48,3.3,1.42,-2,-0.09],[4.2,5.42]],
    "iris-breeze.webp":[[479,285,602,261,557,366,72,18,"#fad0ae"],[0.43,3.38,1.5,1,0.06],[5.5,5.3]],
    "selene-breeze.webp":[[485,381,593,345,560,441,48,15,"#f5c0b4"],[-0.18,3.21,1.49,-1,-0.03],[4.6,5]],
    "nora-breeze.webp":[[464,270,581,225,554,342,84,51,"#f7bd90"],[-0.06,3.31,1.52,0,-0.01],[3.6,1.8]],
    "rin-breeze.webp":[[479,282,590,237,554,342,54,15,"#f5b39b"],[-0.14,3.3,1.5,-1,-0.03],[2.5,4.6]],
    "mio-prestige.webp":[[599,345,701,327,662,423,60,30,"#ffb997"],[-0.01,3.74,1.3,2,0],[3.6,1.61]],
    "rhea-prestige.webp":[[518,288,629,255,602,351,72,21,"#df8d5b"],[-0.39,3.3,1.44,-2,-0.07],[4.2,5.42]],
    "iris-prestige.webp":[[476,234,590,192,557,294,63,24,"#fad0ae"],[-0.13,3.35,1.5,-1,-0.02],[5.5,5.3]],
    "faye-prestige.webp":[[464,279,590,276,533,369,78,21,"#e9a679"],[-0.09,3.29,1.48,0,0],[2,1.8]],
    "selene-prestige.webp":[[497,357,605,318,569,417,48,21,"#f5c0b4"],[-0.34,3.6,1.48,-3,-0.04],[4.6,5]],
    "nora-prestige.webp":[[458,270,584,231,554,342,84,51,"#f7bd90"],[-0.05,3.3,1.52,0,-0.01],[3.6,1.8]],
    "vera-breeze.webp":[[464,225,569,225,521,315,57,15,"#f1ad92"],[-0.03,3.4,1.49,0,0],[4.7,2]],
    "astra-breeze.webp":[[469,260,575,247,526,337,66,0,"#c37c55"],[-0.09,4.27,1.44,0,-0.01],[2,1.9]],
    "hana-breeze.webp":[[344,264,452,237,413,333,48,18,"#ffccb4"],[-0.02,3.94,1.16,4,0],[3.5,1.7]],
    "yuki-breeze.webp":[[527,249,629,240,587,330,48,3,"#f7cbbc"],[-0.46,3.35,1.43,-2,-0.08],[5.1,4.7]],
    "vera-prestige.webp":[[485,222,581,183,557,285,54,18,"#f1ad92"],[1.44,4.24,1.31,5,0.18],[4.7,2]],
    "astra-prestige.webp":[[524,315,629,282,599,378,63,21,"#c37c55"],[-0.46,3.74,1.39,-7,-0.06],[2,1.9]],
    "hana-prestige.webp":[[557,252,665,216,635,318,57,33,"#ffccb4"],[0.69,3.76,1.29,4,0.09],[3.5,1.7]],
    "claire-breeze.webp":[[419,270,545,237,497,342,66,24,"#ffc49c"],[0.17,3.31,0,1,0.03],[3.7,5]],
    "kael-breeze.webp":[[404,246,497,201,485,303,69,9,"#d98c62"],[0.99,3.85,0,-2,0],[1.5,1.5]],
    "lucien-breeze.webp":[[416,228,527,198,500,306,66,0,"#efd1b9"],[0.26,3.36,0,1,0.05],[2.6,1.5]],
    "rajin-breeze.webp":[[452,228,554,210,527,294,81,18,"#b57250"],[0.06,3.37,0,0,0.01],[1.5,1.4]],
    "claire-prestige.webp":[[428,297,542,264,503,375,63,21,"#ffc49c"],[0.63,3.96,0,8,0],[3.7,5]],
    "kael-prestige.webp":[[464,222,557,198,530,288,66,9,"#d98c62"],[0.01,3.39,0,0,0],[1.5,1.5]],
    "lucien-prestige.webp":[[482,207,581,177,557,270,66,9,"#efd1b9"],[-0.14,3.4,0,-1,-0.03],[2.6,1.5]],
    "rajin-prestige.webp":[[470,225,569,198,545,285,81,18,"#b57250"],[-0.05,3.38,0,0,-0.01],[1.5,1.4]],
    "tina-veil.webp":[[419,279,521,243,485,339,0,0,"#f3ab79"],[0.29,3.32,0,1,0.05],[2.8,2.6]],
    "marlene-veil.webp":[[464,243,578,225,536,324,0,0,"#ec9b77"],[-0.06,3.35,1.52,0,-0.01],[3.2,1.7]],
    "shion-veil.webp":[[464,249,560,210,530,303,0,0,"#f4b998"],[0.4,4.31,1.53,4,0.05],[1.7,1.9]],
    "kohaku-veil.webp":[[524,246,638,285,572,348,0,0,"#c17849"],[-0.42,3.34,1.44,-2,-0.08],[5.6,2.2]],
    "tina-breeze.webp":[[458,324,581,294,536,399,60,33,"#f3ab79"],[-0.04,3.26,0,0,-0.01],[2.8,2.6]],
    "marlene-breeze.webp":[[500,282,617,267,566,360,66,24,"#ec9b77"],[0.07,3.23,1.47,2,0.01],[3.2,1.7]],
    "shion-breeze.webp":[[410,282,518,243,491,345,54,18,"#f4b998"],[0.31,3.31,1.46,2,0.06],[1.7,1.9]],
    "kohaku-breeze.webp":[[569,246,686,285,623,354,69,12,"#c17849"],[-0.69,3.34,1.38,-3,-0.12],[5.6,2.2]],
    "tina-gala.webp":[[443,303,560,273,524,375,60,27,"#f3ab79"],[0.06,3.28,0,0,0.01],[2.8,2.6]],
    "marlene-gala.webp":[[476,300,593,279,551,384,63,12,"#ec9b77"],[-0.14,3.29,1.5,-1,-0.03],[3.2,1.7]],
    "tina-festival.webp":[[452,324,572,282,536,390,60,36,"#f3ab79"],[0,3.25,0,0,0],[2.8,2.6]],
    "marlene-festival.webp":[[479,285,596,261,554,363,60,15,"#ec9b77"],[-0.16,3.3,0,-1,-0.03],[3.2,1.7]],
    "shion-festival.webp":[[431,291,539,261,506,369,54,12,"#f4b998"],[0.18,3.3,0,1,0.03],[1.7,1.9]],
    "kohaku-festival.webp":[[599,276,716,321,638,393,81,45,"#c17849"],[-0.86,3.3,0,-4,-0.15],[5.6,2.2]],
    "tina-prestige.webp":[[458,276,566,243,530,339,66,15,"#f3ab79"],[0,3.32,0,0,0],[2.8,2.6]],
    "marlene-prestige.webp":[[479,252,590,237,548,327,54,6,"#ec9b77"],[0.9,3.55,1.3,3,0.12],[3.2,1.7]],
    "shion-prestige.webp":[[446,258,545,228,509,321,51,12,"#f4b998"],[0.12,3.34,1.5,1,0.02],[1.7,1.9]],
    "kohaku-prestige.webp":[[533,288,641,297,587,384,60,12,"#c17849"],[-0.5,3.34,1.43,-2,-0.08],[5.6,2.2]],
    "tina-maid.webp":[[467,312,581,282,539,387,69,15,"#f3ab79"],[-0.08,3.28,0,0,-0.01],[2.8,2.6]],
    "marlene-maid.webp":[[452,300,575,279,527,384,69,12,"#ec9b77"],[-0.01,3.28,0,0,0],[3.2,1.7]],
    "shion-maid.webp":[[446,333,563,303,527,414,54,12,"#f4b998"],[0.05,3.25,0,0,0.01],[1.7,1.9]],
    "kohaku-maid.webp":[[533,273,650,303,584,381,69,15,"#c17849"],[-0.49,3.31,0,-2,-0.09],[5.6,2.2]],
    "tina-bunny.webp":[[443,414,563,378,518,471,63,15,"#f3ab79"],[0.05,3.17,0,0,0.01],[2.8,2.6]],
    "marlene-bunny.webp":[[479,333,575,306,545,396,60,9,"#ec9b77"],[-0.11,3.27,1.51,-1,-0.02],[3.2,1.7]],
    "shion-bunny.webp":[[455,366,563,333,524,429,54,12,"#f4b998"],[0.02,3.23,1.53,0,0],[1.7,1.9]],
    "kohaku-bunny.webp":[[536,354,644,387,584,450,54,12,"#c17849"],[-0.51,3.24,1.42,-3,-0.09],[5.6,2.2]],
    "tina-lounge.webp":[[473,306,587,279,542,375,60,12,"#f3ab79"],[-0.11,3.28,0,-1,-0.02],[2.8,2.6]],
    "marlene-lounge.webp":[[455,249,566,219,524,327,42,42,"#ec9b77"],[0.01,3.34,0,0,0],[3.2,1.7]],
    "shion-lounge.webp":[[452,270,566,237,530,339,54,12,"#f4b998"],[0.02,3.32,0,0,0],[1.7,1.9]],
    "kohaku-lounge.webp":[[542,264,656,303,584,369,63,12,"#c17849"],[-0.53,3.32,0,-3,-0.1],[5.6,2.2]],
    "tina-lace.webp":[[458,294,569,264,530,366,66,12,"#f3ab79"],[-0.01,3.3,0,0,0],[2.8,2.6]],
    "marlene-lace.webp":[[458,249,578,228,533,327,66,12,"#ec9b77"],[-0.04,3.34,1.52,0,-0.01],[3.2,1.7]],
    "shion-lace.webp":[[434,267,539,237,500,336,51,9,"#f4b998"],[0.17,3.33,1.49,1,0.03],[1.7,1.9]],
    "kohaku-lace.webp":[[518,255,629,291,566,363,60,12,"#c17849"],[-0.39,3.33,1.44,-2,-0.07],[5.6,2.2]],
    "tina-dance.webp":[[419,276,518,243,485,339,51,12,"#f3ab79"],[0.31,3.33,0,2,0.06],[2.8,2.6]],
    "marlene-dance.webp":[[464,243,575,225,536,321,60,9,"#ec9b77"],[-0.05,3.35,1.52,0,-0.01],[3.2,1.7]],
    "shion-dance.webp":[[464,249,560,210,530,303,45,6,"#f4b998"],[0.4,4.31,1.53,4,0.05],[1.7,1.9]],
    "kohaku-dance.webp":[[524,246,638,285,569,351,57,9,"#c17849"],[-0.42,3.34,1.44,-2,-0.08],[5.6,2.2]],
    "shion-gala.webp":[[455,267,563,237,527,342,51,9,"#f4b998"],[0.64,3.84,1.53,6,0.08],[1.7,1.9]],
    "kohaku-gala.webp":[[533,273,659,309,590,378,60,12,"#c17849"],[-0.47,3.3,1.43,-2,-0.09],[5.6,2.2]],
    "mio-gala.webp":[[527,333,641,309,602,402,63,9,"#ffb997"],[0.44,3.69,1.43,4,0.06],[3.6,1.61]],
    "luna-gala.webp":[[470,255,587,234,548,324,63,12,"#f8cdc7"],[-0.1,3.33,1.51,-1,-0.02],[5.8,2.01]],
    "rhea-gala.webp":[[473,315,590,291,548,390,63,12,"#df8d5b"],[-0.12,3.27,1.5,-1,-0.02],[4.2,5.42]],
    "iris-gala.webp":[[425,321,542,285,503,384,57,0,"#fad0ae"],[0.17,3.26,1.49,1,0.03],[5.5,5.3]],
    "faye-gala.webp":[[446,264,554,243,512,336,54,3,"#e9a679"],[0.08,3.34,1.51,0,-0.01],[2,1.8]],
    "selene-gala.webp":[[467,342,587,315,542,414,57,18,"#f5c0b4"],[-0.09,3.24,1.51,0,-0.02],[4.6,5]],
    "nora-gala.webp":[[473,258,584,231,548,327,63,12,"#f7bd90"],[-0.11,3.33,1.51,-1,-0.02],[3.6,1.8]],
    "rin-gala.webp":[[458,285,566,258,530,354,63,15,"#f5b39b"],[0,3.31,1.53,0,0],[2.5,4.6]],
    "vera-gala.webp":[[452,267,569,243,530,351,75,21,"#f1ad92"],[0.01,3.32,1.53,0,0],[4.7,2]],
    "astra-gala.webp":[[455,294,575,258,536,369,63,0,"#c37c55"],[-0.02,3.29,1.53,0,0],[2,1.9]],
    "hana-gala.webp":[[446,267,551,255,512,345,48,12,"#ffccb4"],[0.09,3.33,1.49,1,0.03],[3.5,1.7]],
    "yuki-gala.webp":[[458,267,569,243,530,339,57,15,"#f7cbbc"],[-0.01,3.33,1.53,0,0],[5.1,4.7]],
    "claire-gala.webp":[[407,306,524,279,482,378,63,15,"#ffc49c"],[0.44,3.65,0,6,0],[3.7,5]],
    "kael-gala.webp":[[449,258,551,228,530,324,81,15,"#d98c62"],[0.08,3.34,0,0,0.02],[1.5,1.5]],
    "lucien-gala.webp":[[446,243,563,225,524,327,75,12,"#efd1b9"],[0.05,3.34,0,0,0.01],[2.6,1.5]],
    "rajin-gala.webp":[[446,264,551,240,521,330,87,18,"#b57250"],[0.09,3.33,0,0,0.02],[1.5,1.4]],
    "mio-festival.webp":[[524,306,641,273,602,372,66,18,"#ffb997"],[-0.43,3.28,0,-2,-0.08],[3.6,1.61]],
    "luna-festival.webp":[[476,246,593,225,548,315,72,0,"#f8cdc7"],[-0.14,3.34,0,-1,-0.03],[5.8,2.01]],
    "rhea-festival.webp":[[458,282,572,252,536,345,63,15,"#df8d5b"],[-0.02,3.31,0,0,0],[4.2,5.42]],
    "iris-festival.webp":[[434,273,557,237,521,345,69,21,"#fad0ae"],[0.1,3.3,0,0,0.02],[5.5,5.3]],
    "faye-festival.webp":[[452,282,566,240,536,351,66,15,"#e9a679"],[0.02,3.3,0,0,0],[2,1.8]],
    "selene-festival.webp":[[428,276,542,231,509,339,60,15,"#f5c0b4"],[0.16,3.31,0,1,0.03],[4.6,5]],
    "nora-festival.webp":[[449,279,575,252,533,360,75,39,"#f7bd90"],[0,3.3,0,0,0],[3.6,1.8]],
    "rin-festival.webp":[[419,291,539,264,497,372,57,15,"#f5b39b"],[0.2,3.29,0,1,0.04],[2.5,4.6]],
    "vera-festival.webp":[[464,255,578,225,539,327,66,15,"#f1ad92"],[-0.06,3.33,0,0,-0.01],[4.7,2]],
    "astra-festival.webp":[[461,288,587,249,551,357,69,12,"#c37c55"],[-0.07,3.29,0,0,-0.01],[2,1.9]],
    "hana-festival.webp":[[449,273,566,243,530,348,63,15,"#ffccb4"],[0.03,3.31,0,0,0],[3.5,1.7]],
    "yuki-festival.webp":[[434,279,545,240,518,348,57,18,"#f7cbbc"],[0.14,3.31,0,1,0.03],[5.1,4.7]],
    "claire-festival.webp":[[416,282,539,255,500,351,75,18,"#ffc49c"],[0.2,3.3,0,1,0.04],[3.7,5]],
    "kael-festival.webp":[[467,246,575,216,542,321,78,15,"#d98c62"],[-0.06,3.35,0,0,-0.01],[1.5,1.5]],
    "lucien-festival.webp":[[437,210,542,192,506,288,69,0,"#efd1b9"],[0.16,3.39,0,1,0.03],[2.6,1.5]],
    "rajin-festival.webp":[[455,258,560,240,524,333,93,18,"#b57250"],[0.03,3.34,0,0,0.01],[1.5,1.4]],
    "pip-rain.webp":[[446,327,557,279,521,381,57,0,"#fac69a"],[0.26,3.48,0,-5,0],[5.35,5.25]],
    "pip-camp.webp":[[458,339,587,339,524,420,27,0,"#fac69a"],[-0.06,3.32,0,0,0],[5.35,5.25]],
    "pip-bakery.webp":[[476,345,599,351,539,426,48,0,"#fac69a"],[0.4,3.16,0,1,0],[5.35,5.25]],
    "pip-hoodie.webp":[[455,342,575,342,518,426,30,0,"#fac69a"],[-0.02,3.25,0,0,0],[5.35,5.25]],
    "pip-cloud.webp":[[452,366,590,366,524,453,66,0,"#fac69a"],[-0.05,3.21,0,0,0],[5.35,5.25]],
    "pip-stargazer.webp":[[398,365,514,328,479,426,57,41,"#fac69a"],[-0.21,3.49,0,-5,0],[5.35,5.25]],
    "pip-desert.webp":[[465,341,568,292,548,390,69,21,"#fac69a"],[-0.03,3.25,0,0,-0.01],[5.35,5.25]],
    "pip-stars.webp":[[470,316,571,267,542,362,58,0,"#fac69a"],[-0.06,3.28,0,0,-0.01],[5.35,5.25]],
    "pip-festival.webp":[[467,357,602,387,524,441,39,3,"#fac69a"],[0.28,3.04,0,6,0],[5.35,5.25]],
    "pip-scarf.webp":[[498,368,626,338,585,441,0,0,"#fac69a"],[-0.28,3.21,0,-1,-0.05],[5.35,5.25]],
    "mio-voyage.webp":[[614,305,718,280,686,374,57,35,"#ffb997"],[-0.08,3.7,1.68,-4,0.14],[3.6,1.61]],
    "luna-voyage.webp":[[506,294,623,294,563,378,48,0,"#f8cdc7"],[-0.32,4.31,1.85,0,0],[5.8,2.01]],
    "rhea-voyage.webp":[[546,263,642,233,610,318,69,22,"#df8d5b"],[0.33,3.45,1.68,-7,0.13],[4.2,5.42]],
    "iris-voyage.webp":[[509,293,615,289,566,364,61,0,"#fad0ae"],[0.07,3.9,1.84,0,0],[5.5,5.3]],
    "faye-voyage.webp":[[477,289,567,249,555,339,65,0,"#e9a679"],[0.52,3.52,1.65,7,0.11],[2.03,2.46]],
    "selene-voyage.webp":[[495,380,587,344,558,430,50,0,"#f5c0b4"],[0.52,3.57,1.72,-5,0.12],[4.73,5.07]],
    "nora-voyage.webp":[[443,277,562,240,530,351,94,56,"#f7bd90"],[0.27,3.39,1.59,7,0.09],[4.52,2.63]],
    "rin-voyage.webp":[[362,307,460,288,416,376,47,0,"#f5b39b"],[-0.44,4.13,1.47,-8,-0.23],[2.3,5.9]],
    "vera-voyage.webp":[[500,240,596,197,566,300,72,0,"#f1ad92"],[-0.26,3.76,1.71,-8,-0.21],[3.43,3.12]],
    "astra-voyage.webp":[[491,258,605,255,551,339,57,0,"#c37c55"],[-0.23,3.51,1.48,0,0],[1.63,1.48]],
    "hana-voyage.webp":[[604,259,704,224,675,321,49,0,"#ffccb4"],[-0.41,3.81,1.36,-7,-0.19],[5.87,3.65]],
    "yuki-voyage.webp":[[522,285,623,246,602,348,40,20,"#f7cbbc"],[0.39,3.85,1.1,1,0.05],[5.85,5.21]],
    "claire-voyage.webp":[[418,338,548,297,512,402,85,35,"#ffc49c"],[0.14,3.44,0,6,0],[2.6,5.6]],
    "kael-voyage.webp":[[463,235,553,208,533,299,75,11,"#d98c62"],[-0.18,3.38,0,-3,0],[1.42,1.56]],
    "lucien-voyage.webp":[[469,206,561,185,536,273,66,0,"#efd1b9"],[-0.21,3.47,0,-1,0],[1.89,4.44]],
    "rajin-voyage.webp":[[449,226,541,201,517,289,95,15,"#b57250"],[0.16,3.62,0,-3,0],[1.49,1.24]],
    "tina-voyage.webp":[[518,327,629,324,578,426,63,33,"#f3ab79"],[-0.4,3.42,0,0,0],[2.17,1.89]],
    "marlene-voyage.webp":[[562,252,673,227,627,323,64,0,"#ec9b77"],[0.25,3.38,1.53,6,0.19],[3.23,1.61]],
    "shion-voyage.webp":[[438,303,537,258,501,364,46,0,"#f4b998"],[0.08,3.53,1.49,-4,-0.09],[2.15,1.96]],
    "kohaku-voyage.webp":[[581,306,695,327,632,420,72,42,"#bd6d3d"],[-0.78,3.35,1.41,5,0.19],[4.8,1.9]],
    "pip-voyage.webp":[[455,306,587,306,524,390,30,0,"#fac69a"],[-0.05,3.7,0,0,0],[5.67,5.9]],
    "brinna-voyage.webp":[[320,226,398,215,368,274,48,0,"#ffccb3"],[0.63,3.58,0,1,0],[2.65,4]],
    "brinna-breeze.webp":[[487,189,559,187,525,239,46,5,"#ffcfb6"],[0.03,3.4,0,0,0],[5.3,3.8]],
    "brinna-dive.webp":[[507,194,576,184,549,239,41,0,"#ffcfb6"],[0.02,3.23,0,2,0],[5.77,4.42]],
    "brinna-smith.webp":[[413,249,506,249,461,315,42,0,"#ffceb5"],[-0.48,3.66,0,3,0],[5.1,3.82]],
    "brinna-rabbit.webp":[[296,279,380,279,338,345,45,27,"#ffccb5"],[1.11,3.24,0,-5,0],[2.25,3.58]],
    "brinna-sleep.webp":[[467,261,560,261,515,330,45,0,"#ffccb2"],[-0.05,3.7,0,1,0],[5.3,3.16]],
    "brinna-winter.webp":[[581,219,656,219,620,273,27,0,"#ffcfba"],[-0.31,3.6,0,2,0],[3.32,4.61]],
    "brinna-sand.webp":[[486,189,559,187,524,239,52,13,"#ffcfb6"],[0.03,3.25,0,0,0],[5.25,4.08]],
    "brinna-gala.webp":[[487,193,559,192,525,246,48,19,"#ffcfb6"],[0.03,3.14,0,0,0],[5.32,3.86]],
    "brinna-festival.webp":[[455,204,536,204,497,264,18,0,"#ffcfbd"],[0.2,3.13,0,1,0],[2.8,4.58]],
    "brinna-silk.webp":[[503,208,570,208,538,255,36,0,"#ffd1ba"],[0.13,3.52,0,0,0],[4.5,2.57]],
    "brinna-scarf.webp":[[486,189,559,187,524,239,0,0,"#ffcfb6"],[0.03,3.25,0,0,0],[5.25,4.08]],
    "mio-silk.webp":[[446,309,550,268,531,364,65,0,"#ffbb94"],[1.37,4.15,1.73,7,0.12,0.96],[5.5,1.75]],
    "luna-silk.webp":[[500,302,600,258,585,346,62,0,"#ffcdbf"],[1.85,3.9,1.81,-1,0.1,1.07],[5.7,2.4]],
    "rhea-silk.webp":[[468,355,585,311,558,416,74,0,"#f59469"],[0.71,3.48,1.41,-6,0.04,0.96],[4.6,4.2]],
    "iris-silk.webp":[[475,320,572,276,547,371,61,0,"#ffbd9a"],[1.35,4.01,2.07,5,0.09,1.15],[5.2,3.8]],
    "faye-silk.webp":[[445,254,537,213,514,304,58,0,"#ffc293"],[2.23,4.04,1.54,6,0.18,0.99],[2.17,1.69]],
    "selene-silk.webp":[[506,315,623,300,581,396,51,0,"#fed1b8"],[-0.32,3.47,1.6,-14,0.15,0.94],[5.6,5.4]],
    "nora-silk.webp":[[418,259,521,214,500,312,74,0,"#ffc89d"],[1.9,4.04,1.69,6,0.19,1.02],[6.2,1.86]],
    "rin-silk.webp":[[383,327,488,300,452,390,51,0,"#ffc4a0"],[0.51,4,1.09,1,-0.48,0.92],[2.25,5.6]],
    "vera-silk.webp":[[371,279,489,221,475,337,75,0,"#f9b390"],[1.22,3.83,1.62,-4,0.08,1.16],[4.5,2]],
    "astra-silk.webp":[[437,353,538,305,512,397,62,0,"#cf764d"],[1.53,3.45,1.64,9,0.12,1.05],[1.65,1.7]],
    "hana-silk.webp":[[439,278,532,227,519,332,57,0,"#ffc7ab"],[2.73,4.29,1.65,1,0.22,1.11],[4.6,2.7]],
    "yuki-silk.webp":[[450,268,542,220,529,319,57,0,"#ffcdc1"],[2.51,4.05,1.51,-2,0.12,0.95],[5.8,3.6]],
    "claire-silk.webp":[[417,304,529,269,492,356,66,0,"#ffbe9f"],[1.01,3.35,0,3,0.12],[2.7,3.5]],
    "kael-silk.webp":[[392,216,476,181,465,269,72,8,"#d8906d"],[-0.38,4.18,2.06,-3,0.1],[1.7,1.4]],
    "lucien-silk.webp":[[395,216,487,182,471,276,68,0,"#ffccad"],[0.49,4.1,2.12,3,0.04],[1.72,2.6]],
    "rajin-silk.webp":[[425,235,515,198,500,286,86,0,"#cb724c"],[0.54,4.17,2.09,2,0.05],[1.42,1.5]],
    "tina-silk.webp":[[453,319,564,271,535,365,55,0,"#ffba94"],[0.64,3.55,0,2,0.12],[1.65,1.6]],
    "marlene-silk.webp":[[497,294,611,288,566,384,57,12,"#eca076"],[-0.26,3.34,0,9,0],[1.8,2.75]],
    "shion-silk.webp":[[392,288,503,267,458,366,57,6,"#ffbd99"],[0.41,3.59,1.81,-6,-0.04,1.07],[1.9,2.6]],
    "kohaku-silk.webp":[[527,348,635,375,578,441,54,9,"#d67c4d"],[-0.45,3.74,1.71,-5,0.15,0.99],[4.3,1.7]],
    "pip-silk.webp":[[452,309,578,309,518,381,30,0,"#ffd1b2"],[-0.02,3.28,0,0,0],[4.99,5.26]],
    "vera-regatta.webp":[[440,246,533,205,506,297,69,0,"#fcc49a"],[1.32,4.25,1.84,1,0.09,1.09],[5.5,2.3]],
    "astra-regatta.webp":[[444,265,543,223,514,315,59,0,"#d4835b"],[0.9,3.81,1.91,3,0.1,1.08],[1.5,1.45]],
    "marlene-regatta.webp":[[481,287,580,253,547,344,56,0,"#f3a479"],[1.04,4.29,2.1,6,0.12,1.17],[5,2.7]],
    "shion-regatta.webp":[[443,249,529,207,500,298,45,0,"#ffc39c"],[1.1,4.23,1.95,1,0.12,1.14],[1.45,1.35]],
  };
  function landmarks(hero,file){
    const row=atelier[file];
    if(!row)return null;
    const [points,fit,hair]=row;
    return Object.assign([...points],{fit,hair});
  }
  // The landmarks above are in the original painting. Articulate the lip
  // pixels along the face normal. Never cover the face with a skin swatch.
  function lipLayer(image,id,mark){
    const [x,y,u,v,m,n,w,h]=mark;
    if(!w)return null; // Face covering
    const angle=Math.atan2(v-y,u-x),cos=Math.cos(angle),sin=Math.sin(angle);
    const smile=h>0;
    const radius=Math.max(12,Math.ceil(w*.85)+3),side=radius*2,S=3,N=side*S;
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
      const halfWidth=w*.63+1.5,halfHeight=Math.max(w*.259,h*.65+2,5.5);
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
        if(r>=1.25)continue;
        for(let k=0;k<3;k++)out.data[i+k]=skin[k];
        out.data[i+3]=255*Math.min(1,(1.25-r)/.24);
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
    // Match the lip line to the character's painted skin and face angle.
    // The neutral voice track never has to turn a painted smile into an O.
    draw.emote=(ctx,mood,open)=>{
      restPlate??=relaxed();
      const unit=Math.hypot(u-x,v-y),joy=mood==="win";
      const quiet=[1,3,7,10,11,14,17,18].includes(id);
      const bold=[0,2,6,12,13,15,16,19,21].includes(id);
      const span=joy?(quiet?.221:bold?.285:.255):(bold?.106:.087);
      const gap=(joy?(quiet?.117:bold?.204:.161):.19)+Math.min(1,open)*.107;
      ctx.save();ctx.translate(m,n);ctx.rotate(angle);
      ctx.globalCompositeOperation="source-atop";
      ctx.drawImage(restPlate,-radius,-radius,side,side);
      ctx.scale(unit,unit);
      const mouth=new Path2D();
      if(joy){
        mouth.moveTo(-span,-.068);
        mouth.quadraticCurveTo(.01,.029,span,-.068);
        mouth.bezierCurveTo(.66*span,gap,.025,gap*1.07,-.34*span,gap*.78);
        mouth.quadraticCurveTo(-.73*span,gap*.62,-span,-.068);
      }else mouth.ellipse(0,0,span,gap*.54,0,0,Math.PI*2);
      ctx.fillStyle=joy?"#863745":"#833847";ctx.fill(mouth);
      ctx.save();ctx.clip(mouth);
      ctx.fillStyle="#ed8a8a";ctx.beginPath();
      ctx.ellipse(.016,joy?gap:gap*.68,span*.85,gap*.56,-.09,0,2*Math.PI);ctx.fill();
      if(joy){
        ctx.fillStyle="#fff3e5";ctx.beginPath();
        ctx.moveTo(-span,-.07);ctx.quadraticCurveTo(0,.12,span,-.07);
        ctx.lineTo(span,-.16);ctx.lineTo(-span,-.16);ctx.fill();
      }
      ctx.restore();
      ctx.lineWidth=.015;ctx.strokeStyle="#682f39";ctx.lineJoin="round";ctx.stroke(mouth);
      ctx.restore();
    };
    // Narrow, tooth-bearing smiles also stretch above their resting height.
    draw.neutral=smile?(h<=8 ? .625 : 1):0;
    return draw;
  }
  // Lighter fabrics settle slightly later than structured coats.
  const drape={voyage:.58,breeze:.82,prestige:.76,maid:.71,bunny:.6,lounge:.91,lace:.86,dance:1,veil:1,gala:.57,festival:.67,silk:.9,regatta:.72};
  function create(canvas,preview=false){
    const layer=document.createElement("canvas"),ctx=layer.getContext("2d"),output=canvas.getContext("2d");
    const motion=root.CQMotion.animation(),galleryView=canvas.id==="outfit-motion";
    const reduced=preview?{matches:true}:matchMedia("(prefers-reduced-motion: reduce)");
    let source,hero,rig,model,clip,lips,awake=false,blink=0,volume=0,timer,frame,mesh,pivot,meter,previous=0;
    let lidSkin;
    let settling=false,cloth=.7,support=0;
    let expressionUntil=0,health="idle",hitAt=-Infinity;
    let rewardTimer,reward=false;
    function face(){
      return reward&&health==="idle"?"loot":health;
    }
    function clearReward(){
      clearTimeout(rewardTimer);reward=false;
    }
    function condition(next){
      if(health===next)return;
      clearReward();health=next;hitAt=-Infinity;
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
        ctx.globalAlpha=f*.79;
        ctx.beginPath();ctx.ellipse(0,0,.077,.024,-side*.18,0,Math.PI*2);
        ctx.fillStyle="#c4e9f8";ctx.fill();
        ctx.globalAlpha=f;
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
    // Fit the lid mask to each face in eye-local space. Taper at the nose
    // and temples so the bangs and brow line remain above the closed eye.
    function eyeMatte(){
      const [x,y,u,v]=rig,unit=model.source[2],c=Math.cos(model.angle),s=Math.sin(model.angle);
      const P=144,W=2*P,H=P,C=H/2;
      const image=document.createElement("canvas");
      image.width=W;image.height=H;
      const g=image.getContext("2d",{willReadFrequently:true});
      const k=P/unit;
      g.setTransform(k*c,-k*s,k*s,k*c,P-k*(c*(x+u)+s*(y+v))/2,C+k*(s*(x+u)-c*(y+v))/2);
      g.drawImage(source,0,0);
      const data=g.getImageData(0,0,W,H).data,out=g.createImageData(W,H);
      const fallback=rig[8].slice(1).match(/../g).map(c=>parseInt(c,16));
      const yaw=Math.max(-.16,Math.min(.16,(model.mouth[0]*c+model.mouth[1]*s)*.54));
      const clamp=a=>Math.max(0,Math.min(1,a));
      for(const side of [-1,1]){
        const center=P+side*P/2,colors=[];
        const cheek=model.veiled?P:center;
        for(let i=-17;i<=17;i++)for(let j=0;j<13;j++){
          const offset=4*((model.veiled?C-7+j:C+31+j)*W+cheek+i);
          const [r,g,b,a]=data.subarray(offset,offset+4);
          if(a>240&&r>b+8&&r>104&&g>60&&Math.abs(r-fallback[0])<74)colors.push([r,g,b]);
        }
        colors.sort((a,b)=>a[1]-b[1]);
        const rgb=colors[Math.floor(colors.length*.58)]||fallback;
        // Narrow lashes on the adult men and the upper rim of Lucien's
        // glasses leave less room between brow and eye than on large eyes.
        const narrow=hero>=13&&hero<=15;
        const span=(hero===14?.378:.443)*(1-side*yaw);
        const half=Math.ceil(P*span);
        const tall=hero===14?.139:narrow?.155:.229;
        for(let i=-half;i<=half;i++){
          const t=i/half,col=center+i*side;
          const curve=Math.sqrt(Math.max(0,1-Math.abs(t)**3));
          const top=-tall*curve-.052*t;
          const bottom=(hero===14?.147:.204)*curve-.041*t;
          const width=clamp((1-Math.abs(t))/.166);
          for(let row=-46;row<37;row++){
            const offset=4*((C+row)*W+col),dy=row/P;
            const a=width*clamp((dy-top+.034)/.053)*clamp((bottom-dy+.04)/.062);
            if(!a)continue;
            const shade=clamp(-dy*4+.2)*.085;
            out.data[offset]=rgb[0]*(1-shade*.58);
            out.data[offset+1]=rgb[1]*(1-shade);
            out.data[offset+2]=rgb[2]*(1-shade);
            out.data[offset+3]=255*a;
          }
        }
      }
      g.putImageData(out,0,0);
      if(hero===14){
        // The upper rim crosses the painted lash line. Rejoin the two
        // visible ends along each fitted lens, above the new closed eyelid.
        g.setTransform(P,0,0,P,P,C);
        g.lineWidth=.012;g.strokeStyle="#665e6b";
        for(const side of [-1,1]){
          g.save();g.scale(side,1);g.beginPath();
          g.moveTo(.146,-.03);g.quadraticCurveTo(.37,-.222,.856,-.14);
          g.stroke();g.restore();
        }
      }
      return image;
    }
    function shutEyes(opacity){
      if(model.closed)return;
      lidSkin??=eyeMatte();
      const [x,y,u,v]=rig,unit=model.source[2];
      ctx.save();ctx.translate((x+u)/2,(y+v)/2);ctx.rotate(model.angle);ctx.scale(unit,unit);
      ctx.globalCompositeOperation="source-atop";ctx.globalAlpha=opacity;
      ctx.drawImage(lidSkin,-1,-.5,2,1);
      ctx.restore();
    }
    function paint(){
      if(!awake||!source?.naturalWidth||!ctx||!output)return;
      const w=preview?canvas.width:canvas.clientWidth,h=preview?canvas.height:canvas.clientHeight;
      const mood=face();
      canvas.dataset.expression=mood;
      if(!w||!h)return;
      const px=preview?1:Math.min(2,Math.max(galleryView&&mesh!==null?1.45:1,devicePixelRatio||1));
      if(canvas.width!==Math.round(w*px))canvas.width=Math.round(w*px);
      if(canvas.height!==Math.round(h*px))canvas.height=Math.round(h*px);
      if(layer.width!==canvas.width)layer.width=canvas.width;
      if(layer.height!==canvas.height)layer.height=canvas.height;
      const H=source.naturalHeight,wide=w>h*1.65;
      const cx=rig?(rig[0]+rig[2])/2:clip.center;
      const cy=rig?(rig[1]+rig[3])/2:H*.23;
      // Frame tall illustrations by eye spacing so raised arms do not shrink the face.
      const fullHeight=rig&&/-(silk|regatta)\.webp$/.test(source.dataset.file);
      const expedition=rig&&hero!==21&&!fullHeight;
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
      let scale=preview?w/(model.source[2]*2.96):rig?Math.max(h/H,Math.min(w/framing,h/cropHeight,limit)):h/H;
      const offset=tall?Math.max(-.115*w,Math.min(.115*w,model.sx*model.source[2]*scale*.44)):0;
      const focus=reach?source.naturalWidth-reach*.5:
        (expedition||locksmith)?cx+Math.max(-framing*.12,Math.min(framing*.12,source.naturalWidth*.5-cx)):cx;
      let x=preview?w*.5-cx*scale:w*(wide?(reflectOutput?.31:.69):.5)-focus*scale-offset;
      let y=preview?h*.42-cy*scale:Math.min(0,Math.max(h-H*scale,h*.31-cy*scale));
      if(galleryView){
        // Match the full-length wardrobe illustration, including its mobile offset.
        const narrow=matchMedia("(max-width:760px)").matches;
        const height=fullHeight?(narrow?Math.min(h-70,innerWidth*.72):h-100):
          locksmith?(narrow?Math.min(h,innerWidth*.72):h-88):h*(narrow?1.08:.99);
        scale=Math.max(1,height)/H;
        const align=narrow?(fullHeight?.75:locksmith?.97:.98):.5;
        x=(w-source.naturalWidth*scale)*(reflectOutput?1-align:align);y=0;
      }
      pivot={model,x:(x+cx*scale)*px,y:(y+cy*scale)*px,
        d:rig?Math.hypot(rig[2]-rig[0],rig[3]-rig[1])*scale*px:h*.12*px};
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.save();
      ctx.setTransform(canvas.width/w*scale,0,0,canvas.height/h*scale,x*canvas.width/w,y*canvas.height/h);
      ctx.clip(clip.path,"evenodd");
      ctx.imageSmoothingQuality="high";ctx.drawImage(source,0,0);
      const now=performance.now();
      // Reduced motion keeps a single static facial pose, even on mute.
      const pose=rig&&(!reduced.matches||mood!=="idle")?
        motion.pose(reduced.matches?0:now,hero,blink,volume,cloth,support,model,mood,impactAt(now),reduced.matches):null;
      if(pose?.lidCover)shutEyes(pose.lidCover);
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
      if(rig&&(mood==="loot"||mood==="win")){
        lips?.emote(ctx,mood,meter?volume:0);
        if(mood==="loot"&&!model.closed){
          ctx.save();ctx.translate(cx,cy);ctx.rotate(model.angle);
          ctx.scale(model.source[2],model.source[2]);
          ctx.globalCompositeOperation="source-atop";
          for(const eye of [-.5,.5]){
            ctx.fillStyle="rgba(255,252,231,.92)";ctx.beginPath();
            ctx.arc(eye+.054,.041,.04,0,Math.PI*2);ctx.fill();
            ctx.fillStyle="#fff4cb";ctx.beginPath();
            const r=model.veiled?.085:.057;
            ctx.moveTo(eye-.059,-r-.033);
            ctx.lineTo(eye-.059+r*.34,-.033);
            ctx.lineTo(eye-.059,r-.033);
            ctx.lineTo(eye-.059-r*.34,-.033);
            ctx.fill();
          }
          ctx.restore();
        }
      }else if(rig&&mood!=="idle"){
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
      if((prepared||!reduced.matches)&&rig&&(preview||canvas.isConnected)){
        if(mesh===undefined){
          try{mesh=root.CQMotion.createMesh()}catch{mesh=null}
          canvas.dataset.motion=mesh?"motion3":"canvas2d";
        }
        pose??=motion.pose(now,hero,blink,volume,cloth,support,model,face(),impactAt(now));
        if(mesh)image=mesh(layer,pivot,pose,dirty);
        if(image===layer&&pose.chest){
          mesh=root.CQMotion.software();
          canvas.dataset.motion="canvas2d";
          image=mesh(layer,pivot,pose,true);
        }
      }
      output.save();
      if(reflectOutput)output.setTransform(-1,0,0,1,canvas.width,0);
      output.drawImage(image,0,0,canvas.width,canvas.height);
      if(galleryView&&source.dataset.file===canvas.parentElement?.dataset.artwork)canvas.parentElement.classList.add("in-motion");
      if(pose?.lids&&!model.closed){
        output.save();output.globalAlpha=pose.lidCover;
        for(const points of pose.lids){
          const [x,y]=points[0],end=points[points.length-1];
          const x0=x*canvas.width,y0=y*canvas.height;
          const dx=end[0]*canvas.width-x0,dy=end[1]*canvas.height-y0;
          const side=points===pose.lids[0]?-1:1;
          output.save();output.translate(x0+dx*.44,y0+dy*.44);
          const yaw=model.mouth[0]*Math.cos(model.angle)+model.mouth[1]*Math.sin(model.angle);
          const width=1-side*Math.max(-.14,Math.min(.14,yaw*.51));
          const fine=hero>=13&&hero<=15;
          output.rotate(Math.atan2(dy,dx));output.scale(pivot.d*side*width,pivot.d*(fine?.82:1));
          const arch=pose.joy?(model.soft?-.146:-.173):pose.fallen?.132:.071;
          const edge=pose.joy?.067:pose.fallen?-.01:.025;
          output.fillStyle="#382232";
          output.beginPath();output.moveTo(-.245,edge);
          output.quadraticCurveTo(-.023,arch-.05,.229,edge-.045);
          if(fine){
            output.lineTo(.287,edge-.069);output.lineTo(.236,edge+.002);
          }else{
            output.quadraticCurveTo(.277,edge-.035,.331,edge-.123);
            output.quadraticCurveTo(.309,edge-.027,.258,edge-.014);
            output.lineTo(.316,edge-.017);output.lineTo(.241,edge+.011);
          }
          output.quadraticCurveTo(.009,arch+.01,-.245,edge);
          output.fill();
          output.restore();
        }
        output.restore();
      }
      output.restore();
    }
    let blinkStart=-Infinity;
    function tick(now){
      frame=0;
      if(!awake||!canvas.isConnected||document.hidden||reduced.matches)return;
      if(now-previous>=32){
        const ms=now-blinkStart,lastBlink=blink;
        blink=ms<0||ms>214?0:Math.min(1,ms/72,(214-ms)/112);
        if(meter||settling){
          const target=meter?Math.min(1,Math.max(0,meter())):lips.neutral;
          volume+=(target-volume)*(meter ? .65 : .46);
          if(settling&&Math.abs(target-volume)<.04){settling=false;volume=0}
          paint();
        }else if(expressionUntil||blink>.45||lastBlink>.45){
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
    let reflectOutput=false;
    function set(index,look,initial="idle",decoded){
      clearReward();
      health=initial;hitAt=-Infinity;
      const wardrobe=root.CQWardrobe,file=wardrobe.artwork(look);
      if(!preview)canvas.dataset.hero=String(index);
      expressionUntil=0;awake=true;hero=wardrobe.idOf(look)??index;rig=landmarks(hero,file);
      blink=0;volume=0;meter=null;settling=false;motion.reset();schedule();run();
      if(source?.dataset.file===file){paint();return}
      pivot=null;lips=null;lidSkin=null;output.clearRect(0,0,canvas.width,canvas.height);
      const image=source=decoded||new Image(),base=wardrobe.leads[hero].file+"-voyage.webp";
      function load(name){
        const shape=root.CQClips[name];
        if(!shape){if(name!==base)load(base);return}
        const [left,right,path]=shape;
        clip={center:(left+right)/2,path:new Path2D(path)};
        if(name===base){rig=landmarks(hero,base);schedule()}
        model=rig&&root.CQPortraitRig.profile(hero,name,rig);
        // The preview slots already share the direction of their thumbnail.
        reflectOutput=!preview&&wardrobe.reflected(name===file?look:wardrobe.indexOfLook(hero,0));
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
        if(decoded)image.onload();
        else image.src=wardrobe.artUrl(name);
      }
      load(file);
    }
    if(preview)return {canvas,set,condition};
    new ResizeObserver(paint).observe(canvas);
    function reset(){
      blink=0;volume=0;settling=false;motion.reset();paint();schedule();run();
    }
    reduced.addEventListener("change",reset);
    document.addEventListener("visibilitychange",reset);
    return {set,condition,talk,rest,look(x,y){motion.look?.(reflectOutput?-x:x,y)},react(cue){
      if(!awake)return;
      if((cue==="loot"||cue==="weapon")&&health==="idle"){
        clearReward();reward=true;
        rewardTimer=setTimeout(()=>{reward=false;paint()},2600);
        if(reduced.matches)paint();
      }
      if(!reduced.matches){
        if(cue==="hurt"||cue==="low"){
          hitAt=performance.now();expressionUntil=hitAt+2900;
        }else if(hero===20)expressionUntil=Math.max(expressionUntil,performance.now()+2500);
        motion.react(health==="loss"?"loss":cue);
        paint();
      }
    },hide(){
      clearReward();awake=false;rest();clearTimeout(timer);cancelAnimationFrame(frame);frame=0;
      if(galleryView)canvas.parentElement?.classList.remove("in-motion");
    }};
  }
  // Reuse one static rig for all five swatches. Render from the worn outfit
  // so the veil, hairstyle and palette stay consistent when moods change.
  let gallery,portrait;
  create.faces=async function(look){
    const file=root.CQWardrobe.artwork(look);
    if(gallery?.file===file)return gallery.frames;
    if(!portrait){
      const surface=document.createElement("canvas");
      surface.width=surface.height=384;
      portrait=create(surface,true);
    }
    const request={file};
    gallery=request;
    request.frames=(async()=>{
      const hero=root.CQWardrobe.idOf(look);
      const image=new Image();
      image.src=root.CQWardrobe.artUrl(file);
      // A failed load must be retryable when the connection returns.
      try{await image.decode()}catch(error){
        if(gallery===request)gallery=undefined;
        throw error;
      }
      if(gallery!==request)return;
      portrait.set(hero,look,"idle",image);
      const frames={};
      for(const mood of ["idle","loot","hurt","win","loss"]){
        const frame=frames[mood]=document.createElement("canvas");
        frame.width=frame.height=384;
        portrait.condition(mood);
        frame.getContext("2d").drawImage(portrait.canvas,0,0);
      }
      return frames;
    })();
    return request.frames;
  };
  root.CQPortraitStage=create;
})(window);
