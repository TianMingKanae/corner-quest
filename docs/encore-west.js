// Two additional takes per event. Each row follows CQCompanionLines.locale.
(function(root){
  const lines={
    0:{ // Mio
      intro:[
        ["鍋子綁好了，起錨！","Pot secured. Anchors up!","¡Olla atada! ¡Levad anclas!","鍋は縛った。いかりを上げて！","솥은 묶었어. 닻을 올려!"],
        ["這片海，我從小就熟。","I grew up sailing these waters.","Crecí navegando por aquí.","この海、子供の頃から走ってるの。","어릴 때부터 누비던 바다야."]
      ],
      turn:[
        ["浪頭來了，就現在！","Here comes a swell. Now!","¡Viene una ola! ¡Ahora!","波が来るよ。今だ！","파도 온다. 지금이야!"],
        ["接下來換我掌舵。","My hand on the helm now.","Ahora llevo yo el timón.","ここからは私がかじを取るね。","이제 내가 키를 잡을게."]
      ],
      loot:[
        ["沖到甲板上來了耶！","Look what washed aboard!","¡Mira qué trajo la marea!","甲板に流れ着いたよ！","갑판까지 밀려왔네!"],
        ["這個可不能泡到水。","Let's keep this one dry.","Que esto no se moje.","これは濡らさないようにね。","이건 물에 젖으면 안 돼."]
      ],
      weapon:[
        ["算好浪的高度再出手。","Time it with the swell.","Calcula la altura de la ola.","波の高さを読んで撃つよ。","파도 높이를 보고 쏠게."],
        ["手感跟船槳很像耶。","Feels just like an oar.","Pesa como un remo.","なんだか、オールみたいな握り心地。","잡아 보니 꼭 노 같네."]
      ],
      heal:[
        ["比熱魚湯還管用！","Even better than hot fish soup!","¡Mejor que un caldo de pescado!","魚のスープより効くね！","뜨끈한 생선국보다 낫네!"],
        ["好啦，腳又站穩了。","Got my sea legs back.","Ya mantengo el equilibrio.","よし、足に力が戻った。","좋아, 다리에 힘이 돌아왔어."]
      ],
      hurt:[
        ["唉唷，差點落海！","Whoa! Nearly went overboard!","¡Uy! ¡Casi caigo al agua!","わっ、海に落ちるとこだった！","앗, 바다에 빠질 뻔했어!"],
        ["好痛，沒抓穩。","Ow! Lost my grip.","¡Ay! Me solté sin querer.","いたっ、手が滑った。","아야, 손이 미끄러졌어."]
      ],
      low:[
        ["快，先幫我止血！","Quick, stop the bleeding!","¡Rápido, corta la hemorragia!","早く、血を止めて！","빨리 지혈부터 해 줘!"],
        ["糟了，眼前都在晃。","Oh no. Everything's swaying.","Ay, me da vueltas todo.","まずいな、目が回る。","큰일이네. 눈앞이 빙빙 돌아."]
      ],
      shield:[
        ["好險，盾牌夠厚。","Thank the tides for a thick shield.","Menos mal que el escudo es grueso.","厚い盾で助かったよ。","방패가 두꺼워서 살았어."],
        ["嘿，連帽子都沒掉！","Ha! Didn't even lose my hat!","¡Ja! ¡Ni se me cayó el sombrero!","へへ、帽子も飛ばなかったよ！","헤헤, 모자도 안 날아갔어!"]
      ],
      fog:[
        ["燈塔看不見了，靠過來！","Lost the lighthouse. Stay close!","¡No veo el faro! ¡Acércate!","灯台が見えない。そばに来て！","등대가 안 보여. 가까이 와!"],
        ["聽霧笛，往那邊走。","Hear the foghorn? That way.","¿Oyes la sirena? Por ahí.","霧笛が聞こえる。あっちだよ。","뱃고동 들리지? 저쪽이야."]
      ],
      win:[
        ["贏啦！今晚煮一大鍋！","We won! I'm cooking a whole pot!","¡Ganamos! ¡Hoy toca olla grande!","勝った！今夜は大鍋でいくよ！","이겼다! 오늘은 큰 솥에 끓일게!"],
        ["看，那盞燈在迎接我們！","Look! That light's welcoming us home!","¡Mira! ¡Esa luz nos da la bienvenida!","ほら、あの灯りが迎えてくれてる！","봐, 저 불빛이 우릴 반겨 줘!"]
      ],
      loss:[
        ["對不起，我看錯潮水了。","Sorry. I misread the tide.","Perdón, calculé mal la marea.","ごめん、潮を読み違えた。","미안, 물때를 잘못 봤어."],
        ["就差那麼一槳啊。","Just one stroke short.","Nos faltó una remada.","あとひと漕ぎだったのに。","노 한 번만 더 저으면 됐는데."]
      ],
      draw:[
        ["哈，船頭剛好並排！","Ha! Our bows are exactly level!","¡Ja! ¡Las proas están a la par!","あはっ、船首がぴったり並んだ！","하하, 뱃머리가 딱 나란히 섰네!"],
        ["這下誰請客啊？","So who's buying dinner now?","¿Y ahora quién invita a cenar?","これ、どっちがおごるの？","그럼 이제 누가 사는 거야?"]
      ],
      wait:[
        ["我看一下水深。","I'll check the depth.","Voy a medir la profundidad.","ちょっと深さを測るね。","수심 좀 재 볼게."],
        ["浪打了三次，記好喔。","Three waves. Remember that.","Tres olas. Acuérdate.","波は三つ。覚えといてね。","파도 세 번이야. 기억해 둬."]
      ],
      ready:[
        ["繩結都檢查過了。","All knots checked.","Ya revisé los nudos.","結び目は全部確かめたよ。","매듭은 다 확인했어."],
        ["要不要抄近路？","Fancy a shortcut?","¿Tomamos un atajo?","近道、してみる？","지름길로 가 볼까?"]
      ]
    },
    1:{ // Luna
      intro:[
        ["把手給我。冰面很滑。","Take my hand. The ice is slick.","Dame la mano. El hielo resbala.","手をどうぞ。氷は滑りますから。","손을 주세요. 얼음이 미끄러워요."],
        ["想看盛夏的雪嗎？","Would you like snow in midsummer?","¿Quieres ver nieve en pleno verano?","真夏の雪を、お見せしましょうか。","한여름의 눈을 보여 드릴까요?"]
      ],
      turn:[
        ["輪到我留下足跡了。","My turn to leave tracks.","Me toca dejar huellas.","今度は私が足跡を。","이번엔 제가 발자국을 남길게요."],
        ["風停了。就是現在。","A lull in the wind. Now.","Ha amainado el viento. Ahora.","風がやみました。今です。","바람이 멎었어요. 지금이에요."]
      ],
      loot:[
        ["雪底下藏著這個呢。","This was under the snow.","Estaba bajo la nieve.","雪の下に、こんなものが。","눈 밑에 이런 게 있었네요."],
        ["先把霜拂掉吧。","Let me brush off the frost.","Déjame quitarle la escarcha.","霜を払っておきましょう。","서리부터 털어 낼게요."]
      ],
      weapon:[
        ["握柄都結冰了。","Even the grip is frozen.","Hasta la empuñadura está helada.","握りまで凍っていますね。","손잡이까지 얼었네요."],
        ["聽，好清亮的聲音。","Listen. Such a clear ring.","Escucha. Qué sonido tan puro.","聞いて。澄んだ音でしょう？","들어 봐요. 맑은 소리죠?"]
      ],
      heal:[
        ["呼，終於暖和了。","Ah, warm at last.","Ah, por fin entro en calor.","ふう、やっと温まりました。","후우, 이제야 따뜻해졌어요."],
        ["有一點梨子的甜味。","A hint of sweet pear.","Un toque dulce de pera.","ほんのり、梨の甘みがします。","배의 단맛이 살짝 나요."]
      ],
      hurt:[
        ["啊，袖口染紅了。","Oh. Red on my cuff.","Ah, tengo el puño teñido de rojo.","あっ、袖口が赤く…。","앗, 소맷부리가 빨갛게…"],
        ["稍等，我的手在抖。","One moment. My hands are shaking.","Un momento. Me tiemblan las manos.","待って。手が震えて…。","잠시만요. 손이 떨려서…"]
      ],
      low:[
        ["別讓我在雪裡睡著。","Don't let me sleep in the snow.","No dejes que me duerma en la nieve.","雪の中で眠らせないで。","눈밭에서 잠들지 않게 해 줘요."],
        ["誰能借我一點熱？","Can you spare a little warmth?","¿Me prestas un poco de calor?","少しだけ、温もりを貸して。","온기를 조금만 빌려 줘요."]
      ],
      shield:[
        ["冰裂了，我沒事。","The ice cracked. I'm all right.","Se agrietó el hielo. Estoy bien.","割れたのは氷です。私は無事。","얼음이 갈라졌어요. 전 괜찮아요."],
        ["這層霜來得正好。","That frost came just in time.","La escarcha llegó justo a tiempo.","この霜、間に合いましたね。","서리가 때맞춰 내려 줬네요."]
      ],
      fog:[
        ["這白色可不是雪。","That white veil isn't snow.","Ese manto blanco no es nieve.","この白さ、雪ではありません。","이 하얀 건 눈이 아니에요."],
        ["沿著腳印離開吧。","Follow the tracks out.","Sigue las huellas para salir.","足跡をたどって出ましょう。","발자국을 따라 나가요."]
      ],
      win:[
        ["把今天封進水晶球吧。","Let's keep today in a snow globe.","Guardemos este día en una bola de nieve.","今日を雪のガラス玉に閉じ込めましょう。","오늘을 스노볼에 담아 둬요."],
        ["贏了呢。雪也停了。","We won. The snow's stopped, too.","Ganamos. También dejó de nevar.","勝ちましたね。雪もやんだわ。","이겼네요. 눈도 그쳤어요."]
      ],
      loss:[
        ["我沒守住這座橋。","I couldn't hold the bridge.","No pude defender el puente.","この橋、守れませんでした。","이 다리를 지키지 못했어요."],
        ["再一點就到春天了。","We almost made it to spring.","Casi llegamos a la primavera.","もう少しで春だったのに。","조금만 더 버티면 봄이었는데."]
      ],
      draw:[
        ["兩行腳印一樣長。","Both trails go just as far.","Las dos huellas llegan igual de lejos.","足跡が二列、同じところまで。","두 줄의 발자국이 같은 곳까지 이어져요."],
        ["平手呢。喝杯熱茶吧。","A draw. Shall we have tea?","Empatamos. ¿Tomamos un té caliente?","引き分けね。お茶にしましょう。","비겼네요. 따뜻한 차 한잔해요."]
      ],
      wait:[
        ["雪花落在你肩上了。","There's a snowflake on your shoulder.","Tienes un copo en el hombro.","肩に雪がひとひら。","어깨에 눈송이가 앉았어요."],
        ["先聽聽冰底下的聲音。","Listen beneath the ice.","Escucha bajo el hielo.","氷の下に耳を澄ませて。","얼음 밑에 귀를 기울여 봐요."]
      ],
      ready:[
        ["咒文還記得嗎？","Do you remember the spell?","¿Recuerdas el conjuro?","呪文、覚えていますか？","주문은 기억하시죠?"],
        ["銀徽章，今天也拜託你了。","Silver badge, look after me today.","Insignia de plata, cuídame hoy.","銀のバッジさん、今日もよろしく。","은빛 배지야, 오늘도 부탁해."]
      ]
    },
    2:{ // Rhea
      intro:[
        ["今天要挖出一座城！","Today I'm digging up a city!","¡Hoy desentierro una ciudad!","今日は町ごと掘り出すよ！","오늘은 도시 하나를 통째로 파낼 거야!"],
        ["三枚銅板，賭這趟有戲！","Three coppers says we strike gold!","¡Tres cobres a que damos con oro!","銅貨三枚、当たりに賭けた！","대박에 동전 세 개 건다!"]
      ],
      turn:[
        ["這格歸我翻！","I call this tile!","¡Esta casilla es mía!","ここ、あたしがめくる！","여긴 내가 뒤집을래!"],
        ["讓開讓開，專家來了！","Make way for the expert!","¡Paso a la experta!","どいたどいた、プロの出番！","비켜, 비켜! 전문가 나가신다!"]
      ],
      loot:[
        ["有機關嗎？好，收下！","Any tricks? Nope. Mine!","¿Algún truco? ¡Nada! ¡Me lo quedo!","仕掛けは？よし、もらった！","장치는 없지? 좋아, 접수!"],
        ["這個拿去拍賣一定很搶手。","This'll start a bidding war.","Se van a pelear en la subasta.","競りに出したら跳ねるよ、これ！","이거 경매에 내놓으면 난리 나겠는데!"]
      ],
      weapon:[
        ["哇，連鏽都沒有！","Whoa, no rust at all!","¡Ni una pizca de óxido!","うわ、さびひとつない！","우와, 녹 하나 안 슬었어!"],
        ["先試試威力，再來估價。","Try it first, price it later.","Primero la pruebo, luego la taso.","まず試そう。値踏みはあと！","써 보고 값을 매기자!"]
      ],
      heal:[
        ["泡完熱水澡也就這麼舒服！","Feels like a nice hot bath!","¡Como un buen baño caliente!","お風呂上がりみたいにすっきり！","목욕하고 나온 것처럼 개운해!"],
        ["好耶，還能多跑兩趟！","Ha! I've got two more trips in me!","¡Me quedan fuerzas para dos viajes más!","やった、あと二往復いける！","좋았어! 두 번은 더 왕복하겠어!"]
      ],
      hurt:[
        ["哇啊，我的腰！","Yow! My back!","¡Ay, mi espalda!","うぎゃっ、腰が！","으악, 내 허리!"],
        ["喂，打人要賠醫藥費喔！","Hey! You're paying my doctor!","¡Oye! ¡Tú pagas al médico!","ちょっと、治療費出してよね！","야, 치료비는 네가 내!"]
      ],
      low:[
        ["藥水比金子重要，快點！","Potion first, gold later. Quick!","¡Antes la poción que el oro! ¡Ya!","金より薬！早く！","금보다 약이 먼저야! 얼른!"],
        ["我可不想被埋在這裡。","Don't bury me here!","¡No quiero acabar enterrada aquí!","ここで埋まるのはごめんだよ。","여기 묻히긴 싫어."]
      ],
      shield:[
        ["哼，連個凹痕都沒有。","Ha! Not even a dent.","¡Ja! Ni una abolladura.","ふふん、へこみもなし！","흥, 찌그러지지도 않았네!"],
        ["這面盾是撿到寶了。","This shield's a real find.","Este escudo sí que es un tesoro.","この盾、掘り出し物だわ！","이 방패, 제대로 건졌어!"]
      ],
      fog:[
        ["糟了，地標都不見了！","Blast! Where'd the landmarks go?","¡Se borraron todos los puntos de referencia!","しまった、目印が消えた！","큰일 났어, 표식이 사라졌어!"],
        ["先躲霧，再找寶箱。","Out of the fog first. Chest later!","¡Fuera de la niebla! Luego el cofre.","霧を抜けてから宝箱ね！","안개부터 벗어나자. 상자는 나중에!"]
      ],
      win:[
        ["頭獎是我的！","Jackpot's mine!","¡El premio gordo es mío!","一等賞、いただき！","일등상은 내 거야!"],
        ["贏了！今天澡堂免費！","We won! Free baths today!","¡Ganamos! ¡Baños gratis hoy!","勝った！今日はお風呂代ただ！","이겼다! 오늘 목욕탕은 공짜야!"]
      ],
      loss:[
        ["挖了半天，是個坑啊。","All that digging for a hole.","Tanto cavar para un simple hoyo.","掘って掘って、ただの穴かあ。","실컷 팠더니 그냥 구덩이네."],
        ["下回我一定搶先！","I'll beat you to it next time!","¡La próxima me adelanto!","次は絶対先に取る！","다음엔 꼭 내가 먼저 차지할 거야!"]
      ],
      draw:[
        ["平手？那就比挖洞！","A tie? Dig-off!","¿Empate? ¡A ver quién cava más!","同点？じゃあ穴掘り勝負！","동점? 그럼 땅 파기로 붙자!"],
        ["兩把鑰匙都能開耶。","Huh. Both keys fit.","Vaya, sirven las dos llaves.","あれ、どっちの鍵でも開くよ。","어라, 두 열쇠 다 맞네."]
      ],
      wait:[
        ["我先把沙子倒出來。","Let me shake the sand out.","Voy a sacudirme la arena.","先に砂を落としとくね。","모래부터 털어 낼게."],
        ["你看他，八成知道什麼。","Look. Someone knows a secret.","Mira, seguro que sabe algo.","あの人、何か知ってる顔だ。","저 사람, 뭔가 아는 눈치야."]
      ],
      ready:[
        ["鏟子帶了，走吧！","Shovel's packed. Let's go!","¡Ya tengo la pala! ¡Vamos!","シャベル持った。行こ！","삽 챙겼어. 가자!"],
        ["聽，底下是空的！","Hear that? Hollow underneath!","¿Oyes eso? ¡Debajo está hueco!","ほら、下が空洞だよ！","들어 봐. 밑이 비었어!"]
      ]
    },
    3:{ // Iris
      intro:[
        ["白鷺號，請求起飛。","Egret requesting takeoff.","Garceta solicita despegue.","白鷺号、離陸許可を求む。","백로호, 이륙 허가 요청."],
        ["郵件一封都別漏掉。","Every letter gets through.","Que no falte ni una carta.","手紙は一通も残すな。","편지 한 통도 남기지 마."]
      ],
      turn:[
        ["本艦接手。","We'll take it from here.","Tomamos el relevo.","本艦が引き継ぐ。","본함이 인계받는다."],
        ["轉向，趁現在！","Change course. Now!","¡Cambien el rumbo! ¡Ya!","今だ、針路変更！","지금이다, 항로 변경!"]
      ],
      loot:[
        ["記入貨單。","Log it on the manifest.","Anótenlo en el manifiesto.","積み荷の記録に加えて。","적하 목록에 추가해."],
        ["空投物資已回收。","Airdrop recovered.","Suministros aéreos recuperados.","投下物資、回収完了。","공중 보급품 회수 완료."]
      ],
      weapon:[
        ["校正瞄準器。","Adjust the sights.","Ajusten la mira.","照準、合わせて。","조준기를 맞춰."],
        ["等我下令再攻擊。","Attack on my order.","Ataquen a mi señal.","攻撃は私の命令で。","내 명령에 공격해."]
      ],
      heal:[
        ["高度回穩。","Altitude steady.","Altitud estable.","高度、安定。","고도 안정."],
        ["謝了，繼續飛。","Thanks. Keep us flying.","Gracias. Sigamos volando.","助かった。飛行を続ける。","고맙다. 비행을 계속한다."]
      ],
      hurt:[
        ["衝擊！抓緊！","Impact! Hold on!","¡Impacto! ¡Agárrense!","衝撃！つかまれ！","충격이다! 꽉 잡아!"],
        ["右舷受損！","Starboard damage!","¡Daños a estribor!","右舷、損傷！","우현 손상!"]
      ],
      low:[
        ["高度急降，快拉起來！","Losing altitude! Pull up!","¡Perdemos altura! ¡Suban!","急降下！機首を上げろ！","급강하다! 기수를 올려!"],
        ["我需要緊急處置。","I need first aid. Now.","Necesito primeros auxilios. Ya.","応急処置を頼む。急げ！","응급 처치를 부탁해. 서둘러!"]
      ],
      shield:[
        ["護盾承受住了。","The shield held.","El escudo aguantó.","防壁が持ちこたえた。","방어벽이 버텼다."],
        ["擋下了，維持隊形。","Blocked. Hold formation.","Bloqueado. Mantengan la formación.","防いだ。隊列を保て。","막았다. 대형 유지."]
      ],
      fog:[
        ["霧中禁止單飛。","No solo flights in fog.","En la niebla, nadie vuela solo.","霧の中での単独飛行は禁止。","안개 속 단독 비행 금지."],
        ["切換儀表飛行。","Switch to instruments.","Pasen a vuelo instrumental.","計器飛行に切り替え。","계기 비행으로 전환."]
      ],
      win:[
        ["全員到齊。漂亮！","All hands accounted for. Well done!","¡No falta nadie! ¡Buen trabajo!","全員そろった。見事だ！","전원 확인. 훌륭하다!"],
        ["返航後加菜！","Extra rations when we land!","¡Ración doble al volver!","帰ったらごちそうだ！","귀환하면 특식이다!"]
      ],
      loss:[
        ["迫降。責任我扛。","Forced landing. It's on me.","Aterrizaje forzoso. Asumo la culpa.","不時着する。責任は私が取る。","불시착한다. 책임은 내가 진다."],
        ["任務中止，保護郵袋。","Abort mission. Save the mail.","Misión cancelada. Salven el correo.","任務中止。郵袋を守れ。","임무 중지. 우편 자루를 지켜!"]
      ],
      draw:[
        ["雙方同時著陸。","Simultaneous landing.","Aterrizaje simultáneo.","両機、同時に着陸。","양쪽 동시 착륙."],
        ["戰果相同，解除警戒。","Even match. Stand down.","Empate. Fin de la alerta.","互角か。警戒を解け。","호각인가. 경계 해제."]
      ],
      wait:[
        ["保持通訊靜默。","Maintain radio silence.","Mantengan silencio de radio.","無線封鎖を維持。","무선 침묵 유지."],
        ["檢查風速。","Checking wind speed.","Midiendo el viento.","風速を確認中。","풍속 확인 중."]
      ],
      ready:[
        ["引擎預熱完畢。","Engines warm.","Motores listos.","暖機完了。","예열 완료."],
        ["隨時可以起飛。","Cleared for takeoff.","Despegue autorizado.","いつでも飛べる。","언제든 이륙할 수 있어."]
      ]
    },
    4:{ // Faye
      intro:[
        ["跟著我走，別踩到菇。","Follow me. Mind the mushrooms.","Sígueme. Cuidado con las setas.","ついてきて。キノコは踏まないでね。","따라와. 버섯은 밟지 말고."],
        ["今天的嚮導是隻喜鵲。","A magpie's guiding us today.","Hoy nos guía una urraca.","今日の案内役はカササギだよ。","오늘 길잡이는 까치야."]
      ],
      turn:[
        ["我先去探路。","I'll scout ahead.","Voy a explorar el camino.","先に道を見てくるね。","내가 먼저 길을 살필게."],
        ["鹿讓路了，走吧。","The deer's moved. Let's go.","El ciervo nos deja pasar. Vamos.","鹿がよけてくれた。行こう。","사슴이 비켜 줬어. 가자."]
      ],
      loot:[
        ["松鼠藏的嗎？","Did a squirrel hide this?","¿Lo escondió una ardilla?","リスが隠したのかな？","다람쥐가 숨겼나?"],
        ["用葉子包起來吧。","I'll wrap it in leaves.","Lo envolveré en hojas.","葉っぱに包んでおこう。","나뭇잎에 싸 둘게."]
      ],
      weapon:[
        ["能單手使，真好。","One hand's enough. Good.","Puedo usarla con una mano. Bien.","片手で使える。いいね。","한 손으로 쓸 수 있네. 좋아."],
        ["風向得算進去。","Better account for the wind.","Hay que contar con el viento.","風向きも計算に入れてね。","바람 방향도 계산해야 해."]
      ],
      heal:[
        ["這草藥，我認得。","I know this herb.","Conozco esta hierba.","この薬草、知ってるよ。","이 약초, 아는 거야."],
        ["可以繼續爬了。","I can climb again.","Ya puedo seguir trepando.","また登れそう。","다시 오를 수 있겠어."]
      ],
      hurt:[
        ["嘶，好深的一道。","Ouch, that's a deep cut.","Ay, qué corte tan profundo.","うっ、傷が深い。","윽, 상처가 깊어."],
        ["慢了一步，好痛。","Too slow. That hurt.","Un paso tarde. Qué dolor.","遅れた。痛いなあ。","한발 늦었어. 아파라."]
      ],
      low:[
        ["得找地方包紮。","I need a spot to bandage this.","Necesito un sitio para vendarme.","どこかで包帯を巻かないと。","어디서 붕대 좀 감아야겠어."],
        ["腿快沒力了。","My legs are giving out.","Me fallan las piernas.","足に力が入らない。","다리에 힘이 풀려."]
      ],
      shield:[
        ["樹皮一樣結實。","Tough as bark.","Resiste como la corteza.","木の皮みたいに丈夫だね。","나무껍질처럼 튼튼해."],
        ["呼，擋住了。","Phew. Blocked it.","Uf, lo paré.","ふう、受け止めた。","후, 막아 냈어."]
      ],
      fog:[
        ["霧來了，別跟丟我。","Fog. Don't lose me.","Niebla. No me pierdas de vista.","霧だよ。はぐれないで。","안개야. 나 놓치지 마."],
        ["看腳下，跟著溪水走。","Watch your step. Follow the stream.","Mira dónde pisas. Sigue el arroyo.","足元を見て。小川に沿って行こう。","발밑 조심해. 시냇물을 따라가자."]
      ],
      win:[
        ["師父，看見了嗎？","Did you see that, Master?","¿Lo viste, maestro?","師匠、見てた？","스승님, 보셨어요?"],
        ["贏了！小聲點，鹿在睡。","We won! Shh, the deer's asleep.","¡Ganamos! Chist, duerme el ciervo.","勝った！しっ、鹿が寝てるよ。","이겼다! 쉿, 사슴이 자."]
      ],
      loss:[
        ["把我留在樹下吧。","Leave me by the tree.","Déjame bajo el árbol.","木の下に置いてって。","난 나무 밑에 두고 가."],
        ["我把足跡看反了。","I read the tracks backwards.","Leí las huellas al revés.","足跡、逆に読んじゃった。","발자국을 거꾸로 읽었네."]
      ],
      draw:[
        ["平手。一起下山吧。","It's a tie. Let's walk down together.","Empate. Bajemos juntos.","引き分け。一緒に山を下りよう。","비겼네. 같이 내려가자."],
        ["兩條路都通往瀑布呢。","Both trails reach the falls.","Los dos caminos llevan a la cascada.","どっちの道も滝に出るんだね。","두 길 다 폭포로 이어지네."]
      ],
      wait:[
        ["小鳥突然安靜了。","The birds just went quiet.","Los pájaros se han callado.","鳥が急に黙ったよ。","새들이 갑자기 조용해졌어."],
        ["先躲在樹後面。","Let's wait behind the tree.","Esperemos tras el árbol.","木の陰に隠れてよう。","나무 뒤에 숨어 있자."]
      ],
      ready:[
        ["鞋帶繫緊了嗎？","Boots tied tight?","¿Llevas bien atadas las botas?","靴ひも、結んだ？","신발 끈 묶었어?"],
        ["我聞到楓葉的味道。","I smell maple leaves.","Huele a hojas de arce.","もみじの匂いがする。","단풍잎 냄새가 나."]
      ]
    },
    5:{ // Selene
      intro:[
        ["今晚借你一小時。","I'll lend you an hour tonight.","Esta noche te presto una hora.","今夜は一時間、貸してあげる。","오늘 밤은 한 시간 빌려줄게."],
        ["星塔的鐘，聽見了嗎？","Hear the tower bell?","¿Oyes la campana de la torre?","星の塔の鐘、聞こえた？","별탑의 종소리, 들었니?"]
      ],
      turn:[
        ["指針指到我了。","The clock hand points to me.","La aguja me señala.","針が私を指したわ。","시곗바늘이 날 가리키네."],
        ["茶也涼了，動身吧。","Tea's gone cold. Shall we?","Se enfrió el té. ¿Vamos?","お茶も冷めたし、行きましょう。","차도 식었으니 가 볼까."]
      ],
      loot:[
        ["這是誰遺落的夢？","Who left this dream behind?","¿Quién se dejó este sueño?","誰の忘れた夢かしら。","누가 두고 간 꿈일까?"],
        ["藏在影子裡吧。","I'll tuck it in my shadow.","Lo guardaré en mi sombra.","影にしまっておくわ。","그림자에 넣어 둘게."]
      ],
      weapon:[
        ["銀光很適合夜色。","Silver suits the night.","La plata le sienta bien a la noche.","銀色は夜に似合うわね。","은빛은 밤에 잘 어울리지."],
        ["讓它記住你的名字吧。","Let it learn your name.","Que aprenda tu nombre.","あなたの名前を覚えさせましょう。","네 이름을 기억하게 해 줄게."]
      ],
      heal:[
        ["剛泡好的茶也沒這麼香。","Finer than fresh tea.","Mejor que el té recién hecho.","いれたての紅茶よりいい香り。","갓 우린 홍차보다 향긋해."],
        ["嗯，時間又開始走了。","Mm. Time's moving again.","Ya vuelve a correr el tiempo.","うん、また時が動き出した。","음, 시간이 다시 흐르네."]
      ],
      hurt:[
        ["呀，咒文斷了。","Ah, I lost the spell.","Ay, se rompió el hechizo.","あっ、呪文が途切れた。","앗, 주문이 끊겼어."],
        ["弄疼魔女可不好喔。","Careful. Witches remember pain.","Mala idea hacerle daño a una bruja.","魔女を痛がらせるものじゃないわ。","마녀를 아프게 하면 못써."]
      ],
      low:[
        ["我的沙漏快空了。","My hourglass is nearly empty.","Apenas queda arena en mi reloj.","砂時計が空になりそう。","내 모래시계가 거의 비었어."],
        ["能還我幾秒嗎？","Spare me a few seconds back?","¿Me devuelves unos segundos?","何秒か、返してくれない？","몇 초만 돌려줄래?"]
      ],
      shield:[
        ["咒印替我挨了一下。","My seal took the blow.","Mi sello recibió el golpe.","印が身代わりになったわ。","문양이 대신 맞아 줬어."],
        ["今晚的月亮可護著我呢。","The moon's looking out for me.","La luna me protege esta noche.","今夜の月は私の味方よ。","오늘 밤 달은 내 편이야."]
      ],
      fog:[
        ["霧在吞星星，快走。","Fog's eating stars. Hurry.","La niebla devora estrellas. Deprisa.","霧が星を食べてる。急いで。","안개가 별을 삼켜. 서둘러."],
        ["連我也怕這片霧。","Even I dislike this mist.","Hasta yo detesto esta niebla.","この霧は私も苦手ね。","이 안개는 나도 질색이야."]
      ],
      win:[
        ["贏了，讓鐘多敲一下吧。","Victory. One extra chime, please.","Victoria. Que suene una campanada más.","勝ったわ。鐘をもう一度鳴らして。","이겼어. 종을 한 번 더 울려 줘."],
        ["你猜對了，贏的是我。","You guessed it. I won.","Acertaste. Gané yo.","ご名答。私の勝ちよ。","정답이야. 내가 이겼어."]
      ],
      loss:[
        ["鐘響了，魔法結束。","The bell tolls. The spell ends.","Suena la campana. Acaba la magia.","鐘が鳴った。魔法はおしまい。","종이 울렸네. 마법은 끝이야."],
        ["唉，早知道就早點出手。","Ah, I should've acted sooner.","Ay, debí actuar antes.","ああ、先に仕掛けておけば…。","아, 먼저 손을 쓸걸."]
      ],
      draw:[
        ["月亮也拿不定主意呢。","Even the moon can't decide.","Ni la luna se decide.","月も決めかねてるわね。","달도 결정을 못 내리네."],
        ["平手。下週三再會。","A draw. Next Wednesday, then.","Empate. Hasta el miércoles que viene.","引き分け。続きは来週の水曜ね。","무승부. 다음 주 수요일에 봐."]
      ],
      wait:[
        ["別急，茶還在泡。","Patience. The tea's steeping.","Paciencia. El té aún reposa.","慌てないで。お茶を蒸らしてるの。","천천히 해. 차를 우리는 중이야."],
        ["聽，秒針停了。","Listen. The second hand stopped.","Escucha. Se paró el segundero.","ほら、秒針が止まった。","들어 봐. 초침이 멈췄어."]
      ],
      ready:[
        ["咒文只差最後一個字。","One last word to the spell.","Falta una palabra del conjuro.","呪文はあとひと言よ。","주문은 한 마디만 남았어."],
        ["鐘聲一響就走。","We go on the chime.","Partimos al sonar la campana.","鐘の音で出るわよ。","종이 울리면 출발이야."]
      ]
    },
    6:{ // Nora
      intro:[
        ["開張啦，第一筆算你便宜！","Open for business! First one's cheap!","¡Abrimos! ¡La primera va con descuento!","開店だよ！最初はまけとく！","개점이야! 첫 손님은 깎아 줄게!"],
        ["今天的目標是滿載而歸。","I'm taking a full load home today.","Hoy vuelvo con la bodega llena.","今日は荷台いっぱいにして帰るよ！","오늘은 짐칸을 가득 채워 갈 거야!"]
      ],
      turn:[
        ["算盤給我，換手！","Pass the abacus. My turn!","¡Pasa el ábaco! ¡Me toca!","そろばん貸して。交代だよ！","주판 줘 봐. 교대야!"],
        ["輪到我開價了！","My turn to name a price!","¡Me toca poner el precio!","今度はこっちが値をつけるよ！","이번엔 내가 값을 부를게!"]
      ],
      loot:[
        ["嘿，連運費都省了！","Ha! Free shipping, too!","¡Y sin gastos de envío!","おっ、送料までただ！","오, 배송비까지 공짜!"],
        ["這可是搶手貨！","These sell like hotcakes!","¡Esto se vende solo!","これ、売れ筋だよ！","이거 인기 상품이야!"]
      ],
      weapon:[
        ["試用品？那我就不客氣啦！","A sample? Don't mind if I do!","¿Una muestra? ¡Me la quedo!","試供品？じゃ、遠慮なく！","견본이야? 그럼 사양 안 해!"],
        ["這把我自己留著。","Keeping this one for myself.","Esta me la guardo yo.","こいつは自分用だね。","이건 내가 쓸래."]
      ],
      heal:[
        ["這藥，進一箱吧！","I'll order a crate of that!","¡Pediré una caja de este remedio!","この薬、ひと箱仕入れよう！","이 약, 한 상자 들여놔야겠어!"],
        ["好險，還能做生意！","Phew, still in business!","¡Uf, aún sigo en el negocio!","ふう、まだ商売できるね！","휴, 아직 장사할 수 있겠네!"]
      ],
      hurt:[
        ["喂，撞壞要買下來！","You break it, you buy it!","¡Si lo rompes, lo pagas!","ちょっと、壊したら買い取りだよ！","이봐, 망가뜨리면 사 가야 해!"],
        ["痛死了，這筆記你帳上！","Ow! That's going on your tab!","¡Ay! ¡Lo apunto en tu cuenta!","痛いなあ。つけとくからね！","아파라! 이건 외상 장부에 달아 둘게!"]
      ],
      low:[
        ["救命錢該花了。","Time for the emergency fund.","Toca usar el fondo de emergencia.","へそくりの使い時だ。","비상금을 쓸 때야."],
        ["急徵藥水，付現！","Need a potion! Cash up front!","¡Compro poción! ¡Pago al contado!","薬求む！現金で払うよ！","물약 급구! 현금으로 쳐 줄게!"]
      ],
      shield:[
        ["好盾，值得進貨。","Good shield. I'll stock it.","Buen escudo. Pediré más.","いい盾だ。店に置こう。","좋은 방패네. 가게에 갖다 놓자."],
        ["連箱子都沒刮傷。","Not a scratch on the crate.","Ni un rasguño en la caja.","木箱も無傷だよ。","나무 상자도 멀쩡해."]
      ],
      fog:[
        ["霧來了，趕快收攤！","Fog rolling in! Pack up fast!","¡Viene niebla! ¡A recoger el puesto!","霧だ！さっさと片付けて！","안개다! 얼른 짐 싸!"],
        ["別算錢了，快跑！","Stop counting and run!","¡Deja de contar y corre!","金勘定はあと！走って！","돈은 나중에 세! 뛰어!"]
      ],
      win:[
        ["賺翻啦，今晚吃大餐！","We're rich! Time to feast!","¡Nos forramos! ¡Hoy hay banquete!","ぼろもうけだ！今夜はごちそう！","대박이야! 오늘 저녁은 잔치다!"],
        ["贏了，送你一張折價券！","We won! Have a coupon!","¡Ganamos! ¡Toma un cupón!","勝ったよ！割引券あげる！","이겼다! 할인권 하나 줄게!"]
      ],
      loss:[
        ["唉，連本都沒了。","There goes my stake.","Perdí hasta lo invertido.","ああ、元手も消えた。","아이고, 밑천까지 날렸네."],
        ["這生意做虧了。","That deal cost me.","Mal negocio el mío.","この取引は損だったね。","이번 거래는 손해네."]
      ],
      draw:[
        ["剛好打平，收工！","Broke even. Closing up!","¡Ni gano ni pierdo! ¡Cierro!","とんとんだね。おしまい！","본전이네. 장사 끝!"],
        ["扯平，互不欠帳。","We're square. No debts.","En paz y sin deudas.","貸し借りなしだよ。","쌤쌤이야. 빚은 없어."]
      ],
      wait:[
        ["我數一下零錢。","Let me count my change.","Voy a contar el cambio.","小銭を数えとくね。","잔돈 좀 세 볼게."],
        ["先看看同行怎麼做。","Let's watch the competition.","Veamos a la competencia.","よその店を見ておこう。","다른 가게부터 살펴보자."]
      ],
      ready:[
        ["袋子打開，準備收錢！","Purse open. Payday!","¡Abre la bolsa! ¡A cobrar!","袋を開けて。集金だよ！","주머니 열어. 돈 받으러 간다!"],
        ["不賒帳，說定囉。","No credit. Deal?","Nada de fiado. ¿Trato hecho?","つけはなし。いいね？","외상은 없어. 알았지?"]
      ]
    },
    7:{ // Rin
      intro:[
        ["西門碰頭。別帶燈。","West gate. No lanterns.","Puerta oeste. Sin faroles.","西門で落ち合おう。明かりは消して。","서문에서 봐. 불은 꺼."],
        ["今夜我守前面。","I'll take point tonight.","Esta noche voy delante.","今夜は私が先頭。","오늘 밤은 내가 앞장설게."]
      ],
      turn:[
        ["我去。掩護。","I'll go. Cover me.","Voy. Cúbreme.","私が行く。援護を。","내가 간다. 엄호해."],
        ["換班，交給我。","Changing watch. I've got it.","Relevo. Me encargo.","交代。任せて。","교대. 맡겨 둬."]
      ],
      loot:[
        ["瓦片底下有東西。","Something under the tiles.","Algo bajo las tejas.","瓦の下に何かある。","기왓장 밑에 뭔가 있어."],
        ["收好。別留下痕跡。","Stow it. Leave no trace.","Guárdalo. Sin dejar rastro.","しまって。跡は残さないで。","챙겨. 흔적은 남기지 마."]
      ],
      weapon:[
        ["夠輕。適合夜襲。","Light. Good for a night raid.","Ligera. Ideal para un ataque nocturno.","軽い。夜襲向きだね。","가벼워. 야습에 좋겠네."],
        ["一擊解決。","One strike will do.","Basta un golpe.","一撃で決める。","한 방에 끝낸다."]
      ],
      heal:[
        ["手不抖了。","Hands steady again.","Ya no me tiembla el pulso.","震えは止まった。","떨림이 멎었어."],
        ["繃帶綁好了。","Bandage secured.","Vendaje listo.","包帯、巻けたよ。","붕대 다 감았어."]
      ],
      hurt:[
        ["快，換個位置！","Move! New position!","¡Cambia de posición!","すぐ場所を変えて！","빨리 위치를 바꿔!"],
        ["嘖，背後嗎？","Tch. From behind?","Vaya. ¿Por detrás?","くっ、背後か。","칫, 뒤였나."]
      ],
      low:[
        ["失血太多了。","Losing too much blood.","Pierdo demasiada sangre.","血を流しすぎた。","피를 너무 많이 흘렸어."],
        ["幫我撐一下。","Hold them off for me.","Aguanta un momento.","少し持ちこたえて。","잠깐만 버텨 줘."]
      ],
      shield:[
        ["偏了。盾邊。","Glanced off the rim.","Rozó el borde del escudo.","それた。盾の縁だ。","빗나갔어. 방패 끝이야."],
        ["守住了，別出聲。","Blocked. Quiet now.","Lo paré. Silencio.","防いだ。声を出さないで。","막았어. 소리 내지 마."]
      ],
      fog:[
        ["霧裡連影子都沒了。","No shadows in this fog.","Ni sombras con esta niebla.","霧で影も消えた。","안개에 그림자마저 사라졌어."],
        ["拉著紅繩，跟上。","Hold the red cord. Follow.","Toma el hilo rojo. Sígueme.","赤いひもをつかんで。ついてきて。","빨간 끈 잡고 따라와."]
      ],
      win:[
        ["回來了，一個都沒少。","Everyone's back. Every last one.","Volvimos todos. No falta nadie.","戻ったよ。誰も欠けずに。","다 돌아왔어. 한 명도 빠짐없이."],
        ["結束。去吃餛飩吧。","Done. Dumplings?","Listo. ¿Unos wontones?","終わった。ワンタン食べよう。","끝났어. 완탕 먹으러 가자."]
      ],
      loss:[
        ["對不起，我暴露了。","Sorry. I blew my cover.","Perdón. Me descubrieron.","ごめん、見つかった。","미안, 들켰어."],
        ["這盞燈，交給你。","Take my lantern.","Te dejo mi farol.","この提灯、お願い。","이 등불은 네게 맡길게."]
      ],
      draw:[
        ["同時出手。平局。","Same instant. A draw.","Al mismo tiempo. Empate.","同時だった。引き分け。","동시에 쳤어. 무승부야."],
        ["彼此都沒露出破綻。","No openings on either side.","Nadie bajó la guardia.","お互い、隙がなかった。","서로 빈틈이 없었어."]
      ],
      wait:[
        ["屋頂有人。","Someone on the roof.","Hay alguien en el tejado.","屋根の上に人がいる。","지붕 위에 누가 있어."],
        ["等腳步遠一點。","Let the footsteps fade.","Espera a que se alejen los pasos.","足音が遠ざかるまで待って。","발소리가 멀어질 때까지 기다려."]
      ],
      ready:[
        ["撤退路線記好了。","Escape route memorized.","Ruta de escape memorizada.","逃げ道は覚えた。","퇴로는 외웠어."],
        ["聽我敲兩下。","Listen for two knocks.","Espera dos golpes.","二回たたくよ。聞いてて。","두 번 두드릴게. 잘 들어."]
      ]
    },
    8:{ // Vera
      intro:[
        ["紅鞋穿上了。開舞吧！","Red shoes on. Let the ball begin!","Zapatos rojos. ¡Que empiece el baile!","赤い靴を履いたわ。さあ、開幕よ！","빨간 구두도 신었으니 무도회를 시작하자!"],
        ["今晚，請坐我身旁。","Tonight you sit at my table.","Esta noche te sientas a mi mesa.","今夜は私の隣にどうぞ。","오늘 밤은 내 옆자리에 앉아 줘."]
      ],
      turn:[
        ["下一支舞，輪到我了。","My dance this time.","Este baile es mío.","次は私が踊るわ。","다음 춤은 내 차례야."],
        ["燈光，請照這裡。","Lights over here, please.","Luces por aquí, por favor.","照明、こちらにお願い。","조명은 이쪽으로 부탁해."]
      ],
      loot:[
        ["這份禮，我收下了。","I accept this gift.","Acepto este regalo.","この贈り物、いただくわ。","이 선물, 고맙게 받을게."],
        ["藏在裙襬裡剛剛好。","Just right for hiding in my skirts.","Cabe justo bajo mi falda.","スカートに隠すのにぴったり。","치맛자락에 숨기기 딱 좋네."]
      ],
      weapon:[
        ["跟紅鞋很配呢。","Goes well with red shoes.","Combina con mis zapatos rojos.","赤い靴によく合うわ。","빨간 구두랑 잘 어울려."],
        ["決鬥也是一種舞呀。","A duel's a dance, too.","Un duelo también es un baile.","決闘も踊りのうちよ。","결투도 춤의 일종이야."]
      ],
      heal:[
        ["這杯敬你，親愛的。","To you, darling.","Por ti, cariño.","あなたに乾杯よ。","그대에게 건배."],
        ["臉色好看多了吧？","More color in my cheeks now?","¿Ya tengo mejor cara?","顔色、よくなったでしょう？","이제 혈색이 좀 돌지?"]
      ],
      hurt:[
        ["啊，我的蕾絲！","Oh, my lace!","¡Ay, mi encaje!","あっ、私のレースが！","아, 내 레이스가!"],
        ["親愛的，你失禮了。","That was rude, darling.","Qué descortesía, cariño.","あら、失礼な方ね。","어머, 무례하셔라."]
      ],
      low:[
        ["扶我一下，拜託。","Your arm, please.","Tu brazo, por favor.","お願い、肩を貸して。","부탁이야, 부축해 줘."],
        ["等等，我站不住了。","Wait. I can't stand.","Espera. No me sostengo.","待って、立っていられないわ。","잠깐, 다리에 힘이 풀려."]
      ],
      shield:[
        ["轉個身就擋下來了。","A turn and a neat parry.","Un giro y una buena parada.","くるりと回って、防いだわ。","한 바퀴 돌면서 막았어."],
        ["連玫瑰都沒傷著。","Even the rose is untouched.","Ni un pétalo dañado.","バラにも傷ひとつないわ。","장미도 상처 하나 없네."]
      ],
      fog:[
        ["霧進舞廳了，快離開！","Fog in the ballroom. Out!","¡Niebla en el salón! ¡Fuera!","広間に霧が。早く出て！","무도회장에 안개가 꼈어. 어서 나가!"],
        ["跟著我的鞋跟聲。","Follow the click of my heels.","Sigue el taconeo.","私のヒールの音を追って。","내 구두 소리를 따라와."]
      ],
      win:[
        ["謝幕了，來鞠個躬。","Curtain call. Take a bow.","Cae el telón. Una reverencia.","幕が下りるわ。お辞儀を。","막이 내려. 인사하자."],
        ["贏了！樂隊，再來一首！","We won! One more, maestro!","¡Ganamos! ¡Otra más, maestro!","勝ったわ！楽団の皆さん、もう一曲！","이겼어! 악단 여러분, 한 곡 더!"]
      ],
      loss:[
        ["這一曲，是我失了拍。","I missed the beat this time.","Esta vez perdí el compás.","今の曲、拍子を外したわ。","이번 곡은 박자를 놓쳤네."],
        ["替我把燈熄了吧。","Dim the lights for me.","Apaga las luces por mí.","明かりを消してちょうだい。","불 좀 꺼 주겠니?"]
      ],
      draw:[
        ["兩位冠軍，多好呀。","Two champions. How lovely.","Dos campeones. Qué maravilla.","優勝が二人。素敵ね。","우승자가 두 명이라니, 멋지네."],
        ["這支舞誰也沒輸。","No losers in this dance.","En este baile nadie pierde.","この踊りに負けはないわ。","이 춤에 패자는 없어."]
      ],
      wait:[
        ["趁現在補點唇色。","Time to touch up my lipstick.","Me retocaré los labios.","今のうちに口紅を直すわ。","지금 립스틱 좀 고쳐 바를게."],
        ["聽，地板在抗議呢。","Hear that? The floor objects.","¿Oyes eso? El suelo protesta.","聞いて。床が文句を言ってるわ。","들어 봐. 마룻바닥이 항의하네."]
      ],
      ready:[
        ["三拍之後，跟上我。","Follow me after three beats.","Sígueme tras tres tiempos.","三拍待って、ついてきて。","세 박자 쉬고 따라와."],
        ["把玫瑰別上，走吧。","Pin on that rose. Shall we?","Ponte la rosa. ¿Vamos?","バラを飾って。参りましょう。","장미를 달고 가 볼까."]
      ]
    },
    9:{ // Astra
      intro:[
        ["王旗升起，出發。","Raise the royal banner. We march.","Alcen el estandarte. En marcha.","王旗を掲げよ。出発だ。","왕기를 올려라. 출발한다."],
        ["帶足水，跟我走。","Pack water. Follow me.","Lleven agua. Síganme.","水を十分に持て。私に続け。","물을 넉넉히 챙겨라. 나를 따르라."]
      ],
      turn:[
        ["由我親自出馬。","I'll see to this myself.","Me ocuparé en persona.","私がじきじきに参ろう。","내가 직접 나서겠다."],
        ["現在，聽我號令。","Now heed my command.","Ahora, a mi orden.","今こそ、我が命に従え。","지금 내 명을 받들라."]
      ],
      loot:[
        ["收入王庫。","To the royal vault.","Al tesoro real.","王家の蔵に収めよ。","왕실 창고에 넣어라."],
        ["好，旅途正缺這個。","Good. Just what our journey needs.","Bien. Nos hacía falta para el viaje.","よい。旅に必要な品だ。","좋다. 여정에 필요하던 물건이다."]
      ],
      weapon:[
        ["讓我試試它的分量。","Let me feel its weight.","Quiero probar su peso.","重みを確かめよう。","무게를 가늠해 보지."],
        ["借此守住綠洲。","With this I'll hold the oasis.","Con esto defenderé el oasis.","これでオアシスを守る。","이걸로 오아시스를 지킨다."]
      ],
      heal:[
        ["清水勝過黃金。","Clear water outvalues gold.","El agua pura vale más que el oro.","清い水は黄金にまさる。","맑은 물은 황금보다 귀하다."],
        ["氣力回來了。很好。","My strength returns. Good.","Recobro las fuerzas. Bien.","力が戻った。よし。","기력이 돌아왔다. 좋군."]
      ],
      hurt:[
        ["唔，好大的膽子！","Ugh. Such nerve!","¡Qué atrevimiento!","くっ、いい度胸だ！","윽, 간도 크구나!"],
        ["竟能傷到我。","You drew royal blood.","Has logrado herirme.","私に傷を負わせるとは。","감히 내게 상처를 입히다니."]
      ],
      low:[
        ["不准讓王旗倒下。","Keep that banner standing.","Que no caiga el estandarte.","王旗を倒すな。","왕기를 쓰러뜨리지 마라."],
        ["快帶御醫來。","Fetch my physician. Quickly.","Traigan al médico real. Pronto.","侍医を呼べ。急げ。","어서 어의를 불러라."]
      ],
      shield:[
        ["王家之盾果然可靠。","The royal shield holds true.","El escudo real cumple su deber.","さすがは王家の盾だ。","역시 왕실의 방패답군."],
        ["守得好，重賞！","Well defended. A reward!","¡Buena defensa! ¡Habrá recompensa!","よく守った。褒美を取らせよう。","잘 막았다. 상을 내리겠다."]
      ],
      fog:[
        ["霧正在逼近王都。","The fog closes on the capital.","La niebla acecha la capital.","王都に霧が迫る。","왕도에 안개가 밀려온다."],
        ["離開低地，立刻！","Leave the lowlands. Now!","¡Salgan de las tierras bajas! ¡Ya!","低地を離れよ。今すぐだ！","저지대를 벗어나라. 당장!"]
      ],
      win:[
        ["此勝，獻給我的子民。","This victory belongs to my people.","Dedico la victoria a mi pueblo.","この勝利を我が民にささげる。","이 승리를 내 백성에게 바친다."],
        ["傳令，宮門大開！","Spread the word. Open the palace!","¡Corran la voz! ¡Abran el palacio!","伝えよ。宮殿の門を開け！","전하라. 궁문을 활짝 열어라!"]
      ],
      loss:[
        ["敗了。讓將士回家。","Defeat. Send the troops home.","Perdimos. Que vuelvan a casa las tropas.","負けたか。兵を家に帰せ。","패했군. 병사들을 집으로 돌려보내라."],
        ["我會記住這片沙丘。","I'll remember these dunes.","Recordaré estas dunas.","この砂丘、忘れはせぬ。","이 모래 언덕을 잊지 않겠다."]
      ],
      draw:[
        ["勢均力敵。休戰吧。","Evenly matched. A truce.","Fuerzas iguales. Tregua.","力は互角。休戦としよう。","막상막하군. 휴전하지."],
        ["雙方都可用這口井。","Both sides may use this well.","Ambos bandos usarán este pozo.","井戸は両者で使うがよい。","이 우물은 양쪽 모두 쓰도록 해라."]
      ],
      wait:[
        ["駱駝也有休息的權利。","Even camels deserve rest.","Los camellos también merecen descanso.","ラクダにも休む権利がある。","낙타에게도 쉴 권리가 있다."],
        ["看看風沙往哪吹。","Watch where the sand blows.","Observa hacia dónde vuela la arena.","砂の流れを見よ。","모래의 흐름을 보라."]
      ],
      ready:[
        ["羅盤指向何方？","Where does the compass point?","¿Adónde apunta la brújula?","羅針盤はどこを指す？","나침반은 어디를 가리키느냐?"],
        ["天亮前抵達泉邊。","Reach the spring before dawn.","Al manantial antes del alba.","夜明け前に泉へ。","동트기 전에 샘으로."]
      ]
    },
    10:{ // Hana
      intro:[
        ["早安，溫室剛開門喔。","Morning! The greenhouse just opened.","¡Buen día! Acabo de abrir el invernadero.","おはよう。温室、開けたところだよ。","좋은 아침! 방금 온실 문 열었어."],
        ["想把今天調成什麼香味？","What scent shall we give today?","¿Qué aroma le damos al día de hoy?","今日はどんな香りにしようか？","오늘은 어떤 향으로 만들까?"]
      ],
      turn:[
        ["換我採花了。","My turn to pick flowers.","Me toca recoger flores.","次は私が花を摘むね。","이번엔 내가 꽃 딸 차례야."],
        ["風向對了，出發！","Wind's right. Off we go!","¡El viento nos favorece! ¡Vamos!","風向きよし。出発！","바람이 딱 좋아. 출발!"]
      ],
      loot:[
        ["小瓶子裝得下嗎？","Will it fit in my little vial?","¿Cabrá en mi frasquito?","小瓶に入るかな？","작은 병에 들어갈까?"],
        ["哇，想給你也留一份！","Oh, I'd love to save you some!","¡Me encantaría guardarte un poco!","わあ、あなたにも取っておきたい！","와, 네 몫도 남겨 두고 싶어!"]
      ],
      weapon:[
        ["好重，跟花剪差好多。","So heavy next to my shears.","Pesa mucho más que mis tijeras.","重いなあ。花ばさみと全然違う。","무거워. 꽃가위랑은 딴판이네."],
        ["這個可不能拿來剪花。","Better keep this away from my flowers.","Mejor no cortar flores con esto.","これで花を切っちゃだめだね。","이걸로 꽃을 자르면 안 되겠어."]
      ],
      heal:[
        ["甜甜的，有洋甘菊！","Sweet! That's chamomile!","¡Qué dulce! ¡Tiene manzanilla!","甘いね。カモミールだ！","달콤해. 캐모마일이야!"],
        ["又聞得到花香了。","I can smell the flowers again.","Ya vuelvo a oler las flores.","また花の香りがする。","다시 꽃향기가 나."]
      ],
      hurt:[
        ["唉唷，差點打翻瓶子！","Ouch! Nearly spilled my vial!","¡Ay! ¡Casi vuelco el frasco!","いたっ、瓶を倒すところだった！","아야, 병을 엎을 뻔했어!"],
        ["好痛，要輕一點啦。","Ow, easy on me, please.","Ay, un poquito de cuidado.","痛いよ。もう少し優しくして。","아파. 좀 살살 해 줘."]
      ],
      low:[
        ["我快拿不住瓶子了。","I can barely hold the bottle.","Apenas puedo sostener el frasco.","もう瓶を持っていられない。","이제 병을 들 힘도 없어."],
        ["請幫我找藥草，好嗎？","Help me find some herbs, please?","¿Me ayudas a buscar hierbas medicinales?","お願い。薬草を探してくれる？","부탁이야. 약초 좀 찾아 줄래?"]
      ],
      shield:[
        ["呼，玻璃瓶沒破。","Phew! The glass didn't break.","¡Uf! El frasco sigue entero.","ふう、瓶は割れてないね。","휴, 유리병은 안 깨졌네."],
        ["好險有這面小盾。","So glad I had this little shield.","Menos mal que tenía este escudito.","小さな盾に助けられたよ。","작은 방패 덕분에 살았어."]
      ],
      fog:[
        ["霧好濃，聞不到路了。","Too much fog to follow the scent.","Con tanta niebla pierdo el rastro.","霧が濃くて、匂いをたどれない。","안개가 짙어서 냄새를 못 따라가."],
        ["得把花苗帶離這片霧。","Let's get the seedlings out of the fog.","Saquemos los brotes de la niebla.","苗を霧の外に出さなきゃ。","모종을 안개 밖으로 옮겨야 해."]
      ],
      win:[
        ["贏了！這瓶香水送你。","We won! This perfume's for you.","¡Ganamos! Este perfume es para ti.","勝った！この香水、あげるね。","이겼어! 이 향수는 네 거야."],
        ["今天的香味就叫勝利！","Let's name today's scent Victory!","¡Llamemos Victoria al aroma de hoy!","今日の香りは、勝利って名前にしよう！","오늘의 향은 승리라고 부르자!"]
      ],
      loss:[
        ["唉，多加了一滴。","Oh, one drop too many.","Ay, una gota de más.","ああ、ひとしずく多かった。","아, 한 방울 더 넣었어."],
        ["花還沒開就結束了。","It's over before the flowers bloomed.","Terminó antes de que florecieran.","咲く前に終わっちゃった。","꽃이 피기도 전에 끝났어."]
      ],
      draw:[
        ["平手，花環得做兩個。","A tie! We'll need two wreaths.","¡Empate! Haré dos coronas de flores.","引き分けだ。花冠は二ついるね。","비겼다! 화관이 두 개 필요하겠네."],
        ["一人一朵，公平吧？","One flower each. Fair?","Una flor para cada uno. ¿Justo?","一輪ずつ。公平でしょ？","한 송이씩. 공평하지?"]
      ],
      wait:[
        ["等露水乾了再走。","We'll go when the dew dries.","Iremos cuando se seque el rocío.","露が乾いたら行こうね。","이슬이 마르면 가자."],
        ["先讓香味沉澱一下。","Let the scent settle a bit.","Dejemos reposar el aroma.","少し香りをなじませよう。","향이 어우러지도록 좀 두자."]
      ],
      ready:[
        ["白玫瑰，還差一片。","One more white rose petal.","Falta un pétalo de rosa blanca.","白いバラの花びら、あと一枚。","흰 장미 꽃잎 한 장만 더."],
        ["瓶蓋轉緊了，走吧。","Bottle sealed. Let's go.","Frasco cerrado. Vamos.","ふた、しっかり閉めたよ。行こう！","뚜껑 꽉 닫았어. 가자!"]
      ]
    }
  };
  if(typeof module!=="undefined"&&module.exports)module.exports=lines;
  else root.CQEncoreWest=lines;
})(globalThis);
