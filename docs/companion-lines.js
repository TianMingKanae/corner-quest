// Order matches CQWardrobe.leads. The recordings only contain these scripted lines.
(function(root){
  const lines={
    locale:["zh-Hant","en","es","ja","ko"],
    start:[
      ["風向剛好，出航囉！","Fair winds. Let's sail!","¡Buen viento! ¡Zarpamos!","いい風ね。出航よ！","바람이 좋아. 출항하자!"],
      ["聽，雪落在魔杖上了。","Hear the snow on my wand?","¿Oyes la nieve en mi varita?","ほら、杖に雪が降る音。","들려? 지팡이에 눈이 내리는 소리."],
      ["藏寶圖？我背下來了！","The map? I know it by heart!","¿El mapa? ¡Me lo sé de memoria!","宝の地図？もう覚えたよ！","보물 지도? 다 외웠지!"],
      ["全員就位。拉起風帆！","All hands, raise the sails!","¡Todos a sus puestos! ¡Velas arriba!","総員配置！ 帆を上げて！","전원 위치로! 돛을 올려!"],
      ["噓，樹葉在指路。","Shh. Follow the leaves.","Silencio. Sigue las hojas.","しっ、葉っぱが道を教えてる。","쉿, 나뭇잎이 길을 알려 줘."],
      ["今晚的月色，適合冒險。","A fine moon for adventure.","Qué buena luna para una aventura.","冒険にぴったりの月夜ね。","모험하기 좋은 달밤이네."],
      ["今天，咱們得滿載而歸。","Let's bring home a full haul.","Volvamos con las bodegas llenas.","今日は大漁で帰るよ！","오늘은 가득 싣고 돌아가자."],
      ["跟緊我，腳步放輕。","Stay close. Tread softly.","Sígueme. Pisa con cuidado.","離れないで。足音は静かに。","가까이 붙어. 발소리는 가볍게."],
      ["這支舞，由我領你。","I'll lead this dance.","Yo guiaré este baile.","この曲は私がリードするわ。","이 춤은 내가 이끌게."],
      ["沙海的路，我比誰都熟。","I know every dune.","Conozco cada duna.","砂の海なら私の庭よ。","사막길은 내가 제일 잘 알지."],
      ["這陣花香，你也聞到了嗎？","Smell those flowers?","¿Tú también hueles las flores?","この花の香り、わかる？","너도 이 꽃향기가 나?"],
      ["跟著我的琴聲走吧。","Follow my harp.","Sigue el sonido de mi arpa.","竪琴の音についてきて。","내 하프 소리를 따라와."],
      ["這題還要想？我早就算完啦！","Still thinking? I solved it ages ago!","¿Aún pensando? ¡Ya lo resolví!","まだ考えてるの？ もう解けたよ！","아직도 고민해? 난 벌써 풀었는데!"],
      ["握緊船舵，迎風前進！","Hold the helm! Into the wind!","¡Firme el timón! ¡Al viento!","舵を握れ！ 風に向かうぞ！","키를 잡아! 바람을 뚫고 간다!"],
      ["藥箱備好了。走吧。","Medical kit ready. Let's go.","Botiquín listo. Vamos.","救急箱は用意した。行こう。","구급상자는 챙겼어. 가자."],
      ["聽見雷聲了嗎？該上場了！","Hear the thunder? We're up!","¿Oyes el trueno? ¡Nos toca!","雷が聞こえるか？ 出番だ！","천둥 소리 들려? 우리 차례야!"],
      ["給我半拍，就能準時出發！","Half a beat, and we're on time!","¡Medio compás y salimos a tiempo!","あと半拍で、定刻通り！","반 박자만 줘. 제때 출발할게!"],
      ["我守著燈，你放心出航。","I'll keep the light on. Sail safely.","Cuidaré del faro. Buen viaje.","灯りは任せて。安心して行って。","등대는 내가 지킬게. 안심하고 떠나."],
      ["翻開那張沒寫日期的地圖吧。","Open the undated map.","Abre el mapa sin fecha.","日付のない地図を開いて。","날짜가 없는 지도를 펼쳐 봐."],
      ["飛行郵班，今天也準時！","Air mail, right on time!","¡Correo aéreo, puntual!","空の郵便、今日も定刻！","항공 우편, 오늘도 정시 도착!"],
      ["才、才不是特地為你畫的地圖！","D-don’t think I drew this map just for you!","¡N-no dibujé este mapa solo para ti!","べ、別にあんたのために描いたんじゃないからね！","따, 딱히 널 위해 그린 지도는 아니거든!"],
      ["三百年的手藝。要計時嗎？","Three centuries of practice. Want to time me?","Tres siglos de práctica. ¿Me tomas el tiempo?","三百年の腕前よ。時計、持った？","삼백 년 경력이야. 시간 재 볼래?"]
    ],
    cues:[
    // mio
    {
      turn:["潮向變了！","The tide just turned!","¡Cambió la marea!","潮が変わったよ！","물때가 바뀌었어!"],
      loot:["我先收進船艙。","Into the hold it goes.","A la bodega.","船倉に入れとくね。","화물칸에 둘게."],
      weapon:["瞄得到船側了。","I can hit their flank.","Veo su flanco.","舷側、狙えるよ。","적선 옆을 노릴 수 있어."],
      heal:["嗯，能乘浪前進了！","Back on the waves!","¡De vuelta a las olas!","うん、波に乗れそう！","다시 파도를 탈 수 있어!"],
      hurt:["哇，船晃了一下！","Whoa, we’re rocking!","¡Vaya sacudida!","うわっ、船が揺れた！","우와, 배가 흔들려!"],
      low:["快救治，別沉了！","Patch me up before I sink!","¡Cúrame antes de hundirme!","沈む前に手当てを！","가라앉기 전에 치료를!"],
      shield:["盾牌擋住浪了。","The shield broke the wave.","El escudo paró la ola.","盾で波をしのいだよ。","방패가 파도를 막았어."],
      fog:["起霧了，快轉舵！","Fog! Turn the helm!","¡Niebla! ¡Gira el timón!","霧だ、舵を切って！","안개야, 키를 돌려!"],
      win:["到了！我們第一！","First to port!","¡Llegamos primero!","着いた！一番乗り！","도착! 우리가 일등이야!"],
      loss:["重畫海圖吧。","Time to redraw my chart.","A rehacer la carta náutica.","海図、引き直そうか。","해도를 다시 그릴까?"],
      draw:["同時抵達，再比一次？","Dead heat. Another race?","Empate. ¿Otra regata?","同着だね、もう一本？","동시 도착! 한 번 더?"],
      wait:["看對面的船帆。","Watch their sails.","Mira sus velas.","向こうの帆を見て。","저쪽 돛을 봐."],
      ready:["下個港口在哪？","Which port next?","¿Qué puerto sigue?","次の寄港地はどこ？","다음 기항지는 어디야?"]
    },
    // luna
    {
      turn:["雪停了。","The snow has stopped.","Dejó de nevar.","雪が止みました。","눈이 그쳤어요."],
      loot:["它在冰裡發光呢。","It was glowing in the ice.","Brillaba en el hielo.","氷の中で光っていたの。","얼음 속에서 빛났어요."],
      weapon:["為刀刃覆上銀霜。","Silver frost for this blade.","Escarcha para esta hoja.","この刃に、銀の霜を。","칼날에 은빛 서리를."],
      heal:["指尖暖起來了。","My fingers are warm.","Mis dedos se calientan.","指先が温かい。","손끝이 따뜻해요."],
      hurt:["傷口……好冰。","The wound feels so cold.","Qué fría la herida.","冷たい…傷が。","상처가 차가워요."],
      low:["別讓火熄了。","Keep the fire alive.","No dejes morir la llama.","火を、消さないで。","불을 꺼뜨리지 마세요."],
      shield:["冰牆保護了我。","My ice wall held.","Resistió el muro de hielo.","氷壁が守ってくれた。","얼음벽이 지켜줬어요."],
      fog:["別往濃霧裡走。","Stay out of the thick fog.","Evita la niebla espesa.","霧の奥へは行かないで。","짙은 안개는 피하세요."],
      win:["雪原迎來清晨了。","Dawn on the snowfield.","Amanece sobre la nieve.","雪原に、朝が来ました。","설원에 아침이 왔어요."],
      loss:["讓我睡一會兒。","Let me sleep a little.","Déjame dormir un poco.","少しだけ、眠らせて。","잠시만 잘게요."],
      draw:["等雪融了再決勝吧。","Until the thaw, then.","Hasta el deshielo.","雪解けまでお預けね。","눈이 녹을 때까지 미뤄요."],
      wait:["我在數腳印。","I’m counting tracks.","Cuento huellas.","足跡を数えています。","발자국을 세고 있어요."],
      ready:["看著我的杖尖。","Watch the tip of my wand.","Mira la punta de mi vara.","杖の先を見ていて。","지팡이 끝을 보세요."]
    },
    // rhea
    {
      turn:["換我啦！","My go!","¡Me toca!","あたしの番じゃん！","내 차례잖아!"],
      loot:["抓到寶啦！","Found treasure!","¡Un tesoro!","お宝、見っけ！","보물 발견!"],
      weapon:["這可值錢了！","That’s worth a fortune!","¡Vale una fortuna!","これ、値が張るよ！","이거 비싸겠는데!"],
      heal:["好，還能繼續挖！","I can keep digging!","¡A seguir cavando!","よし、まだ掘れる！","더 팔 수 있어!"],
      hurt:["痛！該不會是陷阱吧？","Ow! Was that a trap?","¡Ay! ¿Una trampa?","いたっ、罠じゃないの？","아야! 함정 아냐?"],
      low:["藥箱放哪了？","Where’s the medicine kit?","¿Y el botiquín?","薬箱、どこだっけ？","약상자가 어디 있더라?"],
      shield:["連盾牌都是好貨！","Even this shield is a gem!","¡Qué joya de escudo!","盾まで当たりだ！","방패까지 대박이야!"],
      fog:["霧要搶走寶藏啦！","The fog’s after my treasure!","¡La niebla va por mi tesoro!","霧にお宝取られちゃう！","안개가 내 보물을 노려!"],
      win:["中大獎！一起分吧！","Jackpot! Let’s split it!","¡Premio! ¡A repartir!","大当たり！山分けね！","대박! 나눠 갖자!"],
      loss:["是我把地圖拿反了嗎？","Was my map upside down?","¿Tenía el mapa al revés?","地図が逆だったのかな。","지도를 거꾸로 봤나?"],
      draw:["寶物一人一半！","Half the loot each!","¡Mitad y mitad!","宝は半分こだね！","보물은 반씩!"],
      wait:["先讓他們挖吧。","Let them dig first.","Que caven primero.","先に掘ってもらおう。","먼저 파게 두자."],
      ready:["那邊最可疑！","That spot looks fishy!","¡Esa zona es sospechosa!","怪しいのは、あの辺！","저쪽이 수상해!"]
    },
    // iris
    {
      turn:["航向確認。","Course confirmed.","Rumbo confirmado.","進路、よし。","진로 확인."],
      loot:["補給物資收到。","Supplies received.","Suministros recibidos.","補給物資、受領。","보급품 수령."],
      weapon:["武裝確認。","Weapons checked.","Armas listas.","武装を確認。","무장 확인."],
      heal:["返回駕駛席。","Back to the helm.","Vuelvo al timón.","操縦に戻る。","조종석으로 복귀한다."],
      hurt:["中彈！回報損傷！","Hit! Damage report!","¡Impacto! ¡Informe de daños!","被弾！損害を報告！","피격! 피해 보고!"],
      low:["救護班，快！","Medics, hurry!","¡Médicos, rápido!","救護班、急いで！","구호반, 서둘러!"],
      shield:["裝甲正常。","Armor intact.","Blindaje intacto.","装甲に異常なし。","장갑 이상 없음."],
      fog:["能見度低，撤離！","Poor visibility. Pull out!","¡Sin visibilidad! ¡Retirada!","視界不良、離脱する！","시야 불량, 이탈한다!"],
      win:["任務完成，謝謝各位。","Mission complete. Thanks, crew.","Misión cumplida. Gracias.","作戦完了。全員に感謝を。","임무 완료. 다들 고맙다."],
      loss:["全員棄艦！","Abandon ship!","¡Abandonen la nave!","総員、退艦せよ。","전원 퇴함하라!"],
      draw:["兩艦平安返航。","Both ships home safe.","Ambas naves a salvo.","両艦、無事に帰投。","두 함선 모두 무사 귀환."],
      wait:["正在追蹤前方船隻。","Tracking the ship ahead.","Sigo la nave de delante.","先行艇を追跡中。","앞선 배를 추적 중."],
      ready:["聽令行動。","Move on my mark.","A mi señal.","合図で動け。","신호에 맞춰 움직여."]
    },
    // faye
    {
      turn:["森林在呼喚我。","The forest calls.","El bosque llama.","森が呼んでる。","숲이 부르네."],
      loot:["藏在樹根底下呢。","Hidden under the roots.","Estaba entre las raíces.","木の根に隠れてた。","뿌리 밑에 숨어 있었어."],
      weapon:["這樣就搆得著獵物了。","Now I can reach my prey.","Ya alcanzo a mi presa.","これなら獲物に届く。","이제 사냥감에 닿겠어."],
      heal:["深呼吸，沒事了。","Deep breath. I’m fine.","Respiro. Estoy bien.","深呼吸、もう平気。","심호흡. 이제 괜찮아."],
      hurt:["比荊棘還痛。","Worse than thorns.","Peor que las espinas.","棘より痛いな。","가시보다 아프네."],
      low:["聞不到藥草的味道。","No scent of herbs.","No huelo hierbas.","薬草の匂いがしない。","약초 향이 안 나."],
      shield:["只打到了盾。","Just a hit on the shield.","Solo tocó el escudo.","盾に当たっただけ。","방패에 맞았을 뿐이야."],
      fog:["起霧了，跟著鳥走。","Fog. Follow the birds.","Niebla. Sigue a las aves.","霧だ。鳥を追って。","안개야. 새를 따라가."],
      win:["聽，森林在唱歌。","Hear the forest sing?","¿Oyes cantar al bosque?","ほら、森が歌ってる。","숲이 노래하는 거 들려?"],
      loss:["我去樹蔭下歇歇。","I’ll rest in the shade.","Descansaré a la sombra.","木陰で休んでくね。","나무 그늘에서 쉴게."],
      draw:["走到同一棵樹了呢。","We found the same tree.","Llegamos al mismo árbol.","同じ木に着いたね。","같은 나무에 도착했네."],
      wait:["聽樹枝的聲音。","Listen to the branches.","Escucha las ramas.","枝の音を聞いて。","나뭇가지 소리를 들어."],
      ready:["走哪條小徑？","Which trail?","¿Qué sendero?","どの小道にする？","어느 오솔길로 갈까?"]
    },
    // selene
    {
      turn:["月圓了。","The moon is full.","Luna llena.","月が満ちたわ。","보름달이 떴네."],
      loot:["月光的贈禮。","A gift from the moon.","Regalo de la luna.","月明かりの贈り物ね。","달빛의 선물이네."],
      weapon:["該下什麼咒好呢？","Which curse shall I cast?","¿Qué maldición usaré?","どんな呪いをかけようかしら。","어떤 저주를 걸까?"],
      heal:["夜還長呢。","The night is young.","La noche es joven.","夜はまだ長いわ。","밤은 아직 길어."],
      hurt:["哎呀，有兩下子嘛。","Oh, you’re good.","Vaya, tienes talento.","あら、やるじゃない。","어머, 제법인데."],
      low:["生命的燭火在搖晃。","My flame is flickering.","Mi llama vacila.","命の火が揺れてる。","생명의 불꽃이 흔들려."],
      shield:["結界還在。","The ward holds.","El hechizo resiste.","結界は健在よ。","결계는 멀쩡해."],
      fog:["趁霧還沒遮住月亮。","Before fog veils the moon!","¡Antes de que se oculte la luna!","霧が月を隠す前に。","안개가 달을 가리기 전에."],
      win:["今晚的主角是我。","Tonight belongs to me.","La noche es mía.","今夜の主役は私ね。","오늘 밤 주인공은 나야."],
      loss:["月亮也會有缺的時候。","Even the moon wanes.","Hasta la luna mengua.","月も欠けるものよ。","달도 기우는 법이지."],
      draw:["一人半個月亮吧。","Half a moon each.","Media luna para cada uno.","半月ずつ、分けましょう。","반달씩 나눠 갖자."],
      wait:["等影子動起來。","I’ll wait for a shadow to move.","Espero que se mueva la sombra.","影が動くのを待つわ。","그림자가 움직일 때까지."],
      ready:["問問星星？","Shall we ask the stars?","¿Preguntamos a las estrellas?","星に聞いてみる？","별에게 물어볼까?"]
    },
    // nora
    {
      turn:["開張啦！","Open for business!","¡Abrimos!","さあ、商売だよ！","장사 시작!"],
      loot:["進貨成本零元！","No cost at all!","¡Coste cero!","仕入れ値はゼロ！","원가는 공짜!"],
      weapon:["這件我不賣。","This one’s not for sale.","Esto no se vende.","こいつは売らないよ。","이건 안 팔아."],
      heal:["回本了！","Broke even already!","¡Recuperé la inversión!","元手は取り戻した！","본전은 찾았어!"],
      hurt:["痛痛痛，虧大啦！","Ouch! In the red!","¡Ay, números rojos!","あいたた、赤字だよ！","아야, 적자잖아!"],
      low:["藥的話我出雙倍！","I’ll pay double for a cure!","¡Pago doble por una cura!","薬なら倍で買うよ！","약이라면 두 배 줄게!"],
      shield:["省下買盾的錢了！","Saved on a new shield!","¡Me ahorro un escudo!","盾の代金、浮いたね！","방패 값 굳었네!"],
      fog:["起霧啦，打烊！","Fog! Close up shop!","¡Niebla, cerramos!","霧だ、店じまい！","안개다, 가게 닫아!"],
      win:["賺翻了，我請客！","Big profit! My treat!","¡Gran negocio! ¡Invito yo!","大もうけ！おごるよ！","대박이야! 내가 살게!"],
      loss:["今天賠慘了。","A costly day.","Hoy perdí mucho.","今日は大損だ。","오늘은 손해가 크네."],
      draw:["收支相抵啊。","Books balanced, huh?","Ni pérdidas ni ganancias.","差し引きゼロかい。","딱 본전이네."],
      wait:["我在看行情。","Watching the market.","Observo el mercado.","相場を見てるんだ。","시세를 보고 있어."],
      ready:["來做筆好生意吧。","Let’s strike a deal.","Hagamos un trato.","いい取引にしよう。","좋은 거래를 해 보자."]
    },
    // rin
    {
      turn:["開始潛入。","Going in.","Entro.","潜入、開始。","잠입 개시."],
      loot:["已回收。","Retrieved.","Recogido.","回収した。","회수했다."],
      weapon:["不會有聲音。","No sound.","Sin ruido.","音は立てない。","소리는 안 내."],
      heal:["傷口包好了。","Wound sealed.","Herida cerrada.","傷は塞いだ。","상처는 막았어."],
      hurt:["嘖，被發現了。","Tch. Spotted.","Me han visto.","ちっ、気づかれたか。","칫, 들켰나."],
      low:["得抹去血跡。","Hide the blood trail.","Borra el rastro de sangre.","血の跡を消さないと。","핏자국을 지워야 해."],
      shield:["用盾卸開了。","Deflected.","Desviado.","盾で流した。","방패로 흘렸어."],
      fog:["霧很濃，快跑。","Thick fog. Run.","Niebla densa. Corre.","霧が濃い。走るよ。","안개가 짙어. 뛰어."],
      win:["任務結束，回去吧。","Mission over. Let’s go.","Misión cumplida. Vámonos.","任務終了。帰ろう。","임무 끝. 돌아가자."],
      loss:["你先走。","Go on ahead.","Adelántate.","先に行って。","먼저 가."],
      draw:["彼此都看穿了。","We read each other.","Nos leímos la mente.","互いに、手の内は読めた。","서로 패를 읽었군."],
      wait:["先別動。","Hold still.","No te muevas.","まだ、動かないで。","아직 움직이지 마."],
      ready:["路已清空。","Path clear.","Vía libre.","道は空いた。","길이 열렸어."]
    },
    // vera
    {
      turn:["共舞一曲嗎？","Care for a dance?","¿Bailamos?","一曲、いかが？","한 곡 추실래요?"],
      loot:["好別緻的伴手禮。","What a lovely souvenir.","Qué bonito recuerdo.","まあ、素敵なお土産。","멋진 선물이네요."],
      weapon:["哪位來當舞伴？","Who’s my partner?","¿Quién baila conmigo?","お相手はどなた？","제 상대는 누구죠?"],
      heal:["又能跳舞了。","I can dance again.","Ya puedo bailar.","また踊れそうね。","다시 출 수 있겠어요."],
      hurt:["踩到我的腳了吧？","Was that my foot?","¿Me pisaste?","足を踏んだわね？","제 발 밟으셨죠?"],
      low:["喘不過氣……歇一下。","A moment to catch my breath.","Déjame tomar aire.","息が…少し休ませて。","잠깐 숨 좀 돌릴게요."],
      shield:["優雅地化解。","An elegant parry.","Un quite elegante.","華麗に受け流して。","우아하게 흘려내죠."],
      fog:["牽我的手，走出霧吧。","Take my hand. Out of the fog.","Dame la mano. Fuera de la niebla.","霧の外へ、手を取って。","손을 잡아요. 안개 밖으로."],
      win:["掌聲獻給我們兩個。","Applause for us both.","Un aplauso para ambos.","拍手は二人に、ね。","우리 둘에게 박수를."],
      loss:["今晚先告辭了。","I’ll take my leave.","Me retiro por hoy.","今夜はここで失礼。","오늘은 이만 실례할게요."],
      draw:["真有默契呢。","Perfectly in step.","Al mismo compás.","息がぴったりだったわね。","호흡이 딱 맞았네요."],
      wait:["等下一首曲子吧。","Wait for the next song.","Esperemos otra canción.","次の曲を待ちましょ。","다음 곡을 기다려요."],
      ready:["第一步讓你先來。","You take the first step.","Da tú el primer paso.","最初の一歩は、そちらから。","첫걸음은 그대부터."]
    },
    // astra
    {
      turn:["讓路。","Make way.","Abrid paso.","道を開けよ。","길을 열어라."],
      loot:["原來埋在沙裡。","Buried in the sand.","Bajo la arena.","砂に埋もれていたか。","모래에 묻혀 있었군."],
      weapon:["配得上我的手。","Worthy of my hand.","Digna de mi mano.","我が手にふさわしい。","내 손에 어울리는군."],
      heal:["泉水的恩賜。","A gift from the spring.","Bendito manantial.","泉の恵みだ。","샘의 은혜로구나."],
      hurt:["放肆！","Insolence!","¡Insolente!","無礼者め！","무엄하다!"],
      low:["給我一口水。","A sip of water.","Un sorbo de agua.","水を、ひとくち。","물 한 모금만."],
      shield:["我的盾堅不可摧。","My shield cannot break.","Mi escudo es irrompible.","我が盾は砕けぬ。","내 방패는 깨지지 않는다."],
      fog:["避開霧，上山丘！","Avoid the fog. To the hill!","¡Evitad la niebla! ¡A la colina!","霧を避け、丘へ！","안개를 피해 언덕으로!"],
      win:["王冠誰也別想拿走。","The crown stays with me.","Conservo la corona.","王冠は渡さぬ。","왕관은 내 것이다."],
      loss:["該回歸沙海了嗎？","Back to the sand?","¿Vuelvo a la arena?","砂に還る時か。","모래로 돌아갈 때인가."],
      draw:["疆界維持原狀。","The border stands.","La frontera no cambia.","国境は、このままに。","국경은 그대로 둔다."],
      wait:["翻轉沙漏。","Turn the hourglass.","Gira el reloj de arena.","砂時計を返せ。","모래시계를 뒤집어라."],
      ready:["決定去哪了嗎？","Chosen a destination?","¿Elegiste el destino?","行き先は決めたか？","목적지는 정했느냐?"]
    },
    // hana
    {
      turn:["啊，風往這裡吹了。","Oh, the wind turned!","¡Cambió el viento!","あ、風がこっちに。","아, 바람이 이쪽으로!"],
      loot:["好香呀！","Smells lovely!","¡Qué bien huele!","いい香りがする！","향기롭다!"],
      weapon:["有一點鐵味。","A hint of iron.","Un toque de hierro.","ちょっと、鉄の匂い。","쇠 냄새가 조금 나."],
      heal:["像花蜜一樣。","Sweet as nectar.","Dulce como néctar.","お花の蜜みたい。","꽃꿀 같아."],
      hurt:["呀，好刺痛！","Oh, that stings!","¡Ay, escuece!","ひゃっ、しみる！","앗, 따가워!"],
      low:["還有藥嗎？","Any medicine left?","¿Queda medicina?","お薬、まだあるかな。","약이 남았을까?"],
      shield:["幸好有盾，沒受傷。","My shield kept me safe.","El escudo me protegió.","盾のおかげで無傷だよ。","방패 덕에 안 다쳤어."],
      fog:["霧要帶走香味了。","Fog steals the scent!","¡La niebla borra el aroma!","霧で香りが消えちゃう。","안개가 향을 지워 버려."],
      win:["太好了，來綁花束吧！","Let’s make a bouquet!","¡Hagamos un ramo!","やった！花束を作ろう！","신난다! 꽃다발 만들자!"],
      loss:["種子留下來了嗎？","Did I save the seeds?","¿Salvé las semillas?","種だけは、残せたかな。","씨앗은 남았을까?"],
      draw:["一樣的花呢。","Matching flowers!","¡Flores iguales!","お揃いの花だね。","똑같은 꽃이네."],
      wait:["趁現在調香吧。","Time to blend a scent.","Voy a mezclar aromas.","今のうちに調合するね。","지금 향을 배합할게."],
      ready:["該選哪種香氣？","Which fragrance?","¿Qué fragancia?","どの香りにしよう？","어떤 향으로 할까?"]
    },
    // yuki
    {
      turn:["輪到我的獨奏了。","My solo.","Mi solo.","私のソロね。","내 독주 차례네."],
      loot:["琴弦勾到什麼了。","Caught in the strings.","Se enredó en las cuerdas.","弦に、何か引っかかった。","줄에 뭐가 걸렸어."],
      weapon:["刀刃的聲音真清亮。","A blade with a clear ring.","Qué sonido tan puro.","澄んだ音がする刃ね。","맑은 소리가 나는 칼날이네."],
      heal:["找回音準了。","In tune again.","Afinada de nuevo.","調子が戻ってきた。","음을 되찾았어."],
      hurt:["琴弦要斷了！","My string might snap!","¡Se rompe la cuerda!","弦が切れそう！","줄이 끊어지겠어!"],
      low:["再撐一個音就好。","Hold for one more note.","Una nota más.","あと一音、もって。","한 음만 더 버텨 줘."],
      shield:["盾牌響得好清脆。","The shield rang out.","Resonó el escudo.","盾が高く鳴ったわ。","방패가 높게 울렸어."],
      fog:["跟著聲音走出霧吧。","Follow the sound out of the fog.","Sigue el sonido en la niebla.","霧の外へ、音を頼りに。","소리를 따라 안개 밖으로."],
      win:["再彈一曲嗎？","An encore?","¿Otra pieza?","もう一曲、弾こうか？","한 곡 더 할까?"],
      loss:["琴聲在這裡中斷了。","The music stops here.","Aquí acaba la música.","ここで、音が途切れるのね。","여기서 음악이 끊기네."],
      draw:["和聲真美。","Lovely harmony.","Qué armonía.","綺麗に重なったね。","화음이 예쁘다."],
      wait:["聽聽對手的節拍。","Listen for their rhythm.","Escucha su ritmo.","相手の拍子を聞こう。","상대의 박자를 듣자."],
      ready:["暖指結束。","My fingers are warm.","Dedos listos.","指慣らしは終わったわ。","손가락은 다 풀렸어."]
    },
    // claire
    {
      turn:["好啦好啦，看仔細。","All right, watch closely.","Vale, fíjate bien.","はいはい、見てなさい。","그래 그래, 잘 봐."],
      loot:["這題可能會考喔。","This could be on the test.","Puede caer en el examen.","これ、試験に出るかも。","이거 시험에 나올지도."],
      weapon:["哼，勉強及格。","Hmm. Passing grade.","Aprobado por poco.","ふうん、合格点ね。","흥, 합격점이네."],
      heal:["才不用你擔心呢。","No need to worry about me.","No te preocupes por mí.","心配なんて、いらないし。","걱정할 필요 없거든."],
      hurt:["喂，剛才犯規了！","Hey, that’s cheating!","¡Eh, eso es trampa!","ちょっと、今の反則！","잠깐, 그거 반칙이야!"],
      low:["算式……對不上！","It doesn’t add up!","¡No me salen las cuentas!","計算が…合わない！","계산이 안 맞아!"],
      shield:["當然，早就看穿了。","Saw that coming, of course.","Era de esperar.","当然、読んでたわよ。","당연히 읽었지."],
      fog:["起霧了，別發呆！","Fog! Quit daydreaming!","¡Niebla! ¡Despierta!","霧よ、ぼさっとしない！","안개야, 멍때리지 마!"],
      win:["看吧，准你誇我喔。","Told you. Praise me now.","¿Ves? Ya puedes alabarme.","ほらね。褒めてもいいよ？","봤지? 칭찬해도 돼."],
      loss:["下次我一定拿滿分！","Full marks next time!","¡La próxima, un diez!","次は満点取るから！","다음엔 만점 받을 거야!"],
      draw:["同分？重新批改！","A tie? Grade it again!","¿Empate? ¡Corrige otra vez!","同点？採点し直して！","동점? 다시 채점해!"],
      wait:["這招我早就會了。","I know that move.","Ya sé esa jugada.","その手、もう知ってる。","그 수는 이미 알아."],
      ready:["要不要特別給你提示？","Want a little hint?","¿Una pista?","特別に、ヒントあげよっか？","특별히 힌트 줄까?"]
    },
    // kael
    {
      turn:["起錨！","Weigh anchor!","¡Levad anclas!","錨を上げろ！","닻을 올려라!"],
      loot:["又多了件貨。","More cargo!","¡Más carga!","積み荷が増えたな。","짐이 늘었군."],
      weapon:["拿這傢伙衝鋒！","Board them with this!","¡Al abordaje!","こいつで切り込むぞ！","이걸로 돌격한다!"],
      heal:["船帆又吃到風了！","Wind in our sails again!","¡Viento en las velas!","帆に風が戻った！","돛에 다시 바람이 분다!"],
      hurt:["打中船腹了嗎？","A hit to the hull?","¿Le dieron al casco?","船腹に食らったか！","선체에 맞았나!"],
      low:["我還不打算棄船！","I won’t abandon ship!","¡No abandono el barco!","まだ船は捨てんぞ。","아직 배를 버릴 순 없다!"],
      shield:["盾牌彈開了！","Bounced off the shield!","¡Rebotó en el escudo!","盾で弾いたぜ。","방패로 튕겼다!"],
      fog:["起霧！右滿舵！","Fog! Hard to starboard!","¡Niebla! ¡Todo a estribor!","霧だ！面舵いっぱい！","안개다! 우현 전타!"],
      win:["大聲歡呼，我們贏了！","Victory! Let me hear you!","¡Que se oiga la victoria!","勝ちどきだ、声を上げろ！","승전 함성을 질러라!"],
      loss:["最後下船的是我。","I’m last off the ship.","Bajaré el último.","最後に降りるのは俺だ。","내가 마지막에 내린다."],
      draw:["互有領先啊。","Neck and neck.","Codo a codo.","抜きつ抜かれつだな。","엎치락뒤치락이군."],
      wait:["看敵艦怎麼動。","Watch their ship.","Vigila su nave.","敵船の出方を見ろ。","적선을 주시해라."],
      ready:["掌舵交給你了。","You have the helm.","Toma el timón.","舵は任せたぞ。","키를 맡기마."]
    },
    // lucien
    {
      turn:["出診時間到了。","Time for rounds.","Hora de la visita.","往診の時間だ。","왕진 시간이야."],
      loot:["先收進藥箱。","Into the medical kit.","Al botiquín.","薬箱にしまっておくよ。","약상자에 넣어 둘게."],
      weapon:["但願用不著它。","Hope I won’t need it.","Ojalá no haga falta.","使わずに済むといいが。","쓸 일이 없으면 좋겠군."],
      heal:["脈搏穩定了。","Pulse stable.","Pulso estable.","脈は安定した。","맥박은 안정됐어."],
      hurt:["傷口很淺。","A shallow cut.","Un rasguño.","浅い傷だ。","얕은 상처야."],
      low:["先止血。","Stop the bleeding first.","Primero, frenar el sangrado.","まず、止血を。","우선 지혈부터."],
      shield:["看來不用處理了。","No treatment needed.","No hace falta tratarlo.","処置は必要なさそうだ。","처치는 필요 없겠군."],
      fog:["別吸入霧氣，來這。","Don’t inhale the fog. Here!","No inhales la niebla. Ven.","霧を吸うな、こっちだ。","안개를 마시지 마. 이리 와."],
      win:["贏了。有人受傷嗎？","We won. Anyone hurt?","Ganamos. ¿Hay heridos?","勝ったね。怪我はない？","이겼어. 다친 곳은?"],
      loss:["治療太晚了嗎？","Was I too late?","¿Llegué tarde?","手当てが遅れたか。","치료가 늦었나."],
      draw:["兩位都能出院了。","You’re both discharged.","Ambos de alta.","二人とも、退院だね。","두 사람 다 퇴원이야."],
      wait:["先觀察一下。","Let’s observe for now.","Observemos un poco.","少し経過を見よう。","경과를 좀 지켜보자."],
      ready:["準備好了嗎？","Are you ready?","¿Todo listo?","準備はいいかい？","준비됐니?"]
    },
    // rajin
    {
      turn:["好，開打！","Let’s rumble!","¡A pelear!","よっしゃ、行くぜ！","좋아, 간다!"],
      loot:["送我的？謝啦！","For me? Thanks!","¿Para mí? ¡Gracias!","差し入れか？ありがとな！","나 주는 거야? 고맙다!"],
      weapon:["僅次於我的拳頭！","Second only to my fists!","¡Solo mis puños son mejores!","拳の次に頼れるな！","주먹 다음으로 든든하군!"],
      heal:["第二回合，來吧！","Ready for round two!","¡Segundo asalto!","二回戦、行けるぞ！","2라운드 가자!"],
      hurt:["嗚，這拳夠勁！","Oof! That stung!","¡Qué golpe!","くうっ、効いた！","으윽, 묵직한데!"],
      low:["還站得起來，還沒完！","Still standing! Not done!","¡Sigo en pie!","まだ立てる、まだだ！","아직 서 있다, 안 끝났어!"],
      shield:["防禦成功！","Good block!","¡Buen bloqueo!","ガード成功！","방어 성공!"],
      fog:["跑得比霧還快！","Outrun that fog!","¡Supera a la niebla!","霧より速く走れ！","안개보다 빨리 달려!"],
      win:["聽見那歡呼聲了嗎？","Hear that crowd roar?","¿Oyes a la multitud?","聞いたか、あの歓声！","저 함성 들었어?"],
      loss:["這拳打得漂亮。","Nice punch.","Buen puñetazo.","いい一発だったぜ。","좋은 한 방이었다."],
      draw:["來打延長賽吧！","Overtime, let’s go!","¡Prórroga!","延長戦といこうぜ！","연장전 가자!"],
      wait:["量一下對手的攻擊距離。","Checking their reach.","Mido su alcance.","相手の間合いを測るぞ。","상대 사거리를 재 보자."],
      ready:["肩膀熱開了嗎？","Shoulders warmed up?","¿Ya calentaste?","肩は温まったか？","어깨는 풀렸어?"]
    },
    // tina
    {
      turn:["就是現在！","Right now!","¡Justo ahora!","ちょうど、今！","바로 지금!"],
      loot:["留著當備用零件。","A spare part!","¡Un repuesto!","予備の部品にしよっと。","예비 부품으로 써야지."],
      weapon:["能看看裡面的機關嗎？","Can I see the mechanism?","¿Puedo ver el mecanismo?","仕掛け、見ていい？","장치 좀 봐도 돼?"],
      heal:["好，時間追得回來！","I can catch up!","¡Recupero el tiempo!","よし、遅れは取り戻せる。","시간을 따라잡을 수 있어!"],
      hurt:["哇，齒輪！","Oh, the gears!","¡Los engranajes!","うわっ、歯車が！","앗, 톱니바퀴가!"],
      low:["時鐘別停呀。","Clock, don’t stop!","¡Reloj, no pares!","時計、止まらないで。","시계야, 멈추지 마."],
      shield:["盾的彈簧派上用場了！","Shield spring works!","¡Funciona el resorte!","盾のバネが効いた！","방패 스프링이 통했어!"],
      fog:["起霧了，沒時間啦！","Fog! Out of time!","¡Niebla! ¡Sin tiempo!","霧だよ、時間がない！","안개야, 시간이 없어!"],
      win:["剛剛好，分秒不差！","Right on schedule!","¡Justo a tiempo!","ぴったり、予定通り！","예정대로 딱 맞았어!"],
      loss:["忘記上發條了嗎？","Did I forget to wind it?","¿Olvidé darle cuerda?","ねじ、巻き忘れたかな。","태엽 감는 걸 잊었나?"],
      draw:["連一秒都沒差！","Not a second apart!","¡Ni un segundo de diferencia!","一秒も差がないよ！","1초도 차이가 없어!"],
      wait:["還有幾秒呢？","How many seconds left?","¿Cuántos segundos quedan?","あと何秒かな？","몇 초 남았지?"],
      ready:["數到三一起走！","On three!","¡A la de tres!","せーので行こう！","셋에 같이 가자!"]
    },
    // marlene
    {
      turn:["換班了。","Changing the watch.","Cambio de guardia.","交代の時間ね。","교대 시간이네."],
      loot:["帶回燈塔吧。","Back to the lighthouse.","Lo llevaré al faro.","灯台に持ち帰ろう。","등대로 가져가자."],
      weapon:["能用它守住港口了。","I can guard the port now.","Ya puedo cuidar el puerto.","これで港を守れる。","이걸로 항구를 지키겠어."],
      heal:["又看得見燈光了。","I see the light again.","Vuelvo a ver la luz.","また灯りが見えるよ。","다시 불빛이 보여."],
      hurt:["沒事，燈還亮著。","I’m fine. Still burning.","Estoy bien. Sigue encendida.","平気、灯は消えてない。","괜찮아, 불은 안 꺼졌어."],
      low:["燈油只剩一點了。","So little oil left.","Queda poco aceite.","油が、もう少ししか。","기름이 얼마 안 남았어."],
      shield:["幸好有這面盾。","Glad we had a shield.","Menos mal que había escudo.","盾があってよかったね。","방패가 있어 다행이야."],
      fog:["起霧了，認著燈光走。","Fog. Follow the light.","Niebla. Sigue la luz.","霧だよ、灯りを目印に。","안개야. 불빛을 따라와."],
      win:["歡迎回來，辛苦了。","Welcome home. Well done.","Ya estás en casa. Bien hecho.","おかえり。よく頑張ったね。","어서 와. 수고했어."],
      loss:["這盞燈就交給你了。","Keep the light for me.","Cuida la luz por mí.","灯りを、引き継いで。","등불을 이어 줘."],
      draw:["兩盞燈都還亮著。","Two lights still burning.","Quedan dos luces.","二つの灯りが残ったね。","불빛 두 개가 남았네."],
      wait:["我會在這裡守望。","I’ll keep watch.","Vigilaré desde aquí.","ここから見守ってるよ。","여기서 지켜볼게."],
      ready:["我會照亮回家的路。","I’ll light your way home.","Iluminaré tu regreso.","帰り道は照らしておくね。","돌아갈 길을 비출게."]
    },
    {
      turn:["該我落筆了。","My turn to write.","Me toca escribir.","私が書く番ね。","이제 내가 쓸 차례야."],
      loot:["夾在書裡正合適。","A perfect bookmark.","Un marcapáginas perfecto.","しおりにぴったりね。","책갈피로 딱이네."],
      weapon:["這一筆，會很深喔。","This stroke cuts deep.","Este trazo corta hondo.","深く刻むわよ。","깊이 새겨 줄게."],
      heal:["墨水又滿了。","A full inkwell again.","Tinta de sobra.","インクが戻ったわ。","잉크가 다시 찼어."],
      hurt:["啊，紙割到手了。","Ow, paper cut.","Ay, me corté con el papel.","あっ、紙で切った。","앗, 종이에 베였어."],
      low:["還有最後一頁。","One page left.","Queda una página.","まだ最後のページがある。","아직 마지막 장이 있어."],
      shield:["幸好是精裝本。","Good thing it’s a hardback.","Menos mal que es de tapa dura.","硬い表紙で助かった。","단단한 표지 덕에 살았어."],
      fog:["字跡要被霧吃掉了。","The fog is eating the ink.","La niebla devora la tinta.","霧が文字を食べてる。","안개가 글자를 먹고 있어."],
      win:["把你的名字寫在這裡吧。","Sign your name here.","Firma aquí.","ここに君の名前を書いて。","여기에 네 이름을 써 줘."],
      loss:["這一頁，先折起來。","Let’s fold this page for now.","Doblemos esta página.","このページは折っておこう。","이 장은 접어 두자."],
      draw:["留下兩種結局吧。","Let’s keep both endings.","Guardemos los dos finales.","結末は二つ残しましょう。","결말은 둘 다 남기자."],
      wait:["等墨乾了再走。","Let the ink dry.","Esperemos a que se seque la tinta.","墨が乾くまで待って。","먹이 마를 때까지 기다려."],
      ready:["你的座標，我記得。","I remember your coordinates.","Recuerdo tus coordenadas.","君の座標、覚えてるよ。","네 좌표는 기억해."]
    },
    {
      turn:["換我接棒！","I’ll take it from here!","¡Tomo el relevo!","バトン、受け取った！","바통 받았어!"],
      loot:["寄件人是誰呀？","Who sent this one?","¿Quién lo envió?","差出人は誰かな？","누가 보냈을까?"],
      weapon:["急件，接好啦！","Express delivery! Catch!","¡Envío urgente! ¡Atrápalo!","速達だよ、受け取って！","특급 우편이야, 받아!"],
      heal:["補給到了，再飛一趟！","Refueled! One more flight!","¡Con combustible! ¡Otro vuelo!","補給完了、もうひとっ飛び！","보급 완료, 한 번 더 날자!"],
      hurt:["哎呀，亂流！","Whoa, turbulence!","¡Uy, turbulencias!","わっ、乱気流！","앗, 난기류야!"],
      low:["別讓郵袋掉下去！","Don’t drop the mailbag!","¡Que no caiga la saca!","郵便袋を落とさないで！","우편 가방을 놓치지 마!"],
      shield:["這郵袋真結實！","That’s one tough mailbag!","¡Qué saca tan resistente!","丈夫なかばんだね！","이 가방 튼튼하네!"],
      fog:["看不見跑道了！","I’ve lost the runway!","¡No veo la pista!","滑走路が見えないよ！","활주로가 안 보여!"],
      win:["最後一封也送到了！","Even the last letter made it!","¡Entregué hasta la última carta!","最後の手紙も届いたよ！","마지막 편지까지 배달했어!"],
      loss:["抱歉，今天得迫降了。","Sorry, emergency landing.","Perdón, aterrizaje forzoso.","ごめん、今日は不時着だ。","미안, 오늘은 불시착이야."],
      draw:["同時降落，漂亮！","Perfect simultaneous landing!","¡Aterrizaje simultáneo perfecto!","同時に着陸、見事！","동시 착륙, 멋지다!"],
      wait:["在這裡等順風。","Waiting for a tailwind.","Esperando viento a favor.","ここで追い風を待つよ。","여기서 순풍을 기다릴게."],
      ready:["收件人，準備簽收！","Get ready to sign!","¡Prepárate para firmar!","受け取りのサイン、お願い！","수령 서명 부탁해!"]
    },
    {"turn":["換我了，看好喔。","Watch my next move.","Mira cómo lo hago.","わたしの番。見てなさい！","내 차례야. 잘 봐!"],"loot":["才、才沒那麼高興啦。","I'm not THAT excited!","¡Tampoco me emociona tanto!","べ、べつに嬉しくないし。","벼, 별로 기쁘지도 않아."],"weapon":["這下要追上我可難了。","Good luck catching me now.","Ahora sí que no me alcanzas.","もう追いつけないよ。","이젠 못 따라올걸."],"heal":["只准說一次喔……謝謝。","I’m only saying it once… thanks.","Solo lo diré una vez… gracias.","一度しか言わないわよ。ありがと。","딱 한 번만 말할게… 고마워."],"hurt":["痛……我自己能站起來。","Ow… I can get up myself.","Ay… puedo levantarme sola.","いたっ。ひとりで立てるよ。","아야… 혼자 일어날 수 있어."],"low":["我還游得完最後一趟！","I have one lap left in me!","¡Me queda una vuelta!","まだ泳げるもん！","한 바퀴 더 돌 수 있어!"],"shield":["還好，剛剛有擋住。","Whew. Blocked that one.","Uf. Lo bloqueé.","ふう、間に合った。","휴, 막아 냈어."],"fog":["看浮標，別看霧。","Eyes on the buoy, not the fog.","Mira la boya, no la niebla.","ブイを見失わないで。","부표를 놓치지 마."],"win":["看吧！我就知道我最快。","Told you I was fastest!","¡Te dije que era la más rápida!","ほらね、わたしが一番！","봤지? 내가 제일 빠르다니까!"],"loss":["只差一點……再比一次！","So close… Race me again!","Por poco… ¡Otra carrera!","あと少し。もう一回勝負よ！","아깝다… 한 번 더 겨루자!"],"draw":["居然同時碰壁？","We touched the wall together?","¿Tocamos a la vez?","同時にゴール？","동시에 도착했다고?"],"wait":["停一下，調整呼吸。","Pause. Catch your breath.","Pausa. Respira.","息を整えて。","잠깐, 숨을 고르자."],"ready":["泳鏡戴好了，隨時都行！","Goggles on. I’m ready!","Gafas listas. ¡Vamos!","ゴーグルよし、いつでもいいよ！","물안경도 썼어. 준비 끝!"]},
    // brinna
    {
      turn:["讓你先走三步也行。","I'll even give you three steps.","Te regalo tres pasos.","三歩ぐらい、先にどうぞ。","세 걸음쯤은 먼저 가도 돼."],
      loot:["咔噠！比你快吧？","Click! Beat you again.","¡Clic! Te gané otra vez.","カチッ。ほら、わたしの勝ち！","딸깍! 또 내가 이겼지?"],
      weapon:["這把，我親自磨過。","I honed this one myself.","La afilé yo misma.","これはわたしが研いだの。","이건 내가 직접 갈았어."],
      heal:["才、才沒在等你幫忙呢。","I wasn't waiting for you to help.","N-no esperaba que me ayudaras.","べ、別に助けを待ってないし。","도, 도와주길 기다린 건 아니거든."],
      hurt:["痛！可別刮到我的鑰匙。","Ow! Watch the key!","¡Ay! ¡Cuidado con la llave!","いたっ！鍵に傷がつくでしょ。","아야! 열쇠에 흠집 나잖아."],
      low:["還有最後一把鑰匙。","I have one key left.","Me queda una llave.","最後の鍵がまだあるわ。","마지막 열쇠가 남았어."],
      shield:["這道鎖你開不了。","You'll never pick this lock.","No abrirás esta cerradura.","この錠は開けられないよ。","이 자물쇠는 못 열걸."],
      fog:["跟著我，手別放開。","Follow me. Hold on tight.","Sígueme. No me sueltes.","ついてきて。手、離さないで。","따라와. 손 놓지 마."],
      win:["哼，說好輸的人請客喔。","Hah! Loser buys dinner, remember?","¡Ja! Quien pierde invita.","ふふん、負けた方のおごりね。","흥, 지는 쪽이 사기로 했지?"],
      loss:["再來！剛才只是暖身。","Again! I was warming up.","¡Otra! Solo estaba calentando.","もう一度！今のは準備運動よ。","다시! 방금은 몸풀기였어."],
      draw:["平手？那就比開鎖吧。","A tie? Let's race to pick a lock.","¿Empate? Desempatemos abriendo cerraduras.","引き分け？じゃあ鍵開け勝負！","무승부? 그럼 자물쇠 열기로 겨루자!"],
      wait:["噓，聽鎖芯的聲音。","Shh. Listen to the tumblers.","Chist. Escucha el mecanismo.","しっ、錠の音を聞いて。","쉿, 자물쇠 소리를 들어 봐."],
      ready:["你數到三就好。","Just count to three.","Solo cuenta hasta tres.","三つ数えてて。","셋까지만 세 봐."]
    }
    ]
  };
  if(typeof module!=="undefined"&&module.exports)module.exports=lines;
  else root.CQCompanionLines=lines;
})(globalThis);
