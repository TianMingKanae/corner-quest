// Game text is localized on the viewer's device. Wire messages and saved games stay language-independent.
(() => {
  "use strict";
  const catalog = `
四隅探險 Corner Quest|Corner Quest|四隅の冒険 Corner Quest|코너 퀘스트|Corner Quest
四隅探險首頁|Corner Quest home|四隅の冒険 ホーム|코너 퀘스트 홈|Inicio de Corner Quest
四隅探險|Corner Quest|四隅の冒険|코너 퀘스트|Corner Quest
深色模式|Dark mode|ダークモード|다크 모드|Modo oscuro
戰場全圖|Battlefield map|戦場全図|전장 전체 지도|Mapa completo
放大棋盤|Zoom in|盤面を拡大|확대|Acercar
戰場概況|Battle overview|戦場の状況|전장 현황|Resumen de la partida
存活玩家|Survivors|生存者|생존자|Supervivientes
未翻卡牌|Covered cards|未公開のカード|미공개 카드|Cartas ocultas
我的動態|My updates|自分の履歴|내 활동|Mis eventos
其他玩家|Other players|他のプレイヤー|다른 플레이어|Otros jugadores
尚無動態|No updates yet|履歴はまだありません|아직 활동이 없습니다|Sin novedades
我的狀態|My status|自分の状態|내 상태|Mi estado
目前行動者|Current player|手番のプレイヤー|현재 플레이어|Jugador en turno
小地圖|Minimap|ミニマップ|미니맵|Minimapa
個人提示|Personal hints|個人ヒント|개인 안내|Pistas personales
戰場動態|Battle updates|戦況|전장 소식|Eventos de la partida
棋盤縮放|Board zoom|盤面の倍率|게임판 배율|Zoom del tablero
縮小棋盤|Zoom out|盤面を縮小|축소|Alejar
恢復預設大小|Reset zoom|標準サイズに戻す|기본 크기로 복원|Restablecer zoom
顯示全盤|Fit board|全体表示|전체 보기|Ajustar tablero
行動|Actions|行動|행동|Acciones
紀錄|Log|記録|기록|Registro
選單|Menu|メニュー|메뉴|Menú
對局工具|Match tools|対局ツール|대전 도구|Opciones de la partida
房間新訊息|New room message|ルームの新着メッセージ|새 방 메시지|Nuevo mensaje en la sala
點選地圖或角色即可定位。|Select the map or a player to locate them.|地図かプレイヤーを選ぶと、その位置に移動します。|지도나 캐릭터를 누르면 해당 위치로 이동합니다.|Toca el mapa o elige un jugador para localizarlo.
帳戶與對局紀錄|Account & match history|アカウントと対局履歴|계정 및 대전 기록|Cuenta e historial
訪客|Guest|ゲスト|게스트|Invitado
登入|Sign in|ログイン|로그인|Iniciar sesión
註冊帳號|Create account|アカウント登録|회원 가입|Crear cuenta
登出|Sign out|ログアウト|로그아웃|Cerrar sesión
已登入。|Signed in.|ログインしました。|로그인했습니다.|Sesión iniciada.
已登出。|Signed out.|ログアウトしました。|로그아웃했습니다.|Sesión cerrada.
以訪客遊玩|Play as guest|ゲストで遊ぶ|게스트로 플레이|Jugar como invitado
帳號|Username|ユーザー名|사용자 이름|Usuario
密碼|Password|パスワード|비밀번호|Contraseña
最近對局|Recent matches|最近の対局|최근 대전|Últimas partidas
回合|Round|ラウンド|라운드|Ronda
線上對局|Online match|オンライン対局|온라인 대전|Partida en línea
進行中|In progress|対局中|진행 중|En curso
已結束|Finished|終了|종료|Finalizada
已離場|Left match|退出済み|퇴장|Abandonada
平手|Draw|引き分け|무승부|Empate
還沒有對局紀錄。|No matches yet.|対局履歴はまだありません。|아직 대전 기록이 없습니다.|Aún no hay partidas.
訪客紀錄保存在這台裝置。|Guest history is saved on this device.|ゲストの履歴はこの端末に保存されます。|게스트 기록은 이 기기에 저장됩니다.|El historial de invitado se guarda en este dispositivo.
使用 3–32 個英文字母、數字或底線。|Use 3–32 letters, digits or underscores.|半角英数字またはアンダースコアを3～32文字使用してください。|영문, 숫자, 밑줄을 3~32자 사용하세요.|Usa de 3 a 32 letras, números o guiones bajos.
密碼至少 10 個字元。|Use at least 10 characters.|パスワードは10文字以上です。|비밀번호는 10자 이상이어야 합니다.|Usa al menos 10 caracteres.
我已閱讀並同意隱私權政策|I have read and agree to the privacy policy|プライバシーポリシーを読み、同意します|개인정보 처리방침을 읽고 동의합니다|He leído y acepto la política de privacidad
隱私權政策|Privacy policy|プライバシーポリシー|개인정보 처리방침|Política de privacidad
訪客的最近對局儲存在此瀏覽器。註冊後，伺服器會儲存帳號、加鹽雜湊的密碼、同意政策的時間與版本，以及最近 20 場對局摘要。|Guest history stays in this browser. For registered accounts, the server stores the username, salted password hash, policy consent time and version, and the latest 20 match summaries.|ゲストの履歴はこのブラウザに保存されます。登録すると、ユーザー名、ソルト付きパスワードハッシュ、同意日時と規約の版、直近20局の概要をサーバーに保存します。|게스트 기록은 이 브라우저에 저장됩니다. 가입 시 서버에 사용자 이름, 솔트를 사용한 비밀번호 해시, 동의 시각과 정책 버전, 최근 20경기의 요약을 저장합니다.|El historial de invitado se guarda en este navegador. Para las cuentas registradas, el servidor almacena el nombre de usuario, el hash de la contraseña con sal, la fecha y la versión del consentimiento y los resúmenes de las últimas 20 partidas.
登入使用必要的 Cookie，最多維持 30 天。對局摘要只供登入此帳號的人查閱。登出後，此裝置會回到訪客模式。|A necessary cookie keeps you signed in for up to 30 days. Only people signed into this account can view its match summaries. Signing out returns this device to guest mode.|ログインには最長30日間の必須Cookieを使用します。対局概要はこのアカウントでのみ閲覧できます。ログアウトするとゲストに戻ります。|필수 쿠키로 최대 30일간 로그인을 유지합니다. 이 계정에 로그인한 사람만 대전 요약을 볼 수 있습니다. 로그아웃하면 게스트로 돌아갑니다.|Una cookie necesaria mantiene la sesión abierta hasta 30 días. Solo quienes inicien sesión en esta cuenta podrán ver sus partidas. Al cerrar sesión, este dispositivo vuelve al modo invitado.
登入時會短暫記錄嘗試次數以保護帳戶。請使用遊戲專用密碼，目前未提供密碼重設。|Sign-in attempts are counted temporarily to protect accounts. Use a game-specific password. Password reset is currently unavailable.|アカウントを保護するためログイン試行回数を一時的に記録します。ゲーム専用のパスワードを使用してください。現在、再設定には対応していません。|계정 보호를 위해 로그인 시도 횟수를 일시적으로 기록합니다. 게임 전용 비밀번호를 사용하세요. 현재 비밀번호 재설정은 지원하지 않습니다.|Los intentos de acceso se cuentan temporalmente para proteger las cuentas. Usa una contraseña exclusiva para el juego. Aún no es posible restablecerla.
請檢查帳號和密碼格式。|Check the username and password format.|ユーザー名とパスワードの形式を確認してください。|사용자 이름과 비밀번호 형식을 확인하세요.|Revisa el formato del usuario y la contraseña.
請確認密碼長度並同意隱私權政策。|Check the password length and accept the privacy policy.|パスワードの長さを確認し、プライバシーポリシーに同意してください。|비밀번호 길이를 확인하고 개인정보 처리방침에 동의하세요.|Revisa la longitud de la contraseña y acepta la política de privacidad.
此帳號已有人使用。|This username is taken.|このユーザー名は使用されています。|이미 사용 중인 이름입니다.|Este nombre ya está en uso.
帳號或密碼錯誤。|Incorrect username or password.|ユーザー名またはパスワードが違います。|사용자 이름 또는 비밀번호가 올바르지 않습니다.|Usuario o contraseña incorrectos.
請重新登入。|Please sign in again.|もう一度ログインしてください。|다시 로그인하세요.|Vuelve a iniciar sesión.
帳戶已變更，請重新整理。|Account changed. Refresh the page.|アカウントが変わりました。再読み込みしてください。|계정이 변경되었습니다. 새로고침하세요.|La cuenta ha cambiado. Actualiza la página.
帳戶服務暫時無法連線。|Account service is unavailable.|アカウントサービスに接続できません。|계정 서비스에 연결할 수 없습니다.|El servicio de cuentas no está disponible.
對局紀錄等待同步。|Match history is waiting to sync.|対局履歴の同期待ちです。|대전 기록 동기화 대기 중입니다.|El historial está pendiente de sincronización.
嘗試次數過多，請稍後再試。|Too many attempts. Try again later.|試行回数が多すぎます。しばらくしてからお試しください。|시도 횟수가 너무 많습니다. 나중에 다시 시도하세요.|Demasiados intentos. Inténtalo más tarde.
回首頁|Home|ホームへ|홈으로|Inicio
聲音設定|Sound settings|サウンド設定|소리 설정|Ajustes de sonido
背景音樂|Music|BGM|배경 음악|Música
角色語音|Character voice|キャラクターボイス|캐릭터 음성|Voces
角色專屬音效|Character sounds|キャラクター効果音|캐릭터 효과음|Efectos de personaje
按鍵|Button|ボタン|버튼|Botón
整備武器|Equip weapon|武器装備|무기 장착|Equipar arma
輪到你了|Your turn|あなたの番|내 차례|Tu turno
受到攻擊|Take a hit|被弾|피격|Recibir daño
倒數計時|Countdown|カウントダウン|카운트다운|Cuenta atrás
最後一秒|Last second|最後の1秒|마지막 1초|Último segundo
收到訊息|Message received|メッセージ受信|메시지 수신|Mensaje recibido
動態立繪|Animate portrait|立ち絵アニメ|캐릭터 모션|Animar retrato
靜態立繪|Still portrait|静止画|정지 화면|Retrato estático
遊戲音效|Sound effects|効果音|효과음|Efectos de sonido
全部靜音|Mute all|すべて消音|모두 음소거|Silenciar todo
恢復聲音|Unmute|消音を解除|음소거 해제|Activar sonido
試聽音效|Test sound|試聴|미리 듣기|Probar sonido
無法播放聲音|Audio unavailable|音声を再生できません|소리를 재생할 수 없습니다|Audio no disponible
選擇配樂|Choose music|曲を選ぶ|음악 선택|Elegir música
選擇試聽音效|Choose a sound to preview|試聴する効果音|미리 들을 효과음|Elegir efecto de sonido
隨場景切換|Follow the scene|シーンに合わせる|장면에 맞추기|Según la escena
經典配樂|Classic soundtrack|従来の音楽|클래식 음악|Música clásica
潮汐來信|Letters from the Tide|潮騒の便り|파도의 편지|Cartas de la marea
追風列車|Windchaser Express|風追い列車|바람을 쫓는 열차|El tren del viento
鏡海星軌|Stars on the Mirror Sea|鏡海の星跡|거울 바다의 별길|Estelas del mar espejo
燼色終章|Coda of Embers|残り火の終章|잔불의 종장|Coda de brasas
拾取道具|Collect an item|アイテム入手|아이템 획득|Recoger objeto
腳步|Footsteps|足音|발걸음|Pasos
拾取武器|Collect a weapon|武器入手|무기 획득|Recoger arma
迷霧逼近|Closing fog|迫る霧|다가오는 안개|Se acerca la niebla
裝備掉落|Loot drop|装備ドロップ|장비 드롭|Caída de equipo
冒險啟程|Set out|冒険の始まり|모험의 시작|Inicio de la aventura
晨光港灣|Harbor at Dawn|朝日の港|아침 햇살의 항구|Puerto al alba
風帆與足跡|Sails and Footsteps|帆と足跡|돛과 발자국|Velas y huellas
折光星階|Starlight Prism|星明かりのプリズム|별빛 프리즘|Prisma estelar
霧線交鋒|At the Fog’s Edge|霧の境界|안개 경계선|Al borde de la niebla
對局結束|Match over|対戦終了|대전 종료|Fin de la partida
開啟音效|Enable sound|効果音をオン|효과음 켜기|Activar sonido
關閉音效|Mute sound|効果音をオフ|효과음 끄기|Silenciar
遊戲指南|How to play|遊び方|게임 방법|Cómo jugar
新對局|New game|新しい対局|새 게임|Nueva partida
從邊境出發，霧中相遇。|Set out from the edge. Meet in the mist.|辺境を発ち、霧の中で出会う。|변경에서 출발해 안개 속에서 만나요.|Desde los confines hasta la niebla.
帶著三顆心踏上棋盤。下一張牌，會是救命的藥水，還是一條被巨石封住的路？|Step onto the board with three hearts. Will the next card reveal a healing potion or a boulder blocking your path?|ハート3個で盤上へ。次の札は命を救う薬か、道をふさぐ大岩か？|하트 세 개로 모험을 시작하세요. 다음 카드는 생명의 물약일까요, 길을 막는 바위일까요?|Empiezas con tres corazones. ¿Encontrarás una poción curativa bajo la próxima carta o una roca que te cierre el paso?
和朋友連線|Play online|オンラインで遊ぶ|온라인 플레이|En línea
本機遊玩|Play locally|この端末で遊ぶ|로컬 플레이|Juego local
2–8 人參賽 · 回合制翻牌冒險|2–8 players · Turn-based card exploration|2〜8人 · ターン制のカード探索|2–8인 · 턴제 카드 탐험|2–8 jugadores · Aventura por turnos
線上對局進行中，回合倒數會繼續。|Your online game is live. The turn clock keeps running.|オンライン対局中です。制限時間は進みます。|온라인 게임 중입니다. 턴 제한 시간은 계속 흐릅니다.|Tu partida en línea sigue en curso. El tiempo de turno sigue corriendo.
繼續上次的對局 →|Resume game →|前の対局を再開 →|이전 게임 계속하기 →|Continuar partida →
返回線上對局|Resume online game|オンライン対局に戻る|온라인 게임으로|Volver a la partida en línea
返回線上房間|Return to room|部屋に戻る|방으로 돌아가기|Volver a la sala
冒險玩法|Game mechanics|冒険の仕組み|모험 안내|Reglas del juego
探路翻牌|Explore the board|道を探る|카드 탐험|Explora el tablero
每次踏出一格。石頭擋路時，試著用跳步越過它。|Move one square at a time. Use a leap to get over a rock.|一歩ずつ進もう。岩に阻まれたらジャンプで飛び越えよう。|한 번에 한 칸씩 이동하세요. 바위가 막으면 도약으로 넘을 수 있어요.|Avanza una casilla por turno. Usa un salto para pasar sobre las rocas.
把握射程|Know your range|射程を見極める|사거리 파악|Calcula tu alcance
撿起武器，留意對手的裝備。每把武器都只有一次出手機會。|Collect weapons and watch your rivals’ gear. Each weapon strikes once.|武器を拾い、相手の装備を確認。武器は一度使うと消費される。|무기를 줍고 상대의 장비를 살펴보세요. 무기는 한 번 쓰면 사라집니다.|Recoge armas y observa el equipo rival. Cada arma solo sirve para un ataque.
穿越迷霧|Outrun the fog|霧を抜ける|안개 탈출|Escapa de la niebla
虛線預告下一波霧區。趁霧靠近前，替自己留一條路。|Dashed outlines mark the next fog zone. Keep a route to safety.|破線は次に霧に包まれる場所。早めに逃げ道を確保しよう。|점선은 다음 안개 구역입니다. 미리 탈출 경로를 확보하세요.|Las líneas discontinuas marcan la próxima zona de niebla. Busca una ruta segura.
翻開迷霧中的卡片，與朋友爭奪最後一席。|Reveal the cards in the mist and battle your friends for survival.|霧の中の札をめくり、仲間と生き残りを競おう。|안개 속 카드를 뒤집으며 친구들과 생존을 겨루세요.|Revela las cartas entre la niebla y lucha por sobrevivir con tus amigos.
線上房間|Online room|オンラインルーム|온라인 방|Sala en línea
聊天紀錄|Chat history|チャット履歴|채팅 기록|Historial del chat
離開房間|Leave room|退室する|방 나가기|Salir de la sala
2–8 人 · 私人邀請|2–8 players · Invite only|2〜8人 · 招待制|2–8인 · 초대방|2–8 jugadores · Solo con invitación
冒險者|Adventurers|冒険者|모험가|Aventureros
玩家狀態|Player status|プレイヤーの状態|플레이어 상태|Jugadores
我的背包|My pack|自分の持ち物|내 가방|Mi mochila
查看玩家背包|Choose a player's pack|持ち物を見る相手を選択|플레이어 가방 선택|Elige la mochila de un jugador
定位棋子|Center on pawn|駒の位置へ|말 위치 보기|Centrar en la ficha
按住拖曳地圖，輕點格子行動|Drag to pan · Tap a square to act|ドラッグで盤面移動・マスをタップして行動|드래그로 지도 이동 · 칸을 눌러 행동|Arrastra para mover la vista y toca una casilla para actuar
開啟背包|Open pack|持ち物を開く|가방 열기|Abrir mochila
裝備|Equip|装備する|장착|Equipar
使用|Use|使う|사용|Usar
查看背包|View pack|持ち物を見る|가방 보기|Ver mochila
背包|Pack|持ち物|가방|Mochila
遊戲棋盤|Game board|ゲーム盤|게임판|Tablero
迷霧之地|The Mistlands|霧の大地|안개의 땅|Tierras de niebla
回合倒數|Turn timer|残り時間|턴 타이머|Tiempo de turno
揭曉剩餘卡牌|Reveal remaining cards|残りの札を公開|남은 카드 공개|Revelar las cartas restantes
冒險棋盤|Adventure board|冒険の盤面|모험 게임판|Tablero de aventura
未探索|Unexplored|未探索|미탐험|Sin explorar
可移動|Move here|移動可能|이동 가능|Mover aquí
可攻擊|Attackable|攻撃可能|공격 가능|Al alcance
你的行動|Your actions|あなたの行動|내 행동|Tus acciones
每回合擇一|One per turn|毎ターン1回|턴마다 하나|Una por turno
原地待機|Stay|待機|대기|Esperar
圖鑑|Guide|図鑑|도감|Guía
道具圖鑑|Field guide|アイテム図鑑|아이템 도감|Guía de objetos
淘汰掉落|Dropped gear|脱落時のドロップ|탈락 시 드롭|Botín al caer
加速縮圈|Faster fog|加速する霧|가속하는 안개|Niebla acelerada
移動模式下，點自己在棋盤上的頭像即可原地待機。|In move mode, select your portrait on the board to stay put and end your turn.|移動モードで盤上の自分の顔をタップすると、その場で待機してターンを終えます。|이동 모드에서 보드 위 자신의 초상화를 누르면 제자리에서 턴을 마칩니다.|En modo movimiento, toca tu retrato en el tablero para quedarte en tu casilla y terminar el turno.
所有人都能在角色狀態中看見武器與炸彈數量。|Everyone can see weapon and bomb counts on player cards.|各プレイヤーの武器と爆弾の所持数は全員に公開されます。|모든 플레이어가 캐릭터 상태에서 무기와 폭탄 수를 볼 수 있습니다.|Todos pueden ver la cantidad de armas y bombas en la ficha de cada jugador.
點藍格移動，點自己頭像待機。|Tap a blue tile to move or your board portrait to stay.|青いマスで移動、自分の顔で待機。|파란 칸을 누르면 이동하고 내 초상화를 누르면 대기합니다.|Toca una casilla azul para moverte o tu retrato para esperar.
受到傷害|Damage taken|被ダメージ|받은 피해|Daño recibido
護盾抵擋|Shield absorbed|シールドで防御|보호막으로 방어|Daño bloqueado
被淘汰時，隨機掉落最多九件武器與道具到周圍九宮格。走上去即可拾取整格物品。|Eliminated players drop up to nine random items in the surrounding 3×3 area. Step on a tile to take everything on it.|脱落すると周囲3×3マスに最大9個の装備をランダムに落とします。移動先の品はまとめて拾えます。|탈락하면 주변 3×3칸에 장비가 무작위로 최대 9개 떨어집니다. 칸 위로 이동하면 전부 줍습니다.|Al caer, dejas hasta nueve objetos al azar en el área de 3×3. Recoges todo lo que haya en la casilla que pisas.
第 11 輪開始縮圈，之後間隔依序為 4、3、2、1 輪。岩石不影響倒數。|Fog starts closing in on round 11. The interval drops from 4 to 3, 2 and finally 1 round. Rocks never delay it.|第11ラウンドから霧が迫り、間隔は4、3、2、1ラウンドと短くなります。岩があっても時間は延びません。|11라운드부터 안개가 4, 3, 2, 1라운드 간격으로 좁혀 옵니다. 바위가 있어도 시간은 늘어나지 않습니다.|La niebla avanza desde la ronda 11, a intervalos de 4, 3, 2 y finalmente 1 ronda. Las rocas no retrasan el avance.
無法通行。可跳過或用炸彈清除。|Blocks movement. Jump over it or clear it with a bomb.|通行不可。ジャンプで越えるか爆弾で壊せます。|이동을 막습니다. 점프로 넘거나 폭탄으로 없애세요.|Bloquea el paso. Salta por encima o usa una bomba.
{0} 掉落 {1} 件裝備。|{0} dropped gear ×{1}.|{0}が装備を{1}個落とした。|{0} 님이 장비 {1}개를 떨어뜨렸습니다.|{0} dejó equipo ×{1}.
輪到 {0}。|{0}'s turn.|{0}の番。|{0}의 차례.|Turno de {0}.
{0} 以 {1} 格生命贏得勝利。|{0} wins with {1} HP.|{0}がHP{1}で勝利。|{0} 님이 체력 {1}로 승리했습니다.|{0} gana con {1} de vida.
放大後可按住棋盤拖曳，點百分比回到全圖。|Drag a zoomed board to pan. Select the percentage to reset.|拡大中はドラッグで移動。倍率を押すと全体表示に戻ります。|확대 후 드래그로 이동하고 배율을 누르면 전체 지도로 돌아갑니다.|Arrastra el tablero ampliado para moverte. Pulsa el porcentaje para restablecer la vista.
結束回合|End turn|ターン終了|턴 종료|Terminar turno
方向鍵移動 · A 攻擊 · B 炸彈 · Esc 取消|Arrows: move · A: attack · B: bomb · Esc: cancel|矢印：移動 · A：攻撃 · B：爆弾 · Esc：解除|방향키: 이동 · A: 공격 · B: 폭탄 · Esc: 취소|Flechas para moverte · A para atacar · B para la bomba · Esc para cancelar
冒險紀錄|Adventure log|冒険記録|모험 기록|Diario de aventura
關閉|Close|閉じる|닫기|Cerrar
玩家暱稱|Nickname|ニックネーム|닉네임|Apodo
輸入暱稱|Enter a nickname|名前を入力|닉네임 입력|Escribe un apodo
地圖外形|Map shape|マップの形|지도 모양|Forma del mapa
依參賽人數|Match player count|人数に合わせる|참가 인원에 맞춤|Según los jugadores
長方形|Rectangle|長方形|직사각형|Rectángulo
五邊形|Pentagon|五角形|오각형|Pentágono
六邊形|Hexagon|六角形|육각형|Hexágono
七邊形|Heptagon|七角形|칠각형|Heptágono
立體探險|Cube expedition|キューブ探検|큐브 탐험|Expedición en cubo
可選格數|Available tiles|選べるマス|선택 가능 칸|Casillas disponibles
回到角色視角|Focus character|キャラに戻る|캐릭터로 돌아가기|Centrar en el personaje
拖曳方塊，或按下方六個面切換視角。字母或首字代表隊伍或玩家，藍點標示可移動的面，紅點標示可攻擊的面。按 ◎ 回到角色視角。移動與射程都能跨面。|Drag to rotate or select one of six faces. Initials identify teams or players. Blue dots show moves and red dots show targets. Press ◎ to refocus. Movement and attacks work across edges.|ドラッグまたは下のボタンで面を切り替えます。頭文字はチームかプレイヤー、青い点は移動先、赤い点は攻撃先です。◎でキャラに戻ります。面をまたいで移動・攻撃できます。|드래그하거나 아래 여섯 면을 눌러 회전하세요. 첫 글자는 팀 또는 플레이어, 파란 점은 이동, 빨간 점은 공격 가능한 면입니다. ◎로 돌아가세요. 다른 면으로 이동하거나 공격할 수 있습니다.|Arrastra para girar el cubo o elige una de las seis caras. Las iniciales identifican equipos o jugadores. Los puntos azules indican movimientos y los rojos, objetivos. Pulsa ◎ para volver a tu personaje. Puedes moverte y atacar de una cara a otra.
拖曳旋轉|Drag to rotate|ドラッグで回転|드래그하여 회전|Arrastra para girar
前|Front|前|앞|Frente
右|Right|右|오른쪽|Der.
後|Back|後|뒤|Atrás
左|Left|左|왼쪽|Izq.
頂|Top|上|위|Arriba
底|Bottom|下|아래|Abajo
八邊形|Octagon|八角形|팔각형|Octágono
依參賽人數自動調整大小|Size the board for the players|人数に応じて広さを自動調整|참가 인원에 따라 크기 자동 조정|Ajustar el tamaño al número de jugadores
棋盤寬度|Board width|盤面の幅|게임판 너비|Ancho del tablero
棋盤高度|Board height|盤面の高さ|게임판 높이|Alto del tablero
建立房間|Create room|部屋を作る|방 만들기|Crear sala
已有朋友的房間代碼？|Have a friend's room code?|部屋のコードをお持ちですか？|친구의 방 코드가 있나요?|¿Tienes un código de sala?
8 碼房間代碼|8-character room code|8桁のルームコード|8자리 방 코드|Código de 8 caracteres
加入房間|Join room|参加する|방 참가|Unirse
觀戰|Spectate|観戦する|관전|Observar
房間代碼|Room code|ルームコード|방 코드|Código de sala
邀請連結|Invite link|招待リンク|초대 링크|Enlace de invitación
複製邀請連結|Copy invite link|招待リンクをコピー|초대 링크 복사|Copiar enlace
電腦難度|Bot difficulty|CPUの強さ|봇 난이도|Dificultad
非常困難|Very hard|とても難しい|매우 어려움|Muy difícil
困難|Hard|難しい|어려움|Difícil
簡單|Easy|やさしい|쉬움|Fácil
一般|Normal|ふつう|보통|Normal
放大插畫|Enlarge artwork|イラストを拡大|일러스트 확대|Ampliar ilustración
戴面紗|Wear veil|ベールを着ける|베일 쓰기|Poner velo
摘面紗|Remove veil|ベールを外す|베일 벗기|Quitar velo
星砂舞姬|Star Dancer|星砂の舞姫|별모래 무희|Bailarina estelar
薔薇宮廷|Rose Court|薔薇の宮廷|장미 궁전|Corte de Rosas
黑曜瀑灣|Obsidian Bay|黒曜の入江|흑요 만|Bahía Obsidiana
花鏡溫室|Glass Garden|花鏡の温室|꽃의 온실|Jardín de Cristal
睡蓮水殿|Lily Palace|睡蓮の水殿|수련 궁전|Palacio del Lago
緋紅舞會主人|Crimson Hostess|緋色の舞踏会の主|진홍 무도회의 주인|Anfitriona del baile
砂海女王|Desert Queen|砂海の女王|사막의 여왕|Reina del desierto
花園調香師|Garden Perfumer|花園の調香師|정원의 조향사|Perfumista del jardín
月湖豎琴師|Moonlake Harpist|月湖のハープ奏者|달빛 호수의 하프 연주자|Arpista del lago
角色風格|Character style|タイプ|캐릭터 스타일|Estilo de personaje
全員|All|全員|전체|Todos
大姊姊系|Mature|お姉さん系|언니 스타일|Maduras
清純系|Sweet|清楚系|청순 스타일|Dulces
表情預覽|Expressions|表情を見る|표정 미리보기|Expresiones
平常|Idle|通常|기본|Normal
驚喜|Surprise|驚き|놀람|Sorpresa
受傷|Hurt|ダメージ|피해|Dolor
勝利|Victory|勝利|승리|Victoria
落敗|Defeat|敗北|패배|Derrota
薇拉|Vera|ヴェラ|베라|Vera
艾絲翠|Astra|アストラ|아스트라|Astra
花奈|Hana|ハナ|하나|Hana
雪音|Yukine|ユキネ|유키네|Yukine
克萊兒|Claire|クレア|클레어|Clara
凱爾|Kael|カエル|카엘|Kael
路西安|Lucien|リュシアン|루시안|Lucien
雷真|Raijin|ライジン|라이진|Raijin
星圖研究生|Graduate Astronomer|星図研究の大学院生|천문학 대학원생|Astrónoma de posgrado
鐘樓學院|Belfry Academy|鐘楼学院|종탑 학원|Academia del Reloj
赤帆艦長|Red Sail Captain|赤帆の艦長|붉은 돛의 함장|Capitán Escarlata
赤帆船塢|Red Sail Docks|赤帆の船着場|붉은 돛 부두|Astillero Escarlata
白夜醫師|Midnight Sun Physician|白夜の医師|백야의 의사|Médico del sol nocturno
白夜行館|Midnight Sun Lodge|白夜の館|백야 별장|Villa del Sol
雷鳴拳師|Thunder Champion|雷鳴の拳士|천둥 권투사|Campeón del trueno
雷鳴競技場|Thunder Arena|雷鳴の闘技場|천둥 경기장|Arena del Trueno
夏日競泳|Summer swim|夏の競泳水着|여름 수영복|Natación de verano
管家裝|Butler|執事服|집사복|Mayordomo
兔耳魔術師|Rabbit magician|うさ耳の奇術師|토끼 마술사|Mago de galera
居家服|At home|部屋着|홈웨어|Ropa cómoda
晚宴禮服|Gala|正装|파티복|De gala
星砂舞者|Star Dancer|星砂の踊り手|별모래 무용수|Bailarín estelar
傲嬌系|Tsundere|ツンデレ|츤데레|Tsundere
男角|Men|男性|남성|Hombres
首頁角色|Home cast|ホームの仲間|홈 캐릭터|Portadas
首頁名單|Home lineup|ホームの設定|홈 명단|Editar portadas
未在首頁名單|Add to lineup|ホームに追加|홈에 추가|Añadir a portadas
解鎖故事|New chapter|物語解放|새 이야기|Nuevo capítulo
角色故事|Stories|物語|인물 이야기|Historias
儲存造型|Save outfit|衣装を保存|의상 저장|Guardar atuendo
已儲存|Saved|保存済み|저장됨|Guardado
出戰中|Equipped|出撃中|출전 중|En uso
套用並出戰|Save & equip|保存して出撃|저장 후 출전|Guardar y equipar
清空重選|Clear selection|選択解除|선택 취소|Borrar selección
儲存名單|Save lineup|決定|명단 저장|Guardar selección
名單已滿，請先取消一位。|Eight selected. Deselect one to make room.|上限です。誰か一人を外してください。|가득 찼어요. 한 명을 먼저 해제하세요.|Ya hay ocho. Desmarca a alguien primero.
依點選順序輪播，最多八位。|Pick up to eight in slideshow order.|選んだ順に表示します。最大8人。|선택한 순서로 표시합니다. 최대 8명까지 가능해요.|Elige hasta ocho en el orden que prefieras.
請至少選一位。|Pick at least one character.|一人以上選んでください。|한 명 이상 선택하세요.|Elige al menos un personaje.
第十三聲鐘|The Thirteenth Chime|十三度目の鐘|열세 번째 종소리|La decimotercera campanada
交會人物|Other voices|交わる物語|이어진 인물|Otras voces
累計完成對局|Matches finished|完走した対局|완료한 경기|Partidas terminadas
下一章|Next chapter|次の章|다음 장|Siguiente
回到序章|First chapter|最初へ|첫 장으로|Volver al inicio
歸航|Homecoming|帰港|귀항|Regreso
終章|Finale|終章|종장|Epílogo
章節未解鎖|Chapter locked|未解放|잠긴 장|Capítulo bloqueado
造型衣櫥|Wardrobe|衣装室|옷장|Vestuario
選擇造型|Choose outfit|衣装を選ぶ|의상 선택|Elegir atuendo
選擇角色|Choose character|キャラを選ぶ|캐릭터 선택|Elegir personaje
輕旅裝|Light travel|旅の軽装|여행복|Viaje ligero
女僕裝|Maid|メイド服|메이드복|Doncella
兔女郎|Bunny|バニーガール|바니걸|Conejita
居家內衣|Loungewear|ルームウェア|홈웨어|Ropa de casa
蕾絲內衣|Lace lingerie|レースランジェリー|레이스 란제리|Lencería de encaje
造型全數解鎖|All outfits unlocked|全衣装を解放|모든 의상 해금|Todo desbloqueado
下一套造型|Next outfit|次の衣装|다음 의상|Próximo atuendo
新造型已解鎖|New outfit unlocked|新しい衣装を解放|새 의상 해금|Nuevo atuendo desbloqueado
菲|Faye|フェイ|페이|Faye
賽琳|Selene|セレーネ|셀레네|Selene
諾拉|Nora|ノラ|노라|Nora
凜|Rin|リン|린|Rin
林地遊俠|Forest Ranger|森の狩人|숲의 순찰자|Exploradora del bosque
月影魔女|Lunar Witch|月影の魔女|달그림자 마녀|Bruja lunar
飛艇商人|Airship Trader|飛空艇の商人|비행선 상인|Mercader aérea
夜櫻斥候|Night Scout|夜桜の斥候|밤벚꽃 정찰병|Exploradora nocturna
楓谷瀑布|Maple Falls|紅葉の滝|단풍 폭포|Cascada de Arce
月映星塔|Lunar Spire|月映の塔|달빛 첨탑|Torre Lunar
金帆商港|Golden Harbor|黄金の港|황금 항구|Puerto Dorado
櫻燈古城|Sakura Keep|桜灯の城|벚꽃 성|Castillo Sakura
冒險裝|Adventurer|冒険服|모험복|Exploración
夏日尊爵|Summer Prestige|夏のプレステージ|여름 프레스티지|Verano de lujo
解鎖進度|Unlock progress|解放状況|해금 진행도|Progreso
完成對局即可累積，勝負與平手都算。觀戰和中途離場不計。|Wins, losses and draws count. Watching or leaving early does not.|勝敗や引き分けにかかわらず、最後まで遊ぶと加算されます。観戦と途中退出は対象外です。|승패와 무승부에 관계없이 끝까지 플레이하면 집계됩니다. 관전과 중도 퇴장은 제외됩니다.|Se cuentan victorias, derrotas y empates. Observar o salir antes de tiempo no cuenta.
套用造型|Equip|着替える|착용|Equipar
已穿戴|Equipped|着用中|착용 중|En uso
依座位分配|Use seat defaults|席順に戻す|좌석순으로 초기화|Según asiento
再完成 {0} 場解鎖|Finish {0} more to unlock|あと{0}戦で解放|{0}판 더 완료하면 해금|Faltan {0} partidas
潮汐領航員|Tide Navigator|潮の航海士|조류 항해사|Navegante de las mareas
銀霜魔導士|Frost Mage|銀霜の魔導士|은빛 서리 마도사|Maga de la escarcha
赤砂尋寶家|Dune Seeker|赤砂の探宝家|붉은 사막 탐험가|Cazatesoros del desierto
飛空艇船長|Airship Captain|飛空艇の船長|비공정 선장|Capitana del cielo
澪|Mio|ミオ|미오|Mio
露娜|Luna|ルナ|루나|Luna
蕾雅|Rhea|レイア|레아|Rea
艾莉絲|Iris|アイリス|아이리스|Iris
為保留造型解鎖進度，訪客的瀏覽器或已登入帳號的伺服器會另存最多 48 個已完成對局的識別碼。|To preserve outfit progress, up to 48 completed match IDs are kept in the browser for guests or on the server for signed-in accounts.|衣装の解放状況を保つため、完了した対局のIDを最大48件までゲストはブラウザー、ログイン中はサーバーに保存します。|의상 해금 진행도를 유지하기 위해 완료한 경기 ID를 최대 48개까지 게스트는 브라우저에, 로그인 계정은 서버에 저장합니다.|Para conservar los atuendos, se guardan hasta 48 identificadores de partidas completadas en el navegador de los invitados o en el servidor de las cuentas registradas.
牌背風格|Card backs|カードの裏面|카드 뒷면|Dorsos
首頁插畫|Cover art|表紙イラスト|표지 그림|Portadas
暫停輪播|Pause slideshow|スライドを停止|슬라이드 정지|Pausar carrusel
播放輪播|Play slideshow|スライドを再生|슬라이드 재생|Reanudar carrusel
暮光群島|Twilight Isles|黄昏の島々|황혼의 섬|Islas del ocaso
極光雪境|Aurora Vale|オーロラの雪原|오로라 설원|Valle boreal
流金沙海|Sunset Dunes|夕映えの砂丘|황금 사막|Dunas doradas
雲上王城|Sky Citadel|雲上の王都|구름 위 왕성|Ciudad celeste
碧海星盤|North Star|碧海の星盤|별의 나침반|Estrella polar
櫻之鳥居|Sakura Gate|桜の鳥居|벚꽃 문|Portal de sakura
翡翠森林|Jade Forest|翡翠の森|비취 숲|Bosque de jade
銀月百合|Moon Lily|銀月のユリ|은빛 백합|Lirio lunar
像素橘貓|Pixel Cat|ドット猫|픽셀 고양이|Gato píxel
暮光羅盤|Dusk Compass|黄昏の羅針盤|황혼의 나침반|Brújula del ocaso
點選即套用，只會更改這台裝置的牌背。|Choose a design to use on this device only.|選んだ裏面はこの端末だけに適用されます。|선택한 뒷면은 이 기기에만 적용됩니다.|El diseño se aplica al instante solo en este dispositivo.
完成|Done|完了|완료|Listo
電腦策略|Bot strategy|CPUの戦略|봇 전략|Estrategia del bot
經典電腦|Classic|従来型CPU|기본 봇|Clásico
強化學習 RL|Trained RL agent|強化学習 RL|강화 학습 RL|Bot entrenado con RL
行動順序|Turn order|行動順|행동 순서|Orden de turnos
團隊對戰|Team battle|チーム戦|팀 대전|Por equipos
隊伍|Team|チーム|팀|Equipo
＋ 加入電腦|＋ Add bot|＋ CPUを追加|＋ 봇 추가|＋ Añadir bot
移除一位電腦|Remove a bot|CPUを1人削除|봇 한 명 제거|Quitar un bot
開始對局|Start game|対局開始|게임 시작|Iniciar partida
返回等待室|Return to lobby|待機室へ|대기실로|Volver a la sala
房內對話|Room conversation|ルーム内の会話|방 대화|Chat de la sala
和大家說點什麼…|Message the room…|メッセージを入力…|메시지 입력…|Mensaje para la sala…
聊天訊息|Chat message|チャットメッセージ|채팅 메시지|Mensaje
送出|Send|送信|전송|Enviar
遊戲模式|Game mode|ゲームモード|게임 모드|Modo de juego
單人冒險|Solo adventure|一人で冒険|혼자 모험|En solitario
你與電腦玩家|You and bots|あなたとCPU|나와 봇|Tú contra los bots
好友同樂|Pass and play|みんなで遊ぶ|함께 플레이|Juego compartido
2–8 人共用一台裝置|2–8 on one device|1台で2〜8人|한 기기로 2–8인|2–8 en un dispositivo
參賽人數|Participants|参加人数|참가 인원|Participantes
真人玩家|Human players|人間プレイヤー|사람 플레이어|Jugadores
加上電腦|Additional bots|追加するCPU|추가할 봇|Bots adicionales
每位玩家以 3 格生命與 1 瓶藥水空手出發，武器和炸彈須翻牌取得。|Start with 3 HP and a potion. Find weapons and bombs by flipping cards.|HP3と薬1個で出発。武器と爆弾は札をめくって入手しよう。|체력 3과 물약 1개로 시작합니다. 카드를 뒤집어 무기와 폭탄을 얻으세요.|Empiezas con 3 puntos de vida y una poción. Revela cartas para encontrar armas y bombas.
新對局會取代目前進度；遊戲會自動儲存在此瀏覽器。|A new game replaces your current local game. Progress is saved in this browser.|新しい対局は現在の進行状況を上書きします。このブラウザに自動保存されます。|새 게임은 기존 진행 상황을 대체합니다. 이 브라우저에 자동 저장됩니다.|Una nueva partida sustituirá la partida local actual. El progreso se guarda en este navegador.
返回|Back|戻る|뒤로|Volver
查看上次對局結果|View last game result|前回の対局結果を見る|지난 게임 결과 보기|Ver el último resultado
查看線上對局結果|View online game result|オンライン対局の結果を見る|온라인 게임 결과 보기|Ver el resultado en línea
開始冒險|Start adventure|冒険を始める|모험 시작|Iniciar aventura
分成兩至四隊。隊友免受友方武器和炸彈傷害，投彈者仍會受傷。最後仍有人存活的隊伍獲勝。|Form 2–4 teams. Allies are immune to friendly attacks and bombs. Your own bomb can still hurt you. The last team standing wins.|2〜4チームで対戦。味方の攻撃や爆弾は仲間に当たらず、投げた本人は爆風を受けます。最後まで生き残ったチームが勝利。|2–4개 팀으로 대전합니다. 아군 공격과 폭탄은 팀원에게 피해를 주지 않지만 투척자는 다칠 수 있습니다. 마지막까지 생존한 팀이 승리합니다.|Forma entre 2 y 4 equipos. Tus ataques y bombas no afectan a tus aliados, pero tu propia bomba puede herirte. Gana el último equipo en pie.
輪流行動|Taking turns|行動順|턴 진행|Turnos
玩家從不同的角落出發。每回合選擇移動、攻擊、使用道具或跳過；最後存活的玩家獲勝。|Start on different edges. Each turn, move, attack, use an item or pass. In a free-for-all the last survivor wins.|別々の端から出発。毎ターン移動・攻撃・道具・パスを選びます。個人戦は最後の生存者が勝利します。|서로 다른 가장자리에서 시작합니다. 매 턴 이동, 공격, 아이템 사용 또는 턴 종료를 선택하세요. 개인전은 마지막 생존자가 승리합니다.|Cada jugador empieza en un extremo distinto. En tu turno puedes moverte, atacar, usar un objeto o pasar. En el modo individual gana el último superviviente.
翻牌探索|Exploration|札の探索|카드 탐험|Exploración
每張蓋牌都有武器、補品、道具或石頭。點擊上下左右相鄰一格，翻牌並移入。翻到石頭時留在原地，仍消耗本回合。不可斜走，也不能走進其他玩家的格子。|Step onto an adjacent square to reveal a weapon, supply, item or rock. A rock ends your turn without moving. No diagonal moves or occupied destinations.|上下左右の隣の札に進み、武器・補給・道具・岩を公開します。岩ならその場でターン終了。斜め移動と他の人がいるマスへの移動はできません。|상하좌우 인접한 칸으로 가서 무기, 보급품, 도구 또는 바위를 공개하세요. 바위라면 제자리에서 턴이 끝납니다. 대각선이나 다른 플레이어가 있는 칸으로는 갈 수 없습니다.|Avanza a una casilla adyacente para revelar un arma, un suministro, un objeto o una roca. Si sale una roca, tu turno termina sin moverte. No puedes moverte en diagonal ni ocupar una casilla con otro jugador.
武器與射程|Weapons and range|武器と射程|무기와 사거리|Armas y alcance
每把武器命中一次即消耗，同款可累積。選錯目標不消耗武器或回合。所有武器都按上下左右的最短步數計算距離。射程內的任一對手都能打到，石頭與其他玩家不會擋住攻擊。|A hit spends one weapon. Duplicates stack. An invalid target costs nothing. Count range in horizontal and vertical steps; rocks and players do not block attacks.|命中すると武器を1個消費。同種は所持数に加算。無効な標的なら消費なし。距離は縦横の歩数で数え、岩や人は射線を遮りません。|명중하면 무기 하나를 소모합니다. 같은 무기는 누적되며 잘못 고른 표적에는 소모되지 않습니다. 사거리는 상하좌우 걸음 수로 계산하며 바위와 사람은 공격을 막지 않습니다.|Cada impacto consume un arma. Las armas iguales se acumulan. Elegir un objetivo no válido no cuesta nada. El alcance se mide en pasos horizontales y verticales. Ni las rocas ni los jugadores bloquean los ataques.
補給與爆破|Supplies and blasts|補給と爆破|보급과 폭파|Suministros y explosiones
藥水回復 2 血，醫療包補滿；生命果實直接增加 1 格血量（最多 8 格），護盾擋 2 點傷害。每顆炸彈只能投擲一次。可投至距離 3 格內，炸開目標及上下左右的石頭、翻開卡片，並造成 2 點傷害，自己也會受傷。偵察卷軸翻開自身 2 格內的卡片。|Potions restore 2 HP; kits heal fully. Fruit adds one maximum HP (up to 8); shields absorb 2 damage. Throw a single-use bomb up to 3 squares: the target and four neighbors reveal, rocks break and the blast deals 2 damage, including to you. A scout scroll reveals cards within 2 steps.|薬はHP2、救急箱は全回復。果実は最大HPを1増やし上限8、盾は2ダメージを防ぎます。爆弾は使い切りで射程3。中心と上下左右の岩を壊し、札を公開して2ダメージ。自分も巻き込まれます。偵察の巻物は2マス以内を公開します。|물약은 체력 2를, 구급상자는 전부 회복합니다. 열매는 최대 체력을 1 늘리며 상한은 8입니다. 방패는 피해 2를 막습니다. 일회용 폭탄은 3칸까지 던져 중심과 상하좌우의 바위를 깨고 카드를 공개하며 자신을 포함해 피해 2를 줍니다. 정찰 두루마리는 2칸 이내를 공개합니다.|Las pociones recuperan 2 puntos de vida y los botiquines te curan del todo. La fruta aumenta en 1 tu vida máxima hasta 8, y el escudo absorbe 2 de daño. Lanza una bomba de un solo uso a un máximo de 3 casillas. La explosión revela la casilla elegida y las cuatro contiguas, rompe rocas e inflige 2 de daño, incluso a quien la lanzó. El pergamino revela cartas en un radio de 2 pasos.
傳送與跳步|Teleport and leap|転移とジャンプ|순간이동과 도약|Teletransporte y salto
傳送可抵達 4 格內已翻開、無人無物的空地。跳步可往上下左右跳整整 2 格，中間的牌與石頭保持原狀。若落點是蓋牌，只翻開落點；翻到石頭會留在原地。兩種道具每次消耗一個與一回合。|Teleport to a revealed, empty square within 4 steps. Leap exactly 2 squares in a straight line over the middle card or rock. Reveal only the destination; landing on a hidden rock leaves you in place. Each use costs one item and one turn.|転移は4マス以内の公開済みの空き地へ。ジャンプは縦横にちょうど2マス、途中は飛び越えます。着地先だけ公開し、岩ならその場に留まります。各1個と1ターンを消費します。|순간이동은 4칸 이내의 공개된 빈칸으로 갑니다. 도약은 상하좌우 정확히 2칸을 뛰며 중간 카드는 건드리지 않습니다. 착지점만 공개하고 바위면 제자리에 남습니다. 둘 다 아이템 하나와 한 턴을 씁니다.|Teletranspórtate a una casilla vacía y descubierta a 4 pasos o menos. Salta 2 casillas en línea recta por encima de una carta o roca. Solo revelas el destino. Si hay una roca oculta al aterrizar, te quedas donde estabas. Cada uso consume un objeto y un turno.
霧區與回合時間|Fog and turn time|霧と制限時間|안개와 제한 시간|Niebla y tiempo de turno
最後的安全格會隨機落在可到達的地方。虛線預告下一波霧區。平面地圖縮到 2×2 後，每輪依序剩 2 格、1 格、0 格。立體地圖也會縮到最後 1 格，再變成全圖霧區。每輪開始時，霧區內的玩家直接失去 1 血。每回合有 5 秒準備與 30 秒行動，可提前出手，逾時自動換人。|The last safe tile is chosen at random on reachable ground. Dashes mark the next fog wave. After 2×2, the safe area shrinks to 2 tiles, then 1, then 0 on successive rounds. Cubes also shrink to one safe tile before the fog covers every face. Players in fog lose 1 HP at the start of each round. Each turn allows 5 seconds to prepare and 30 to act. Act early or pass on timeout.|最後の安全マスは到達できる場所からランダムに決まります。破線は次の霧の範囲です。平面では2×2の後、毎ラウンド2マス、1マス、0マスと縮小します。立体でも最後の1マスが消えると全域が霧に覆われます。各ラウンド開始時に霧の中でHPを1失います。各ターンは準備5秒と行動30秒。早めに行動でき、時間切れはパスです。|마지막 안전 칸은 도달 가능한 곳에서 무작위로 정해집니다. 점선은 다음 안개 구역입니다. 평면 맵은 2×2 이후 매 라운드 2칸, 1칸, 0칸으로 줄어듭니다. 입체 맵도 마지막 한 칸이 사라지면 모든 면이 안개에 덮입니다. 매 라운드 시작 시 안개 속 플레이어는 체력 1을 잃습니다. 각 턴은 준비 5초와 행동 30초이며 일찍 행동할 수 있고 시간 초과 시 턴이 넘어갑니다.|La última casilla segura se elige al azar entre las accesibles. Las líneas discontinuas marcan el próximo avance de la niebla. Tras llegar a 2×2, quedan 2 casillas seguras, luego 1 y luego 0 en rondas sucesivas. En el cubo también queda una última casilla antes de que la niebla cubra todas las caras. Al inicio de cada ronda, los jugadores en la niebla pierden 1 PV. Tienes 5 segundos de preparación y 30 para actuar. Puedes actuar antes. Si se agota el tiempo, pasas el turno.
空手時|Starting unarmed|素手のとき|맨손일 때|Empiezas sin armas
點背包裡的武器，再點射程內的對手攻擊。武器和炸彈用盡後仍可移動、待機或使用道具。最後的玩家同時出局才算平手。|Select a weapon in your pack, then an opponent in range. Without weapons or bombs you can still move, wait or use items. A draw occurs only if the last survivors fall together.|バッグで武器を選び、射程内の相手を押して攻撃します。武器や爆弾がなくても移動、待機、アイテムの使用ができます。最後の生存者が同時に倒れた場合のみ引き分けです。|가방에서 무기를 고른 뒤 사거리 안의 상대를 눌러 공격하세요. 무기와 폭탄이 없어도 이동, 대기, 아이템 사용이 가능합니다. 마지막 생존자들이 동시에 탈락할 때만 무승부입니다.|Elige un arma en la mochila y luego un rival a tu alcance. Sin armas ni bombas aún puedes moverte, esperar o usar objetos. Solo hay empate si los últimos supervivientes caen a la vez.
生命已滿|Full health|HP満タン|체력 최대|Vida completa
取消施法|Cancel|解除|취소|Cancelar
這題還要想？我都算完兩種解法了。|Still thinking? I’ve solved it twice already.|まだ考えてるの？もう二通り解けたよ。|아직도 고민해? 난 벌써 두 가지로 풀었는데.|¿Aún pensando? Ya lo resolví de dos maneras.
才、才沒有很開心。再來一個嘛！|I’m not that excited. One more, please!|べ、別に喜んでないし。もう一個！|기, 기쁜 거 아니거든. 하나만 더!|¡No me hace tanta ilusión! Otro, por favor.
偷襲學姊？這科你等著重修吧。|Ambushing your senior? See you in summer school.|先輩に不意打ち？再履修だね。|선배를 기습해? 재수강 각이네.|¿Emboscar a tu tutora? Nos vemos en septiembre.
猜我讓了你幾步？嘻，零步。|Guess how many free moves I gave you. Heh, zero.|何手譲ったと思う？ふふ、ゼロ。|몇 수 봐줬게? 히힛, 하나도 안 봐줬지.|¿Cuántas jugadas te regalé? Je, ninguna.
剛才是示範錯誤解法。再一局！|That was how NOT to do it. Rematch!|今のは悪い例だよ。もう一戦！|방금은 오답 시범이야. 한 판 더!|Era un ejemplo de cómo perder. ¡Otra partida!
給我半拍。整座城都能準時。|Give me half a beat and the whole city will be on time.|半拍あれば、街中の時計が合うよ。|반 박자만 줘. 도시의 시간을 맞출게.|Dame medio compás y toda la ciudad será puntual.
這個齒距，漂亮！|Perfect gears!|見事な歯車！|기어 간격이 예술이야!|¡Qué engranaje!
嘶，發條咬人。|Ow, the spring bites.|痛っ、ぜんまいに噛まれた。|아야, 태엽이 물었어.|Ay, el muelle muerde.
分秒不差。|Right on time.|時間ぴったり。|정확히 제시간에.|Justo a tiempo.
倒撥一格行不行？|Can I turn it back one tick?|一目盛り戻してもいい？|한 칸만 되돌릴까?|¿Puedo atrasarlo un segundo?
我守著燈，你放心出航。|I’ll tend the light. Sail easy.|灯りは任せて。行ってらっしゃい。|등불은 맡겨. 안심하고 떠나.|Yo cuido el faro. Navega sin miedo.
留一份給晚歸的人。|Save some for those coming home late.|遅く帰る人の分も残そう。|늦게 올 사람 몫도 남겨 두자.|Guarda algo para quien llegue tarde.
沒事，船還穩。|We’re still afloat.|大丈夫、船は無事。|괜찮아, 배는 멀쩡해.|Seguimos a flote.
都回來了。這才叫贏。|Everyone’s back. That’s a win.|皆戻った。それが勝利よ。|다 돌아왔네. 이게 승리지.|Volvieron todos. Eso es ganar.
先清點人數，再談輸贏。|Head count first. Scores later.|勝敗より、まず点呼。|인원부터 확인해. 승패는 나중에.|Primero contamos a la gente. Luego los puntos.
女角|Women|女性|여성|Mujeres
角色性別|Gender|性別|성별|Género
緹娜|Tina|ティナ|티나|Tina
瑪蓮|Marlene|マレーネ|마를렌|Marlene
紫苑|Shion|紫苑|시온|Shion
琥珀|Kohaku|琥珀|코하쿠|Kohaku
檔案魔導士|Archive mage|記録魔導士|기록 마도사|Maga del archivo
飛行信使|Air courier|空の配達人|하늘 우편배달부|Mensajera aérea
星墨書庫|Star Ink Archives|星墨書庫|별빛 서고|Archivo Estelar
布琳娜|Brinna|ブリンナ|브린나|Brinna
矮人鎖匠|Dwarf locksmith|ドワーフの鍵師|드워프 자물쇠공|Cerrajera enana
晶礦城|Crystal Hollow|水晶鉱都|수정 광산 도시|Ciudad de Cristal
鎖匠旅裝|Locksmith’s cape|鍵師の旅装|자물쇠공의 망토|Capa de cerrajera
地圖尋路|Pathfinder|地図を頼りに|지도 탐험|Cartógrafa
競泳連身泳裝|Racing suit|競泳水着|경기용 수영복|Bañador deportivo
晶礦工坊|Gem workshop|水晶工房|수정 공방|Taller de cristal
雪兔信差|Snow courier|雪うさぎの配達人|눈토끼 배달부|Correo de nieve
雲朵睡衣|Cloud pajamas|雲のパジャマ|구름 잠옷|Pijama de nubes
霜晶斗篷|Frost mantle|霜のマント|서리 망토|Manto de escarcha
砂海旅裝|Dune walker|砂海の旅装|사막 여행복|Viaje por las dunas
紅寶石晚宴|Ruby ball|ルビーの夜会|루비 무도회|Baile de rubíes
藤花浴衣|Wisteria yukata|藤の浴衣|등꽃 유카타|Yukata de glicinas
霧杉森|Mistpine Forest|霧杉の森|안개삼나무 숲|Bosque de la Bruma
紗奈|Sana|サナ|사나|Sana
鹿靈引路人|Hart spirit guide|鹿霊の道案内|사슴 정령 길잡이|Guía de los ciervos
伊里歐|Elio|エリオ|엘리오|Elio
翼族修帆師|Wingfolk sailmaker|翼人の帆職人|날개족 돛장이|Velero alado
璃珞|Lyra|リラ|리라|Lyra
潮汐譯者|Tide interpreter|潮の通訳|조수 통역사|Intérprete de mareas
札雷克|Zarek|ザレク|자레크|Zarek
龍裔鍛星師|Dragonkin starsmith|竜人の星鍛冶|용족 별 대장장이|Forjaestrellas dracónico
森鈴星軌|Forest chimes|森鈴の軌跡|숲의 별방울|Campanas del bosque
銀翼裁月|Silverwings|銀翼の月裁ち|은빛 날개|Alas de plata
潮音銀河|Tidal galaxy|潮騒の銀河|조수의 은하|Galaxia de mareas
爐火流星|Meteor forge|炉の流れ星|화로의 유성|Forja de meteoros
翠晶星幕|Emerald sky|翠晶の星空|비취 별하늘|Cielo esmeralda
三百年的手藝。要計時嗎？|Three centuries of practice. Want to time me?|三百年の腕前よ。時計、持った？|삼백 년 경력이야. 시간 재 볼래?|Tres siglos de práctica. ¿Me tomas el tiempo?
咔噠！比你快吧？|Click! Beat you again.|カチッ。ほら、わたしの勝ち！|딸깍! 또 내가 이겼지?|¡Clic! Te gané otra vez.
痛！可別刮到我的鑰匙。|Ow! Watch the key!|いたっ！鍵に傷がつくでしょ。|아야! 열쇠에 흠집 나잖아.|¡Ay! ¡Cuidado con la llave!
哼，說好輸的人請客喔。|Hah! Loser buys dinner, remember?|ふふん、負けた方のおごりね。|흥, 지는 쪽이 사기로 했지?|¡Ja! Quien pierde invita.
再來！剛才只是暖身。|Again! I was warming up.|もう一度！今のは準備運動よ。|다시! 방금은 몸풀기였어.|¡Otra! Solo estaba calentando.
皮皮|Pip|ピピ|피피|Pip
蒲公英大學|Dandelion University|たんぽぽ大学|민들레 대학교|Universidad Diente de León
游泳社製圖員|Swim club cartographer|水泳部の地図係|수영부 지도 담당|Cartógrafa del club de natación
見習探險服|Scout jacket|探検服|탐험복|Chaqueta de exploración
青蛙雨衣|Frog raincoat|カエルの雨具|개구리 우비|Impermeable de rana
泳隊訓練服|Swim team jacket|水泳部ジャージ|수영부 재킷|Chaqueta del equipo
烘焙圍裙|Baking apron|お菓子作りのエプロン|제빵 앞치마|Delantal de repostería
兔耳連帽衫|Bunny hoodie|うさ耳パーカー|토끼 후드티|Sudadera de conejo
雲朵睡衣|Cloud pajamas|雲のパジャマ|구름 잠옷|Pijama de nubes
觀星斗篷|Stargazer cape|星見のマント|별 관측 망토|Capa astral
沙漠探險服|Desert trek|砂漠の探検服|사막 탐험복|Expedición al desierto
星空洋裝|Starry dress|星空のワンピース|별빛 원피스|Vestido de estrellas
向日葵浴衣|Sunflower yukata|ひまわりの浴衣|해바라기 유카타|Yukata de girasoles
拉起圍巾|Raise scarf|マフラーを上げる|목도리 올리기|Subir la bufanda
放下圍巾|Lower scarf|マフラーを下げる|목도리 내리기|Bajar la bufanda
蕾絲禮服|Lace gown|レースドレス|레이스 드레스|Vestido de encaje
赤帆驛站|Red Sail Post|赤帆郵便局|붉은 돛 우체국|Correo de la Vela Roja
這題還要想？我都算完兩種解法了。|Still thinking? I found two solutions.|まだ考えてるの？もう二通り解けたわ。|아직 고민해? 난 벌써 두 가지나 풀었어.|¿Sigues pensando? Ya tengo dos soluciones.
才、才沒有很開心。再來一個嘛！|I-it's no big deal. One more!|べ、別に嬉しくないわ。もう一つ！|기, 기쁜 건 아니야. 하나 더!|N-no es para tanto. ¡Otra más!
偷襲學姊？這科你等著重修吧。|Ambushing me? You're retaking this class.|先輩に不意打ち？再履修ね。|선배를 기습해? 넌 재수강이야.|¿Me atacas por sorpresa? Vas a repetir curso.
猜我讓了你幾步？嘻，零步。|Guess your head start. Heh, zero.|何歩譲ったと思う？ふふ、ゼロよ。|몇 수 봐줬게? 후후, 하나도 안 봐줬지.|¿Cuánta ventaja te di? Je, ninguna.
剛才是示範錯誤解法。再一局！|That was how not to do it. Rematch!|今のは悪い見本よ。もう一戦！|방금은 오답 시범이야. 한 판 더!|Era un ejemplo de cómo fallar. ¡Otra!
給我半拍。整座城都能準時。|Half a beat and the whole city runs on time.|半拍あれば、街中の時計を合わせられるよ。|반 박자면 온 도시의 시계를 맞춰.|En medio compás pongo la ciudad en hora.
這個齒距，漂亮！|Perfect gear spacing!|見事な歯車のかみ合わせ！|이 톱니 간격, 완벽해!|¡Qué engranaje tan preciso!
嘶，發條咬人。|Ouch, that spring bites.|いたっ、ぜんまいに噛まれた。|앗, 태엽에 물렸어.|Ay, el resorte muerde.
分秒不差。|Right on the second.|一秒の狂いもないね。|한 치의 오차도 없어.|Ni un segundo de desfase.
倒撥一格行不行？|Can we turn it back one tick?|一目盛りだけ戻せる？|한 칸만 되돌리면 안 돼?|¿Retrocedemos un tic?
我守著燈，你放心出航。|I'll tend the light. Sail on.|灯は私が守る。安心して出航して。|등대는 내가 지킬게. 안심하고 떠나.|Yo cuido el faro. Zarpa sin miedo.
留一份給晚歸的人。|Save some for the late arrivals.|遅く帰る人の分も取っておこう。|늦게 오는 사람 몫도 남겨 두자.|Guarda algo para quien llegue tarde.
沒事，船還穩。|We're fine. The ship is steady.|大丈夫、船は安定してる。|괜찮아, 배는 안정적이야.|Todo bien. El barco sigue firme.
都回來了。這才叫贏。|Everyone's back. That's a win.|全員帰還。これが勝利よ。|다 돌아왔어. 이게 승리지.|Todos a salvo. Eso es ganar.
先清點人數，再談輸贏。|Count heads first. Scores can wait.|勝敗より先に、点呼よ。|승패보다 인원 확인이 먼저야.|Contemos a la tripulación antes de hablar del resultado.
這一頁，交給你。|This page is yours.|このページは、あなたに。|이 페이지는 네게 맡길게.|Esta página es tuya.
夾在書裡正合適。|A perfect bookmark.|しおりにぴったりね。|책갈피로 딱이야.|Perfecto para marcar la página.
啊，紙割到手了。|Ow, a paper cut.|あっ、紙で指を切った。|앗, 종이에 손을 베었어.|Ay, me corté con el papel.
把你的名字寫在這裡吧。|Write your name here.|ここに名前を書いて。|여기에 이름을 적어 줘.|Escribe aquí tu nombre.
這一頁，先折起來。|Let's mark this page for later.|このページ、折っておこう。|이 페이지는 접어 두자.|Doblemos esta página por ahora.
飛行郵班，今天也準時！|Air mail, on time as always!|航空便、今日も定刻どおり！|항공 우편, 오늘도 정시 도착!|¡Correo aéreo, puntual como siempre!
寄件人是誰呀？|Who's it from?|差出人は誰かな？|누가 보냈지?|¿Quién lo envía?
哎呀，亂流！|Whoa, turbulence!|わっ、乱気流！|앗, 난기류다!|¡Vaya, turbulencias!
最後一封也送到了！|Last letter delivered!|最後の一通も届けたよ！|마지막 편지도 배달 완료!|¡Última carta entregada!
抱歉，今天得迫降了。|Sorry, emergency landing today.|ごめん、今日は不時着だ。|미안, 오늘은 비상 착륙이야.|Perdón, toca aterrizar de emergencia.
才不是特地畫給你的。|I didn't draw it just for you.|別にあなたのために描いたわけじゃないよ。|딱히 널 위해 그린 건 아니야.|No lo dibujé solo para ti.
才、才沒有很高興啦！|I-I'm not that excited!|べ、別にはしゃいでないよ！|벼, 별로 신난 거 아니야!|¡N-no me hace tanta ilusión!
不用扶我……等我一下就好。|I'm fine… just give me a moment.|手は貸さなくていいよ…少し待って。|안 부축해도 돼… 잠깐만 기다려.|No me ayudes… solo dame un momento.
哼，這點程度當然難不倒我！|Hmph, that was easy!|ふん、これくらい朝飯前！|흥, 이 정도는 식은 죽 먹기야!|¡Bah, esto era facilísimo!
再比一次，這次不算！|Rematch! That didn't count!|もう一回！今のはなし！|다시 해! 이번 건 무효야!|¡Otra vez! ¡Esta no cuenta!
月下薄紗|Moonlit Veils|月下の薄絹|달빛 비단|Velos de luna
港灣夜宴|Harbor Soirée|港の夜会|항구의 야회|Gala del puerto
雪境遠征|Frost Expedition|雪原遠征|설원 원정|Expedición polar
港邊喫茶|Harbor Café|港の喫茶店|항구 카페|Café del puerto
星辰守衛|Star Guard|星の守護者|별의 수호자|Guardia astral
潮聲微光|Tidal Gleam|潮騒の光|물결의 빛|Brillo de marea
霜華落肩|Falling Frost|肩に舞う霜|어깨 위의 서리|Escarcha al vuelo
焰砂流金|Amber Dunes|琥珀の砂丘|호박빛 사구|Dunas de ámbar
晴空儀仗|Sky Parade|空の祝祭|창공의 행진|Desfile celeste
楓影回眸|Maple Glance|紅葉のまなざし|단풍빛 눈길|Mirada de otoño
弦月幻舞|Crescent Dance|三日月の舞|초승달의 춤|Danza creciente
蜜金商路|Honeygold|蜂蜜色の航路|꿀빛 항로|Ruta de miel
夜櫻流影|Midnight Sakura|夜桜の影|밤벚꽃 그림자|Cerezo nocturno
紅薔薇之吻|Rose Kiss|薔薇の口づけ|장미의 입맞춤|Beso de rosa
日輪金環|Solar Halo|太陽の輪|태양의 고리|Halo solar
花露初綻|Petal Dew|花の雫|꽃잎 이슬|Rocío floral
月湖琴音|Moonlake Melody|月湖の調べ|달빛 호수의 선율|Melodía del lago
星圖圓舞曲|Astral Waltz|星図のワルツ|별자리 왈츠|Vals astral
赤帆夜航|Crimson Passage|紅帆の夜航|붉은 돛의 항해|Travesía carmesí
白夜銀潮|Silver Tide|白夜の銀波|백야의 파도|Marea de plata
雷光紫電|Violet Thunder|紫電の閃き|보랏빛 천둥|Trueno violeta
琥珀時光|Amber Hour|琥珀の時間|호박빛 시간|Hora de ámbar
遠洋燈火|Beacon at Sea|沖の灯火|먼바다의 등불|Faro de ultramar
翡翠星簾|Jade Stars|翡翠の星簾|비취빛 별|Estrellas de jade
驕陽迴旋|Solar Pirouette|陽光の旋舞|햇살의 회전무|Giro solar
星海航圖|Star Atlas|星海の海図|별바다 지도|Atlas estelar
緋紅海盜|Rose Corsair|紅の海賊|진홍의 해적|Corsaria escarlata
潮汐金冠|Tidal Crown|潮の王冠|밀물의 왕관|Corona de mareas
午夜提督|Midnight Admiral|真夜中の提督|한밤의 제독|Almirante nocturna
蝕月星紗|Lunar Eclipse|月蝕の星衣|월식의 별빛|Eclipse lunar
星夜晚宴|Starlit gala|星夜の晩餐|별밤 만찬|Gala estelar
夏祭浴衣|Festival yukata|夏祭りの浴衣|여름 축제 유카타|Yukata de verano
黃銅巡禮|Brass parade|真鍮の行進|황동 행진|Desfile de latón
海風船長|Sea breeze captain|潮風の船長|바닷바람 선장|Capitana de la brisa
百合行旅|Lily traveler|百合の旅装|백합 여행자|Viajera del lirio
白帆儀仗|White sail guard|白帆の儀仗兵|흰 돛 의장대|Guardia de vela blanca
鐘錶修復師|Watch restorer|時計修復師|시계 복원가|Restauradora de relojes
燈塔守望長|Head lighthouse keeper|灯台長|등대지기장|Jefa del faro
約有 2% 的蓋牌是陷阱。踩中損失 1 血，護盾可以抵擋。偵察可提前發現陷阱。|About 2% of hidden cards are traps. Stepping on one costs 1 HP unless shielded. Scan to reveal them.|伏せ札の約2%が罠です。踏むとHPが1減ります。盾で防げ、偵察で見つけられます。|숨은 카드의 약 2%가 함정입니다. 밟으면 체력 1을 잃습니다. 방패로 막거나 정찰로 발견할 수 있습니다.|Un 2% de las cartas ocultas son trampas. Pierdes 1 de vida al pisarlas sin escudo. Explora para detectarlas.
取消施法，改走一步|Cancel and walk|解除して歩く|취소하고 걷기|Cancelar y caminar
取消選取|Cancel selection|選択を解除|선택 취소|Cancelar selección
武器圖鑑|Weapon guide|武器図鑑|무기 도감|Guía de armas
補給與奇遇|Supplies and encounters|補給と遭遇|보급과 조우|Objetos y encuentros
懂了，出發！|Got it!|了解、出発！|알겠어요!|¡Entendido!
查看剩餘卡牌|Inspect remaining cards|残りの札を見る|남은 카드 보기|Ver cartas restantes
再來一局|Play again|もう一戦|다시 하기|Jugar otra vez
製作者：陳昱翰|Created by 陳昱翰|制作者：陳昱翰|제작: 陳昱翰|Creado por 陳昱翰
版本|Version|バージョン|버전|Versión
鐵劍|Iron sword|鉄の剣|철검|Espada de hierro
獵人長弓|Hunter's bow|狩人の長弓|사냥꾼의 장궁|Arco de caza
長矛|Spear|長槍|장창|Lanza
戰斧|Battle axe|戦斧|전투 도끼|Hacha de guerra
手弩|Hand crossbow|手弩|손쇠뇌|Ballesta de mano
星辰法杖|Star staff|星の杖|별의 지팡이|Báculo estelar
十字飛鏢|Throwing star|手裏剣|표창|Estrella arrojadiza
迴旋刃|Returning blade|回転刃|회전 칼날|Hoja de retorno
破甲錘|Armor breaker|鎧砕き|갑옷 분쇄 망치|Martillo perforante
火焰短杖|Fire wand|炎の短杖|화염 단봉|Vara de fuego
攻城重弩|Siege crossbow|攻城弩|공성 쇠뇌|Ballesta de asedio
哨兵長弓|Sentry bow|番兵の長弓|파수꾼의 장궁|Arco de guardia
傳送|Teleport|転移|순간이동|Teletransporte
跳步|Leap|ジャンプ|도약|Salto
石頭|Rock|岩|바위|Roca
空地|Empty square|空き地|빈칸|Casilla vacía
生命藥水|Healing potion|回復薬|회복 물약|Poción curativa
醫療包|Medkit|救急箱|구급상자|Botiquín
生命果實|Life fruit|命の果実|생명의 열매|Fruta vital
炸彈|Bomb|爆弾|폭탄|Bomba
護盾|Shield|盾|방패|Escudo
偵察卷軸|Scout scroll|偵察の巻物|정찰 두루마리|Pergamino
尖刺陷阱|Spike trap|棘の罠|가시 함정|Trampa de púas
傳送到 4 格內已翻開、無人無物的空地|Warp to a revealed empty square within 4 steps|4マス以内の公開済みの空き地へ転移|4칸 이내의 공개된 빈칸으로 이동|Ve a una casilla vacía ya revelada a 4 pasos o menos
向上下左右跳兩格，可越過石頭，只翻落點|Jump 2 squares in a straight line, over rocks; reveal only the destination|縦横に2マス跳び、岩を越えて着地先だけ公開|상하좌우 2칸 도약, 바위를 넘고 착지점만 공개|Salta 2 casillas en línea recta sobre las rocas. Solo revelas el destino
回復 2 格生命|Restore 2 HP|HPを2回復|체력 2 회복|Recupera 2 de vida
回復全部生命|Restore all HP|HPを全回復|체력 전체 회복|Recupera toda la vida
生命上限 +1，並回復 1 血|Gain 1 max HP and heal 1 HP|最大HP＋1、HPを1回復|최대 체력 +1, 체력 1 회복|Aumenta en 1 tu vida máxima y recupera 1 de vida
每顆投一次，射程 3 格，十字範圍傷害 2|Single use · Range 3 · Cross-shaped blast for 2 damage|使い切り・射程3・十字に2ダメージ|일회용 · 사거리 3 · 십자 범위 피해 2|Un uso · Alcance 3 · Explosión en cruz de 2 de daño
立即獲得 2 點護甲|Gain 2 armor immediately|防御を即座に2獲得|즉시 방어력 2 획득|Obtén 2 de armadura al instante
翻開周圍 2 格卡片|Reveal cards within 2 steps|2マス以内の札を公開|2칸 이내 카드 공개|Revela las cartas a 2 pasos o menos
踩中損失 1 血|Lose 1 HP when stepped on|踏むとHPを1失う|밟으면 체력 1 감소|Pierdes 1 de vida al pisarla
弓箭|Bow|弓|활|Arco
劍|Sword|剣|검|Espada
藥水|Potion|薬|물약|Poción
醫療|Heal|治療|치료|Curar
偵察|Scout|偵察|정찰|Explorar
苔原旅人|Tundra Traveler|ツンドラの旅人|툰드라 여행자|Viajero de la tundra
落日遊俠|Sunset Rogue|夕日の遊侠|노을의 방랑자|Pícaro del ocaso
暮色術士|Dusk Mage|黄昏の術師|황혼의 마법사|Mago crepuscular
晴空獵手|Sky Hunter|青空の狩人|하늘 사냥꾼|Cazador celeste
赤岩衛士|Redrock Guardian|赤岩の衛士|붉은바위 수호자|Guardián de la roca roja
銀霜先知|Frost Oracle|銀霜の予言者|서리 예언자|Oráculo de escarcha
琥珀行商|Amber Merchant|琥珀の行商人|호박빛 상인|Mercader de ámbar
夜影斥候|Night Scout|夜影の斥候|밤그림자 정찰병|Explorador nocturno
房主|Host|部屋主|방장|Anfitrión
電腦|CPU|CPU|봇|Bot
旅人|Traveler|旅人|여행자|Viajero
你|You|あなた|나|Tú
（你）| (you)|（あなた）| (나)| (tú)
隊伍 {0}|Team {0}|チーム{0}|{0}팀|Equipo {0}
空手|Unarmed|素手|맨손|Sin armas
翻牌拾取武器後才能攻擊|Find a weapon to attack|武器を拾うと攻撃できます|무기를 주워야 공격할 수 있습니다|Busca un arma para atacar
傷害|Damage|ダメージ|피해|Daño
射程 {0} 格|Range {0}|射程{0}マス|사거리 {0}칸|Alcance {0}
穿甲|Armor piercing|防御貫通|방어 관통|Perfora armadura
每把用一次|Single use|使い切り|일회용|Un uso
切換武器|Switch weapon|武器を切り替え|무기 변경|Cambiar arma
全部武器|All weapons|全武器|전체 무기|Todas las armas
跟隨回合|Follow current turn|手番に合わせる|현재 턴 따라가기|Seguir el turno
{0}的背包|{0}’s pack|{0}の持ち物|{0}의 가방|Mochila de {0}
{0} 件|{0} items|{0}個|{0}개|{0} objetos
裝備中|Equipped|装備中|장착 중|En uso
背包是空的，翻開卡牌尋找裝備。|Your pack is empty. Explore to find gear.|持ち物は空です。札をめくって装備を探そう。|가방이 비었어요. 카드를 뒤집어 장비를 찾으세요.|Mochila vacía. Explora para conseguir equipo.
目前生命|Current HP|現在のHP|현재 체력|Vida actual
目前護甲|Current armor|現在の防御|현재 방어력|Armadura actual
背包現有 {0} 件|Now in pack: {0}|所持数：{0}|현재 보유: {0}개|En la mochila hay {0}
已裝備|Equipped|装備済み|장착 완료|En uso
立即生效|Applied now|即時発動|즉시 적용|Aplicado
收入背包|Added to pack|持ち物に追加|가방에 추가|En la mochila
準備 {0} 秒|Ready: {0}s|準備 {0}秒|준비 {0}초|Prep. {0} s
行動 {0} 秒|Act: {0}s|行動 {0}秒|행동 {0}초|Turno {0} s
顯示對局原貌|Show original board|対局時の盤面に戻す|원래 게임판 보기|Ver tablero original
{0} 位真人|{0} human|人間 {0}人|사람 {0}명|{0} personas
{0} 位電腦|{0} CPU|CPU {0}人|봇 {0}명|{0} bots
你 vs.|You vs.|あなた vs.|나 vs.|Tú contra
同機對局|Local match|同じ端末で対局|로컬 대전|Partida local
{0} 人|{0} players|{0}人|{0}명|{0} jugadores
觀戰中|Spectating|観戦中|관전 중|Observando
行動中|Active|行動中|행동 중|En turno
已淘汰|Eliminated|脱落|탈락|Fuera
第 {0} 回合|Round {0}|ラウンド{0}|라운드 {0}|Ronda {0}
第 {0} 輪縮圈|Fog closes on round {0}|第{0}ラウンドに縮小|{0}라운드에 축소|La niebla avanza en la ronda {0}
尚有 {0} 輪|{0} rounds left|あと{0}ラウンド|{0}라운드 남음|Quedan {0} rondas
虛線格將進入霧區|Dashed squares will fill with fog|破線のマスが霧に入ります|점선 칸에 안개가 들어옵니다|La niebla cubrirá las casillas marcadas
最終安全區|Final safe zone|最終安全地帯|최종 안전 구역|Zona segura final
所有人每輪扣 1 血|Everyone loses 1 HP per round|毎ラウンド全員のHPが1減少|매 라운드 모두 체력 1 감소|Todos pierden 1 PV por ronda
{0}，剩餘 {1}，{2}|{0}, {1} left. {2}|{0}、残り{1}。{2}|{0}, 남은 수량 {1}. {2}|{0}, quedan {1}. {2}
傷害 {0} / 射程 {1} 格|Damage {0} / Range {1}|ダメージ{0} / 射程{1}マス|피해 {0} / 사거리 {1}칸|Daño {0} / Alcance {1}
未探索卡片|Unexplored card|未探索の札|미탐험 카드|Carta oculta
射程內|Within range|射程内|사거리 안|Al alcance
{0} 格生命|{0} HP|HP {0}|체력 {0}|{0} de vida
已探索|Explored|探索済み|탐험 완료|Exploradas
玩家|Player|プレイヤー|플레이어|Jugador
冒險已告一段落|Adventure complete|冒険終了|모험 종료|Aventura completada
輪到你了，做出你的選擇。|Your turn. Choose an action.|あなたの番です。行動を選んでください。|내 차례입니다. 행동을 선택하세요.|Tu turno. Elige una acción.
正在思考下一步…|Choosing a move…|次の行動を考えています…|다음 행동을 고르는 중…|Pensando…
移動|Move|移動|이동|Mover
攻擊|Attack|攻撃|공격|Atacar
選擇橘色目標。|Select an orange target.|オレンジの標的を選択。|주황색 표적을 선택하세요.|Selecciona un objetivo naranja.
點擊 3 格內的位置投擲。十字爆炸也會傷到自己！|Choose a square within 3 steps. The blast can hurt you!|3マス以内を指定。自分も爆風を受けます！|3칸 이내의 칸을 선택하세요. 폭발로 자신도 다칠 수 있어요!|Elige una casilla a 3 pasos o menos. ¡La explosión puede herirte!
點擊藍色相鄰格，翻開卡片並移動。|Choose an adjacent blue square to reveal it and move.|隣の青いマスを選んで札をめくり、移動します。|인접한 파란 칸을 눌러 카드를 뒤집고 이동하세요.|Toca una casilla azul adyacente para revelar la carta y moverte.
剩餘|Remaining|残り|남음|Quedan
對局結束。點擊「新對局」，展開下一場冒險。|Game over. Choose New game to start another adventure.|対局終了。「新しい対局」で次の冒険へ。|게임 종료. 새 게임을 눌러 다음 모험을 시작하세요.|Partida terminada. Elige Nueva partida para volver a jugar.
{0} 正在行動，稍等一下。|{0} is taking a turn.|{0}が行動中です。|{0}의 차례입니다.|Es el turno de {0}.
{0} 正在行動。|{0} is taking a turn.|{0}が行動中です。|{0}의 차례입니다.|Es el turno de {0}.
你已被淘汰。正在觀看 {0} 的行動。|Eliminated. Watching {0}.|脱落しました。{0}の行動を観戦中。|탈락했습니다. {0}의 행동을 관전합니다.|Estás fuera. Observando a {0}.
點選藍色落點使用{0}。|Select a blue destination to use {0}.|青い着地点を選んで{0}を使用。|파란 착지점을 눌러 {0} 사용.|Elige una casilla azul para usar {0}.
目前沒有合法落點，請切換行動。|No valid destination. Choose another action.|移動先がありません。別の行動を選んでください。|이동할 곳이 없습니다. 다른 행동을 선택하세요.|Sin destinos disponibles. Elige otra acción.
炸彈已準備好。選擇投擲中心，注意十字形爆炸範圍。|Bomb ready. Choose the center of the cross-shaped blast.|爆弾を準備。十字の爆風の中心を選んでください。|폭탄 준비 완료. 십자 폭발의 중심을 선택하세요.|Bomba lista. Elige el centro de la explosión en cruz.
對手在射程內！點擊橘色格子發動攻擊。|Enemy in range! Select an orange square to attack.|敵が射程内！オレンジのマスを選んで攻撃。|적이 사거리 안에 있습니다! 주황색 칸을 눌러 공격하세요.|¡Rival al alcance! Toca una casilla naranja para atacar.
目前沒有可攻擊的對手。先探索，或切換射程更遠的武器。|No enemy in range. Explore or equip a longer-range weapon.|射程内に敵がいません。探索するか射程の長い武器に変更しましょう。|공격할 적이 없습니다. 탐험하거나 더 긴 사거리의 무기로 바꾸세요.|Sin rivales al alcance. Explora o equipa un arma de mayor alcance.
輪到玩家 {0}。|Player {0}'s turn.|プレイヤー{0}の番。|플레이어 {0}의 차례.|Turno del jugador {0}.
點擊相鄰的藍色格子，翻牌並移動。|Choose an adjacent blue square to reveal it and move.|隣の青いマスを選んで札をめくり、移動します。|인접한 파란 칸을 눌러 카드를 뒤집고 이동하세요.|Toca una casilla azul adyacente para revelar la carta y moverte.
{0}，最後的贏家。|{0} wins!|{0}の勝利！|{0} 승리!|¡Gana {0}!
本局平手。|Draw.|引き分け。|무승부.|Empate.
探索 {0} 張卡片，歷經 {1} 回合。|{0} cards explored in {1} rounds.|{1}ラウンドで{0}枚を探索。|{1}라운드 동안 카드 {0}장을 탐험했습니다.|{0} cartas exploradas en {1} rondas.
玩家 {0} 以 {1} 格生命贏得勝利。|Player {0} wins with {1} HP.|プレイヤー{0}がHP{1}で勝利。|플레이어 {0}이 체력 {1}로 승리했습니다.|El jugador {0} gana con {1} de vida.
查看結算|View result|結果を見る|결과 보기|Ver resultado
請點選射程內的對手。|Select an enemy in range.|射程内の敵を選んでください。|사거리 안의 적을 선택하세요.|Elige un rival a tu alcance.
新的冒險開始了。祝你好運！|Adventure begins. Good luck!|冒険開始。幸運を！|모험 시작. 행운을 빌어요!|Empieza la aventura. ¡Buena suerte!
{0} 位冒險者已抵達。翻開第一張卡吧！|{0} adventurers have arrived. Reveal the first card!|冒険者{0}人が到着。最初の札をめくろう！|모험가 {0}명이 도착했습니다. 첫 카드를 뒤집으세요!|Han llegado {0} aventureros. ¡Revela la primera carta!
{0} 的護盾吸收 {1} 點傷害。|{0}'s shield absorbed {1} damage.|{0}の盾が{1}ダメージを吸収。|{0}의 방패가 피해 {1}을 흡수했습니다.|El escudo de {0} absorbió {1} de daño.
{0} 已被淘汰。|{0} was eliminated.|{0}が脱落。|{0} 탈락.|{0} ha caído.
{0} 找到了{1}！|{0} found {1}!|{0}が{1}を発見！|{0}: {1} 발견!|¡{0} encontró {1}!
{0} 吃下生命果實，生命 {1}。|{0} ate a life fruit. HP: {1}.|{0}が命の果実を食べた。HP {1}。|{0}이 생명의 열매를 먹었습니다. 체력 {1}.|{0} comió una fruta vital. Ahora tiene {1} de vida.
{0} 獲得護盾，目前護甲 {1}。|{0} gained a shield. Armor: {1}.|{0}が盾を獲得。現在の防御は{1}。|{0}이 방패를 얻었습니다. 현재 방어력 {1}.|{0} obtuvo un escudo. Ahora tiene {1} de armadura.
{0} 踩中陷阱，受到 1 點傷害。|{0} stepped on a trap and lost 1 HP.|{0}が罠を踏み1ダメージ。|{0}이 함정을 밟아 피해 1을 받았습니다.|{0} cayó en una trampa y perdió 1 de vida.
{0} 拾取了{1}。|{0} picked up {1}.|{0}が{1}を拾った。|{0}: {1} 획득.|{0} recogió {1}.
全圖進入霧區！每輪所有玩家失去 1 血。|Fog covers the board! Everyone loses 1 HP per round.|全域が霧に覆われた！毎ラウンド全員のHPが1減ります。|맵 전체가 안개에 덮였습니다! 매 라운드 모두 체력 1을 잃습니다.|¡La niebla cubre todo el tablero! Todos pierden 1 PV por ronda.
安全區縮小了！|The safe zone has shrunk!|安全地帯が縮小！|안전 구역이 줄었습니다!|¡La zona segura se ha reducido!
{0} 在霧區失去 1 血。|{0} lost 1 HP in the fog.|{0}が霧でHPを1失った。|{0}이 안개 속에서 체력 1을 잃었습니다.|{0} perdió 1 de vida en la niebla.
{0} 在霧區被淘汰。|{0} was lost in the fog.|{0}が霧の中で脱落。|{0}이 안개 속에서 탈락했습니다.|{0} se perdió en la niebla.
{0} 獲勝！|{0} wins!|{0}の勝利！|{0} 승리!|¡Gana {0}!
霧區吞沒最後的玩家，本局平手。|The fog took the last survivors. Draw.|最後の生存者が霧にのまれ、引き分け。|마지막 생존자가 안개에 휩쓸려 무승부입니다.|La niebla se llevó a los últimos supervivientes. Empate.
最後的爆炸讓所有人同歸於盡。|No one survived the final blast.|最後の爆発で全員が脱落。|마지막 폭발로 전원이 탈락했습니다.|Nadie sobrevivió a la última explosión.
對局已結束，開始新的冒險吧。|Game over. Start a new adventure.|対局は終了しました。新しい冒険を始めましょう。|게임이 끝났습니다. 새 모험을 시작하세요.|Partida terminada. Inicia una nueva aventura.
還沒有這把武器。|You don't have that weapon.|その武器を持っていません。|그 무기를 보유하지 않았습니다.|No tienes esa arma.
已裝備{0}|Equipped: {0}|{0}を装備|장착: {0}|Has equipado {0}
背包裡沒有這個道具。|That item isn't in your pack.|その道具は持っていません。|가방에 그 아이템이 없습니다.|No tienes ese objeto en la mochila.
背包裡沒有{0}。|You don't have {0}.|{0}を持っていません。|{0}: 보유하지 않았습니다.|No tienes {0}.
每次只能移動到上下左右相鄰的一格。|Move one square horizontally or vertically.|上下左右の隣の1マスに移動してください。|상하좌우 인접한 한 칸으로만 이동하세요.|Avanza una casilla en horizontal o vertical.
落點已有玩家。|That square is occupied.|移動先には人がいます。|다른 플레이어가 있는 칸입니다.|Esa casilla está ocupada.
石頭上無法落腳。|You can't stand on a rock.|岩の上には立てません。|바위 위에는 설 수 없습니다.|No puedes pisar una roca.
{0} 使用{1}，選擇 {2}。|{0} used {1} at {2}.|{0}が{2}で{1}を使用。|{0}: {2}에서 {1} 사용.|{0} usó {1} en {2}.
翻到了石頭！留在原地，本回合結束。|A rock! Stay put and end your turn.|岩だ！その場でターン終了。|바위 발견! 제자리에서 턴 종료.|¡Una roca! Termina tu turno sin moverte.
{0} 翻到石頭，去路被擋住了。|{0} uncovered a blocking rock.|{0}の行く手を岩がふさいだ。|바위가 {0}의 길을 막았습니다.|{0} descubrió una roca que bloquea el paso.
跳了兩格。|Jumped two squares.|2マス跳んだ。|두 칸 도약했습니다.|Has saltado dos casillas.
已傳送到空地。|Teleported to empty ground.|空き地に転移。|빈칸으로 순간이동했습니다.|Te has teletransportado a una casilla vacía.
翻開了一張卡片。|Revealed a card.|札を1枚公開。|카드 한 장을 공개했습니다.|Has revelado una carta.
前進一格。|Moved one square.|1マス前進。|한 칸 이동했습니다.|Has avanzado una casilla.
發現{0}！|Found {0}!|{0}を発見！|{0} 발견!|¡Encontraste {0}!
{0} 移動至 {1}。|{0} moved to {1}.|{0}が{1}へ移動。|{0}: {1}로 이동.|{0} se movió a {1}.
目前空手，先翻牌拾取武器。|Unarmed. Find a weapon first.|素手です。まず武器を拾いましょう。|맨손입니다. 먼저 무기를 주우세요.|Busca un arma antes de atacar.
請選擇射程內的存活對手。|Choose a living enemy in range.|射程内の生存している敵を選んでください。|사거리 안의 생존한 적을 선택하세요.|Elige un rival con vida a tu alcance.
{0}命中！造成 {1} 點傷害。|{0} hit for {1} damage!|{0}が命中！{1}ダメージ。|{0} 명중! 피해 {1}.|¡{0} infligió {1} de daño!
{0} 以{1}攻擊{2}，造成 {3} 點傷害。|{0} hit {2} with {1} for {3} damage.|{0}が{1}で{2}を攻撃。{3}ダメージ。|{0}: {1}로 {2} 공격, 피해 {3}.|{0} atacó a {2} con {1} e infligió {3} de daño.
已消耗一把{0}。|Used one {0}.|{0}を1個消費。|{0} 하나 소모.|Has usado {0}.
目前生命已滿，不需要補血。|HP is already full.|HPはすでに満タンです。|체력이 이미 가득 찼습니다.|Ya tienes la vida al máximo.
回復了 {0} 格生命。|Recovered {0} HP.|HPを{0}回復。|체력 {0} 회복.|Has recuperado {0} de vida.
{0} 使用{1}，{2}|{0} used {1}. {2}|{0}が{1}を使用。{2}|{0}: {1} 사용. {2}|{0} usó {1}. {2}
偵察卷軸揭開了 {0} 張卡。|Scout scroll revealed {0} cards.|偵察の巻物で{0}枚を公開。|정찰 두루마리로 카드 {0}장 공개.|El pergamino reveló {0} cartas.
炸彈只能投到 3 格以內的位置。|Throw the bomb within 3 steps.|爆弾は3マス以内に投げてください。|폭탄은 3칸 이내에 던지세요.|Lanza la bomba a 3 pasos o menos.
{0} 投出炸彈，炸開 {1} 塊石頭！|{0} threw a bomb and broke {1} rocks!|{0}の爆弾が岩を{1}個破壊！|{0}의 폭탄으로 바위 {1}개 파괴!|¡{0} lanzó una bomba y rompió {1} rocas!
{0} 被爆炸波及，受到 2 點傷害。|{0} took 2 blast damage.|{0}が爆風で2ダメージ。|{0}이 폭발 피해 2를 받았습니다.|{0} recibió 2 de daño por la explosión.
轟！炸開 {0} 塊石頭。|Boom! {0} rocks destroyed.|ドン！岩を{0}個破壊。|펑! 바위 {0}개 파괴.|¡Bum! Se destruyeron {0} rocas.
休息一下，等待下一次機會。|Passed this turn.|今回はパス。|이번 턴을 넘겼습니다.|Has pasado el turno.
{0} 結束回合。|{0} ended their turn.|{0}がターンを終了。|{0}: 턴 종료.|{0} terminó su turno.
無效的行動。|Invalid action.|無効な行動です。|유효하지 않은 행동입니다.|Acción no válida.
{0} 已斷線離房。|{0} disconnected and left.|{0}が切断により退室。|{0}의 연결이 끊겨 퇴장했습니다.|{0} se desconectó y salió de la sala.
{0} 被房主移出對局。|The host removed {0}.|部屋主が{0}を退出させました。|방장이 {0}을 내보냈습니다.|El anfitrión expulsó a {0}.
{0} 離開了對局。|{0} left the match.|{0}が対局を退出。|{0}이 대전에서 나갔습니다.|{0} abandonó la partida.
上一回合已結束，請確認新的行動者。|The turn has ended. Check whose turn it is.|前のターンは終了しました。手番を確認してください。|이전 턴이 끝났습니다. 현재 차례를 확인하세요.|El turno ha terminado. Comprueba a quién le toca.
只有房主可以移出玩家。|Only the host can remove players.|退出操作は部屋主のみ可能です。|방장만 플레이어를 내보낼 수 있습니다.|Solo el anfitrión puede expulsar jugadores.
只有房主可以設定隊伍。|Only the host can assign teams.|チーム設定は部屋主のみ可能です。|방장만 팀을 설정할 수 있습니다.|Solo el anfitrión puede asignar equipos.
只有房主可在開局前調整電腦玩家。|Only the host can change bots before a game.|開始前のCPU変更は部屋主のみ可能です。|게임 전에 방장만 봇을 변경할 수 있습니다.|Solo el anfitrión puede ajustar los bots antes de empezar.
回合已變更，請再試一次。|The turn changed. Try again.|手番が変わりました。再試行してください。|차례가 바뀌었습니다. 다시 시도하세요.|El turno ha cambiado. Vuelve a intentarlo.
回合時間到，自動跳過。|Time expired. Turn passed.|時間切れでパス。|시간 초과로 턴이 넘어갑니다.|Se acabó el tiempo. Pasa el turno.
至少需要兩隊。|Assign players to at least two teams.|2チーム以上に分けてください。|최소 두 팀으로 나누세요.|Forma al menos dos equipos.
你已離開房間或已被移出。|You left or were removed from the room.|退室したか、部屋主に退出させられました。|방을 나갔거나 방장이 내보냈습니다.|Has salido de la sala o te han expulsado.
沒有電腦玩家。|There are no bots.|CPUがいません。|봇이 없습니다.|No hay bots.
房間已滿，請稍後再試。|Rooms are full. Try later.|部屋が満員です。後でもう一度。|방이 가득 찼습니다. 잠시 후 다시 시도하세요.|Todas las salas están llenas. Inténtalo más tarde.
房間已關閉。|Room closed.|部屋は閉じられました。|방이 닫혔습니다.|Sala cerrada.
房間已關閉或代碼錯誤。|Room closed or incorrect code.|部屋が閉じられたか、コードが違います。|방이 닫혔거나 코드가 잘못되었습니다.|La sala está cerrada o el código es incorrecto.
房間最多八人。|Up to eight players per room.|1部屋に最大8人です。|방당 최대 8명입니다.|Máximo de ocho jugadores por sala.
缺少行動。|Action missing.|行動が指定されていません。|행동이 지정되지 않았습니다.|Falta la acción.
訊息限 1–240 字。|Messages must have 1–240 characters.|メッセージは1〜240文字です。|메시지는 1–240자여야 합니다.|Los mensajes deben tener entre 1 y 240 caracteres.
這位玩家已離房或無法移出。|This player left or cannot be removed.|この人は退室済みか、退出させられません。|이미 퇴장했거나 내보낼 수 없습니다.|Este jugador se ha ido o no se puede expulsar.
隊伍名單已變更，請重試。|Roster changed. Try again.|名簿が変わりました。再試行してください。|명단이 변경되었습니다. 다시 시도하세요.|La lista ha cambiado. Inténtalo de nuevo.
對局已開始或房間已滿，可選擇「觀戰」觀看對局。|Game in progress or room full. Choose Spectate to watch.|対局中または満員です。「観戦する」で見られます。|게임 중이거나 만석입니다. 관전을 선택하세요.|La partida ya empezó o la sala está llena. Elige Observar para verla.
需要房主及至少兩位玩家。|The host and two or more participants are required.|部屋主と2人以上の参加者が必要です。|방장과 최소 2명의 참가자가 필요합니다.|Se necesita al anfitrión y un mínimo de dos participantes.
請稍等一下再送出。|Wait a moment before sending again.|少し待ってから送信してください。|잠시 후 다시 보내세요.|Espera un momento antes de enviar otro mensaje.
請等本局結束後由房主操作。|The host can do that after the match.|対局後に部屋主が操作できます。|대전 종료 후 방장이 진행할 수 있습니다.|El anfitrión puede hacerlo al terminar la partida.
{0} / 8 席|{0} / 8 seats|{0} / 8席|{0} / 8명|{0} / 8 plazas
將「{0}」移出房間？|Remove {0} from the room?|{0}を退出させますか？|{0}을 방에서 내보낼까요?|¿Quieres expulsar a {0} de la sala?
已複製邀請連結|Invite link copied|招待リンクをコピーしました|초대 링크 복사 완료|Enlace copiado
本局已結束|Match finished|対局終了|대전 종료|Partida terminada
正在嘗試重新連線。|Reconnecting…|再接続中…|재연결 중…|Reconectando…
此入口只供離線遊玩，請使用線上遊戲網址。|Use the online game site to join rooms.|オンラインのゲームサイトから参加してください。|온라인 게임 사이트에서 참가하세요.|Abre el sitio del juego para unirte a una sala.
我的房間|My room|自分の部屋|내 방|Mi sala
玩家已就緒，可以開局。|Players ready. You can start.|準備完了。開始できます。|준비 완료. 게임을 시작할 수 있습니다.|Jugadores listos. Puedes empezar.
移出|Remove|退出させる|내보내기|Expulsar
連線中斷，正在重連…|Disconnected. Reconnecting…|切断されました。再接続中…|연결 끊김. 재연결 중…|Se perdió la conexión. Reconectando…
連線暫時失敗|Connection failed temporarily|一時的に接続できません|일시적으로 연결할 수 없습니다|Fallo temporal de conexión
等候房主開始對局。|Waiting for the host to start.|部屋主の開始を待っています。|방장이 시작하기를 기다리는 중입니다.|Esperando a que el anfitrión inicie la partida.
等候朋友加入，兩人即可出發。|Waiting for friends. Two players can start.|参加者を待っています。2人から開始できます。|친구를 기다리는 중입니다. 2명부터 시작할 수 있어요.|Esperando a tus amigos. Bastan dos jugadores para empezar.
對局進行中|Match in progress|対局中|대전 진행 중|Partida en curso
請輸入 8 碼房間代碼。|Enter an 8-character room code.|8桁のルームコードを入力してください。|8자리 방 코드를 입력하세요.|Introduce un código de sala de 8 caracteres.
還沒有訊息。|No messages yet.|まだメッセージはありません。|아직 메시지가 없습니다.|No hay mensajes.
離開會退出這場對局，確定離開？|Leave this match and give up your seat?|対局から退出しますか？|대전에서 나가시겠어요?|¿Quieres abandonar la partida y ceder tu plaza?
離開觀戰|Stop spectating|観戦を終了|관전 종료|Dejar de observar
不支援此操作。|Unsupported operation.|未対応の操作です。|지원하지 않는 작업입니다.|Operación no admitida.
找不到頁面。|Page not found.|ページが見つかりません。|페이지를 찾을 수 없습니다.|Página no encontrada.
連線發生錯誤。|Connection error.|接続エラーです。|연결 오류입니다.|Error de conexión.
資料太大。|Request too large.|データが大きすぎます。|데이터가 너무 큽니다.|Solicitud demasiado grande.
資料格式錯誤。|Invalid data format.|データの形式が違います。|데이터 형식 오류입니다.|Formato de datos no válido.
請傳送 JSON。|JSON required.|JSONが必要です。|JSON이 필요합니다.|Se requiere JSON.
EXPLORING…|EXPLORING…|探索中…|탐험 중…|EXPLORANDO…
YOUR TURN|YOUR TURN|あなたの番|내 차례|TU TURNO
ADVENTURE COMPLETE|ADVENTURE COMPLETE|冒険終了|모험 종료|AVENTURA COMPLETADA
安全區完整 · 第 8 輪首次縮圈|Safe zone intact · First shrink on round 8|安全地帯は全域 · 第8ラウンドに初縮小|안전 구역 유지 · 8라운드에 첫 축소|Zona segura intacta · Primer avance en la ronda 8
全圖濃霧|Fog across the board|全域が霧|전체 안개|La niebla cubre el tablero
下次縮圈：第 {0} 輪|Next shrink: round {0}|次の縮小は第{0}ラウンド|다음 축소: {0}라운드|Próximo avance en la ronda {0}
圈外每輪扣 1 血|Lose 1 HP per round outside|圏外は毎ラウンドHP−1|구역 밖은 라운드마다 체력 1 감소|Pierdes 1 de vida por ronda fuera de la zona
第 {0} 輪全圖起霧|Fog covers the board in round {0}|第{0}ラウンドに全域が霧|{0}라운드에 전체 안개|La niebla cubrirá el tablero en la ronda {0}
{0} 成為最後的冒險者！|{0} is the last survivor!|{0}が最後の生存者！|{0}이 최후의 생존자입니다!|¡{0} es el último superviviente!
房間正更新，請再試一次。|Room is updating. Try again.|更新中です。再試行してください。|방을 갱신 중입니다. 다시 시도하세요.|La sala se está actualizando. Vuelve a intentarlo.
房間服務暫時無法連線。|Room service is temporarily unavailable.|ルームサービスに接続できません。|일시적으로 방 서비스에 연결할 수 없습니다.|El servicio de salas no está disponible temporalmente.
缺少資料。|Missing request data.|データがありません。|요청 데이터가 없습니다.|Faltan datos en la solicitud.
THE BLADE|THE BLADE|剣|검|LA HOJA
THE ADVENTURE ENDS|THE ADVENTURE ENDS|冒険の結末|모험의 끝|FIN DE LA AVENTURA
CORNER QUEST|CORNER QUEST|コーナークエスト|코너 퀘스트|CORNER QUEST
`;
  const exact=new Map(), patterns=[];
  const escapeRegex=value=>value.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  for(const row of catalog.trim().split("\n")){
    const [key,...values]=row.trim().split("|");
    if(values.length!==4)throw Error("Invalid translation: "+key);
    if(/\{\d\}/.test(key)){
      const expression=key.split(/\{\d\}/).map(escapeRegex).join("(.+?)");
      patterns.push({multi:/[。！].+/.test(key)||key.includes("，剩餘"),regex:new RegExp("^"+expression+"$"),values,weight:key.replace(/\{\d\}/g,"").length});
    }else exact.set(key,values);
  }
  patterns.sort((a,b)=>b.weight-a.weight);
  const pieces=new RegExp([...exact.keys()].filter(k=>/[\u3400-\u9fff]/.test(k)).sort((a,b)=>b.length-a.length).map(escapeRegex).join("|"),"g");
  const languages=["en","ja","ko","es"];
  const control=document.getElementById("language"), memo=new Map();
  let locale="zh-Hant",names=[];
  try{const stored=localStorage.getItem("cq-language");if(languages.includes(stored))locale=stored;}catch{}
  function localize(raw,level=0){
    const s=raw.trim().replace(/\s+/g," "),i=languages.indexOf(locale);
    if(i<0 || !s)return raw;
    if(exact.has(s))return exact.get(s)[i];
    if(!/[\u3400-\u9fff]/.test(s)||level>8)return s;
    const matchTemplate=multi=>{
      for(const rule of patterns){
        if(rule.multi!==multi)continue;
        const m=rule.regex.exec(s);
        if(m){
          let template=rule.values[i];
          if(locale==="es"){
            if(template==="Faltan {0} partidas" && m[1]==="1")template="Falta {0} partida";
            const forms={objetos:"objeto",personas:"persona",bots:"bot",jugadores:"jugador",rondas:"ronda",cartas:"carta",rocas:"roca"};
            template=template.replace(/\{(\d)\} (objetos|personas|bots|jugadores|rondas|cartas|rocas)\b/g,
              (text,n,word)=>m[Number(n)+1]==="1"?"{"+n+"} "+forms[word]:text)
              .replace(/Quedan \{0\} ronda\b/,"Queda {0} ronda")
              .replace("carta exploradas","carta explorada");
          }
          return template.replace(/\{(\d)\}/g,(_,n)=>localize(m[Number(n)+1],level+1));
        }
      }
    };
    const compound=matchTemplate(true);
    if(compound)return compound;
    for(const separator of [" · ",/(?<=[。！])\s*(?=.)/u]){
      const parts=s.split(separator);
      if(parts.length>1)return parts.map(v=>localize(v,level+1)).join(typeof separator==="string"?separator:" ");
    }
    const phrase=matchTemplate(false);
    if(phrase)return phrase;
    if(s.includes("，"))return s.split("，").map(v=>localize(v,level+1)).join(["en","es"].includes(locale)?", ":"、");
    return s.replace(pieces,k=>exact.get(k)[i]);
  }
  function t(source,protect=false){
    if(locale==="zh-Hant" || !source.trim())return source;
    const cacheKey=(protect?"1":"0")+source;
    if(memo.has(cacheKey))return memo.get(cacheKey);
    let text=source;
    if(protect)names.forEach((name,i)=>{text=text.replaceAll(name,"\uE000"+i+"\uE001");});
    let result=localize(text);
    if(protect)result=result.replace(/\uE000(\d+)\uE001/g,(mark,i)=>names[i]??mark);
    result=source.match(/^\s*/)[0]+result+source.match(/\s*$/)[0];
    if(memo.size>6000)memo.clear();memo.set(cacheKey,result);return result;
  }
  const storedNodes=new WeakMap();
  function apply(node,field,value,write,protect){
    let fields=storedNodes.get(node);
    const old=fields?.get(field),source=old && old.output===value?old.source:value;
    const output=t(source,protect);
    if(output!==value)write(output);
    if(output!==source||old){
      if(!fields){fields=new Map();storedNodes.set(node,fields);}
      fields.set(field,{source,output});
    }
  }
  const skip='script,style,svg,#language,#room-language,#setup-language,#room-code,#chat-history p,#chat-notices button,[data-story-text],[data-companion-text]';
  const namesIn='#initiative,#winner-faces,#overview-roster,.feed-group,.player-name,.current-person,.log-entry,#room-members li,#pack-owner,#pack-title,#hint,#winner-title,#winner-text,#result-summary,#loot-notice,#toast,.tile,#room-error';
  const attrs=["title","aria-label","placeholder"];
  function visit(node){
    if(node.nodeType===Node.TEXT_NODE){
      const p=node.parentElement;
      if(p&&!p.closest(skip)&&node.data.trim())
        apply(node,"text",node.data,v=>node.data=v,!!p.closest(namesIn));
    }else if(node.nodeType===Node.ELEMENT_NODE && !node.closest(skip)){
      for(const key of attrs)if(node.hasAttribute(key))apply(node,key,node.getAttribute(key),v=>node.setAttribute(key,v),!!node.closest(namesIn));
      for(const child of node.childNodes)visit(child);
    }
  }
  function selectLanguage(){
    memo.clear();document.documentElement.lang=locale;
    for(const picker of document.querySelectorAll("#language,#room-language,#setup-language"))picker.value=locale;
    visit(document.documentElement);
  }
  control.onchange=()=>{
    locale=control.value;
    try{localStorage.setItem("cq-language",locale);}catch{}
    selectLanguage();
  };
  window.CQLang={t,names(values){
    const next=[...new Set(values.filter(Boolean))].sort((a,b)=>b.length-a.length);
    if(JSON.stringify(names)!==JSON.stringify(next)){names=next;memo.clear();}
  }};
  for(const id of ["room-language","setup-language"]){
    const picker=control.cloneNode(true);picker.id=id;
    document.getElementById(id+"-slot").append(picker);
    picker.onchange=()=>{control.value=picker.value;control.onchange();};
  }
  selectLanguage();
  new MutationObserver(changes=>{
    if(locale==="zh-Hant")return;
    for(const change of changes){
      if(change.type==="childList"){for(const node of change.addedNodes)visit(node);}
      else if(change.type==="attributes"){
        const n=change.target,key=change.attributeName;
        if(n.hasAttribute(key)&&!n.closest(skip))apply(n,key,n.getAttribute(key),v=>n.setAttribute(key,v),!!n.closest(namesIn));
      }else visit(change.target);
    }
  }).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
})();
