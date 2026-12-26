// Second and third readings, matching CQCompanionLines.locale.
(function(root){
  const lines={
    11:{
      intro:[
        ["月湖今晚是你的包廂。","The lake is your private box tonight.","Esta noche el lago es tu palco.","今夜の月湖は、あなたの特等席よ。","오늘 밤 달 호수는 네 특등석이야."],
        ["要不要一起彈？低音交給你。","A duet? You take the bass.","¿Un dúo? Tú haces los bajos.","連弾しない？低い音をお願い。","같이 칠래? 낮은 음은 네가 맡아."]
      ],
      turn:[
        ["等的就是這個切入點。","There's my cue.","Justo mi entrada.","ここで入るのを待ってたの。","여기서 들어가려고 기다렸어."],
        ["這一小節，換我來。","I'll take this bar.","Yo toco este compás.","この小節は私が弾くわ。","이 마디는 내가 연주할게."]
      ],
      loot:[
        ["琴盒裡還有空位。","There's room in my harp case.","Aún cabe en el estuche.","琴のケースにまだ入るわ。","하프 케이스에 자리가 남아."],
        ["幸好這回撿到的不是魚。","At least it isn't a fish this time.","Por suerte esta vez no es un pez.","よかった、今度は魚じゃない。","다행이다. 이번엔 물고기가 아니네."]
      ],
      weapon:[
        ["聽，連空氣都在顫。","Hear the air tremble?","¿Oyes vibrar el aire?","ほら、空気まで震えてる。","들려? 공기까지 떨려."],
        ["這聲音，適合拿來收尾。","That sound would make a fine finale.","Ese sonido remataría bien la pieza.","締めくくりにいい音ね。","마무리에 딱 맞는 소리네."]
      ],
      heal:[
        ["手指終於暖了。","My fingers are warm again.","Ya tengo los dedos calientes.","指がやっと温まったわ。","드디어 손가락이 따뜻해졌어."],
        ["好深的一口氣……舒服多了。","One deep breath… much better.","Respiro hondo… mucho mejor.","深呼吸したら、楽になった。","숨을 깊게 쉬니 한결 편해졌어."]
      ],
      hurt:[
        ["啊，彈錯一個音。","Ah, a wrong note.","Ay, una nota falsa.","あっ、音を外しちゃった。","앗, 음을 틀렸어."],
        ["輕一點，琴很怕撞。","Gently! My harp is fragile.","¡Con cuidado! El arpa es frágil.","そっとね。琴は衝撃に弱いの。","살살 해. 하프는 충격에 약해."]
      ],
      low:[
        ["手在抖……還能彈嗎？","My hands shake… can I still play?","Me tiemblan las manos… ¿podré tocar?","手が震える。まだ弾けるかしら。","손이 떨려. 아직 칠 수 있을까?"],
        ["請再聽一小節。","Stay for just one more bar.","Escucha un compás más.","もうひと小節だけ、聴いて。","한 마디만 더 들어 줘."]
      ],
      shield:[
        ["這記重音真響。","What a strong accent!","¡Qué acento tan marcado!","ずいぶん強いアクセントね。","강세가 참 세게 들어갔네."],
        ["護住了，琴弦還好好的。","Blocked it. The strings are safe.","Lo paré. Las cuerdas están intactas.","守れたわ。弦も無事よ。","막았어. 줄도 멀쩡해."]
      ],
      fog:[
        ["霧這麼厚，別走散了。","Stay close in this thick mist.","No te pierdas con tanta niebla.","霧が深いわ。はぐれないで。","안개가 짙어. 떨어지지 마."],
        ["我來哼歌，你聽得見嗎？","I'll hum. Can you hear me?","Voy a tararear. ¿Me oyes?","鼻歌、聞こえるかしら？","내 콧노래 들려?"]
      ],
      win:[
        ["這首曲子，獻給你。","This song is for you.","Te dedico esta canción.","この曲を、あなたに。","이 곡을 너에게 바칠게."],
        ["聽，水面也在鼓掌。","Listen, even the lake applauds.","Oye, hasta el lago aplaude.","聞いて、湖まで拍手してる。","들어 봐. 호수도 박수를 쳐."]
      ],
      loss:[
        ["抱歉，今天沒辦法安可了。","Sorry, no encore today.","Perdón, hoy no habrá bis.","ごめんね、今日はアンコールなし。","미안해. 오늘은 앙코르가 없어."],
        ["下一首，等雪停再彈吧。","I'll play again when the snow stops.","Volveré a tocar cuando deje de nevar.","雪がやんだら、また弾くね。","눈이 그치면 다시 연주할게."]
      ],
      draw:[
        ["最後竟然是合奏呢。","A duet in the end.","Al final fue un dúo.","最後は合奏になったわね。","마지막엔 합주가 됐네."],
        ["兩個尾音，一起消失了。","Both notes faded together.","Las dos notas se apagaron a la vez.","二つの音が一緒に消えたわ。","두 음이 함께 사라졌어."]
      ],
      wait:[
        ["休止符也很重要。","Rests matter too.","Los silencios también cuentan.","休符も大切よ。","쉼표도 중요해."],
        ["趁現在調一下弦。","Time to tune my harp.","Aprovecho para afinar el arpa.","今のうちに調弦するね。","지금 줄을 조율할게."]
      ],
      ready:[
        ["你一點頭，我就開始。","Give me a nod and I'll begin.","Asiente y empiezo.","うなずいたら始めるわ。","고개를 끄덕이면 시작할게."],
        ["水波靜了。正好。","The ripples settled. Perfect.","El agua se aquietó. Perfecto.","波が静まった。ちょうどいいわ。","물결이 잦아들었어. 딱 좋아."]
      ]
    },
    12:{
      intro:[
        ["迷路了？還好我有來吧。","Lost? Lucky I came along.","¿Te perdiste? Menos mal que vine.","迷ったの？私が来てよかったね。","길 잃었어? 내가 와서 다행이지?"],
        ["這片星空，我閉著眼都會畫。","I can chart this sky blindfolded.","Dibujo este cielo a ciegas.","この星空、目を閉じても描けるよ。","이 별하늘은 눈 감고도 그려."]
      ],
      turn:[
        ["來，上課囉！","Class is in session!","¡Empieza la clase!","はい、授業を始めます！","자, 수업 시작!"],
        ["這步可要記下來喔。","Take notes on this move.","Apunta esta jugada.","この手、ノートに取ってね。","이번 수는 필기해 둬."]
      ],
      loot:[
        ["這東西，教授可沒教過。","The professor skipped this one.","Esto no lo explicó el profesor.","これ、教授も教えてくれなかった。","이건 교수님도 안 가르쳐 주셨는데."],
        ["等一下，我要先研究。","Wait, I want to study it first.","Espera, quiero estudiarlo primero.","待って、先に調べさせて。","잠깐, 먼저 조사해 볼래."]
      ],
      weapon:[
        ["射程？我用心算就好。","Range? I can do that in my head.","¿Alcance? Lo calculo de cabeza.","射程くらい暗算できるって。","사거리쯤은 암산으로 구해."],
        ["這下可以做實驗了！","Now for the experiment!","¡Ahora sí puedo experimentar!","これで実験できる！","이제 실험할 수 있겠어!"]
      ],
      heal:[
        ["我就說誤差能修正吧。","Told you I could correct the error.","Te dije que corregiría el error.","ほら、誤差は直せたでしょ。","봐, 오차는 고칠 수 있다니까."],
        ["咦，還挺好喝的耶。","Oh! That actually tastes good.","¡Anda! Sabe bastante bien.","えっ、意外とおいしい。","어? 의외로 맛있네."]
      ],
      hurt:[
        ["誰准你偷看答案的？","Who let you peek at the answers?","¿Quién te dejó mirar las respuestas?","誰が答えを見ていいって言ったの？","누가 답을 봐도 된댔어?"],
        ["唔，我的黃玫瑰！","Ow! My yellow roses!","¡Ay! ¡Mis rosas amarillas!","ああっ、私の黄色いバラ！","앗, 내 노란 장미!"]
      ],
      low:[
        ["還有一道加分題吧？","There's a bonus question, right?","Hay una pregunta extra, ¿verdad?","まだボーナス問題あるよね？","아직 보너스 문제 있지?"],
        ["完了，這樣會留級啦。","Oh no, I'll have to repeat the year.","Ay, voy a repetir curso.","まずい、このままじゃ留年だよ。","큰일이야. 이러다 유급이야."]
      ],
      shield:[
        ["預測落點，輕輕鬆鬆。","Predicting the impact? Easy.","Predecir el impacto es fácil.","着地点の予測なんて楽勝。","낙하 지점 예측은 식은 죽 먹기지."],
        ["嘻，撞上我的保險了。","Heh, you hit my backup plan.","Je, te topaste con mi plan B.","ふふ、保険をかけておいたの。","후후, 보험을 들어 뒀지."]
      ],
      fog:[
        ["星星都看不見，快換位置！","No stars in sight. Move!","Ni rastro de estrellas. ¡Muévete!","星が見えない。場所を変えよう！","별이 안 보여. 자리를 옮기자!"],
        ["誰把整張星圖擦掉啦？","Who erased my whole star chart?","¿Quién borró mi carta estelar?","誰よ、星図を全部消したの！","누가 내 성도를 다 지웠어!"]
      ],
      win:[
        ["第一名的花，拿來吧！","Where's my winner's bouquet?","¡Mi ramo de campeona, por favor!","一位の花束、ちょうだい！","일등 꽃다발 줘!"],
        ["想看解題過程？求我呀。","Want my solution? Say please.","¿Quieres la solución? Pídemela bien.","解き方知りたい？お願いは？","풀이가 궁금해? 부탁해 봐."]
      ],
      loss:[
        ["倒數第一，也算第一吧？","First from the bottom still counts?","¿Primera por la cola también vale?","下から一番も、一番だよね？","뒤에서 일등도 일등이지?"],
        ["這道題，今晚一定解開。","I'll crack this one tonight.","Esta noche lo resuelvo.","この問題、今夜こそ解いてやる。","오늘 밤엔 꼭 풀고 말겠어."]
      ],
      draw:[
        ["兩種解法，答案竟然一樣。","Two methods, same answer.","Dos métodos, el mismo resultado.","解き方は違うのに、答えは同じ。","풀이가 다른데 답은 같네."],
        ["並列第一。你運氣真好！","Joint first. Lucky you!","Primer puesto compartido. ¡Qué suerte!","同率一位。ついてるね、あんた！","공동 일등이야. 너 운 좋네!"]
      ],
      wait:[
        ["你慢慢算，我都驗算完了。","Take your time. I checked mine twice.","Sin prisa. Ya revisé mis cuentas.","ごゆっくり。こっちは検算済み。","천천히 해. 난 검산도 끝났거든."],
        ["這段空檔夠寫篇論文了。","I could write a paper in this time.","Me da tiempo a escribir una tesis.","待ってる間に論文が書けそう。","기다리다 논문 한 편 쓰겠어."]
      ],
      ready:[
        ["望遠鏡借你一下就好。","You can borrow my scope for a second.","Te presto el telescopio un momento.","望遠鏡、ちょっとだけ貸すよ。","망원경 잠깐만 빌려줄게."],
        ["要不要打賭我又是對的？","Bet I'm right again?","¿A que vuelvo a acertar?","また私が正解だよ。賭ける？","이번에도 내가 맞을걸? 내기할래?"]
      ]
    },
    13:{
      intro:[
        ["解纜！朝紅帆的方向走。","Cast off! Head for the red sails.","¡Soltad amarras! Rumbo a las velas rojas.","もやいを解け！赤い帆を目指せ！","밧줄 풀어! 붉은 돛을 향해!"],
        ["誰暈船？站我旁邊。","Seasick? Stand by me.","¿Mareo? Ponte a mi lado.","船に弱いやつは俺の横に来い。","배멀미하는 녀석은 내 옆에 서."]
      ],
      turn:[
        ["換我掌舵。","I'll take the helm.","Tomo el timón.","舵を代わろう。","키는 내가 잡지."],
        ["好，趁浪頭過去！","Good. Ride that wave!","¡Bien! ¡Aprovechad la ola!","よし、この波に乗るぞ！","좋아, 이 파도를 타자!"]
      ],
      loot:[
        ["多一件貨，記帳。","One more crate. Log it.","Otro bulto. Anótalo.","荷が一つ増えた。帳簿につけろ。","짐 하나 추가. 장부에 적어."],
        ["別跟船釘混在一塊。","Keep it apart from the ship nails.","Sepáralo de los clavos del barco.","船の釘と混ぜるなよ。","배에 쓰는 못이랑 섞지 마라."]
      ],
      weapon:[
        ["這重量，正合手。","A good weight for my hand.","El peso justo para mi mano.","手になじむ重さだ。","손에 딱 맞는 무게군."],
        ["給對面送份大禮！","A little present for them!","¡Un regalo para los de enfrente!","向こうに土産をくれてやる！","저쪽에 선물 하나 보내 주지!"]
      ],
      heal:[
        ["補好破洞了，走！","Leak patched. Let's go!","Agujero tapado. ¡Adelante!","穴は塞いだ。進め！","구멍은 막았다. 전진!"],
        ["哈哈，手又有力氣了。","Ha! Got my grip back.","¡Ja! Vuelvo a tener fuerza en las manos.","ははっ、腕に力が戻ったぞ。","하하, 팔에 힘이 돌아왔어."]
      ],
      hurt:[
        ["好傢伙，正中船頭！","A direct hit on the bow!","¡De lleno en la proa!","やるな、船首に直撃だ！","제법이군. 뱃머리에 명중이야!"],
        ["可惡，甲板裂了。","Damn, the deck cracked.","Maldición, se abrió la cubierta.","ちっ、甲板が割れた。","젠장, 갑판이 갈라졌어."]
      ],
      low:[
        ["把水舀出去，快！","Bail her out! Quick!","¡Achicad el agua! ¡Rápido!","水をかき出せ！急げ！","물을 퍼내! 서둘러!"],
        ["只剩一面帆也得走。","One sail left. We press on.","Queda una vela. Seguimos.","帆が一枚でも進むぞ。","돛이 하나라도 계속 간다."]
      ],
      shield:[
        ["擦過船舷，沒進水。","Grazed the hull. We're dry.","Rozó el casco. No entra agua.","かすっただけだ。浸水なし！","스쳤을 뿐이다. 침수는 없어!"],
        ["好盾，比橡木還硬。","Fine shield. Tougher than oak.","Buen escudo. Más duro que el roble.","いい盾だ。樫より硬い。","좋은 방패군. 참나무보다 단단해."]
      ],
      fog:[
        ["霧笛響了，靠過來。","Foghorn. Close ranks.","La sirena de niebla. Acercaos.","霧笛だ。寄ってこい！","안개 뱃고동이다. 이리 모여!"],
        ["前頭一片白，放慢些。","Whiteout ahead. Slow down.","No se ve nada. Más despacio.","前が真っ白だ。速度を落とせ。","앞이 온통 하얗다. 속도 줄여!"]
      ],
      win:[
        ["平安回港！今晚我請。","Safe in port! Dinner's on me.","¡A puerto a salvo! Hoy invito yo.","無事に帰港だ！今夜は俺のおごりだ。","무사 귀항이다! 오늘 밤은 내가 쏜다."],
        ["把紅帆升到最高！","Raise the red sail high!","¡Izad bien alto la vela roja!","赤い帆を高く上げろ！","붉은 돛을 높이 올려라!"]
      ],
      loss:[
        ["收帆吧，是我判斷錯了。","Lower the sails. My mistake.","Arriad las velas. Fallé yo.","帆をたため。俺の判断ミスだ。","돛을 접어라. 내 판단이 틀렸다."],
        ["先讓大夥兒上小艇。","Crew into the boats first.","Primero la tripulación a los botes.","仲間を先にボートへ。","동료들부터 구명정에 태워."]
      ],
      draw:[
        ["兩艘船一起進港啊。","Two ships in port together.","Dos barcos a puerto a la vez.","二隻並んで入港か。","두 척이 나란히 입항했군."],
        ["差不到一根船釘。","Not a nail between us.","Ni un clavo de diferencia.","釘一本の差もないな。","못 하나 차이도 안 나는군."]
      ],
      wait:[
        ["風還沒轉，再等等。","Wind hasn't shifted. Hold.","El viento no ha rolado. Esperad.","まだ風は変わらん。待て。","아직 바람이 안 바뀌었다. 기다려."],
        ["都歇會兒，我來望風。","Take a break. I'll keep watch.","Descansad. Yo vigilo.","少し休め。見張りは俺がやる。","좀 쉬어라. 망은 내가 보지."]
      ],
      ready:[
        ["水深夠了，能過。","Deep enough. We can pass.","Hay calado. Podemos pasar.","深さは十分だ。通れるぞ。","수심은 충분해. 지나갈 수 있다."],
        ["甲板清好了，等你下令。","Deck's clear. On your word.","Cubierta despejada. A tu orden.","甲板は空いた。合図をくれ。","갑판 정리 끝. 신호를 줘."]
      ]
    },
    14:{
      intro:[
        ["別怕，我會陪你走。","Don't worry. I'll walk with you.","No temas. Iré contigo.","大丈夫、一緒に歩こう。","괜찮아. 같이 걷자."],
        ["出發前，先讓我看看你的臉色。","Let me check your color first.","Antes de salir, déjame verte la cara.","出発前に顔色を見せて。","출발 전에 얼굴빛 좀 보자."]
      ],
      turn:[
        ["好，輪到我出診了。","My turn to make rounds.","Me toca pasar visita.","さて、僕が診に行こう。","자, 내가 진료하러 갈게."],
        ["讓我走前面吧。","Let me go first.","Déjame ir delante.","僕が先に行くよ。","내가 앞장설게."]
      ],
      loot:[
        ["這能派上用場。先收著。","Useful. I'll keep it handy.","Nos servirá. Lo guardaré.","役に立ちそうだ。取っておこう。","쓸모 있겠어. 챙겨 두자."],
        ["剛好，藥箱有個空格。","Just the spot in my kit.","Justo hay un hueco en el botiquín.","ちょうど薬箱に空きがある。","마침 약상자에 빈칸이 있어."]
      ],
      weapon:[
        ["這東西可不能交給病人。","Keep this away from patients.","Esto, lejos de los pacientes.","これは患者さんには渡せないな。","이건 환자한테 줄 수 없겠네."],
        ["我想用它保護你。","I'll use it to keep you safe.","Con esto te protegeré.","これで君を守りたい。","이걸로 널 지켜 주고 싶어."]
      ],
      heal:[
        ["嗯，手腳又暖起來了。","Good. My hands and feet are warm.","Bien. Ya siento calor en manos y pies.","うん、手足が温まってきた。","응, 손발이 따뜻해지네."],
        ["終於能好好呼吸了。","I can breathe easily again.","Por fin respiro bien.","やっと呼吸が楽になった。","이제야 숨쉬기가 편해졌어."]
      ],
      hurt:[
        ["嘶，這裡有點痛。","Ah, a little sore here.","Ay, aquí duele un poco.","うっ、ここは少し痛むね。","윽, 여긴 좀 아프네."],
        ["原來醫生也會怕痛。","Even doctors dread pain.","A los médicos también nos asusta el dolor.","医者でも痛いのは苦手だよ。","의사도 아픈 건 싫어."]
      ],
      low:[
        ["眼前有點暗……等我一下。","It's going dark… give me a moment.","Se me nubla la vista… dame un momento.","目の前が暗い。少し待って。","눈앞이 어두워. 잠시만 기다려."],
        ["這回得先照顧自己了。","I'll have to tend to myself first.","Esta vez me atiendo yo primero.","今度は自分の手当てが先だね。","이번엔 내 치료가 먼저겠네."]
      ],
      shield:[
        ["看，一點瘀青都沒有。","See? Not even a bruise.","¿Ves? Ni un moretón.","ほら、あざ一つないよ。","봐, 멍 하나 없잖아."],
        ["很及時。省下繃帶了。","Just in time. Saved a bandage.","Justo a tiempo. Ahorramos una venda.","間に合った。包帯が浮いたね。","제때 막았네. 붕대를 아꼈어."]
      ],
      fog:[
        ["看著我的手，慢慢走。","Watch my hand. Walk slowly.","Mira mi mano. Camina despacio.","僕の手を見て。ゆっくりね。","내 손을 봐. 천천히 가자."],
        ["霧進來了，往亮的地方走。","Mist's coming. Head for the light.","Llega la niebla. Busca la luz.","霧が来た。明るい方へ。","안개가 와. 밝은 쪽으로 가자."]
      ],
      win:[
        ["結束了，終於能睡一覺。","It's over. I can finally sleep.","Se acabó. Al fin podré dormir.","終わった。ようやく眠れるね。","끝났다. 이제야 잠 좀 자겠네."],
        ["贏了。這下你能放心了。","We won. You can relax now.","Ganamos. Ya puedes relajarte.","勝ったよ。もう安心して。","이겼어. 이제 안심해."]
      ],
      loss:[
        ["抱歉，今天要提早休診了。","Sorry, the clinic's closing early.","Lo siento, hoy cierro antes la consulta.","すまない、今日は早めに閉めるよ。","미안해. 오늘은 일찍 문을 닫을게."],
        ["你先走。我得躺一會兒。","Go on. I need to lie down.","Adelántate. Tengo que recostarme.","先に行って。少し横になるよ。","먼저 가. 잠깐 누워야겠어."]
      ],
      draw:[
        ["平手。一起回去吧。","A draw. Let's head back together.","Empate. Volvamos juntos.","引き分けだ。一緒に帰ろう。","무승부야. 같이 돌아가자."],
        ["兩邊都該好好睡一晚。","Both sides deserve a night's sleep.","Ambos merecemos una buena noche de sueño.","お互い今夜はよく寝よう。","우리 둘 다 오늘 밤은 푹 자자."]
      ],
      wait:[
        ["聽得到自己的心跳嗎？","Can you hear your heartbeat?","¿Oyes tu corazón?","自分の鼓動、聞こえる？","네 심장 소리 들려?"],
        ["我來把繃帶捲好。","I'll roll up these bandages.","Voy a enrollar las vendas.","包帯を巻き直しておくよ。","붕대를 다시 말아 둘게."]
      ],
      ready:[
        ["白夜的雪停了。走吧。","The snow has stopped. Let's go.","Ya no nieva. Vamos.","白夜の雪がやんだ。行こう。","백야의 눈이 그쳤어. 가자."],
        ["別急，照你的步調。","No rush. At your own pace.","Sin prisa. A tu ritmo.","急がず、君のペースで。","서두르지 마. 네 속도대로 해."]
      ]
    },
    15:{
      intro:[
        ["第一排空著，給你留的！","Saved you a front-row seat!","¡Te guardé sitio en primera fila!","最前列、空けといたぜ！","맨 앞줄은 널 위해 비워 뒀어!"],
        ["贏了有雞？那我可認真了！","A chicken for winning? I'm all in!","¿Un pollo de premio? ¡Voy en serio!","勝てば鶏か？本気出すぞ！","이기면 닭이라고? 진심으로 간다!"]
      ],
      turn:[
        ["鈴響了！換我！","There's the bell! My turn!","¡Sonó la campana! ¡Voy yo!","ゴングだ！俺の番だ！","공 울렸다! 내 차례다!"],
        ["看好了，從腳步開始！","Watch my footwork!","¡Mira cómo muevo los pies!","よく見ろ、まずは足だ！","잘 봐. 발부터 움직여!"]
      ],
      loot:[
        ["嘿，這手感真熟悉。","Hey, I know this feel.","Eh, este tacto me suena.","おっ、この手触り、覚えてるぜ。","오, 이 감촉 기억나!"],
        ["運氣來了，接得漂亮！","Luck flew in. Nice catch!","¡Qué suerte! ¡Al vuelo!","ついてるぜ、ナイスキャッチ！","운 좋은데? 잘 받았어!"]
      ],
      weapon:[
        ["嘿，這比拳套還沉。","Heh, heavier than my gloves.","Vaya, pesa más que mis guantes.","へえ、グローブより重いな。","오, 글러브보다 무겁네."],
        ["試試看能不能跟上我的速度！","Let's see if it keeps up!","¡A ver si sigue mi ritmo!","俺の速さについてこられるか？","내 속도를 따라올 수 있나?"]
      ],
      heal:[
        ["腿又有勁了！","Got my legs back!","¡Vuelvo a tener fuerza en las piernas!","足に力が戻った！","다리에 힘이 돌아왔다!"],
        ["哈，這味道真提神！","Ha! That'll wake you up!","¡Ja! ¡Esto sí que despierta!","くうっ、目が覚める味だ！","캬, 잠이 확 깨는 맛이야!"]
      ],
      hurt:[
        ["唔，這拳夠沉！","Oof, what a punch!","¡Uf, qué golpe!","ぐっ、重い拳だ！","윽, 묵직한 주먹이야!"],
        ["有兩下子嘛！","You've got some fight in you!","¡Tienes agallas!","やるじゃねえか！","제법인데!"]
      ],
      low:[
        ["喂，別急著丟毛巾！","Hey, don't throw in the towel!","¡Eh, no tires la toalla!","おい、タオルはまだだ！","야, 아직 수건 던지지 마!"],
        ["扶著繩子也得站起來！","Grab the ropes and get up!","¡A las cuerdas y arriba!","ロープをつかんででも立つぞ！","로프를 잡고서라도 일어난다!"]
      ],
      shield:[
        ["擋得正好，輪到我了！","Perfect block. My turn!","¡Buen bloqueo! ¡Me toca!","ぴたりと止めた。次は俺だ！","제대로 막았다. 이제 나다!"],
        ["哈哈，沒打到下巴！","Ha! Missed my chin!","¡Ja! ¡No me diste en la barbilla!","ははっ、顎には届かんぜ！","하하, 턱엔 안 닿았지!"]
      ],
      fog:[
        ["擂台又縮了，快跑！","Ring's shrinking! Move!","¡Se encoge el cuadrilátero! ¡Corre!","リングが狭くなった。走れ！","링이 좁아졌다. 달려!"],
        ["別讓霧逼到角落！","Don't let the mist corner you!","¡Que la niebla no te arrincone!","霧に追い詰められるな！","안개에 몰리지 마!"]
      ],
      win:[
        ["裁判！把我的手舉高點！","Ref! Raise my hand higher!","¡Árbitro, súbeme más la mano!","レフェリー！もっと高く上げてくれ！","심판! 내 손 더 높이 들어 줘!"],
        ["贏啦！雞腿肉分你一半！","We won! Half the thigh is yours!","¡Ganamos! ¡Medio muslo para ti!","勝ったぞ！もも肉、半分やるよ！","이겼다! 닭다리살 반 줄게!"]
      ],
      loss:[
        ["可惡，又要抱雞毛回家了。","Damn. Taking feathers home again.","Vaya, otra vez me llevo plumas.","ちぇっ、また羽根を持って帰るのか。","쳇, 또 깃털만 들고 가네."],
        ["輸得服氣。握個手吧。","Fair win. Shake on it?","Ganaste en buena lid. ¿Nos damos la mano?","参った。握手しようぜ。","졌다. 악수하자."]
      ],
      draw:[
        ["裁判都分不出來啊！","Even the ref can't call it!","¡Ni el árbitro puede decidir!","レフェリーも決められないか！","심판도 못 가리겠냐!"],
        ["兩個人都撐到最後！","Both still up at the bell!","¡Los dos en pie al final!","二人とも最後まで立ってたな！","둘 다 끝까지 버텼네!"]
      ],
      wait:[
        ["先把拳帶纏緊。","I'll tighten my wraps.","Voy a ajustarme las vendas.","バンテージ、締め直すか。","붕대 다시 조이자."],
        ["噓，聽對手的腳步。","Shh. Listen to those steps.","Chist. Escucha sus pasos.","しっ、相手の足音を聞け。","쉿, 상대 발소리를 들어."]
      ],
      ready:[
        ["來，碰個拳！","Come on, touch gloves!","¡Vamos, choca los puños!","ほら、拳を合わせようぜ！","자, 주먹 맞대자!"],
        ["下一拳，快過閃電！","Next punch, faster than lightning!","¡El próximo golpe será un rayo!","次の拳は稲妻より速いぞ！","다음 주먹은 번개보다 빨라!"]
      ]
    },
    16:{
      intro:[
        ["修好啦！你聽這滴答聲。","Fixed! Listen to it tick.","¡Listo! Escucha el tictac.","直ったよ！この音、聞いて。","고쳤어! 이 소리 들어 봐."],
        ["鐘樓一響我們就跑！","We run when the tower chimes!","¡A correr cuando suene la torre!","鐘楼の鐘が鳴ったら走るよ！","종탑에서 종이 울리면 뛰자!"]
      ],
      turn:[
        ["等一下……就是這一秒！","Wait… this very second!","Espera… ¡justo este segundo!","待って…この一秒だ！","잠깐… 바로 이 순간이야!"],
        ["輪到我轉發條了。","My turn to wind it up.","Me toca darle cuerda.","私がゼンマイを巻く番ね。","내가 태엽 감을 차례네."]
      ],
      loot:[
        ["哎呀，誰掉的零件？","Oh! Who lost a part?","¡Anda! ¿Quién perdió una pieza?","あれ、誰の部品かな？","어라, 누구 부품이지?"],
        ["先放口袋，別滾掉了。","Into my pocket. Don't roll away!","Al bolsillo. ¡No te me escapes!","ポケットに入れよ。転がらないでね。","주머니에 넣자. 굴러가지 마!"]
      ],
      weapon:[
        ["這把能拆開再裝回去嗎？","Can I take this apart and rebuild it?","¿Puedo desmontarla y volverla a montar?","分解して組み直してもいい？","분해했다가 다시 조립해도 돼?"],
        ["做這個的師傅真厲害。","Whoever made this is good.","Qué manos tiene quien hizo esto.","これを作った職人、すごいなあ。","이거 만든 장인 진짜 대단하다."]
      ],
      heal:[
        ["轉得好順！","Running smooth again!","¡Qué bien marcha!","滑らかに回るね！","부드럽게 돌아가네!"],
        ["滴答，滴答，恢復正常！","Tick, tock. Back to normal!","Tic, tac. ¡Todo en orden!","チクタク、チクタク、元通り！","똑딱똑딱, 원래대로야!"]
      ],
      hurt:[
        ["哇，秒針歪了！","Whoa, the second hand bent!","¡Ay, se dobló el segundero!","わっ、秒針が曲がった！","앗, 초침이 휘었어!"],
        ["痛！螺絲掉哪去了？","Ow! Where'd the screw go?","¡Ay! ¿Dónde cayó el tornillo?","痛っ！ねじはどこに飛んだ？","아야! 나사가 어디로 튀었지?"]
      ],
      low:[
        ["發條只剩最後一圈。","One turn left on the spring.","Queda una vuelta de cuerda.","ゼンマイ、あとひと巻きだよ。","태엽이 한 바퀴 남았어."],
        ["拜託，再動一下就好。","Please, just one more tick.","Por favor, un tictac más.","お願い、もう一度だけ動いて。","제발 한 번만 더 움직여 줘."]
      ],
      shield:[
        ["鏡面沒裂，太好了。","The glass held. What a relief!","El cristal aguantó. ¡Qué alivio!","ガラス、割れてない。よかった。","유리 안 깨졌다. 다행이야."],
        ["這個角度剛好彈開！","Just the right angle to deflect it!","¡El ángulo justo para desviarlo!","この角度なら弾ける！","이 각도면 튕겨 낼 수 있어!"]
      ],
      fog:[
        ["有水氣，快把鐘蓋上。","Damp air! Cover the clock.","¡Humedad! Tapa el reloj.","湿気だ。時計にカバーを！","습기야. 시계에 덮개 씌워!"],
        ["再磨蹭，齒輪要生鏽了！","Hurry or the gears will rust!","¡Deprisa, se oxidan los engranajes!","もたもたすると歯車がさびるよ！","꾸물대다간 톱니바퀴에 녹슬어!"]
      ],
      win:[
        ["贏了！去買烤栗子吧！","We won! Let's get roast chestnuts!","¡Ganamos! ¡A por castañas asadas!","勝った！焼き栗を買いに行こう！","이겼다! 군밤 사러 가자!"],
        ["鐘樓都在替我們報喜！","The tower's ringing out our victory!","¡La torre anuncia nuestra victoria!","鐘楼も勝利を知らせてるよ！","종탑도 우리 승리를 알리네!"]
      ],
      loss:[
        ["慢了半拍，好可惜。","Half a beat late. So close.","Medio compás tarde. Qué pena.","半拍遅れた。惜しいなあ。","반 박자 늦었어. 아깝다."],
        ["今天先打烊……明天再修。","Closing up… I'll fix it tomorrow.","Cierro por hoy… mañana lo arreglo.","今日は店じまい。明日直そう。","오늘은 문 닫자. 내일 고칠게."]
      ],
      draw:[
        ["兩支秒針竟然重疊了！","The second hands lined up!","¡Coincidieron los segunderos!","秒針がぴたりと重なった！","초침이 딱 겹쳤어!"],
        ["連我的錶都分不出先後。","Even my watch can't tell who won.","Ni mi reloj sabe quién llegó antes.","私の時計でも差がわからないよ。","내 시계로도 차이를 모르겠어."]
      ],
      wait:[
        ["趁現在上點油。","A drop of oil while we wait.","Una gota de aceite mientras tanto.","今のうちに油を差そう。","지금 기름칠 좀 하자."],
        ["嗯？哪裡慢了一拍？","Hmm? Which one's a beat behind?","¿Eh? ¿Qué va a destiempo?","あれ？どこか一拍遅い。","어라? 어디서 한 박자가 늦네."]
      ],
      ready:[
        ["校時完畢，隨時出發。","Clocks synced. Ready to go.","Relojes en hora. Cuando quieras.","時刻合わせ完了。いつでもどうぞ。","시간 맞췄어. 언제든 출발해."],
        ["起子帶了，栗子也帶了！","Screwdriver and chestnuts packed!","¡Destornillador y castañas listos!","ドライバーよし、栗もよし！","드라이버 챙겼고, 밤도 챙겼어!"]
      ]
    },
    17:{
      intro:[
        ["我剛泡了茶。喝完再走。","Tea's ready. Have some before we go.","Hice té. Toma un poco antes de salir.","お茶をいれたよ。飲んでから行こう。","차 끓였어. 마시고 가자."],
        ["看見海岬的燈了嗎？那是我家。","See that light on the cape? That's home.","¿Ves la luz del cabo? Es mi casa.","岬の灯りが見える？あれが私の家。","곶에 불빛 보여? 저기가 우리 집이야."]
      ],
      turn:[
        ["輪到我守夜了。","My night watch begins.","Me toca la guardia nocturna.","今夜の見張りは私よ。","오늘 밤은 내가 망볼게."],
        ["來，換我帶路。","Here, let me lead.","Ven, yo te guío.","さあ、次は私が案内するね。","자, 이번엔 내가 안내할게."]
      ],
      loot:[
        ["收好，夜裡說不定用得上。","Keep it. Might need it tonight.","Guárdalo. Quizá sirva esta noche.","夜に使うかも。取っておこうね。","밤에 쓸지 몰라. 챙겨 두자."],
        ["還好，不是一整籃螃蟹。","At least it's not a basket of crabs.","Menos mal que no es una cesta de cangrejos.","カニのかごじゃなくてよかった。","게가 든 바구니가 아니라 다행이야."]
      ],
      weapon:[
        ["有了它，我就能守住這裡。","With this I can hold this spot.","Con esto puedo defender el puesto.","これならここを守れそうね。","이거라면 여길 지킬 수 있겠어."],
        ["想靠近燈塔，先過我這關。","To reach the lighthouse, get past me.","Para llegar al faro hay que pasar por mí.","灯台へ行くなら、私が相手よ。","등대에 가려면 날 먼저 넘어야 해."]
      ],
      heal:[
        ["暖和了，像姊姊泡的茶。","Warm, like my sister's tea.","Calienta como el té de mi hermana.","温まるね。姉さんのお茶みたい。","따뜻해. 언니가 끓인 차 같아."],
        ["呼，燈芯又亮了。","Ah, the wick's glowing again.","Ah, la mecha vuelve a brillar.","ふう、芯がまた明るくなった。","휴, 심지가 다시 밝아졌어."]
      ],
      hurt:[
        ["哎，差點摔下樓梯。","Oh! Nearly fell down the stairs.","¡Ay! Casi me caigo por la escalera.","おっと、階段から落ちるところだった。","어휴, 계단에서 구를 뻔했어."],
        ["別擔心，還站得穩。","Don't worry. I'm steady.","No te preocupes, sigo en pie.","心配ないよ。足元はしっかりしてる。","걱정 마. 아직 멀쩡히 서 있어."]
      ],
      low:[
        ["等最後一艘船回來……","Just until the last ship returns…","Hasta que vuelva el último barco…","最後の船が戻るまで…","마지막 배가 돌아올 때까지만…"],
        ["燈快滅了，替我擋一下風。","The lamp's fading. Block the wind.","Se apaga la luz. Tápame el viento.","火が消えそう。風をよけてくれる？","불이 꺼지겠어. 바람 좀 막아 줄래?"]
      ],
      shield:[
        ["好險，燈罩沒破。","Whew, the lamp glass is safe.","Uf, el cristal de la lámpara está bien.","危なかった。ランプは無事ね。","큰일 날 뻔했어. 등불은 무사해."],
        ["像防波堤一樣可靠。","Solid as a breakwater.","Firme como un rompeolas.","防波堤みたいに頼もしいね。","방파제처럼 든든하네."]
      ],
      fog:[
        ["霧裡三聲鐘響，是我的信號。","Three bells in the fog. That's me.","Tres campanadas en la niebla. Soy yo.","霧の中で鐘が三つ。私の合図よ。","안개 속에서 종 세 번. 내 신호야."],
        ["抓緊欄杆，腳下很滑。","Hold the rail. It's slippery.","Agárrate a la baranda. Resbala.","手すりを握って。滑るよ。","난간 잡아. 바닥이 미끄러워."]
      ],
      win:[
        ["一艘都沒少。太好了。","Every ship's here. What a relief.","No falta un barco. Qué alivio.","一隻も欠けてない。よかった。","한 척도 빠짐없어. 다행이다."],
        ["今天的燈，為你多亮一會兒。","I'll keep the light on longer for you.","Hoy dejaré la luz un rato más por ti.","今夜は君のために少し長く灯すね。","오늘 밤은 널 위해 불을 좀 더 켜 둘게."]
      ],
      loss:[
        ["對不起，沒能送你到岸。","Sorry I couldn't get you ashore.","Perdón por no llevarte a la orilla.","ごめんね。岸まで送れなかった。","미안해. 뭍까지 데려다주지 못했어."],
        ["換班吧……我想歇一會兒。","Take over… I need some rest.","Toma el relevo… necesito descansar.","交代して。少し休みたいの。","교대해 줘. 조금 쉬고 싶어."]
      ],
      draw:[
        ["今晚，兩盞燈都別熄。","Leave both lamps on tonight.","Deja las dos luces encendidas esta noche.","今夜はどちらの灯りも消さずに。","오늘 밤은 두 등불 다 켜 두자."],
        ["潮水平了，我們也平手了。","Tide's level. So are we.","La marea se igualó. Nosotros también.","潮も勝負も、五分五分ね。","조수도 승부도 팽팽하네."]
      ],
      wait:[
        ["你慢慢來，茶還熱。","Take your time. Tea's still hot.","Sin prisa. El té sigue caliente.","ゆっくりでいいよ。お茶はまだ熱い。","천천히 해. 차는 아직 따뜻해."],
        ["我去數數遠處的船。","I'll count the ships out there.","Voy a contar los barcos a lo lejos.","沖の船を数えてくるね。","저 멀리 있는 배를 세고 올게."]
      ],
      ready:[
        ["燈點好了，抬頭看看。","Lamp's lit. Look up.","Ya encendí la luz. Mira arriba.","灯りをつけたよ。見上げて。","불 켰어. 올려다봐."],
        ["外套扣好了嗎？","Coat buttoned up?","¿Te abrochaste el abrigo?","上着のボタン、留めた？","외투 단추는 잠갔어?"]
      ]
    },
    18:{
      intro:[
        ["今晚值夜，你陪我好嗎？","Keep me company on night duty?","¿Me acompañas en la guardia de esta noche?","今夜の当番、付き合ってくれる？","오늘 밤 당직인데 같이 있어 줄래?"],
        ["帶你去找退潮才有的地址。","Let's find an address that only exists at low tide.","Busquemos una dirección que solo existe con marea baja.","干潮の時だけある住所を探そう。","썰물 때만 있는 주소를 찾아보자."]
      ],
      turn:[
        ["翻頁的聲音，是我的信號。","The page turning is my signal.","El paso de página es mi señal.","ページをめくる音が私の合図よ。","책장 넘기는 소리가 내 신호야."],
        ["這一筆，讓我來補。","Let me fill in this entry.","Yo completo esta entrada.","この一行は私が補うわ。","이 한 줄은 내가 채울게."]
      ],
      loot:[
        ["失物簿上好像有這個。","I saw this in the lost property log.","Esto figura en el registro de objetos perdidos.","遺失物の台帳で見た気がする。","분실물 대장에서 본 것 같아."],
        ["居然夾在這一頁裡。","Tucked away on this page!","¡Estaba entre estas páginas!","こんなところに挟まっていたのね。","이런 데 끼어 있었구나."]
      ],
      weapon:[
        ["借用一次，用完就還。","One use. Then I'll return it.","Un solo uso y lo devuelvo.","一度だけ借りるわ。すぐ返すから。","한 번만 빌릴게. 바로 돌려줄게."],
        ["這件得另冊保管。","This needs a separate file.","Esto merece un registro aparte.","これは別に記録しておこう。","이건 따로 기록해 둬야겠어."]
      ],
      heal:[
        ["字跡又能看清楚了。","I can read the writing again.","Vuelvo a distinguir las letras.","文字がまた読めるようになった。","글씨가 다시 보여."],
        ["嗯，手不抖了。","Good. My hand's steady.","Bien. Ya no me tiembla la mano.","うん、手の震えが止まった。","응, 손 떨림이 멎었어."]
      ],
      hurt:[
        ["啊，墨水打翻了！","Ah! I spilled the ink!","¡Ay, se derramó la tinta!","あっ、インクをこぼした！","앗, 잉크를 쏟았어!"],
        ["差點把日期寫錯。","Nearly wrote the wrong date.","Casi me equivoco de fecha.","日付を間違えるところだった。","날짜를 잘못 쓸 뻔했어."]
      ],
      low:[
        ["墨水只剩一滴……","Just one drop of ink left…","Solo queda una gota de tinta…","インクがあと一滴しか…","잉크가 한 방울밖에…"],
        ["還不能合上這本書。","I can't close this book yet.","Aún no puedo cerrar este libro.","まだこの本は閉じられない。","아직 이 책을 덮을 수 없어."]
      ],
      shield:[
        ["幸好這本夠厚。","Lucky it's a thick volume.","Menos mal que era un tomo grueso.","厚い本で助かったわ。","두꺼운 책이라 다행이야."],
        ["只傷到書套，沒事。","Just the book jacket. We're fine.","Solo la cubierta. Todo bien.","傷はカバーだけ。大丈夫よ。","겉싸개만 상했어. 괜찮아."]
      ],
      fog:[
        ["霧裡小心第三階。","Mind the third step in the mist.","Ojo con el tercer escalón en la niebla.","霧の中、三段目に気をつけて。","안갯속에서 세 번째 계단 조심해."],
        ["紙潮了，往裡走。","Paper's getting damp. Head in.","El papel se humedece. Hacia dentro.","紙が湿ってきた。中へ行こう。","종이가 눅눅해져. 안으로 가자."]
      ],
      win:[
        ["這一天，值得用金墨記下。","This day deserves gold ink.","Este día merece tinta de oro.","今日は金のインクで記そう。","오늘은 금빛 잉크로 기록하자."],
        ["我們的名字排在第一行。","Our names are on the first line.","Nuestros nombres van en la primera línea.","最初の行に私たちの名前がある。","첫 줄에 우리 이름이 있어."]
      ],
      loss:[
        ["這次，我會把敗因寫清楚。","I'll record why we lost this time.","Esta vez anotaré por qué perdimos.","今度は敗因をきちんと書くわ。","이번엔 패인을 제대로 적을게."],
        ["抱歉，得先合上書了。","Sorry. I have to close the book now.","Perdón. Debo cerrar el libro por ahora.","ごめん、いったん本を閉じるね。","미안해. 일단 책을 덮을게."]
      ],
      draw:[
        ["兩個名字寫在同一行吧。","Let's put both names on one line.","Pongamos ambos nombres en la misma línea.","名前を二つ、同じ行に書こう。","두 이름을 같은 줄에 쓰자."],
        ["勝負那欄就留白吧。","Leave the winner's box blank.","Dejemos en blanco la casilla del ganador.","勝敗の欄は空けておこう。","승패 칸은 비워 두자."]
      ],
      wait:[
        ["安靜，這裡是書庫。","Quiet. This is the archive.","Silencio. Esto es un archivo.","静かに。ここは書庫よ。","조용히. 여긴 서고야."],
        ["我先查一下索引。","I'll check the index.","Voy a consultar el índice.","先に索引を引いておくね。","먼저 색인을 찾아볼게."]
      ],
      ready:[
        ["書籤放好了，隨時都行。","Page marked. Whenever you're ready.","Página marcada. Cuando quieras.","しおりを挟んだよ。いつでもいいわ。","책갈피 끼웠어. 언제든 좋아."],
        ["下一頁，你想寫什麼？","What goes on the next page?","¿Qué quieres escribir en la próxima página?","次のページに何を書きたい？","다음 장엔 뭘 쓰고 싶어?"]
      ]
    },
    19:{
      intro:[
        ["今天天氣好，走空路吧！","Clear skies! Let's fly!","¡Cielo despejado! ¡A volar!","今日は快晴！空から行こう！","오늘은 맑음! 하늘길로 가자!"],
        ["有一封信，非得親手交給你。","One letter's for your hands only.","Hay una carta que debo darte en persona.","君に手渡したい手紙があるの。","너한테 직접 줄 편지가 있어."]
      ],
      turn:[
        ["下一班，我來飛！","I'll fly the next run!","¡El próximo vuelo es mío!","次の便は私が飛ぶよ！","다음 편은 내가 날게!"],
        ["輪到我啦！起飛！","My turn! Taking off!","¡Me toca! ¡Despego!","私の番だね！離陸！","내 차례네! 이륙!"]
      ],
      loot:[
        ["哇，還附了個小包裹！","Ooh, a little parcel too!","¡Anda, también hay un paquetito!","わあ、小包までついてきた！","와, 소포까지 딸려 왔네!"],
        ["這個不用貼郵票吧？","No stamp needed, right?","Esto no necesita sello, ¿verdad?","これ、切手はいらないよね？","이건 우표 안 붙여도 되지?"]
      ],
      weapon:[
        ["這份快遞可有點重。","This express parcel's a bit heavy.","Este envío urgente pesa lo suyo.","この速達、ちょっと重いよ。","이 특급 우편은 좀 무겁네."],
        ["收到！瞄準收件人！","Got it! Recipient in sight!","¡Recibido! ¡Destinatario a la vista!","了解！宛先を狙うよ！","접수! 받는 사람을 조준할게!"]
      ],
      heal:[
        ["又能一口氣飛回驛站了！","I can fly straight back to the depot!","¡Ya puedo volar directa a la estación!","駅まで一気に飛べそう！","역까지 한 번에 날아가겠어!"],
        ["呼，翅膀輕多了。","Whew, my wings feel lighter.","Uf, qué ligeras siento las alas.","ふう、翼が軽くなった。","휴, 날개가 가벼워졌어."]
      ],
      hurt:[
        ["呀！差點撞上風向雞！","Yikes! Almost hit the weather vane!","¡Uy! ¡Casi me llevo la veleta!","きゃっ、風見鶏にぶつかりそう！","앗, 풍향계에 부딪칠 뻔했어!"],
        ["哇，信全飛出來啦！","Whoa! Letters everywhere!","¡Ay, las cartas salen volando!","わっ、手紙が飛び出した！","으악, 편지가 다 날아가!"]
      ],
      low:[
        ["快……拿梯子來！","Quick… get a ladder!","Rápido… ¡trae una escalera!","早く…はしごを持ってきて！","빨리… 사다리 좀 가져와!"],
        ["再讓我送完這一封。","Let me deliver this one last letter.","Déjame entregar esta última carta.","せめてこの一通だけ届けたい。","이 한 통만이라도 전하고 싶어."]
      ],
      shield:[
        ["一封信都沒破！","Not one letter torn!","¡Ni una carta rota!","手紙は一通も破れてない！","편지는 한 통도 안 찢어졌어!"],
        ["咚！被退回去啦！","Thump! Return to sender!","¡Pum! ¡Devuelto al remitente!","どん！差出人にお返し！","쿵! 발신인에게 반송!"]
      ],
      fog:[
        ["怎麼又有兩座燈塔？","Two lighthouses again?","¿Otra vez dos faros?","また灯台が二つあるの？","또 등대가 두 개야?"],
        ["這團霧可別弄濕郵袋。","That mist had better spare my mailbag.","Que la niebla no moje mi saca.","この霧で郵便袋がぬれちゃう！","이 안개에 우편 가방 다 젖겠어!"]
      ],
      win:[
        ["準時送達！可以放假了吧？","Right on time! Can I take leave now?","¡A tiempo! ¿Ya me dan vacaciones?","時間ぴったり！休み、もらえるよね？","정시 배달! 이제 휴가 줘도 되지?"],
        ["捷報一封，收件人是你！","Victory mail, addressed to you!","¡Una carta de victoria para ti!","勝利のお知らせ、君宛てだよ！","승전 소식이야. 네 앞으로 왔어!"]
      ],
      loss:[
        ["對不起，這班誤點了。","Sorry, this flight's late.","Perdón, este vuelo va con retraso.","ごめん、この便は遅れちゃった。","미안, 이번 편은 늦었어."],
        ["唔，幫我撿一下郵袋……","Oof, could you get my mailbag?","Uf, ¿me recoges la saca?","うう、郵便袋を拾ってくれる？","으으, 우편 가방 좀 주워 줄래?"]
      ],
      draw:[
        ["兩張郵戳，同一個時間！","Two postmarks, same time!","¡Dos matasellos a la misma hora!","消印の時刻が同じだ！","소인 찍힌 시간이 똑같아!"],
        ["並排飛回去吧。","Let's fly home side by side.","Volvamos volando en pareja.","並んで飛んで帰ろう。","나란히 날아서 돌아가자."]
      ],
      wait:[
        ["等風向雞轉過來。","Wait for the weather vane to turn.","Espera a que gire la veleta.","風見鶏が回るのを待とう。","풍향계가 돌 때까지 기다리자."],
        ["趁現在寫封回信吧。","Time to write back.","Aprovechemos para contestar.","今のうちに返事を書こう。","지금 답장을 쓰자."]
      ],
      ready:[
        ["地址對了，出發！","Address checked. Off we go!","Dirección confirmada. ¡En marcha!","住所確認、出発！","주소 확인, 출발!"],
        ["繫緊靴帶，跟我飛！","Lace up and fly with me!","¡Átate las botas y vuela conmigo!","靴ひもを結んで、一緒に飛ぼう！","신발 끈 묶고 같이 날자!"]
      ]
    },
    20:{
      intro:[
        ["地圖上那顆星？游到就知道了。","That star on the map? Swim there and see.","¿La estrella del mapa? Nada hasta allí y verás.","地図の星？泳いで行けばわかるよ。","지도의 별? 헤엄쳐 가 보면 알아."],
        ["跟不上就喊我。只准喊一次喔！","Call if you fall behind. Just once!","Si te quedas atrás, llámame. ¡Solo una vez!","遅れたら呼んで。一回だけよ！","뒤처지면 불러. 딱 한 번이야!"]
      ],
      turn:[
        ["好，看我的轉身！","Right! Watch my turn!","¡Bien! ¡Mira mi viraje!","よし、私のターンを見てて！","좋아, 내 턴을 잘 봐!"],
        ["這條水道歸我啦！","This lane is mine!","¡Este carril es mío!","このコースは私のもの！","이 레인은 내 거야!"]
      ],
      loot:[
        ["剛好撿到兩份就分你……咦？","I'd share if there were two… Huh?","Si hubiera dos te daría uno… ¿Eh?","二つなら分けてあげ…あれ？","두 개면 나눠 주려고… 어라?"],
        ["先說好，這是我找到的！","Just so we're clear, I found it!","Que conste, ¡lo encontré yo!","言っとくけど、見つけたのは私よ！","말해 두는데, 이건 내가 찾았어!"]
      ],
      weapon:[
        ["有了這個，你就輸定了。","You're sunk now that I've got this.","Con esto ya perdiste.","これであんたの負けは決まりね。","이제 넌 진 거나 다름없어."],
        ["要我讓你幾公尺啊？","How many meters' head start do you want?","¿Cuántos metros de ventaja te doy?","何メートル先に行かせてあげようか？","몇 미터 먼저 보내 줄까?"]
      ],
      heal:[
        ["熱可可？你怎麼知道我喜歡？","Hot cocoa? How'd you know I like it?","¿Cacao caliente? ¿Cómo sabías que me gusta?","ココア？好きって、なんで知ってるの？","코코아? 내가 좋아하는 거 어떻게 알았어?"],
        ["別笑，我只是鬆了口氣！","Don't laugh! I'm just relieved!","¡No te rías! ¡Solo siento alivio!","笑わないで。ほっとしただけよ！","웃지 마. 그냥 안심한 거야!"]
      ],
      hurt:[
        ["喂！水花都濺到地圖上了！","Hey! You splashed my map!","¡Oye! ¡Me salpicaste el mapa!","ちょっと！地図に水がかかった！","야! 지도에 물 튀었잖아!"],
        ["可惡，差點嗆到水。","Ugh, nearly swallowed water.","Uf, casi trago agua.","もう、危うく水を飲むとこだった。","아휴, 하마터면 물 먹을 뻔했어."]
      ],
      low:[
        ["等一下……讓我換口氣。","Hang on… let me catch my breath.","Espera… déjame respirar.","ちょっと待って…息継ぎさせて。","잠깐만… 숨 좀 돌리자."],
        ["你、你可以游近一點。","Y-you can swim a little closer.","P-puedes nadar un poco más cerca.","も、もう少し近くに来てもいいよ。","조, 조금 더 가까이 와도 돼."]
      ],
      shield:[
        ["嘿，我早就看穿了！","Ha! Saw that coming!","¡Ja! ¡Lo vi venir!","ふふん、お見通しよ！","흥, 다 예상했거든!"],
        ["連一滴水都沒進去。","Not a drop got through.","No entró ni una gota.","一滴も入ってないよ。","한 방울도 안 들어왔어."]
      ],
      fog:[
        ["第三顆浮標又漂走了！","The third buoy drifted off again!","¡La tercera boya se alejó otra vez!","三つ目のブイがまた流れた！","세 번째 부표가 또 떠내려갔어!"],
        ["看不清就抓住我……快點！","Can't see? Hold on to me… Hurry!","¿No ves? Agárrate a mí… ¡Rápido!","見えないなら、つかまって。早く！","안 보이면 나 잡아. 빨리!"]
      ],
      win:[
        ["說好的可可，兩杯喔！","You promised cocoa. Two cups!","Me prometiste cacao. ¡Dos tazas!","約束のココア、二杯ね！","약속한 코코아, 두 잔이야!"],
        ["哼，終點線那張照片我要留著。","Hmph. I'm keeping that finish photo.","Hum. Me quedo la foto de la meta.","ふん、ゴールの写真はもらうから。","흥, 결승선 사진은 내가 가질 거야."]
      ],
      loss:[
        ["明年我一定先摸到岸。","Next year I'll reach shore first.","El año que viene llegaré antes a la orilla.","来年こそ先に岸に着くから！","내년엔 꼭 내가 먼저 도착할 거야!"],
        ["我……我只是游錯方向！","I… I just swam the wrong way!","¡S-solo nadé en la dirección equivocada!","わ、私は方向を間違えただけ！","나, 난 방향을 잘못 잡았을 뿐이야!"]
      ],
      draw:[
        ["碼錶借我，我自己看！","Give me the stopwatch. I'll check!","¡Dame el cronómetro, lo miro yo!","ストップウォッチ貸して。自分で見る！","초시계 줘. 내가 직접 볼래!"],
        ["一起抵達也……還不錯啦。","Finishing together was… kinda nice.","Llegar a la vez… no está tan mal.","一緒に着くのも…まあ、いいか。","같이 도착하는 것도… 뭐, 괜찮네."]
      ],
      wait:[
        ["我只是在等潮水，才沒等你。","I'm waiting for the tide, silly.","Espero la marea, no a ti.","潮を待ってるの。あんたじゃないよ。","물때 기다리는 거야. 너 말고."],
        ["可可快涼了，快點啦。","The cocoa's getting cold. Hurry!","Se enfría el cacao. ¡Deprisa!","ココアが冷めちゃう。早くして。","코코아 식잖아. 빨리해."]
      ],
      ready:[
        ["看好星號，別游過頭。","Watch the star. Don't swim past it.","Fíjate en la estrella. No te pases.","星印を見て。通り過ぎないでよ。","별표 잘 봐. 지나치지 마."],
        ["預備……不准偷跑喔！","Ready… no false starts!","En sus marcas… ¡sin adelantarse!","位置について…フライング禁止！","제자리에… 부정 출발 금지!"]
      ]
    },
    21:{
      intro:[
        ["賭一頓早餐？不准加葡萄乾！","Bet you breakfast. No raisins!","¿Nos jugamos el desayuno? ¡Sin pasas!","朝ごはんを賭ける？レーズンは抜きよ！","아침밥 내기할래? 건포도는 빼고!"],
        ["晶礦城最好的鎖匠就在這兒。","The finest locksmith in town, right here.","Aquí tienes a la mejor cerrajera de la ciudad.","鉱山一の鍵屋なら、ここよ。","광산 최고의 자물쇠 장인은 여기 있어."]
      ],
      turn:[
        ["哼，七分鐘太多啦！","Hah! Seven minutes is generous!","¡Ja! ¡Siete minutos me sobran!","ふん、七分もいらないわ！","흥, 칠 분이나 필요 없어!"],
        ["眼睛睜大，可別眨眼！","Eyes wide. Don't blink!","¡Abre los ojos y no parpadees!","よく見てて。まばたき禁止！","잘 봐. 눈 깜빡이지 마!"]
      ],
      loot:[
        ["誰把寶貝塞進鎖孔啦？","Who stuffed treasure in the keyhole?","¿Quién metió un tesoro en la cerradura?","鍵穴に宝物を詰めたのは誰？","열쇠 구멍에 보물을 넣은 게 누구야?"],
        ["還算識貨嘛，送這麼好的。","You've got taste. What a gift!","Tienes buen gusto. ¡Qué regalo!","いいものくれるね。見る目あるじゃん。","좋은 걸 주네. 보는 눈 있잖아."]
      ],
      weapon:[
        ["這手藝……差我一點點。","Fine work… almost as good as mine.","Buen trabajo… casi a mi altura.","この腕前、私にはちょっと負けるね。","이 솜씨, 나한테는 조금 밀리네."],
        ["拿來開門太浪費了。","Too good to waste on a door.","Demasiado buena para abrir una puerta.","ドアを開けるだけじゃもったいない。","문만 열기엔 너무 아까워."]
      ],
      heal:[
        ["哼，好像又年輕了一百歲。","Hah! I feel a century younger.","¡Ja! Me quité cien años de encima.","ふふん、百歳若返った気分！","후훗, 백 살은 젊어진 기분이야!"],
        ["手指靈活了，再來一次！","Fingers are nimble again. Let's go!","¡Mis dedos vuelven a volar! ¡Otra vez!","指が動くわ。もういっちょ！","손가락이 움직여. 한 번 더!"]
      ],
      hurt:[
        ["喂，別敲我的工具箱！","Hey, hands off my toolbox!","¡Eh, no golpees mi caja de herramientas!","こら、道具箱をたたくな！","야, 내 공구함 두드리지 마!"],
        ["我的吐司掉地上了啦！","My toast hit the floor!","¡Se me cayó la tostada!","トーストが落ちちゃったじゃない！","토스트 떨어졌잖아!"]
      ],
      low:[
        ["差三秒……再借我三秒！","Three seconds… give me three seconds!","Me faltan tres… ¡dame tres segundos!","あと三秒…三秒だけちょうだい！","삼 초만… 딱 삼 초만 줘!"],
        ["喂……繩子綁緊一點。","Hey… tie that rope tighter.","Oye… ata bien la cuerda.","ねえ…ロープ、きつく結んで。","저기… 밧줄 좀 꽉 묶어 줘."]
      ],
      shield:[
        ["這面盾，我打的鉚釘！","I set the rivets in this shield!","¡Yo puse los remaches de este escudo!","その盾の鋲、私が打ったのよ！","저 방패 리벳은 내가 박았어!"],
        ["想破我的鎖？早一百年啦！","Crack my lock? Try in a century!","¿Abrir mi cerradura? ¡Te faltan cien años!","私の錠を破るには百年早い！","내 자물쇠를 열려면 백 년은 일러!"]
      ],
      fog:[
        ["霧一來，連鎖孔都看不清。","Can't see the keyhole in this fog.","Con esta niebla no veo la cerradura.","霧で鍵穴も見えないよ。","안개 때문에 열쇠 구멍도 안 보여."],
        ["敲三下，我就知道你在哪。","Knock three times. I'll find you.","Golpea tres veces y te encontraré.","三回たたいて。場所がわかるから。","세 번 두드려. 어딘지 알 수 있게."]
      ],
      win:[
        ["明天早餐，記得帶三份！","Bring three breakfasts tomorrow!","¡Mañana trae desayuno para tres!","明日の朝ごはん、三人分ね！","내일 아침밥은 세 명분이야!"],
        ["早就打開了，你才發現？","It was open ages ago. Just noticed?","Ya estaba abierta. ¿Recién lo notas?","とっくに開いてるよ。今気づいた？","진작 열렸어. 이제 알았어?"]
      ],
      loss:[
        ["好啦，我輸。吐司要烤多焦？","Fine, I lost. How dark do you like your toast?","Vale, perdí. ¿Cómo quieres la tostada?","はいはい、負けた。パンの焼き加減は？","그래, 졌어. 빵은 얼마나 구울까?"],
        ["差一齒……真不甘心！","One notch off… that stings!","Por una muesca… ¡qué rabia!","一つずれたか…悔しいなあ！","한 칸 밀렸네… 분하다!"]
      ],
      draw:[
        ["兩聲喀噠，居然同時？","Two clicks at once? Really?","¿Dos clics al mismo tiempo? ¿En serio?","カチッて音が二つ、同時に？","딸깍 소리가 두 번, 동시에?"],
        ["平手就一起做早餐吧。","A tie? Let's make breakfast together.","Si empatamos, preparamos juntos el desayuno.","引き分けなら一緒に朝ごはん作ろう。","비겼으니 아침은 같이 만들자."]
      ],
      wait:[
        ["先別吵，門後有聲音。","Quiet. Something's behind the door.","Silencio. Se oye algo tras la puerta.","静かに。扉の向こうで音がする。","조용히 해. 문 너머에서 소리가 나."],
        ["等你這麼久，都能打把鑰匙了。","I could've cut a key by now.","Ya me habría dado tiempo a hacer una llave.","待ってる間に鍵が一本作れるよ。","기다리는 동안 열쇠 하나 만들겠어."]
      ],
      ready:[
        ["鑰匙在我手裡，想要嗎？","I've got the key. Want it?","Tengo la llave. ¿La quieres?","鍵ならここよ。欲しい？","열쇠는 여기 있어. 갖고 싶어?"],
        ["開門囉，跟緊點！","Opening up. Stay close!","Abro la puerta. ¡No te separes!","開けるわよ。ちゃんとついてきて！","문 연다. 바짝 따라와!"]
      ]
    },
    22:{
      intro:[["今天由我帶路。","I'll guide you today.","Hoy te guío yo.","今日は私が道案内。","오늘은 제가 안내할게요."],["認得這片楓葉嗎？","Know this maple leaf?","¿Reconoces esta hoja de arce?","このもみじ、覚えてる？","이 단풍잎 기억나요?"]],
      turn:[["走苔蘚那邊。","Take the mossy path.","Por el sendero de musgo.","苔の道を行こう。","이끼 길로 가요."],["換我探路了。","My turn to scout.","Me toca explorar.","先を見てくるね。","제가 앞을 살필게요."]],
      loot:[["落葉底下有東西。","Something under the leaves.","Hay algo bajo las hojas.","落ち葉の下に何かある。","낙엽 밑에 뭐가 있어요."],["帶回林間小屋吧。","Back to the cabin it goes.","Para la cabaña del bosque.","小屋に持って帰ろう。","오두막에 가져가요."]],
      weapon:[["好輕，像根枝條。","Light as a twig.","Ligera como una ramita.","小枝みたいに軽い。","잔가지처럼 가벼워요."],["先看清楚再出手。","Look twice before striking.","Mira bien antes de atacar.","よく見てから狙うよ。","잘 보고 조준할게요."]],
      heal:[["耳朵暖回來了。","My ears are warm again.","Ya se me calientan las orejas.","耳まで温まった。","귀까지 따뜻해졌어요."],["又能跑了！","I can run again!","¡Ya puedo correr!","また走れるよ！","다시 달릴 수 있어요!"]],
      hurt:[["等一下，讓我喘口氣。","Let me catch my breath.","Déjame respirar un momento.","待って、息を整えるね。","잠깐 숨 좀 고를게요."],["別踩到我的鈴鐺！","Watch my bell!","¡No pises mi cascabel!","鈴を踏まないで！","방울 밟지 마세요!"]],
      low:[["腿有點發抖。","My legs are shaking.","Me tiemblan las piernas.","足が震えてる。","다리가 떨려요."],["得趕快找到泉水。","We need that spring, fast.","Urge encontrar el manantial.","早く泉を探さなきゃ。","어서 샘을 찾아야 해요."]],
      shield:[["就像躲在樹後。","Like hiding behind a tree.","Como tras un árbol.","木の陰みたいだね。","나무 뒤에 숨은 것 같아요."],["只掉了幾片葉子。","Just a few leaves fell.","Solo cayeron unas hojas.","葉っぱが散っただけ。","잎 몇 장만 떨어졌어요."]],
      fog:[["聽，鳥全安靜了。","Listen. The birds fell silent.","Escucha. Callaron las aves.","鳥の声が消えた。","새소리가 사라졌어요."],["快往高處走！","Uphill, quickly!","¡Deprisa, cuesta arriba!","急いで高い所へ！","어서 높은 곳으로 가요!"]],
      win:[["這聲鈴，送給你。","This chime's for you.","Este tintineo es para ti.","この鈴の音は君に。","이 방울 소리는 당신을 위해서예요."],["我們一起回到家了。","We made it home together.","Volvimos juntos a casa.","一緒に帰れたね。","함께 집에 돌아왔어요."]],
      loss:[["鈴鐺怎麼沒聲音了？","Why is my bell silent?","¿Por qué no suena el cascabel?","鈴が鳴らないの。","왜 방울이 안 울리죠?"],["下次從北坡走吧。","North slope next time.","La próxima, por el norte.","次は北の坂から。","다음엔 북쪽 비탈로 가요."]],
      draw:[["同時抵達了呢。","We got here together.","Llegamos a la vez.","同時に着いたね。","동시에 도착했네요."],["一人分半顆蘋果吧。","Half an apple each.","Media manzana para cada uno.","りんごを半分ずつね。","사과를 반씩 나눠요."]],
      wait:[["我在白樺樹下等。","I'll wait by the birch.","Espero junto al abedul.","白樺の下で待ってる。","자작나무 아래서 기다릴게요."],["噓，有小鹿。","Shh, a fawn.","Chist, un cervatillo.","しっ、子鹿がいる。","쉿, 아기 사슴이에요."]],
      ready:[["我記住這個岔路了。","I'll remember this fork.","Recordaré esta bifurcación.","この分かれ道、覚えたよ。","이 갈림길은 기억했어요."],["鈴聲一響就走。","When the bell rings, go.","Sal al sonar el cascabel.","鈴が鳴ったら行こう。","방울이 울리면 출발해요."]]
    },
    23:{
      intro:[["雲上來的修帆師報到。","Sailmaker from the clouds, reporting in.","Velero de las nubes, presente.","雲の上の帆職人だ。","구름 위에서 온 돛장이야."],["我的翅膀今天休假。","My wings have the day off.","Mis alas descansan hoy.","今日は翼も休みさ。","오늘은 날개도 쉬는 날이야."]],
      turn:[["換個角度吃風。","Catch the wind at an angle.","Tomemos el viento de costado.","斜めに風を受けよう。","비스듬히 바람을 받자."],["我先去桅頂。","I'll take the masthead.","Voy a la cofa.","先にマストへ登るよ。","먼저 돛대에 오를게."]],
      loot:[["塞進工具袋吧。","Into the tool bag.","A la bolsa de herramientas.","道具袋に入れよう。","공구 주머니에 넣자."],["比撿到金線還好！","Better than gold thread!","¡Mejor que hilo de oro!","金の糸よりいいね！","금실보다 좋은데!"]],
      weapon:[["順風，瞄穩。","Tailwind. Steady aim.","Viento a favor. Apunta bien.","追い風だ、狙いを定めろ。","순풍이야, 잘 겨눠."],["這重量我喜歡。","I like the heft.","Me gusta el peso.","この重さ、好きだな。","이 무게감 마음에 들어."]],
      heal:[["肩膀能動了！","Shoulder's moving again!","¡Ya muevo el hombro!","肩が動くぞ！","어깨가 움직여!"],["活過來啦，謝了。","Back in business. Thanks.","Ya reviví, gracias.","生き返った、ありがと。","살았다, 고마워."]],
      hurt:[["剛縫好的耶！","I just fixed that!","¡Lo acabo de coser!","縫ったばかりだぞ！","방금 꿰맸는데!"],["喂，別碰那根羽毛。","Hey, not that feather.","Oye, esa pluma no.","おい、その羽根はよせ。","야, 그 깃털은 건들지 마."]],
      low:[["還能撐到港口嗎？","Can we make port?","¿Llegaremos al puerto?","港まで持つかな？","항구까지 버틸까?"],["誰有備用帆？","Anyone have a spare sail?","¿Alguien tiene otra vela?","予備の帆、あるか？","예비 돛 있는 사람?"]],
      shield:[["讓它滑過去就好。","Let it slide off.","Que resbale.","受け流せばいい。","흘려보내면 돼."],["一針都沒鬆。","Not a stitch loose.","Ni un punto suelto.","ほつれ一つないぜ。","한 땀도 안 풀렸어."]],
      fog:[["霧太重，先收帆。","Thick fog. Reef the sail.","Niebla densa. Recoge la vela.","霧が濃い、帆を畳め。","안개가 짙어, 돛을 접어."],["抓著這條纜繩走。","Follow this rope.","Sigue este cabo.","このロープを伝え。","이 밧줄을 따라가."]],
      win:[["看吧，補丁也能贏。","See? Patches win too.","¿Ves? Ganamos con remiendos.","継ぎはぎでも勝てるさ。","기운 돛으로도 이기지."],["今天搭船免費！","Free rides today!","¡Hoy se viaja gratis!","今日は乗せてやるよ、ただで！","오늘은 뱃삯 공짜야!"]],
      loss:[["帆破了，回去補吧。","Torn sail. Back to the shop.","Vela rota. Al taller.","破れた帆を直しに帰ろう。","찢어진 돛을 고치러 가자."],["抱歉，沒趕上。","Sorry I was too late.","Perdona, llegué tarde.","悪い、間に合わなかった。","미안해, 늦었어."]],
      draw:[["都借了同一陣風嘛。","We rode the same gust.","Nos llevó la misma ráfaga.","同じ風に乗ったからな。","같은 바람을 탔으니까."],["再比一次逆風的？","Race upwind next?","¿Otra contra el viento?","次は向かい風で勝負か？","다음은 맞바람으로 겨룰까?"]],
      wait:[["別急，線還沒穿好。","Easy. Still threading the needle.","Calma, sigo enhebrando.","待て、まだ針に糸が通らない。","잠깐, 아직 실을 못 꿰었어."],["雲比我們跑得快。","Clouds are faster than us.","Nos adelantan las nubes.","雲に追い越されたぞ。","구름이 우릴 앞질렀어."]],
      ready:[["船長，等你下令！","Your orders, Captain!","¡A tus órdenes, capitán!","船長、合図をくれ！","선장, 신호를 줘!"],["現在可以升帆了。","Ready to hoist.","Ya podemos izar la vela.","もう帆を上げていいぞ。","이제 돛을 올려."]]
    },
    24:{
      intro:[["浪花在問你的名字。","The foam asks your name.","La espuma pregunta tu nombre.","波があなたの名を聞いています。","파도가 당신 이름을 묻네요."],["先讓貝殼說完吧。","Let the shell finish.","Deja que hable la concha.","貝の話を最後まで聞いて。","조개의 말을 끝까지 들어요."]],
      turn:[["潮水說，往前。","The tide says, forward.","La marea dice que avancemos.","潮が進めと言っています。","조수가 앞으로 가래요."],["趁浪退的時候。","While the wave recedes.","Mientras baja la ola.","波が引くうちに。","파도가 빠지는 사이에요."]],
      loot:[["海底寄來的禮物。","A gift from the seafloor.","Un regalo del fondo marino.","海の底からの贈り物ね。","바닷속에서 온 선물이네요."],["聽起來很值錢。","Sounds expensive.","Suena caro.","高そうな音ですね。","비싼 소리가 나요."]],
      weapon:[["我懂它的用法了。","I see how this works.","Ya sé cómo usarla.","使い方が分かりました。","사용법을 알겠어요."],["這句話有點重喔。","These words carry weight.","Estas palabras pesan.","少し重い言葉ですよ。","좀 무거운 말이에요."]],
      heal:[["像喝了一口月光。","A sip of moonlight.","Un sorbo de luz de luna.","月の光を飲んだみたい。","달빛을 마신 것 같아요."],["又能聽見細浪了。","I hear the ripples again.","Vuelvo a oír las olas.","さざ波がまた聞こえます。","잔물결 소리가 다시 들려요."]],
      hurt:[["剛才那句，好刺耳。","That sounded harsh.","Qué palabras tan duras.","今のは耳に刺さりました。","방금 말은 귀를 찌르네요."],["珍珠掉了一顆。","I lost a pearl.","Perdí una perla.","真珠が一粒落ちたわ。","진주 한 알이 떨어졌어요."]],
      low:[["讓我浮出水面。","Let me surface.","Déjame salir a respirar.","水面に上がらせて。","수면 위로 올라갈게요."],["請靠近點，我聽不清。","Come closer. I can't hear.","Acércate, no te oigo bien.","そばに来て、聞き取れないの。","가까이 와 줘요, 잘 안 들려요."]],
      shield:[["浪替我接住了。","The waves caught it.","La ola paró el golpe.","波が受け止めてくれた。","파도가 대신 받아 줬어요."],["那句就不翻了。","I'll leave that untranslated.","Eso no lo traduzco.","そこは訳しません。","그 말은 번역하지 않을래요."]],
      fog:[["別把回音當成出口。","An echo isn't an exit.","El eco no es una salida.","こだまを出口と間違えないで。","메아리를 출구로 착각하지 마요."],["此處水流不對。","Wrong current here.","Esta corriente es extraña.","ここの流れは変です。","여기 물살이 이상해요."]],
      win:[["這一次我聽見歡呼了。","This time I hear cheers.","Esta vez oigo vítores.","今度は歓声が聞こえます。","이번엔 환호가 들려요."],["勝利，不用翻譯吧？","Victory needs no translation.","La victoria no se traduce.","勝利に通訳はいらないでしょう？","승리엔 통역이 필요 없죠?"]],
      loss:[["原來是再見啊。","So it meant goodbye.","Quería decir adiós.","さよなら、だったのね。","작별 인사였군요."],["請替我保管這顆貝殼。","Keep this shell for me.","Guárdame esta concha.","この貝を預かってください。","이 조개를 맡아 주세요."]],
      draw:[["我們的聲音重疊了。","Our voices overlapped.","Se mezclaron nuestras voces.","声が重なりましたね。","목소리가 겹쳤네요."],["潮水暫時不作答。","The tide holds its answer.","La marea guarda silencio.","潮は答えを保留しました。","조수가 답을 미뤘어요."]],
      wait:[["浪與浪之間也有話。","Even waves speak in pauses.","Entre olas también hay palabras.","波の間にも言葉があります。","파도 사이에도 말이 있어요."],["這段沉默很美。","Such a lovely silence.","Qué silencio tan hermoso.","きれいな静けさですね。","고요함이 참 아름답네요."]],
      ready:[["潮位剛好。","Perfect tide level.","La marea está perfecta.","ちょうどいい潮の高さです。","딱 좋은 물높이예요."],["你說吧，我在聽。","Go ahead. I'm listening.","Habla, te escucho.","どうぞ、聞いていますよ。","말해 봐요, 듣고 있어요."]]
    },
    25:{
      intro:[["札雷克，打鐵的。","Zarek. Smith.","Zarek, herrero.","鍛冶屋のザレクだ。","대장장이 자레크다."],["聽說這裡有隕鐵。","Heard there's star iron here.","Dicen que aquí hay hierro estelar.","ここに隕鉄があると聞いた。","여기에 운철이 있다더군."]],
      turn:[["鐵還紅著呢。","The iron's still red.","El hierro aún está rojo.","鉄はまだ赤い。","아직 쇠가 붉다."],["這一步我來踩穩。","I'll plant my feet here.","Pisaré firme aquí.","ここで踏ん張るぞ。","여기서 버티겠다."]],
      loot:[["收工後拿來試試。","I'll test it after work.","Lo probaré al salir.","仕事の後で試そう。","일 끝나면 시험해 보자."],["小東西，大用處。","Small but useful.","Pequeño pero útil.","小さいが役に立つ。","작아도 쓸모 있군."]],
      weapon:[["哪個師傅打的？","Who forged this?","¿Quién la forjó?","誰が打ったんだ？","누가 벼린 거지?"],["先聽聽鋼的聲音。","Listen to the steel.","Escucha el acero.","鋼の音を聞け。","강철 소리를 들어라."]],
      heal:[["這下手穩了。","Hands are steady again.","Ya tengo pulso firme.","手の震えが止まった。","이제 손이 안 떨린다."],["又能掄錘了。","I can swing again.","Ya puedo martillar.","また槌を振れるな。","다시 망치를 휘두르겠군."]],
      hurt:[["差點削到角。","Nearly took a horn.","Casi me cortas el cuerno.","角が欠けるところだ。","뿔이 깨질 뻔했어."],["這道裂痕有點深。","That's a deep crack.","Qué grieta tan honda.","このひびは深いな。","이 금은 좀 깊군."]],
      low:[["再挨一下就要碎了。","One more hit and I break.","Otro golpe y me rompo.","次で砕けるぞ。","한 번 더 맞으면 부서진다."],["我得先冷卻一下。","I need to cool down.","Tengo que enfriarme.","少し冷やさないとな。","조금 식혀야겠다."]],
      shield:[["鋼比你硬。","Steel's tougher.","El acero es más duro.","鋼の方が硬い。","강철이 더 단단하지."],["聽見那一聲了嗎？","Hear that ring?","¿Oíste cómo resonó?","今の響き、聞いたか？","방금 울림 들었나?"]],
      fog:[["霧裡連火星都看不見。","Can't see sparks in this fog.","Ni las chispas se ven.","霧で火花も見えん。","안개 때문에 불꽃도 안 보인다."],["跟著錘聲出去。","Follow the hammer out.","Sigue los martillazos.","槌の音を頼りに出ろ。","망치 소리를 따라 나가라."]],
      win:[["回去給你打一枚勳章。","I'll forge you a medal.","Te forjaré una medalla.","帰ったら勲章を作ってやる。","돌아가면 훈장을 만들어 주마."],["徒弟得請我喝酒了。","My apprentice owes me a drink.","Mi aprendiz me debe una copa.","弟子に一杯おごらせるか。","제자한테 한잔 얻어먹어야겠군."]],
      loss:[["沒看出那道裂縫。","Missed that fracture.","No vi la fisura.","あの傷を見落としたか。","저 흠을 놓쳤군."],["回爐重打吧。","Back to the forge.","Volvamos a la fragua.","炉に戻して打ち直すか。","다시 달궈 벼려야겠군."]],
      draw:[["火候不分上下。","Evenly tempered.","Mismo temple.","焼き加減は互角だ。","쇠를 달군 솜씨가 비슷하군."],["一起收工，如何？","Call it a day together?","¿Cerramos juntos?","一緒に店を閉めるか？","같이 마무리할까?"]],
      wait:[["好鋼急不得。","Good steel takes time.","El buen acero lleva tiempo.","いい鋼には時間が要る。","좋은 강철엔 시간이 든다."],["趁現在磨一下。","Time to sharpen it.","Aprovecho para afilar.","今のうちに研ぐか。","지금 갈아 두지."]],
      ready:[["爐溫夠了。","Hot enough now.","Ya está caliente.","炉の温度は十分だ。","화로 온도는 충분하다."],["看準了就叫我。","Call when it's lined up.","Avísame al apuntar.","狙いが決まったら呼べ。","조준하면 불러라."]]
    }
  };
  if(typeof module!=="undefined"&&module.exports)module.exports=lines;
  else root.CQEncoreEast=lines;
})(globalThis);
