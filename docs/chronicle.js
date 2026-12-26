// Each group is a title and three episodes, then one shared finale.
// Language order matches the game's language selector.
(() => {
  "use strict";
  const pages=[
    ["瓶中的潮汐","Tide in a bottle","瓶の潮","병 속의 밀물","Marea en una botella"],
    ["白鷺號消失那晚，澪守著碼頭數鐘聲。第十三下，海水漫過她的靴尖，送來一只裝著自家廚房鑰匙的藍瓶。","When the Egret vanished, Mio counted the bells on the pier. At thirteen the tide left a blue bottle at her boots. Inside was her kitchen key.","白鷺号が消えた夜、ミオは桟橋で鐘を数えた。十三度目の波が青い瓶を運んだ。中には家の台所の鍵があった。","백로호가 사라진 밤 미오는 부두에서 종소리를 셌다. 열세 번째에 파도가 가져온 푸른 병 속에는 집 부엌 열쇠가 있었다.","Al desaparecer la Garza, Mio contó las campanadas. A la decimotercera, el mar le trajo una botella azul con la llave de su cocina."],
    ["那把鑰匙，弟弟出海前拿去當護身符了。澪把瓶裡的沙倒在蕾雅掌心。沙粒逆著風，排出一條沒畫在海圖上的路。","Her brother took that key to sea for luck. Mio poured the sand into Rhea’s palm. Against the wind it traced an uncharted route.","弟がお守りに持っていった鍵だ。レイアの手に砂をあけると、風に逆らい海図にない道を描いた。","동생이 부적으로 챙긴 열쇠였다. 레아의 손에 모래를 붓자 바람을 거슬러 해도에 없는 길이 그려졌다.","Su hermano se la llevó de amuleto. Mio vertió la arena en la mano de Rea. A contraviento dibujó una ruta desconocida."],
    ["澪循著倒映的星星掌舵。霧裡有人吹起她教弟弟的口哨，第三個音還是一樣走調。她笑著把舵轉向那裡。","Mio steered by reflected stars. Someone in the fog whistled the tune she taught her brother. Still flat on the third note. Laughing, she turned the wheel.","水面の星を頼りに進むと、霧の中から弟に教えた口笛が聞こえた。三音目は相変わらず外れる。ミオは笑って舵を切った。","물에 비친 별을 따라가자 동생에게 가르친 휘파람이 들렸다. 세 번째 음은 여전히 틀렸다. 미오는 웃으며 키를 돌렸다.","Mio navegó por el reflejo de las estrellas. Alguien silbó la canción que enseñó a su hermano. Seguía desafinando en la tercera nota. Sonrió y viró."],
    ["冰裡的夏天","Summer on ice","氷の中の夏","얼음 속 여름","Verano en el hielo"],
    ["每年初雪，露娜都替港口凍一座溜冰場。今年冰下有艘白船，甲板上的人還穿著盛夏的衣裳。","Every first snow Luna froze a rink for the port. This year a white ship lay beneath the ice. Its crew wore summer clothes.","初雪のたびルナは港に氷の広場を作る。今年は氷の下に白い船がいた。甲板の人々は夏服のままだった。","첫눈이 오면 루나는 항구에 빙판을 만들었다. 올해는 얼음 밑에 흰 배가 있었다. 선원들은 여름옷 차림이었다.","Con la primera nieve Luna helaba una pista en el puerto. Este año vio un barco blanco bajo el hielo. La tripulación vestía ropa de verano."],
    ["賽琳要她等月落再敲冰。露娜等不及，先用指甲刮了個問號。冰的另一面慢慢浮出一個歪歪的驚嘆號。","Selene said to wait for moonset. Impatient, Luna scratched a question mark. A crooked exclamation point appeared underneath.","セレーネは月が沈むまで待てと言った。ルナが爪で疑問符を刻むと、裏に曲がった感嘆符が浮かんだ。","셀레네는 달이 질 때까지 기다리랬다. 루나가 물음표를 긁어 새기자 아래에서 삐뚤빼뚤한 느낌표가 나타났다.","Selene pidió esperar al ocaso lunar. Luna grabó una interrogación. Desde abajo le respondieron con una exclamación torcida."],
    ["她一寸寸融掉冰面，只留下兩人隔著冰寫的字。後來港口的孩子都知道，這塊小小的冰不能拿去冰果汁。","She thawed all but the two marks. Every child at the port knows that particular ice cube is off limits for lemonade.","二つの記号だけ残して氷を溶かした。港の子は皆、その氷だけはジュースに入れてはいけないと知っている。","루나는 두 기호만 남기고 얼음을 녹였다. 항구 아이들은 그 얼음만큼은 주스에 넣으면 안 된다는 걸 안다.","Derritió todo salvo los dos signos. En el puerto los niños saben que ese cubito nunca se usa para la limonada."],
    ["偷來的岸線","A stolen shore","盗んだ岸辺","훔친 해안선","La costa robada"],
    ["蕾雅從王庫偷走一袋金砂，隔天又垂頭喪氣地扛回來。「陛下，這東西半夜一直在我房裡漲潮。」","Rhea stole a bag of gold sand from the vault. Next morning she lugged it back. “Your Majesty, the tide came in twice in my bedroom.”","レイアは王庫から金砂を盗んだ。翌朝しょげて返しに来た。「陛下、寝室で二度も満潮になりました」","레아는 왕실에서 금모래를 훔쳤다가 아침에 도로 가져왔다. “폐하, 밤새 제 침실에 밀물이 두 번이나 들었어요.”","Rea robó un saco de arena dorada. Al amanecer lo devolvió. «Majestad, anoche subió la marea dos veces en mi cuarto»."],
    ["女王沒罰她，只請她找出沙海失去的岸。直到澪帶來藍瓶，她才看懂，瓶口那圈鹽漬正好補上王庫地圖的缺口。","The queen asked her to find the missing shore. Only when Mio arrived did Rhea see how the salt ring on the blue bottle fit the royal map.","女王の望みは消えた岸を探すこと。ミオの青い瓶の口についた塩の輪が、王家の地図の穴にぴたりとはまった。","여왕은 사라진 해안을 찾아 달라고 했다. 미오가 가져온 푸른 병의 소금 자국이 왕실 지도의 빈 곳에 꼭 맞았다.","La reina le pidió buscar la costa perdida. El anillo de sal de la botella azul de Mio encajaba en el hueco del mapa real."],
    ["蕾雅拿整袋金砂在海上鋪出一條淺灘。只留下一粒縫進鞋底。此後每當她迷路，左腳總會先濕。","Rhea poured the gold into the sea to form a sandbar. She sewed one grain into her shoe. Now when she gets lost, her left foot gets wet.","金砂を海にまき浅瀬を作った。一粒だけ靴底に縫い込んだ。それから迷うと左足がぬれる。","레아는 금모래로 여울을 만들고 한 알만 신발에 꿰맸다. 이제 길을 잃을 때면 왼발부터 젖는다.","Rea formó un banco de arena y cosió un solo grano a su zapato. Ahora, cuando se pierde, se le moja el pie izquierdo."],
    ["雲下來信","Letters below the clouds","雲の下の手紙","구름 아래의 편지","Cartas bajo las nubes"],
    ["艾莉絲的飛空艇只送兩樣東西，急件和沒人肯送的信。白鷺號失蹤後，她每天都收到一封寄給那艘船的早安。","Iris flew express mail and letters nobody else would take. After the Egret vanished, someone still sent it a good morning every day.","アイリスの船が運ぶのは速達と誰も運びたがらない手紙。消えた白鷺号に毎朝「おはよう」が届いた。","아이리스는 속달과 남들이 꺼리는 편지만 날랐다. 백로호가 사라진 뒤에도 매일 배 앞으로 아침 인사가 왔다.","Iris llevaba correo urgente y cartas que nadie aceptaba. Aun desaparecida, la Garza recibía un «buenos días» diario."],
    ["凱爾不肯承認是他寫的。艾莉絲翻出當年兩人一起被留校的檢討書。兩張紙上的「早」都多了一橫。","Kael denied writing them. Iris produced their old detention slips. He still drew a little sun inside every O.","カエルは否定した。アイリスが二人の昔の反省文を取り出す。どちらも「お」の中に小さな太陽があった。","카엘은 자기가 쓴 게 아니랬다. 아이리스가 옛 반성문을 꺼냈다. 동그라미 안에 해를 그리는 버릇이 그대로였다.","Kael lo negó. Iris sacó sus viejos partes de castigo. Seguía dibujando un sol dentro de cada O."],
    ["她把信綁上引航燈，一盞盞降到霧裡。收件回條升回來時，滿紙都是不同筆跡的「也祝你早安」。","She lowered each letter into the fog on a lantern. The receipt came back covered in different hands, all saying “Good morning to you too.”","灯に手紙を結んで霧へ降ろした。受領書は何人もの筆跡で「そちらもおはよう」と埋まっていた。","등불에 편지를 매달아 안개 속으로 내렸다. 돌아온 수령증에는 저마다 다른 글씨로 “당신도 좋은 아침”이 적혀 있었다.","Bajó las cartas con faroles. El recibo volvió con muchas letras distintas que decían «Buenos días a ti también»."],
    ["楓林裡的潮聲","Tides in the maples","楓の潮騒","단풍숲 파도 소리","Marea entre arces"],
    ["菲記得林裡每隻鳥的叫聲。那天瀑布後面傳來海鷗的聲音。最近的海，得走上整整七天。","Faye knew every bird in the forest. A gull cried behind the falls. The nearest sea was seven days away.","フェイは森の鳥をすべて知っている。滝の裏でカモメが鳴いた。一番近い海まで歩いて七日もかかる。","페이는 숲의 새소리를 모두 알았다. 폭포 뒤에서 갈매기가 울었다. 바다까지는 걸어서 이레였다.","Faye conocía cada ave del bosque. Oyó una gaviota tras la cascada. El mar quedaba a siete días de camino."],
    ["她和花奈在岩縫裡找到一株只長在船板上的鹽花。花奈湊近聞了聞，小聲說出了一個水手的名字。","She and Hana found a salt bloom that grew only on ship planks. Hana leaned close and whispered a sailor’s name.","ハナと岩間で船板にしか咲かない塩の花を見つけた。香りをかいだハナが船乗りの名をつぶやいた。","하나와 바위틈에서 선판에만 피는 소금꽃을 찾았다. 향을 맡은 하나가 선원의 이름을 속삭였다.","Con Hana encontró una flor de sal que solo crecía en cubiertas. Hana la olió y susurró el nombre de un marinero."],
    ["菲沿著水道繫上紅楓葉。天亮時，最後一片已經飄上白鷺號甲板。那隻海鷗終於肯放過她的午餐。","Faye marked the channel with red leaves. At dawn the last one reached the Egret. The gull finally left her lunch alone.","水路に赤い楓を結んだ。朝には最後の一枚が白鷺号に届いた。カモメもようやく弁当を狙わなくなった。","물길에 붉은 단풍잎을 매달았다. 새벽에 마지막 잎이 백로호에 닿았다. 갈매기도 드디어 도시락을 포기했다.","Marcó el canal con hojas rojas. Al alba la última llegó a la Garza. La gaviota por fin dejó su almuerzo en paz."],
    ["借走的一分鐘","A borrowed minute","借りた一分","빌려 온 1분","Un minuto prestado"],
    ["賽琳替星塔保管一分鐘。老師說，只有當整座城都捨不得今天結束，才能把它放進鐘裡。","Selene kept a spare minute in the spire. Her teacher said to spend it only when the whole city wished the day would stay.","セレーネは塔で一分を預かっていた。街中が今日の終わりを惜しむ時だけ使えと師匠は言った。","셀레네는 탑에서 1분을 보관했다. 온 도시가 오늘이 끝나길 아쉬워할 때만 쓰라고 스승은 말했다.","Selene guardaba un minuto. Su maestra dijo que lo gastara solo si toda la ciudad deseaba prolongar el día."],
    ["白鷺號就要撞礁時，她沒問過任何人。第十三聲鐘保住了那艘船，卻讓它困在同一分鐘裡。","As the Egret neared the reef, she asked no one. The thirteenth chime saved the ship and trapped it in one repeating minute.","白鷺号が岩礁に迫った時、誰にも聞かずに使った。十三度目の鐘は船を救い、同じ一分に閉じ込めた。","백로호가 암초에 부딪히기 직전 혼자 결정했다. 열세 번째 종은 배를 구했지만 같은 1분에 가뒀다.","Al ver la Garza junto al arrecife no consultó a nadie. La campanada extra salvó la nave y la atrapó en un minuto sin fin."],
    ["她向雪音借來一拍休止，雙手終於鬆開鐘擺。露娜在塔下等著，保溫瓶裡的茶還熱。","She borrowed a beat of silence from Yukine and let go of the pendulum. Luna waited downstairs with tea that was still hot.","ユキネから一拍の休符を借りて振り子を放した。塔の下でルナが待っていた。お茶はまだ温かい。","유키네에게 한 박자 쉼을 빌려 추를 놓았다. 탑 아래에 루나가 기다리고 있었다. 차는 아직 따뜻했다.","Pidió un silencio a Yukine y soltó el péndulo. Luna esperaba al pie de la torre. El té aún estaba caliente."],
    ["不賣的票","A ticket kept","売らない切符","팔지 않는 표","Un billete sin precio"],
    ["諾拉能把北風賣給雪城。唯獨櫃台上那張白鷺號回程票，再高的價她也只肯搖頭。","Nora could sell north wind to a snow town. No price could buy the Egret return ticket on her counter.","ノラは雪国に北風を売れる。だが店先の白鷺号の帰り切符だけは、いくら積まれても首を横に振る。","노라는 눈의 도시에 북풍도 팔았다. 하지만 백로호 귀환 표만큼은 아무리 값을 불러도 고개를 저었다.","Nora vendía viento del norte en la nieve. Nadie podía comprar el billete de vuelta de la Garza que guardaba en el mostrador."],
    ["薇拉認出那是父親多年前贈給船員的空白票。背面的細字寫著，持票者可攜全船親友同行。","Vera recognized the blank ticket her father gave the crew. Fine print admitted every friend and relative aboard.","ヴェラの父が船員に贈った切符だった。裏には小さく、乗り合わせた家族も友人も皆有効とある。","베라는 아버지가 선원에게 준 표를 알아봤다. 뒷면에는 배에 탄 가족과 친구 모두 동행할 수 있다고 적혀 있었다.","Vera reconoció el billete que su padre dio a la tripulación. La letra pequeña permitía viajar con todos sus seres queridos."],
    ["諾拉把自己的名字填進去，第一次關店，坐上艾莉絲的飛空艇。「我是去接朋友的。收費的事明天再說。」","Nora signed it, closed shop for the first time and boarded Iris’s airship. “I’m collecting friends. Fees can wait.”","ノラは名を書き、初めて店を閉めアイリスの船に乗った。「友達を迎えに行くの。お勘定は明日」","노라는 이름을 적고 처음으로 가게를 닫은 뒤 아이리스의 배에 올랐다. “친구들을 데리러 가. 계산은 내일 해.”","Nora firmó, cerró por primera vez y subió a la aeronave de Iris. «Voy a recoger amigos. Las cuentas pueden esperar»."],
    ["消失的影子","Missing shadow","消えた影","사라진 그림자","La sombra perdida"],
    ["凜追了三晚的黑影，終於在城牆上逮到它。那影子抬手捂住左耳。凜看著自己也正抬起的手，背脊發涼。","Rin cornered the shadow after three nights. It covered its left ear. So did she.","三晩追った影を城壁で捕まえた。影が左耳を押さえた。リンの手も同じ動きをしていた。","린은 사흘 만에 그림자를 몰아붙였다. 그림자가 왼쪽 귀를 막았다. 자신의 손도 그랬다.","Rin acorraló a la sombra tras tres noches. Se tapó el oído izquierdo. Rin vio su propia mano haciendo lo mismo."],
    ["雷真在牆外敲鼓試拍。每一下，影子都早她一步轉身。原來它活在下一分鐘，正拚命替她指路。","Raijin tested a drum outside. With every beat the shadow turned first. It lived a minute ahead and was trying to lead her.","外でライジンが太鼓を試す。影は一拍先に振り向いた。一分先の世界から道を教えているのだ。","밖에서 라이진이 북을 쳤다. 그림자는 매번 먼저 돌아봤다. 1분 앞에서 길을 알려 주는 중이었다.","Raijin probaba un tambor. A cada golpe la sombra giraba antes que ella. Vivía un minuto por delante y le indicaba el camino."],
    ["凜跟著影子爬進鐘樓，拔掉卡住齒輪的髮夾。影子回到腳下前，偷偷比了個勝利手勢。","Rin followed it up the tower and pulled a hairpin from the gears. Before rejoining her feet the shadow flashed a tiny V.","影を追って鐘楼に上り、歯車から髪留めを抜いた。足元に戻る前に影が小さくピースをした。","린은 그림자를 따라 종탑에 올라 톱니 사이의 머리핀을 뽑았다. 그림자는 발밑으로 돌아오기 전 살짝 브이를 그렸다.","Rin la siguió y sacó una horquilla del engranaje. Antes de volver a sus pies la sombra hizo una V."],
    ["第十七把椅子","The seventeenth chair","十七番目の椅子","열일곱 번째 의자","La silla diecisiete"],
    ["薇拉每次辦舞會都留一把空椅。父親說，海上歸來的人不該站著等主人添座。","Vera always left one chair empty. Father used to say nobody returning from sea should have to wait for a seat.","ヴェラは舞踏会で一席空ける。海から帰った人を立って待たせるなと父は言った。","베라는 무도회마다 한 자리를 비웠다. 바다에서 돌아온 이를 서서 기다리게 하지 말라는 아버지 말씀이었다.","Vera dejaba una silla libre en cada baile. Su padre decía que nadie que volviera del mar debía esperar de pie."],
    ["午夜，空椅子底下開始滴水。她蹲下去聽，父親的聲音從地磚下傳來，正念著全船的名字。","At midnight the empty chair dripped. She knelt. Beneath the tiles her father was reading the crew roll.","真夜中、空席から水が滴った。床に耳を寄せると、父が乗組員の名を読み上げていた。","자정에 빈 의자에서 물이 떨어졌다. 바닥에 귀를 대자 아버지가 선원 명부를 읽고 있었다.","A medianoche goteó la silla. Bajo las baldosas oyó a su padre pasando lista a la tripulación."],
    ["她請諾拉取來回程票，自己捲起袖子搬椅子。天亮前，整條碼頭都擺好了熱湯和座位。","She sent Nora for the ticket and rolled up her sleeves. By dawn the pier was lined with chairs and hot soup.","ノラに切符を頼み、袖をまくった。夜明けには桟橋いっぱいに椅子と温かいスープが並んだ。","노라에게 표를 부탁하고 소매를 걷었다. 동틀 무렵 부두에는 의자와 따뜻한 수프가 가득했다.","Pidió a Nora el billete y se remangó. Al alba todo el muelle tenía sillas y sopa caliente."],
    ["女王的耳環","The queen’s earring","女王の耳飾り","여왕의 귀걸이","El pendiente de la reina"],
    ["艾絲翠加冕那天，海從王國地圖上消失。母親留下的貝殼耳環裡，浪聲也停了。","At Astra’s coronation the sea vanished from the kingdom’s map. Even the shell from her mother fell silent.","アストラの戴冠式の日、地図から海が消えた。母の貝の耳飾りも波音を失った。","아스트라의 대관식 날 지도에서 바다가 사라졌다. 어머니가 남긴 조개 귀걸이에서도 파도 소리가 멎었다.","El día de su coronación Astra vio desaparecer el mar del mapa. Hasta la caracola de su madre enmudeció."],
    ["蕾雅歸還金砂時，耳環裡傳來求救聲。女王認得那個教她打水手結的人。如今他是白鷺號的船長。","When Rhea returned the sand, a call came through the shell. It was the man who taught her knots, now captain of the Egret.","レイアが砂を返すと貝が助けを呼んだ。結び方を教えてくれた人だ。今は白鷺号の船長だ。","레아가 모래를 돌려주자 조개에서 구조 요청이 들렸다. 매듭을 가르쳐 준 사람, 지금의 백로호 선장이었다.","Cuando Rea devolvió la arena, la caracola pidió auxilio. Era quien le enseñó los nudos, hoy capitán de la Garza."],
    ["她拆下王冠上的海藍石，嵌進凱爾的羅盤。王冠輕了一半。她轉頭吩咐畫師，先把海畫回來。","She set her crown’s aquamarine in Kael’s compass. The crown felt half as heavy. “Paint the sea back in,” she said.","王冠の青い石をカエルの羅針盤にはめた。半分軽くなった冠を直し、絵師に海を描き戻すよう命じた。","왕관의 보석을 카엘의 나침반에 끼웠다. 반으로 가벼워진 왕관을 바로 쓰고는 바다를 다시 그리라 했다.","Puso la aguamarina de su corona en la brújula de Kael. La corona pesaba la mitad. «Volved a pintar el mar»."],
    ["記得名字的花","Flowers remember","名を覚える花","이름을 기억하는 꽃","Flores con memoria"],
    ["花奈替遠行的人調香。出門那天聞一次，回家再聞一次，忘了的事就會像種子一樣發芽。","Hana made perfumes for travelers. One breath on departure and another on return. Forgotten things would sprout like seeds.","ハナは旅人に香りを作る。行きと帰りに一度ずつかげば忘れたことが芽吹く。","하나는 여행자를 위한 향을 만들었다. 떠날 때 한 번, 돌아와 한 번 맡으면 잊은 일이 싹을 틔웠다.","Hana hacía perfumes de viaje. Un soplo al salir y otro al volver hacían brotar los recuerdos."],
    ["瀑布邊的鹽花聞起來像烤焦的吐司。那是澪的弟弟指定的味道。「姊姊做早餐的時候，家裡就是這個味。」","The salt flower smelled of burnt toast. Mio’s brother had insisted on that scent. “That’s home when my sister cooks.”","塩の花は焦げたパンの匂いがした。ミオの弟の注文だ。「姉ちゃんが朝ごはんを作ると家はこの匂い」","소금꽃에서 탄 식빵 냄새가 났다. 미오의 동생이 꼭 원했던 향이다. “누나가 아침을 만들면 집에서 이 냄새가 나요.”","La flor olía a tostada quemada. El hermano de Mio había insistido. «Así huele mi casa cuando cocina mi hermana»."],
    ["她把香氣分裝給路西安。最後一瓶沒封口，因為菲說，迷路的海鷗也需要有人替牠留門。","She bottled the scent for Lucien. Faye asked her to leave one open. Lost gulls needed a door home too.","リュシアンに香りを小分けした。迷子のカモメにも帰り道を、とフェイに頼まれ一本だけ蓋を開けた。","루시안에게 향을 나눠 줬다. 길 잃은 갈매기도 돌아올 길이 필요하다는 페이의 말에 한 병은 열어 뒀다.","Envasó el aroma para Lucien. Dejó un frasco abierto. Faye decía que las gaviotas perdidas también necesitaban una puerta."],
    ["沒有寫下的音","An unwritten note","書かれなかった音","적지 않은 음","La nota ausente"],
    ["雪音一向把曲譜寫得滿滿的。只有母親留下的搖籃曲，每隔十二拍就空一格，像有人悄悄擦掉一個音。","Yukine filled every bar. Only Mother’s lullaby left a space after twelve beats, as if a note had been rubbed away.","ユキネは譜面を音で埋める。母の子守歌だけは十二拍ごとに一音消したような空白がある。","유키네는 악보를 빼곡히 채웠다. 어머니의 자장가만 열두 박자마다 한 음을 지운 듯 비었다.","Yukine llenaba cada compás. Solo la nana de su madre dejaba un hueco tras doce pulsos, como una nota borrada."],
    ["雷真拿鼓來合奏。第十三拍，兩人同時停手。湖底卻傳來一聲船鐘，像遲到了好久的伴奏。","Raijin joined on drums. They stopped together on beat thirteen. A ship’s bell answered from the lake bed, impossibly late.","ライジンの太鼓と合わせ、十三拍目で二人は止まった。遅れた伴奏のように湖底で船の鐘が鳴った。","라이진의 북과 맞춰 열세 번째 박에 둘 다 멈췄다. 오래 기다린 반주처럼 호수 밑에서 뱃종이 울렸다.","Raijin la acompañó al tambor. Al pulso trece ambos callaron. Una campana naval respondió desde el fondo del lago."],
    ["雪音把那一拍借給賽琳。母親原來每次唱到這裡，都在等她接唱。這次，整片海替她唱了下去。","She lent that silence to Selene. Mother had always paused for her to sing along. This time the whole sea sang.","その一拍をセレーネに貸した。母はいつも娘の歌声を待っていたのだ。今度は海が続きを歌った。","한 박자를 셀레네에게 빌려줬다. 어머니는 그때마다 딸이 따라 부르길 기다렸다. 이번에는 바다가 이어 불렀다.","Prestó el silencio a Selene. Su madre siempre esperaba que ella cantara. Esta vez cantó el mar entero."],
    ["一顆多餘的星","One star too many","余分な星","남는 별 하나","Una estrella de más"],
    ["二十五歲的研究生克萊兒每晚都在泳池底下數星星。「水面會晃？這種事我當然知道。」可是今晚，水裡比天上多了一顆。","Claire, a 25-year-old graduate student, counted stars underwater. “Of course I know water ripples!” But tonight the pool held one more star than the sky.","大学院生クレアは二十五歳。夜はプールの底から星を数える。「水面が揺れるくらい知ってるわよ！」今夜は水の中に一つ多かった。","스물다섯 대학원생 클레어는 수영장 바닥에서 별을 셌다. “물결 정도는 나도 알아!” 그런데 오늘은 물속에 별이 하나 더 있었다.","Clara, estudiante de posgrado de 25 años, contaba estrellas bajo el agua. «¡Ya sé que hay ondas!» Pero esa noche la piscina tenía una estrella de más."],
    ["她爬上鐘樓校準望遠鏡，髮夾滑進齒輪。凜送回來時，她紅著臉塞給凜一張防水星圖。「才沒有特地替澪畫。」","A hairpin slipped into the clock as she adjusted the telescope. When Rin returned it, Claire blushed and handed over a waterproof chart. “I didn’t draw it just for Mio!”","望遠鏡を直す時に髪留めが歯車に落ちた。届けに来たリンに赤い顔で防水星図を渡した。「ミオのために描いたんじゃないから！」","망원경을 맞추다 핀이 톱니에 빠졌다. 돌려주러 온 린에게 얼굴을 붉히며 방수 성도를 건넸다. “미오 때문에 그린 거 아니거든!”","Al enfocar el telescopio perdió la horquilla entre los engranajes. Cuando Rin la devolvió, le pasó un mapa impermeable, sonrojada. «¡No lo dibujé para Mio!»"],
    ["那顆星其實是白鷺號的桅燈。論文印出來那天，澪發現自己被寫進了致謝。字很小，旁邊還畫了一顆金星。","The star was the Egret’s mast light. In the printed thesis Mio found her name in tiny acknowledgments, beside a gold star.","星の正体は白鷺号の灯だった。論文の謝辞にミオは小さな自分の名前を見つけた。金の星が一つ添えてあった。","그 별은 백로호의 돛대 불빛이었다. 미오는 논문 감사의 글에서 아주 작은 자기 이름과 금빛 별을 찾았다.","La estrella era la luz del mástil de la Garza. En los agradecimientos de la tesis Mio encontró su nombre, diminuto, junto a una estrella de oro."],
    ["寫給海的早安","Good morning, sea","海への挨拶","바다에 보낸 인사","Buenos días, mar"],
    ["凱爾每天替赤帆船塢升旗，再躲進艙房寫一行字。袖口沾滿了墨，他卻堅稱自己只是在修羅盤。","After raising the flag Kael slipped below to write one line. Ink on both cuffs, he insisted he was fixing his compass.","カエルは旗を揚げると船室で一行書く。袖はインクだらけなのに羅針盤を直していると言い張った。","카엘은 깃발을 올리고 선실에서 한 줄을 썼다. 소매에 잉크가 가득한데도 나침반을 고쳤다고 우겼다.","Tras izar la bandera Kael bajaba a escribir una línea. Con los puños manchados de tinta insistía en que arreglaba su brújula."],
    ["年輕時他差點放棄航海。白鷺號的老船長每天敲他艙門，從不催他起床，只說一聲早安。","He nearly gave up sailing once. The Egret’s captain knocked each morning. No orders to get up, just a good morning.","航海を諦めかけた頃、白鷺号の老船長は毎朝扉をたたいた。起きろとは言わず、おはようとだけ。","한때 항해를 포기하려 했다. 백로호의 노선장은 아침마다 문을 두드렸다. 일어나란 말 대신 아침 인사만 했다.","Una vez casi dejó de navegar. El capitán de la Garza llamaba cada mañana. Nunca le ordenó levantarse. Solo le daba los buenos días."],
    ["女王的寶石讓指針轉向水底。凱爾降下赤帆，對著海面敲了三下。這一次，門從另一邊打開了。","The queen’s gem pointed the needle down. Kael lowered the red sail and knocked three times on the sea. This time the door opened from inside.","女王の石で針は海底を指した。赤い帆を下ろし海を三度たたいた。今度は向こうから扉が開いた。","여왕의 보석이 바늘을 아래로 이끌었다. 붉은 돛을 내리고 바다를 세 번 두드렸다. 이번에는 안에서 문이 열렸다.","La joya real apuntó al fondo. Kael arrió la vela roja y llamó tres veces al mar. Esta vez la puerta se abrió desde dentro."],
    ["忘記回家的醫師","The doctor’s address","医師の帰る場所","집을 잊은 의사","La dirección del médico"],
    ["路西安能背出傷患的名字和住址。輪到自己填返鄉名冊，他卻在地址那欄停了很久。","Lucien knew every patient’s name and address. On his own homecoming form he stared at the empty address line.","リュシアンは患者全員の住所と名前を言える。自分の帰郷届の住所欄だけはなかなか埋まらない。","루시안은 환자들의 이름과 주소를 다 외웠다. 정작 자신의 귀향 신청서 주소란에서는 한참 멈췄다.","Lucien recordaba el nombre y domicilio de cada paciente. En su propia ficha de regreso dejó la dirección en blanco."],
    ["花奈的香瓶喚醒了從霧中漂來的水手。他們輪流描述自己的家，直到雷真問他，「你還記得我們的老地方嗎？」","Hana’s scents woke the drifting sailors. Each described home. Then Raijin asked him, “Remember our old place?”","ハナの香りで漂着した船員が目を覚まし、家の話をした。ライジンが医師に聞いた。「俺たちの場所は覚えてるか？」","하나의 향으로 깨어난 선원들이 집 이야기를 했다. 라이진이 그에게 물었다. “우리 옛날 아지트 기억나?”","Los aromas de Hana despertaron a los náufragos. Cada uno describió su hogar. Entonces Raijin le preguntó «¿Recuerdas nuestro rincón?»."],
    ["他想起競技場後門漏雨的長椅，還有總有人替他留的半個麵包。路西安在地址欄寫下「北門，第三張椅子」。","He remembered the leaky bench and half a loaf always saved for him. He wrote “North gate, third bench.”","雨漏りする長椅子と、いつも残してくれた半分のパン。「北門、三つ目のベンチ」と書いた。","비가 새는 벤치와 늘 남겨 주던 빵 반쪽이 떠올랐다. “북문 세 번째 벤치”라고 적었다.","Recordó el banco bajo la gotera y el medio pan que siempre le guardaban. Escribió «Puerta norte, tercer banco»."],
    ["不響的決勝鼓","The silent drum","鳴らない太鼓","울리지 않은 북","El tambor callado"],
    ["雷真每場比賽都在開打前數自己的心跳。昨晚第十二下之後，整座競技場的人都停在了半空中，連歡呼聲也懸著。","Raijin counted heartbeats before every fight. After twelve last night the crowd froze mid-leap, a cheer still hanging in the air.","ライジンは試合前に鼓動を数える。昨夜は十二で観客が宙に止まり、歓声まで浮かんだ。","라이진은 경기 전 심장 소리를 셌다. 어젯밤 열두 번 뒤 관객들이 공중에 멈췄다. 함성까지 떠 있었다.","Raijin contaba sus latidos antes del combate. Anoche, al duodécimo, el público quedó suspendido en pleno salto, con el grito en el aire."],
    ["他向雪音學了最難的一招，該敲鼓時把手收回來。練到第七次，凜的影子終於和她踩在同一塊磚上。","Yukine taught him his hardest move, holding back a beat. On the seventh try Rin’s shadow landed on her tile.","ユキネに一番難しい技を習った。打つ瞬間に手を引く。七度目でリンと影が同じ石を踏んだ。","유키네에게 가장 어려운 기술을 배웠다. 북을 칠 순간 손을 거두는 것. 일곱 번째에 린과 그림자가 같은 돌을 밟았다.","Yukine le enseñó lo más difícil, contener un golpe. Al séptimo intento Rin y su sombra pisaron la misma baldosa."],
    ["鐘聲停下，觀眾的雙腳終於落地。雷真卻先跑向北門。他把熱麵包掰成兩半，大的那半照舊留給路西安。","When the bells fell quiet the crowd landed. Raijin raced north and split a warm loaf. As always the bigger half was Lucien’s.","鐘がやんで観客が着地した。北門へ走りパンを割る。いつも通り大きい方はリュシアンに。","종이 멎자 관객들이 땅에 내려왔다. 라이진은 북문으로 달려가 빵을 쪼갰다. 큰 쪽은 언제나 루시안 몫이었다.","Callaron las campanas. El público tocó tierra. Raijin corrió al norte y partió un pan caliente. Como siempre, el trozo grande era para Lucien."],
    ["慢半拍的懷錶","A Half Beat Late","半拍遅れの時計","반 박자 늦은 시계","Medio compás tarde"],
    ["緹娜把懷錶拆到最後一顆螺絲。一粒鹽在齒輪上跳舞，跳的恰巧是失蹤那艘船的呼號。","Tina took out the last screw. A grain of salt danced on the gear, tapping out the missing ship’s call sign.","ティナが最後のねじを外すと、塩の粒が歯車の上で行方不明の船の符号を刻んだ。","티나가 마지막 나사를 풀자 소금 알갱이가 톱니 위에서 실종된 배의 호출 부호를 쳤다.","Al sacar Tina el último tornillo, un grano de sal bailó sobre el engranaje al ritmo de la señal del barco perdido."],
    ["她每多修好一隻鐘，求救聲就輕一點。於是她給學院開了張估價單，工項寫的是「讓全城慢半拍」。","Each clock she fixed made the cry fainter. Her estimate for the academy read, “Slow the whole city by half a beat.”","時計を直すたび声は弱まった。学院に出した見積書には「街を半拍遅らせる」と書いた。","고칠수록 소리가 작아졌다. 학원에 낸 견적서에는 도시 전체를 반 박자 늦춘다고 적었다.","A cada reloj reparado, la llamada se oía menos. El presupuesto decía «Retrasar la ciudad medio compás»."],
    ["鐘舌懸在半空。遠處的瑪蓮舉起手，讓她再等一等。這回，海上傳回第二個人的聲音。","The clapper hung still. Marlene held up a hand for silence. A second voice answered from the sea.","鐘の舌が止まる。マレーネが手で待てと告げた。海から二人目の声がした。","종이 멎었다. 마를렌이 기다리라고 손을 들었다. 바다에서 두 번째 목소리가 들렸다.","El badajo quedó inmóvil. Marlene pidió silencio. Del mar llegó una segunda voz."],
    ["等一聲回家","A Light Low on the Water","水際の明かり","물가의 불빛","Una luz a ras del agua"],
    ["前任守望長留下兩盞燈。瑪蓮每晚只點一盞，另一盞收在床下，燈芯一直是乾的。","Her predecessor left two lamps. Marlene lit one each night. Under her bed the second wick stayed dry.","先代が残した灯りは二つ。毎夜一つを灯し、もう一つは寝台の下にしまった。","전임자가 등불 둘을 남겼다. 매일 밤 하나만 켜고 나머지는 침대 밑에 두었다.","Su antecesor dejó dos lámparas. Encendía una cada noche y guardaba la otra bajo la cama."],
    ["緹娜借來半拍寂靜。瑪蓮聽見有人敲鍋沿，聲音比浪還低。原來從底艙的窗口看不見塔頂。","In Tina’s half beat of silence, a spoon rang on a pot below the waves. The tower was invisible from the galley.","半拍の静けさに鍋をたたく音。船底の窓から塔は見えなかった。","반 박자의 고요 속에 솥을 두드리는 소리가 났다. 배 밑창에선 탑이 보이지 않았다.","En el silencio oyó una cuchara contra una olla. Desde la cocina no se veía la torre."],
    ["她把第二盞燈綁在小艇上，划到海霧裡。這一次，她等到鍋沿叮叮響了兩聲才掉頭。","She tied the second lamp to a skiff and rowed into the fog. This time she waited for two chimes before turning home.","もう一つの灯りを小舟に結び霧へ出た。鍋が二度鳴るまで待って引き返した。","남은 등불을 배에 달고 안개로 들어갔다. 두 번의 대답을 듣고서야 돌아섰다.","Ató la otra lámpara al bote y remó hacia la niebla. Esta vez esperó dos repiques antes de virar."],
    ["寄給拆掉的房子","A Letter to a Demolished House","取り壊した家へ","허물어진 집 앞으로","Carta a una casa derribada"],
    ["紫苑在星墨書庫值夜，抽屜裡有封信每隔一刻鐘就退回來。收件處寫著「零號渡口，會唱歌的第三級石階」。石階是她親手從地籍簿上刪的。那天拆渡口，工人說底下什麼也沒有，她連鞋都沒換就蓋了章。","On night duty Shion found the same letter back in her drawer every fifteen minutes. It was addressed to the third singing step at Pier Zero. She had struck that very step from the register without even putting on her walking shoes.","夜番の紫苑の引き出しに、十五分おきに同じ手紙が戻る。宛先は「零番桟橋、歌う石段の三段目」。現地へ行く靴も履かず、台帳から消したのは彼女だった。","야간 당직을 서던 시온의 서랍에 십오 분마다 같은 편지가 돌아왔다. ‘0번 부두, 노래하는 돌계단 셋째 칸 앞.’ 현장에 갈 신발조차 신지 않고 대장에서 그 계단을 지운 것은 시온이었다.","Cada cuarto de hora volvía la misma carta al cajón de Shion. Iba dirigida al tercer peldaño cantor del muelle Cero. Ella misma lo había borrado del registro sin siquiera calzarse para ir a verlo."],
    ["花奈聞過信封，從花房借來一盆鹽菫。花根只往石縫裡的淡水長。紫苑抱著花在廢墟蹲了一夜，直到退潮，根鬚才從盆底垂直指向海面。水下有人吹口哨，曲子走到第三小節就停。她吹了第四節，調子跑得很遠。底下笑了。","Hana sniffed the envelope and lent her a salt violet. Its roots sought fresh water in the cracks. At low tide they pointed straight down. A whistle below broke off at the third bar. Shion whistled the fourth, badly. Someone laughed.","花奈が封筒を嗅ぎ、石の隙間の真水を探す塩すみれを貸してくれた。干潮に根が海を指した。水の下の口笛が三小節で止まる。紫苑が四小節目を外すと、下で笑い声がした。","하나는 봉투 냄새를 맡고 돌 틈의 민물을 찾는 소금제비꽃을 빌려줬다. 썰물에 뿌리가 바다를 가리켰다. 물밑의 휘파람이 셋째 마디에서 멎었다. 시온이 넷째 마디를 틀리자 밑에서 누가 웃었다.","Hana olió el sobre y le prestó una violeta de sal. Sus raíces buscaban agua dulce entre las piedras. Al bajar la marea apuntaron al mar. Un silbido se cortó en el tercer compás. Shion desafinó en el cuarto. Alguien se rio abajo."],
    ["石階下原來住著替渡船調笛的老人。信裡是女兒教他吹的新歌。紫苑在簿上添了一欄「退潮時才有的地址」，把第一頁交給琥珀。後來她每天繞道去上班。到第三階時總有一雙擦乾的雨靴，左腳裡塞著一張改過的樂譜。","The old man beneath the steps tuned ferry whistles. His daughter had sent him a new tune. Shion gave Kohaku the first page of a new register for low-tide addresses. Now a dry pair of boots waits for her on step three, corrected music tucked into the left one.","石段の下に住む汽笛の調律師に、娘が新曲を送ったのだ。紫苑は「干潮時の住所」の一頁目を琥珀に託した。今は三段目に乾いた長靴が待っている。左には添削された楽譜が入っている。","계단 밑의 뱃고동 조율사에게 딸이 새 곡을 보냈던 것이다. 시온은 ‘썰물 때의 주소’ 첫 장을 코하쿠에게 건넸다. 이제 셋째 칸엔 말린 장화 한 켤레가 기다린다. 왼쪽 장화엔 고친 악보가 꽂혀 있다.","Bajo los peldaños vivía el afinador de sirenas del ferry. Su hija le mandaba una canción. Shion dio a Kohaku la primera hoja del registro de domicilios de bajamar. Ahora la esperan unas botas secas en el tercer peldaño. En la izquierda hay una partitura corregida."],
    ["不肯落地的郵袋","The Mailbag That Wouldn’t Land","降りたがらない郵袋","내려앉지 않는 우편 가방","La saca que no quería aterrizar"],
    ["琥珀飛了七年，第一次被郵袋拖上天。剛放進紫苑那張新地址，袋口就鼓成了一面帆。她連人帶靴掛在驛站的風向雞上。底下的學徒忙著記錄風向。她喊了三聲「拿梯子」，學徒認真地把三個字也抄進了氣象簿。","In seven years of flying, Kohaku had never been hauled aloft by her own mailbag. Shion’s address sheet turned it into a sail. Dangling from the weathercock, she shouted for a ladder. The apprentice dutifully wrote that in the weather log too.","飛んで七年、郵袋に持ち上げられたのは初めてだ。紫苑の紙一枚で袋は帆になり、琥珀は風見鶏に引っかかった。「はしご！」見習いはそれも気象日誌に書き取った。","비행 칠 년 만에 처음으로 우편 가방이 코하쿠를 들어 올렸다. 시온의 주소 한 장에 가방이 돛처럼 부풀었다. 풍향계에 매달려 사다리를 외쳤더니 견습생은 그것도 기상 일지에 적었다.","En siete años de vuelo, a Kohaku nunca la había levantado su propia saca. La hoja de Shion la convirtió en vela. Colgada de la veleta, gritó que trajeran una escalera. El aprendiz lo anotó también en el parte meteorológico."],
    ["從那個高度看下去，霧裡有兩座一樣的燈塔。一座照著白鷺號，另一座照著空海。瑪蓮用燈問她「看得見哪一座」。琥珀摸到袋底那封一直沒敢寄的辭呈。紙上印的驛站，屋頂也有一隻風向雞，頭卻朝著相反的方向。","From up there the fog held two identical lighthouses. One lit the Heron, the other empty water. Marlene flashed a question. Which could she see? At the bottom of the bag was her unsent resignation. The weathercock on its letterhead faced the wrong way.","上空からは霧の中に同じ灯台が二つ見えた。白鷺号を照らす灯と、空の海を照らす灯。マレーネが光で問う。どちらが見える？　袋の底の出しそびれた辞表には、逆を向いた風見鶏が刷られていた。","안갯속에 똑같은 등대가 둘이었다. 하나는 백로호를, 하나는 빈 바다를 비췄다. 마를렌이 불빛으로 어느 쪽이 보이느냐 물었다. 가방 밑에 넣어 둔 사직서에 인쇄된 풍향계는 거꾸로였다.","Desde arriba se veían dos faros iguales. Uno iluminaba al Garza, el otro al mar vacío. Marlene preguntó con destellos cuál veía. En el fondo de la saca seguía su renuncia sin enviar. La veleta del membrete miraba al revés."],
    ["她把辭呈折成紙飛機，朝第二座燈塔擲去。紙尖穿破倒影，郵袋一下子輕了。白鷺號循著唯一的燈進港時，她在塔頂替瑪蓮扶著燈罩。隔天驛長退回一張濕漉漉的紙，背面批了七天假。琥珀把第一天花在教學徒怎麼架梯子。","She folded her resignation into a plane and pierced the reflection. The bag went slack. As the Heron followed the one true light home, she held the lamp hood for Marlene. Her sodden letter came back with seven days’ leave. On day one she taught the apprentice to set up a ladder.","辞表を紙飛行機にして投げると、鏡像が破れ、袋が軽くなった。白鷺号が一つの灯を頼りに戻る間、琥珀は灯台で傘を支えた。濡れた辞表の裏には七日の休暇。初日は見習いにはしごの掛け方を教えた。","사직서를 종이비행기로 접어 던지자 허상이 찢어지고 가방이 가벼워졌다. 백로호가 하나 남은 불빛을 따라오는 동안 코하쿠는 등갓을 받쳤다. 젖은 사직서 뒷면엔 휴가 칠 일. 첫날은 견습생에게 사다리 놓는 법을 가르쳤다.","Dobló la renuncia en forma de avión y perforó el reflejo. La saca cedió. Mientras el Garza seguía la única luz, sostuvo la pantalla del faro. Su carta empapada volvió con siete días libres. El primero lo dedicó a enseñar al aprendiz a poner una escalera."],
    ["泳道外的星星","Stars Beyond the Lanes","コースの外の星","레인 밖의 별","Estrellas fuera del carril"],
    ["皮皮在大學游泳社負責畫海泳路線。她把第一張圖捲好，塞進星墨書庫的還書箱。紫苑攤開圖，發現終點多了一顆歪歪的星。「那是什麼？」「才不是給你看的，」皮皮耳根發紅，「是給最後一個上岸的人。」","Pip charted open-water courses for her university swim club. Shion found a crooked star past the finish. “That’s not for you,” Pip blushed. “It’s for the last swimmer ashore.”","大学の水泳部で海のコースを描くピピ。紫苑がゴールの先の星を指す。「あんたのためじゃないよ。最後に岸に着く人のため！」","대학 수영부의 바다 코스를 그리는 피피. 시온이 결승선 너머 별을 가리키자 피피가 얼굴을 붉혔다. “마지막에 도착하는 사람을 위한 거야.”","Pip trazaba rutas para el club de natación de la universidad. Shion vio una estrella tras la meta. «Es para quien llegue al final», dijo Pip, sonrojada."],
    ["比賽那天，第三個浮標被潮水帶進了岬角。皮皮游在最前面。她聽見身後有人拍了三下水，立刻翻身往回游。等她們一起摸到岸邊，裁判已經收起碼錶，琥珀卻還舉著那張地圖。","The third buoy drifted past the cape. In the lead, Pip heard three splashes and turned back. When the two swimmers reached shore the clock was packed away, but Kohaku still held up the map.","三つ目のブイが岬に流れた。先頭のピピは三度水をたたく音を聞き、引き返した。二人で着いた時、琥珀はまだ地図を掲げていた。","세 번째 부표가 떠내려갔다. 물을 세 번 치는 소리에 선두였던 피피가 돌아섰다. 둘이 도착했을 때도 코하쿠는 지도를 들고 있었다.","La tercera boya se perdió. Pip oyó tres golpes y retrocedió. Cuando ambas llegaron, Kohaku aún sostenía el mapa."],
    ["星星標的是一輛賣熱可可的攤車。杯子底下寫著今天每個選手的名字。有人問皮皮明年還要不要爭第一。她用杯沿擋住笑：「當然啊。要不然，誰來得及替你們把可可吹涼？」","The star marked a cocoa cart. Each cup bore a swimmer’s name. Would she race for first again? “Of course. Who else could cool your cocoa before you finish?”","星印はココアの屋台。全員の名前入りだ。来年も一位を狙う？「当然よ。先に着かなきゃ、みんなのココアを冷ませないでしょ？」","별은 코코아 가게였다. 컵마다 선수의 이름이 적혀 있었다. “물론 내년에도 일등이지. 그래야 너희 코코아를 식혀 주잖아!”","La estrella señalaba un carrito de cacao con una taza para cada nadador. «¡Claro que quiero ganar! ¿Quién enfriará el cacao si no llego antes?»"],
    ["慢了三秒的鎖匠","The Locksmith Who Lost Three Seconds","三秒遅れの鍵師","3초 늦은 자물쇠공","La cerrajera que perdió tres segundos"],
    ["晶礦城的矮人鎖匠布琳娜，三百歲生日那天，把一把沒鑰匙的銅鎖掛上門。「誰開得比我快，往後一年的早餐都算我的。」皮皮把剛畫好的水道圖攤在桌上，指著一扇沉進海裡的鐵門。「比這把，敢不敢？」布琳娜把嘴裡的吐司嚥下去。「先說好，我不吃葡萄乾。」","On her three hundredth birthday, Brinna, the dwarf locksmith of Crystal Hollow, hung a keyless brass lock on her door. “Beat my time and breakfast is on me for a year.” Pip unrolled a chart and tapped a submerged iron gate. “How about this one?” Brinna swallowed her toast. “Fine. Just so you know, I hate raisins.”","水晶鉱都のドワーフの鍵師ブリンナは、三百歳の誕生日に鍵のない真鍮の錠を店先に掛けた。「わたしより早く開けたら、一年分の朝ご飯をおごるわ」ピピが水路図を広げ、海に沈んだ鉄門を指した。「こっちでもいい？」ブリンナはトーストを飲み込んだ。「先に言っとくけど、干しぶどうは嫌いよ」","수정 광산 도시의 드워프 자물쇠공 브린나는 삼백 번째 생일을 맞아 열쇠 없는 황동 자물쇠를 문에 걸었다. “나보다 빨리 열면 일 년 동안 아침은 내가 살게.” 피피가 지도를 펴서 바닷속 철문을 짚었다. “이걸로 해도 돼?” 브린나가 토스트를 삼켰다. “미리 말해 두는데, 난 건포도 싫어해.”","El día que cumplió trescientos años, Brinna, la cerrajera enana de Ciudad de Cristal, colgó un candado de latón sin llave en su puerta. «Si me ganas, te pago el desayuno un año». Pip abrió un plano y señaló una compuerta sumergida. «¿Te atreves con esta?». Brinna tragó la tostada. «Te aviso que no me gustan las pasas»."],
    ["退潮只給她們七分鐘。緹娜一按錶，布琳娜便聽見鎖裡有兩聲咔噠。第一聲是彈簧，第二聲卻從門後傳來。她立刻停手，敲了三下。門後也回了三下。「慢了喔。」皮皮說。「閉嘴，幫我把繩子綁緊。」她解下腰帶，繞過皮皮凍得發抖的手。","Low tide gave them seven minutes. As Tina started the watch, Brinna heard two clicks. The first was a spring. The second came from behind the gate. She stopped and tapped three times. Three taps answered. “You’re losing time,” said Pip. “Quiet. Tie this tight.” She looped her belt around Pip’s trembling hands.","干潮は七分。ティナが時計を押すと、カチッと二度鳴った。一度目はばね。二度目は扉の向こうだ。ブリンナは手を止めて三度たたいた。返事も三度。「遅れてるよ」「静かに。これをしっかり結んで」ブリンナはベルトを外し、寒さで震えるピピの手に巻いた。","썰물은 7분뿐이었다. 티나가 초시계를 누르자 딸깍 소리가 두 번 났다. 처음은 용수철, 다음은 문 너머였다. 브린나가 세 번 두드리자 똑같이 세 번 돌아왔다. “늦겠는데?” “조용히 해. 이거 꽉 묶어 줘.” 브린나는 허리띠를 풀어 추위에 떠는 피피의 손에 감았다.","Tenían siete minutos de marea baja. Tina puso en marcha el reloj. Brinna oyó dos chasquidos. El primero era un muelle. El segundo venía de detrás de la puerta. Dio tres golpes. Le contestaron con otros tres. «Pierdes tiempo», dijo Pip. «Calla. Ata esto bien». Le envolvió las manos temblorosas con su cinturón."],
    ["門才開了一條縫，受困的郵差就把信袋推了出來。布琳娜先抓住了他的手。緹娜的錶停在七分零三秒。隔天，布琳娜的工坊多了一張早餐桌，桌上三份吐司，全都沒有葡萄乾。「慢了三秒算我輸。」她把椅子踢到皮皮面前。「明天也要來，少一天都不行。」","Through the crack, a stranded postman pushed out his mailbag. Brinna took his hand first. Tina’s watch read seven minutes and three seconds. Next morning there was a table in the shop with three plates of toast. No raisins. “Three seconds over. I lose.” She nudged a chair toward Pip. “You’d better show up tomorrow. Every day, mind you.”","隙間から閉じ込められた郵便屋が鞄を差し出した。ブリンナが先につかんだのは彼の手だった。七分三秒。翌朝、工房に食卓が増え、干しぶどう抜きのトーストが三皿並んだ。「三秒遅れ。わたしの負けね」ピピの前に椅子を押しやる。「明日も来なさいよ。一日も休んじゃだめだからね」","틈 사이로 갇혀 있던 우편배달부가 가방을 밀어냈다. 브린나는 그의 손부터 잡았다. 기록은 7분 3초. 이튿날 공방에는 식탁이 생겼다. 건포도 없는 토스트 세 접시가 놓였다. “3초 늦었으니 내가 졌어.” 피피 앞으로 의자를 밀었다. “내일도 와. 하루도 빠지면 안 돼.”","Un cartero atrapado asomó su saca por la rendija. Brinna le tomó primero la mano. Siete minutos y tres segundos. Al día siguiente había una mesa en el taller con tres platos de tostadas sin pasas. «Me pasé tres segundos. Perdí». Empujó una silla hacia Pip. «Mañana vuelves. Y que no faltes ni un solo día»."],
    ["牽到海上的鈴線","The Bell Line to the Sea","海まで続く鈴の糸","바다로 이어진 방울줄","El hilo que llega al mar"],
    ["每天清晨，紗奈都會走過霧杉森，數一數迷路人的鈴鐺。今天第七顆竟然是濕的。她伸舌尖碰了一下。鹹的。從這裡到海邊，最快也得走三天。","At dawn Sana counted the bells that guided travellers out of Mistpine Forest. The seventh was wet. She touched it with her tongue. Salt. Even at a run, the sea was three days away.","夜明けにサナは霧杉の森で道しるべの鈴を数える。七つ目だけが濡れていた。なめると塩辛い。海までは急いでも三日だ。","새벽마다 사나는 숲에서 길을 알려 주는 방울을 셌다. 일곱째만 젖어 있었다. 혀끝에 소금기가 닿았다. 바다는 사흘이나 걸리는 거리였다.","Al alba Sana contaba los cascabeles que guiaban a los viajeros por el bosque. El séptimo estaba mojado. Lo probó con la lengua. Sal. El mar quedaba a tres días de camino."],
    ["她把鹿角上的紅線拆下來，綁在鈴舌上。線往樹梢飄。伊里歐蹲在高枝上，指著腳下那道狹縫。「有人把船停在你家天花板了。」","She unwound the red thread from her antler and tied it to the clapper. It floated up. Elio crouched on a high branch and pointed into a slit in the air. “Someone’s moored a ship to your ceiling.”","角の赤い糸を鈴の舌に結ぶと、糸は梢へ昇った。枝の上でエリオが空の裂け目を指さした。「君んちの天井に船が停まってるよ」","뿔에 감은 붉은 실을 방울에 매자 실이 위로 떠올랐다. 나뭇가지에 앉은 엘리오가 하늘의 틈을 가리켰다. “네 집 천장에 누가 배를 댔어.”","Ató el hilo rojo de su cornamenta al badajo. El hilo subió hasta la copa. Desde una rama Elio señaló una grieta en el aire. «Alguien ha amarrado un barco a tu techo»."],
    ["紗奈把山徑上的鈴一個個挪到樹頂。濃霧裡，白鷺號依著聲音轉舵。最後一個水手下船才問她怎麼回家。紗奈笑著說，「這棵樹就是我家。」","Sana moved the trail bells into the canopy. In the fog the Egret steered by ear. The last sailor ashore asked how she would get home. “I live in this tree,” she said.","道の鈴を梢へ移すと、白鷺号は霧の中を音で進んだ。最後の水夫が「君はどう帰るんだい」と尋ねた。サナは笑った。「この木がうちよ」","사나는 방울을 나무 위로 옮겼다. 백로호는 안개 속에서 소리를 따라갔다. 마지막 선원이 집에는 어떻게 가냐고 묻자 사나가 웃었다. “이 나무가 우리 집이에요.”","Sana llevó los cascabeles a las copas. Entre la niebla, la Garza siguió el sonido. El último marinero le preguntó cómo volvería a casa. «Vivo en este árbol», dijo sonriendo."],
    ["別縫上那一道口子","Leave One Seam Open","一針だけ残して","한 땀만 남겨 둬","Una puntada menos"],
    ["雲上王城最好的修帆師也有退貨。白鷺號送回的新帆只附一張紙條，「麻煩把上次的破洞補回去。」伊里歐把紙翻過來。背面畫著一隻歪歪的鳥。","Even the best sailmaker in the Sky Citadel got returns. The Egret sent back a new sail with a note. “Please put the hole back in.” Elio turned it over. A lopsided bird was drawn on the back.","雲上の王都随一の帆職人にも返品は来る。白鷺号から戻った新品の帆に「前の穴を戻してください」とあった。エリオが裏返すと、へたな鳥の絵があった。","구름 왕성 최고의 돛장이에게도 반품은 온다. 백로호가 새 돛에 쪽지를 붙여 보냈다. “지난번 구멍을 돌려주세요.” 엘리오가 뒤집어 보니 삐뚤어진 새가 그려져 있었다.","Hasta el mejor velero de la Ciudad Celeste recibía devoluciones. La Garza devolvió la vela nueva con una nota. «Por favor, vuelva a poner el agujero». Elio le dio la vuelta. Había un pájaro torcido."],
    ["伊里歐飛下去找畫鳥的人。璃珞把耳朵貼在帆布上，「舊帆會唱。聽到最高的那聲，就知道船底離礁石還剩兩尺。」他帶了整盒針，卻忘了帶剪刀。","He flew down to find the artist. Lyra pressed an ear to the canvas. “The old sail sang. Its highest note meant two feet of water above the reef.” He had packed a box of needles and no scissors.","絵の主を探しに降りた。リラが帆に耳を当てた。「昔の帆は歌ったの。一番高い音で、岩礁まであと二尺」針は箱いっぱいある。はさみを忘れた。","그림 주인을 찾아 내려가니 리라가 돛에 귀를 댔다. “옛 돛은 노래했어요. 제일 높은 소리가 나면 암초까지 두 자였죠.” 바늘은 한 상자나 챙겼는데 가위가 없었다.","Bajó en busca del artista. Lyra pegó el oído a la lona. «La vela vieja cantaba. La nota más aguda avisaba de que el arrecife estaba a dos pies». Había traído agujas de sobra y ni unas tijeras."],
    ["他用羽尖挑開一針，把紗奈的紅線穿了進去。試航那晚，風一響，全船同時低頭看海。伊里歐悄悄在帆角繡上那隻歪鳥。","With a wingtip he teased out a stitch and threaded Sana’s red cord through it. At the first whistle every sailor looked down. In a corner of the sail Elio stitched a lopsided bird.","翼の先で一針ほどき、サナの糸を通した。風が鳴った瞬間、船員全員が海を見た。帆の隅に、そっとあの鳥を刺繍した。","날개 끝으로 한 땀을 풀어 사나의 실을 끼웠다. 소리가 울리자 온 선원이 바다를 내려다봤다. 엘리오는 돛 귀퉁이에 그 삐뚤어진 새를 수놓았다.","Con la punta del ala deshizo una puntada y pasó el hilo de Sana. Al primer silbido todos miraron al mar. Elio bordó el pájaro torcido en una esquina."],
    ["少譯了一個字","A Word Left Out","訳し忘れた一言","빠뜨린 한마디","La palabra olvidada"],
    ["睡蓮水殿裡，璃珞替人聽貝殼。每只收一枚小錢，替船員傳話免費。今天一顆貝殼連說了七次「回來」，第八次，裡頭有人打了個噴嚏。","At the Lily Palace Lyra interpreted shells for a copper, free for sailors. One shell said “Come back” seven times. On the eighth, someone inside sneezed.","睡蓮の水殿でリラは銅貨一枚で貝の声を訳す。船乗りはただだ。今日の貝は七度「帰って」と言い、八度目にくしゃみをした。","수련 궁전에서 리라는 동전 하나에 조개 소리를 통역한다. 선원은 무료다. 오늘 한 조개가 일곱 번 돌아오라고 하더니 여덟 번째에는 재채기를 했다.","En el Palacio del Lago Lyra traducía conchas por una moneda. A los marineros no les cobraba. Una concha repitió «Vuelve» siete veces. A la octava estornudó."],
    ["她認得那聲音。是札雷克的徒弟。她潛到鐵門前，隔著門問，「你是叫誰回來？」小孩抽了抽鼻子。「錘子。師父叫我別再弄丟了。」","She knew that sneeze. Zarek’s apprentice. She dived to the iron gate. “Who are you calling?” A sniff. “My hammer. Master said not to lose another one.”","ザレクの弟子の声だ。鉄の扉まで潜り「誰に帰ってほしいの？」と聞く。鼻をすする音。「金づち。もうなくすなって師匠に言われたんだ」","자레크의 제자였다. 철문까지 잠수해 물었다. “누굴 부르는 거야?” 훌쩍이는 소리가 났다. “망치요. 스승님이 또 잃어버리지 말랬어요.”","Era el aprendiz de Zarek. Se sumergió hasta la puerta de hierro. «¿A quién llamas?» Un sorbido. «A mi martillo. El maestro dijo que no perdiera otro»."],
    ["潮水把句尾吞了。璃珞在門上敲了三下，等到另一側傳來布琳娜的回音，才對著貝殼慢慢說，「師父說，你先回來。」","The tide had swallowed the last word. Lyra tapped three times on the gate. When Brinna answered from the far side, she spoke slowly into the shell. “Your master says you come home first.”","潮が語尾をさらっていた。リラは扉を三度たたき、向こうからブリンナの返事が来ると、貝にささやいた。「先に君が帰っておいで、だって」","파도가 끝말을 삼켰다. 리라는 문을 세 번 두드렸다. 반대편에서 브린나의 답이 오자 조개에 천천히 말했다. “스승님이 너부터 돌아오래.”","La marea se había tragado la última palabra. Lyra dio tres golpes. Cuando Brinna respondió desde el otro lado, susurró en la concha. «Dice tu maestro que primero vuelvas tú»."],
    ["第七顆鈴","The Seventh Bell","七つ目の鈴","일곱 번째 방울","El séptimo cascabel"],
    ["札雷克的徒弟把錘子掉進潮井了。龍裔鍛星師看著空鉤子，才想起自己昨天說過的話。等他跑到井口，旁邊只剩兩隻整整齊齊的小靴子。","His apprentice had dropped a hammer down the tide well. Staring at the empty hook, Zarek remembered what he had said yesterday. At the well he found two little boots, neatly paired.","弟子が潮井戸に金づちを落とした。空の鉤を見て、ザレクは昨日の自分の言葉を思い出した。井戸端には小さな長靴がきちんとそろえてあった。","제자가 조수 우물에 망치를 빠뜨렸다. 빈 고리를 보던 자레크는 어제 한 말을 떠올렸다. 달려가 보니 작은 장화 두 짝만 가지런히 놓여 있었다.","Su aprendiz había dejado caer un martillo en el pozo de mareas. Al ver el gancho vacío Zarek recordó sus palabras de ayer. Junto al pozo solo quedaban dos botitas bien alineadas."],
    ["他扯下圍裙，對貝殼喊了半天。璃珞只傳回四個字，「把湯煮熱。」他往湯裡放了三回鹽。布琳娜牽著徒弟進門時，兩人各自帶了一把湯匙。","He tore off his apron and shouted into a shell. Lyra sent four words back. “Heat up the soup.” He salted it three times. When Brinna led the boy in, each had a spoon.","前掛けを脱ぎ貝に叫んだ。リラの返事は「スープを温めて」。塩を三度入れた。ブリンナと弟子が手をつないで帰った時、二人とも匙を持っていた。","앞치마를 벗고 조개에 소리쳤다. 리라의 답은 짧았다. “수프를 데워 둬요.” 소금을 세 번이나 넣었다. 브린나가 제자를 데려왔을 때 둘 다 숟가락을 들고 있었다.","Se quitó el delantal y gritó en una concha. Lyra solo contestó «Calienta la sopa». Le echó sal tres veces. Brinna y el chico entraron de la mano, cada uno con una cuchara."],
    ["隔天，失而復得的星鐵錘變成了一顆鈴。徒弟自己刻上「迷路就搖」。紗奈從井裡拉出鈴鐺，嚐了嚐上面的水。「哪個笨蛋把湯倒進來了？」","Next day they forged the recovered star iron into a bell. The boy engraved “Ring if lost.” Sana pulled it out of the well and tasted a drop. “Which fool poured soup down here?”","翌日、戻った星鉄の金づちは鈴に変わった。弟子が「迷ったら鳴らして」と刻んだ。井戸から鈴を引き上げたサナが一滴なめた。「ここにスープを流したの、誰？」","다음 날 되찾은 별철 망치를 녹여 방울을 만들었다. 제자가 ‘길을 잃으면 흔드세요’라고 새겼다. 방울을 건진 사나가 맛을 봤다. “누가 여기 수프를 버렸어?”","Al día siguiente forjaron un cascabel con el hierro recuperado. El niño grabó «Agita si te pierdes». Sana lo sacó del pozo y probó una gota. «¿Qué tonto tiró sopa aquí?»"],
    ["第十三聲鐘沒有再響。白鷺號靠岸時，十八個人從不同方向拉緊同一條纜繩。澪的弟弟跳下船，一眼就認出了她懷裡的藍瓶。「姊，今天早餐換我做吧。」這回花奈記下的香味，是奶油和兩面都沒焦的吐司。","There was no thirteenth chime. As the Egret docked, eighteen people took up the same rope. Mio’s brother spotted the blue bottle in her arms. “Let me make breakfast, Sis.” This time Hana wrote down butter and toast, perfectly golden on both sides.","十三度目の鐘は鳴らなかった。白鷺号が着き十八人が一本の綱を引いた。ミオの青い瓶を見た弟が言った。「姉ちゃん、朝は僕が作るよ」ハナが記した香りはバターと両面きつね色のパンだった。","열세 번째 종은 울리지 않았다. 백로호가 닿자 열여덟 사람이 한 밧줄을 당겼다. 미오가 안은 푸른 병을 본 동생이 말했다. “누나, 오늘 아침은 내가 할게.” 하나가 적은 향은 버터와 양면 다 노릇한 식빵이었다.","No hubo otra campanada. Al atracar la Garza, dieciocho personas tiraron del mismo cabo. El hermano de Mio vio la botella azul en sus brazos. «Hoy preparo yo el desayuno». Hana anotó mantequilla y tostadas, doradas por ambos lados."]
  ];
  const links=[[2,18],[5,0],[9,0],[13,6],[10,0],[11,1],[8,3],[12,15],
    [6,17],[2,13],[4,14],[15,5],[7,16],[3,9],[10,15],[11,7],[12,17],[8,0],[10,19],[20,17],[18,21],[16,25],[4,23],[3,24],[11,25],[21,22]];
  const goals=i=>i>=22?[0,6+i-22,20+i-22,36]:i===21?[0,5,19,36]:i===20?[0,3,14,36]:i>=18?[0,i===18?2:4,i===18?12:16,36]:[0,i<16?i+1:i+17,i<16?i+17:35,36];
  const unlocked=count=>links.reduce((sum,_,i)=>sum+goals(i).slice(0,3).filter(n=>n<=count).length,0)+Number(count>=36);
  if(typeof module!=="undefined"&&module.exports){
    module.exports={pages,links,goals,unlocked};return;
  }
  const $=id=>document.getElementById(id),wardrobe=window.CQWardrobe;
  const book=$("chronicle"),body=$("story-copy"),chapter=$("story-chapter");
  const related=Array.from($("story-links").querySelectorAll("button"));
  let hero=0,part=0;
  const faces=wardrobe.leads.map((lead,i)=>{
    const b=document.createElement("button");
    b.type="button";b.title=lead.name;b.setAttribute("aria-label",lead.name);
    b.onclick=()=>read(i,0);
    $("story-roster").append(b);return b;
  });
  const tabs=["I","II","III","終章"].map((label,i)=>{
    const b=document.createElement("button");
    b.type="button";b.innerHTML="<span>"+label+"</span><small></small>";
    b.onclick=()=>read(hero,i);
    $("story-tabs").append(b);return b;
  });
  const arcs=[
    {name:"零號渡口",ids:[0,2,9,13,3,6],titles:["左腳的靴子","海底的早安","最後一張票"]},
    {name:"留一拍給海",ids:[1,5,11,15,7,12],titles:["另一邊的夏天","隔水合奏","留一拍給海"]},
    {name:"等一聲回家",ids:[4,10,14,8,16,17],titles:["回音","燈影","歸途"]},
    {name:"失址信箱",ids:[18,19,20,21],titles:["夜班","兩座燈塔","低潮郵路"]},
    {name:"第七顆鈴",ids:[22,23,24,25],titles:["鹽味","井底","回信"]}
  ];
  const prequels=["南坡二十六戶燈塔","","魚肚白湯屋","長褲號的第一封信","借來的紅花","","","","","欠一場雨","把春天退回去","","","借工船","國王睡著了","","第七隻銅罐","有鉗茶室"];
  const panel=$("story-content"),tools=document.createElement("nav");
  tools.id="story-edition";tools.setAttribute("aria-label","閱讀模式");
  panel.before(tools);
  let edition="personal",bookmark=null,saveTimer,frame,shortEnding=false;
  const editions=["personal","ensemble","summary"];
  const modes=["個人篇","群像篇","提要"].map((title,i)=>{
    const b=document.createElement("button");
    b.type="button";b.textContent=title;
    b.onclick=()=>{
      if(part===3)shortEnding=i===2;
      else edition=editions[i];
      read(hero,part);
    };
    tools.append(b);return b;
  });
  const plate=document.createElement("img"),sub=document.createElement("div");
  plate.id="story-plate";plate.alt="";plate.hidden=true;plate.onerror=()=>{plate.hidden=true};
  sub.id="story-section";sub.dataset.storyText="";
  chapter.before(plate,sub);
  const focus=document.createElement("button"),progress=document.createElement("span");
  focus.id="story-focus";focus.type="button";focus.textContent="專心讀";
  focus.setAttribute("aria-pressed","false");tools.append(focus);
  progress.id="story-progress";tools.append(progress);
  function position(){
    const max=panel.scrollHeight-panel.clientHeight;
    return max>0?Math.min(1,Math.max(0,panel.scrollTop/max)):1;
  }
  function measure(){
    const percent=Math.round(position()*100);
    progress.textContent=percent+"%";
    tools.style.setProperty("--read",percent+"%");
  }
  function immersive(value){
    book.classList.toggle("reading",value);
    focus.setAttribute("aria-pressed",String(value));
    focus.textContent=value?"看立繪":"專心讀";
  }
  focus.onclick=()=>{
    const t=position();
    immersive(!book.classList.contains("reading"));
    panel.scrollTop=t*(panel.scrollHeight-panel.clientHeight);
    book.scrollTop=0;measure();panel.focus({preventScroll:true});
  };
  const lastKey=()=>"cq-last-chapter-"+wardrobe.reader;
  const resume=document.createElement("button");
  resume.id="story-resume";resume.type="button";resume.hidden=true;
  $("story-roster").after(resume);
  function showBookmark(){
    resume.hidden=true;
    if(document.documentElement.lang!=="zh-Hant")return;
    try{
      const {actor,section,mode}=JSON.parse(localStorage.getItem(lastKey()));
      if(!Number.isInteger(actor)||!wardrobe.leads[actor]||![0,1,2,3].includes(section)||
         !(section===3?mode==="finale":["ensemble","personal"].includes(mode))||goals(actor)[section]>wardrobe.count||
         (section===3?part===3&&!shortEnding:actor===hero&&section===part&&edition===mode))return;
      const mark=section===3?"終章 · 歸航":wardrobe.leads[actor].name+" · "+(mode==="ensemble"?"群像篇":"個人篇")+" "+["I","II","III"][section];
      resume.textContent="接續閱讀　"+mark;
      resume.hidden=false;
      resume.onclick=()=>{if(section===3)shortEnding=false;else edition=mode;read(actor,section)};
    }catch{}
  }
  function savePage(last=false){
    if(!bookmark||!book.open)return;
    try{
      localStorage.setItem(bookmark,String(panel.scrollTop));
      localStorage.setItem(bookmark+"-view",JSON.stringify([panel.scrollHeight-panel.clientHeight,position()]));
      if(last&&panel.scrollTop>0){
        const mode=bookmark.split("-").at(-3);
        localStorage.setItem(lastKey(),JSON.stringify({actor:hero,section:part,mode}));
      }
    }catch{}
  }
  panel.addEventListener("scroll",()=>{
    measure();clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>savePage(true),150);
  },{passive:true});
  new ResizeObserver(measure).observe(panel);
  function read(id,index){
    clearTimeout(saveTimer);
    savePage(true);
    bookmark=null;
    if(part!==index)shortEnding=false;
    hero=id;part=index;
    const lead=wardrobe.leads[id],earned=wardrobe.count,required=goals(id);
    const lang=Math.max(0,["zh-Hant","en","ja","ko","es"].indexOf(document.documentElement.lang));
    const locked=required[index]>earned;
    const look=wardrobe.costume(id),file=wardrobe.artwork(look);
    const stage=$("story-art");
    wardrobe.illustrate(stage,look);
    stage.style.backgroundImage=stage.classList.contains("lantern")?"":"url("+wardrobe.artUrl(file)+")";
    stage.classList.toggle("poster",stage.classList.contains("lantern")||!/-(breeze|prestige)\.webp$/.test(file));
    $("story-name").textContent=lead.name;
    $("story-origin").textContent=lead.region;
    $("story-job").textContent=lead.role;
    $("story-count").textContent=earned;
    $("story-total").textContent=unlocked(earned)+" / "+unlocked(36);
    faces.forEach((b,i)=>{
      b.className="crew-face "+wardrobe.faceClass(wardrobe.costume(i));
      b.setAttribute("aria-pressed",String(i===id));
    });
    tabs.forEach((b,i)=>{
      b.setAttribute("aria-pressed",String(i===index));
      b.querySelector("small").textContent=required[i]>earned?"🔒 "+required[i]:"";
    });
    chapter.dataset.storyText=body.dataset.storyText="";
    const t=window.CQLang.t;
    const arc=arcs.find(a=>a.ids.includes(id));
    const ending=index===3;
    const long=lang===0&&!locked&&!!(ending?window.CQStories?.finale:window.CQStories?.personal?.[id]?.[index]);
    if(!long)immersive(false);
    plate.hidden=locked;
    if(!plate.hidden){
      const image=ending?"wharf":id>=18?lead.file:["wharf","tide","beacon"][arcs.indexOf(arc)];
      plate.src=image+"-memory.webp?v=cw1";
    }
    showBookmark();
    tools.hidden=!long;
    modes[0].textContent=ending?"終章全文":"個人篇";
    modes[1].hidden=ending;
    modes.forEach((b,i)=>b.setAttribute("aria-pressed",String(ending?i===(shortEnding?2:0):editions[i]===edition)));
    const group=!ending && edition==="ensemble" && long;
    chapter.textContent=locked?t("章節未解鎖"):index===3?t("歸航"):group?
      arc.name+" · "+arc.titles[index]:pages[id*4][lang];
    const story=long && (ending?(!shortEnding&&window.CQStories.finale):window.CQStories?.[edition]?.[id]?.[index]);
    let prose=story;
    sub.hidden=!story;
    sub.textContent=ending?"第十三聲鐘　·　終章":story?(group?arc.name+"　·　"+arc.titles[index]+"　/　"+lead.name:lead.name+"　·　個人篇　"+["I","II","III"][index]):"";
    if(story && !ending && (edition==="personal"||story.startsWith("〈"))){
      const title=prequels[id];
      if(title)chapter.textContent=title;
      else{
        const split=story.indexOf("\n");
        chapter.textContent=story.slice(0,split).replace(/^〈|〉$/g,"").replace(/^[一二三]　/,"");
        prose=story.slice(split).trimStart();
      }
    }
    body.textContent=locked?t("再完成 "+(required[index]-earned)+" 場解鎖"):
      prose || pages[index===3?pages.length-1:id*4+index+1][lang];
    if(story){
      bookmark=["cq-reader",wardrobe.reader,ending?"finale":edition,ending?0:id,index].join("-");
      let offset=0,view;
      try{
        offset=Number(localStorage.getItem(bookmark))||0;
        view=JSON.parse(localStorage.getItem(bookmark+"-view"));
      }catch{}
      const key=bookmark;
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        if(bookmark!==key)return;
        const extent=panel.scrollHeight-panel.clientHeight;
        panel.scrollTop=view?.[0]>0&&view[0]!==extent?view[1]*extent:offset;
        measure();
      });
    }
    panel.scrollTop=0;
    measure();
    related.forEach((b,n)=>{
      const other=links[id][n];
      b.textContent=wardrobe.leads[other].name;
      b.onclick=()=>read(other,Math.min(index,goals(other).filter(g=>g<=earned).length-1,2));
    });
    const n=arc.ids.indexOf(id)+1;
    $("story-next").textContent=index===3||locked?"回到序章":group?"下一視角":"下一章";
    $("story-next").onclick=()=>{
      if(!group)return read(id,index===3||locked?0:index+1);
      const nextPart=index+Number(n===arc.ids.length);
      read(arc.ids[n%arc.ids.length],nextPart);
    };
  }
  function open(id){
    read(id,0);
    book.showModal();
  }
  window.CQChronicle={showReward(total){
    const btn=$("story-result");
    btn.hidden=true;
    if(total<1||total>36)return;
    const epilogue=total===36;
    const equipped=wardrobe.equipped;
    const player=equipped==null?window.CQScenes.current:wardrobe.idOf(equipped);
    const reader=goals(player).includes(total)?player:total>=33?(total===34?17:16):(total-1)%16;
    const part=goals(reader).indexOf(total);
    btn.querySelector("b").textContent=epilogue?"歸航":wardrobe.leads[reader].name;
    btn.onclick=()=>{read(reader,part);book.showModal();};
    btn.hidden=false;
  }};
  $("home-stories").onclick=()=>open(window.CQScenes.current);
  $("outfit-story").onclick=()=>open(wardrobe.selected);
  $("story-close").onclick=()=>{savePage(true);book.close()};
  book.addEventListener("cancel",()=>savePage(true));
  book.addEventListener("close",()=>{clearTimeout(saveTimer);bookmark=null;immersive(false)});
})();
