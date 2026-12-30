exports.level = {
  "compareOnlyMainHashAgnosticWithAsserts": true,
  "goalAsserts": {
    "main": [
      function (data) {
        return data.C4 > data.C1;
      }
    ]
  },
  "disabledMap": {
    "git revert": true
  },
  "goalTreeString": "%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C4%27%22%2C%22id%22%3A%22main%22%7D%2C%22debug%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22debug%22%7D%2C%22printf%22%3A%7B%22target%22%3A%22C3%22%2C%22id%22%3A%22printf%22%7D%2C%22bugFix%22%3A%7B%22target%22%3A%22C4%27%22%2C%22id%22%3A%22bugFix%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C4%22%3A%7B%22parents%22%3A%5B%22C3%22%5D%2C%22id%22%3A%22C4%22%7D%2C%22C4%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C4%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D",
  "solutionCommand": "git rebase -i main --solution-ordering C4; git rebase bugFix main",
  "startTree": "{\"branches\":{\"main\":{\"target\":\"C1\",\"id\":\"main\"},\"debug\":{\"target\":\"C2\",\"id\":\"debug\"},\"printf\":{\"target\":\"C3\",\"id\":\"printf\"},\"bugFix\":{\"target\":\"C4\",\"id\":\"bugFix\"}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"},\"C2\":{\"parents\":[\"C1\"],\"id\":\"C2\"},\"C3\":{\"parents\":[\"C2\"],\"id\":\"C3\"},\"C4\":{\"parents\":[\"C3\"],\"id\":\"C4\"}},\"HEAD\":{\"target\":\"bugFix\",\"id\":\"HEAD\"}}",
  "name": {
    "ko": "딱 한 개의 커밋만 가져오기",
    "en_US": "Grabbing Just 1 Commit",
    "ar": "أخذ التزام واحد فقط",
    "fa": "برداشتن تنها ۱ کامیت",
    "fr_FR": "Choisir seulement 1 commit",
    "de_DE": "Einen Commit pflücken",
    "es_AR": "Tomando un único commit",
    "es_ES": "Tomando un único commit",
    "es_MX": "Tomando un único commit",
    "pt_BR": "Pegando um único commit",
    "pt_PT": "Apanhar só 1 commit",
    "gl": "Escollendo un único commit",
    "ja": "一つのコミットのみを取得",
    "zh_CN": "只取一个提交记录",
    "zh_TW": "只取一個 commit",
    "ro": "Alegem doar un singur commit",
    "bg": "Избиране само на 1 комит",
    "ru_RU": "Выберем один коммит.",
    "uk": "Вибираємо всього один коміт",
    "vi": "Chỉ lấy 1 commit",
    "sl_SI": "Izbiranje Samo Enega Commita",
    "it_IT": "Prendi solo 1 Commit",
    "pl": "Wzięcie tylko 1 commita",
    "ta_IN": "ஒரே ஒரு commit மட்டும் எடுப்பது",
    "te_IN": "ఒకే ఒక commit ను తీసుకోవడం",
    "hi_IN": "सिर्फ 1 Commit उठाना",
    "tr_TR": "Sadece 1 commit'i yakalamak",
    "hu_HU": "Csak 1 commit átvétele",
    "az": "Cəmi 1 commit-i götürmək",
    "bn_BD": "মাত্র ১টি Commit তুলে নেওয়া",
    "id_ID": "Mengambil 1 Commit Saja"
  },
  "hint": {
    "en_US": "Remember, interactive rebase or cherry-pick is your friend here",
    "ar": "تذكّر، rebase التفاعلي أو cherry-pick هو صديقك هنا",
    "fa": "به یاد داشته باشید، interactive rebase یا cherry-pick در اینجا دوست شما هستند",
    "de_DE": "Vergiss nicht: Hier kommst du mit interaktivem Rebase oder Cherry-Picking weiter",
    "fr_FR": "Souvenez-vous, les rebases interactifs ou cherry-pick sont vos amis ici.",
    "es_AR": "Acordate, el rebase interactivo o cherry-pick son tus amigos acá",
    "es_MX": "Recuerda, el rebase interactivo o el cherry-pick son tus aliados aquí",
    "es_ES": "Recuerda, el rebase interactivo y el cherry-pick son tus amigos",
    "pt_BR": "Lembre-se, o rebase interativo ou o cherry-pick são seus amigos aqui",
    "pt_PT": "Lembra-te: aqui, o rebase interativo e o cherry-pick são teus amigos",
    "gl": "Recorda, o rebase interativo ou cherry-pick é un dos teus colegas aquí",
    "ja": "このレベルではインタラクティブモードのrebaseやcherry-pickがクリアのカギです",
    "ko": "대화식 리베이스(rebase -i)나 or 체리픽(cherry-pick)을 사용하세요",
    "zh_CN": "你有两个朋友，cherry-pick 和 rebase -i",
    "zh_TW": "記住，使用互動式的 rebase 或者 cherry-pick 會很有幫助",
    "bg": "Помнете, интерактивният rebase или cherry-pick са вашите приятели тук",
    "ro": "Nu uita, rebase interactiv sau cherry-pick sunt prietenii tăi aici",
    "ru_RU": "Не забывай, что интерактивный rebase и cherry-pick – это твои друзья!",
    "uk": "Пам’ятайте, що інтерактивний rebase та cherry-pick -- це Ваші друзі!",
    "vi": "Hãy nhớ 2 anh bạn tương tác rebase và cherry-pick",
    "sl_SI": "Pomni, interaktivni rebase ali cherry-pick sta tu tvoja prijatelja.",
    "it_IT": "Ricorda, rebase interattivo o cherry-pick sono tuoi amici",
    "pl": "Pamiętaj, że znasz już interaktywny rebase oraz cherry-pick",
    "ta_IN": "மறவாதீர்கள், interactive rebase அல்லது cherry-pick இங்கே உங்கள் நண்பர்",
    "te_IN": "గుర్తుంచుకోండి, interactive rebase లేదా cherry-pick ఇక్కడ మీ మిత్రుడు",
    "hi_IN": "याद रखो, interactive rebase या cherry-pick यहाँ आपका दोस्त है",
    "tr_TR": "Unutmayın interactive rebase ve cherry-pick buradaki en iyi dostlarınız.",
    "hu_HU": "Ne feledd, az interaktív rebase vagy a cherry-pick a barátod ebben",
    "az": "Yadında saxla, interactive rebase və ya cherry-pick burada sənin dostundur",
    "bn_BD": "মনে রেখো, এখানে interactive rebase বা cherry-pick-ই তোমার বন্ধু",
    "id_ID": "Ingat, interactive rebase atau cherry-pick adalah sahabatmu di sini"
  },
  "goalCheckReason": {
    "en_US": "Only main is checked here. Interactive rebase and cherry-pick both solve this level but can leave bugFix in different places (still on C4, or moved to C4'), so bugFix is not part of the check. We only verify that main has a copy of C4 on top of C1 and none of the debug commits.",
    "ar": "يُفحص هنا الفرع main فقط. يحل كلٌّ من rebase التفاعلي وcherry-pick هذا المستوى، لكنهما قد يتركان bugFix في مكانين مختلفين (ما زال على C4، أو انتقل إلى C4')، لذلك لا يدخل bugFix ضمن الفحص. نتحقق فقط من أن main يحتوي على نسخة من C4 فوق C1 ومن دون أي من commits التنقيح.",
    "bn_BD": "এখানে শুধু main যাচাই করা হয়। Interactive rebase এবং cherry-pick দুটোই এই লেভেল সমাধান করে, কিন্তু bugFix আলাদা জায়গায় থেকে যেতে পারে (এখনও C4-এ, অথবা C4'-এ সরানো), তাই bugFix যাচাইয়ের অংশ নয়। আমরা শুধু দেখি main-এ C1-এর উপরে C4-এর একটি কপি আছে এবং কোনো debug commit নেই।",
    "hi_IN": "यहाँ सिर्फ main check होती है। Interactive rebase और cherry-pick दोनों इस level को हल करते हैं, लेकिन bugFix अलग-अलग जगह रह सकती है (अभी भी C4 पर, या C4' पर चली गई), इसलिए bugFix check का हिस्सा नहीं है। हम सिर्फ यह जाँचते हैं कि main में C1 के ऊपर C4 की एक copy है और कोई भी debug commit नहीं है।",
    "bg": "Тук се проверява само main. Интерактивният rebase и cherry-pick решават това ниво, но могат да оставят bugFix на различни места (още на C4 или преместен на C4'), затова bugFix не е част от проверката. Проверяваме само дали main има копие на C4 върху C1 и няма нито един от debug комитите.",
    "fa": "اینجا فقط main بررسی می‌شه. هم interactive rebase و هم cherry-pick این مرحله رو حل می‌کنن، ولی ممکنه bugFix رو در جاهای متفاوتی بذارن (هنوز روی C4، یا منتقل‌شده به C4')، برای همین bugFix جزو بررسی نیست. ما فقط چک می‌کنیم که main یک کپی از C4 روی C1 داشته باشه و هیچ‌کدوم از commitهای debug رو نداشته باشه.",
    "fr_FR": "Seule la branche main est vérifiée ici. Le rebase interactif et cherry-pick résolvent tous deux ce niveau, mais peuvent laisser bugFix à des endroits différents (toujours sur C4, ou déplacée sur C4'), donc bugFix ne fait pas partie de la vérification. On vérifie seulement que main contient une copie de C4 au-dessus de C1 et aucun des commits de debug.",
    "de_DE": "Hier wird nur main geprüft. Interaktives Rebase und Cherry-Pick lösen beide dieses Level, können bugFix aber an unterschiedlichen Stellen zurücklassen (noch auf C4 oder nach C4' verschoben), deshalb gehört bugFix nicht zur Prüfung. Wir prüfen nur, dass main eine Kopie von C4 auf C1 enthält und keinen der Debug-Commits.",
    "es_AR": "Acá sólo se chequea main. El rebase interactivo y cherry-pick resuelven este nivel, pero pueden dejar bugFix en lugares distintos (todavía en C4, o movida a C4'), así que bugFix no es parte del chequeo. Sólo verificamos que main tenga una copia de C4 sobre C1 y ninguno de los commits de debug.",
    "es_MX": "Aquí sólo se inspecciona main. El rebase interactivo y cherry-pick resuelven este nivel, pero pueden dejar bugFix en lugares distintos (todavía en C4, o movida a C4'), así que bugFix no es parte de la inspección. Sólo verificamos que main tenga una copia de C4 sobre C1 y ninguno de los commits de debug.",
    "es_ES": "Aquí sólo se comprueba main. El rebase interactivo y cherry-pick resuelven este nivel, pero pueden dejar bugFix en lugares distintos (todavía en C4, o movida a C4'), así que bugFix no forma parte de la comprobación. Sólo verificamos que main tenga una copia de C4 sobre C1 y ninguno de los commits de debug.",
    "pt_BR": "Aqui apenas a main é verificada. Tanto o rebase interativo quanto o cherry-pick resolvem este nível, mas podem deixar a bugFix em lugares diferentes (ainda em C4, ou movida para C4'), então a bugFix não faz parte da verificação. Verificamos apenas se a main tem uma cópia de C4 sobre C1 e nenhum dos commits de debug.",
    "pt_PT": "Aqui só o main é verificado. Tanto o rebase interativo como o cherry-pick resolvem este nível, mas podem deixar o bugFix em sítios diferentes (ainda em C4, ou movido para C4'), por isso o bugFix não faz parte da verificação. Só verificamos que o main tem uma cópia de C4 por cima de C1 e nenhum dos commits de debug.",
    "gl": "Aquí só se verifica a main. Tanto o rebase interactivo como o cherry-pick resolven este nivel, pero poden deixar a bugFix en lugares distintos (aínda en C4, ou movida a C4'), así que a bugFix non forma parte da verificación. Só comprobamos que a main ten unha copia de C4 enriba de C1 e ningún dos commits de debug.",
    "zh_CN": "这里只检查 main 分支。交互式 rebase 和 cherry-pick 都能完成本关，但 bugFix 最终的位置可能不同（仍在 C4 上，或被移到 C4'），所以 bugFix 不在检查范围内。我们只验证 main 上是否有 C1 之上的 C4 副本，并且不含任何 debug 提交。",
    "zh_TW": "這裡只會檢查 main。互動式 rebase 和 cherry-pick 都能完成這個關卡，但 bugFix 最後的位置可能不同（仍在 C4 上，或被移到 C4'），所以 bugFix 不在檢查範圍內。我們只驗證 main 上是否有 C1 之上的 C4 副本，並且沒有任何 debug commit。",
    "ja": "ここではmainだけがチェックされます。インタラクティブrebaseでもcherry-pickでもこのレベルは解けますが、bugFixの位置が異なる場合があるため（C4のままか、C4'に移動するか）、bugFixはチェックの対象外です。mainのC1の上にC4のコピーがあり、debug用のコミットが1つも含まれていないことだけを確認します。",
    "ro": "Aici este verificată doar ramura main. Atât rebase interactiv, cât și cherry-pick rezolvă acest nivel, dar pot lăsa bugFix în locuri diferite (tot pe C4, sau mutată pe C4'), așa că bugFix nu face parte din verificare. Verificăm doar că main are o copie a lui C4 peste C1 și niciunul dintre commit-urile de debug.",
    "ru_RU": "Здесь проверяется только ветка main. И интерактивный rebase, и cherry-pick решают этот уровень, но могут оставить bugFix в разных местах (всё ещё на C4 или перенесённой на C4'), поэтому bugFix в проверку не входит. Проверяется лишь то, что в main есть копия C4 поверх C1 и нет ни одного из отладочных коммитов.",
    "uk": "Тут перевіряється лише гілка main. І інтерактивний rebase, і cherry-pick розв'язують цей рівень, але можуть залишити bugFix у різних місцях (досі на C4 або перенесеною на C4'), тому bugFix до перевірки не входить. Перевіряється лише те, що в main є копія C4 поверх C1 і немає жодного з комітів для налагодження.",
    "ko": "여기서는 main만 검사합니다. 인터랙티브 rebase와 cherry-pick 모두 이 레벨을 해결할 수 있지만, bugFix가 서로 다른 위치(여전히 C4에 있거나 C4'로 이동)에 남을 수 있으므로 bugFix는 검사 대상이 아닙니다. main에 C1 위에 C4의 복사본이 있고 debug 커밋이 하나도 없는지만 확인합니다.",
    "vi": "Ở đây chỉ kiểm tra main. Interactive rebase và cherry-pick đều giải được cấp độ này nhưng có thể để bugFix ở những vị trí khác nhau (vẫn ở C4, hoặc chuyển sang C4'), nên bugFix không nằm trong phần kiểm tra. Chúng tôi chỉ xác minh main có một bản sao của C4 nằm trên C1 và không có commit debug nào.",
    "sl_SI": "Tukaj se preverja samo main. Interaktivni rebase in cherry-pick oba rešita to stopnjo, a lahko pustita bugFix na različnih mestih (še vedno na C4 ali premaknjen na C4'), zato bugFix ni del preverjanja. Preverimo le, da ima main kopijo C4 na vrhu C1 in nobenega od debug commitov.",
    "pl": "Tutaj sprawdzana jest tylko gałąź main. Interaktywny rebase i cherry-pick rozwiązują ten poziom, ale mogą zostawić bugFix w różnych miejscach (nadal na C4 albo przesunięty na C4'), więc bugFix nie jest częścią sprawdzenia. Weryfikujemy tylko, że main ma kopię C4 na wierzchu C1 i żadnego z commitów debugujących.",
    "it_IT": "Qui viene controllato solo main. Il rebase interattivo e il cherry-pick risolvono entrambi questo livello, ma possono lasciare bugFix in posti diversi (ancora su C4, oppure spostato su C4'), quindi bugFix non fa parte del controllo. Verifichiamo solo che main abbia una copia di C4 sopra C1 e nessuno dei commit di debug.",
    "ta_IN": "இங்கே main மட்டுமே சரிபார்க்கப்படுகிறது. Interactive rebase மற்றும் cherry-pick இரண்டும் இந்த நிலையைத் தீர்க்கும், ஆனால் bugFix-ஐ வெவ்வேறு இடங்களில் விட்டுவிடலாம் (இன்னும் C4-இலேயே, அல்லது C4'-க்கு நகர்ந்து), எனவே bugFix சரிபார்ப்பின் பகுதி அல்ல. C1-க்கு மேல் C4-இன் நகல் main-இல் இருக்கிறதா, debug commit-கள் எதுவும் இல்லையா என்பதை மட்டுமே சரிபார்க்கிறோம்.",
    "te_IN": "ఇక్కడ main మాత్రమే చెక్ చేయబడుతుంది. Interactive rebase మరియు cherry-pick రెండూ ఈ స్థాయిని పరిష్కరిస్తాయి, కానీ bugFix ను వేర్వేరు చోట్ల వదిలిపెట్టవచ్చు (ఇంకా C4 పైనే, లేదా C4' కు మార్చబడి), కాబట్టి bugFix చెక్‌లో భాగం కాదు. C1 పైన C4 యొక్క కాపీ main లో ఉందా, debug commits ఏవీ లేవా అని మాత్రమే మేము ధృవీకరిస్తాము.",
    "tr_TR": "Burada yalnızca main kontrol edilir. Interactive rebase ve cherry-pick bu seviyeyi çözer ama bugFix'i farklı yerlerde bırakabilir (hâlâ C4 üzerinde veya C4' konumuna taşınmış), bu yüzden bugFix kontrolün parçası değildir. Yalnızca main üzerinde C1'in üstünde C4'ün bir kopyasının olduğunu ve debug commit'lerinin hiçbirinin bulunmadığını doğrularız.",
    "hu_HU": "Itt csak a main van ellenőrizve. Az interaktív rebase és a cherry-pick is megoldja ezt a szintet, de a bugFix-et különböző helyeken hagyhatják (még mindig C4-en, vagy átkerült C4'-re), ezért a bugFix nem része az ellenőrzésnek. Csak azt vizsgáljuk, hogy a main-ben van egy másolata a C4-nek a C1 tetején, és egyik debug commit sincs benne.",
    "az": "Burada yalnız main yoxlanılır. Interactive rebase və cherry-pick hər ikisi bu bölümü həll edir, amma bugFix-i fərqli yerlərdə qoya bilər (hələ də C4 üzərində, ya da C4'-ə köçürülmüş), ona görə bugFix yoxlamanın bir hissəsi deyil. Yalnız main-də C1-in üzərində C4-ün bir nüsxəsinin olduğunu və debug commit-lərin heç birinin olmadığını yoxlayırıq.",
    "id_ID": "Di sini hanya main yang diperiksa. Interactive rebase dan cherry-pick sama-sama menyelesaikan level ini, tetapi bisa meninggalkan bugFix di tempat yang berbeda (tetap di C4, atau dipindah ke C4'), jadi bugFix bukan bagian dari pemeriksaan. Kami hanya memeriksa bahwa main punya salinan C4 di atas C1 dan tidak ada satu pun commit debug."
  },
  "startDialog": {
    "en_US": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Locally stacked commits",
              "",
              "Here's a development situation that often happens: I'm trying to track down a bug but it is quite elusive. In order to aid in my detective work, I put in a few debug commands and a few print statements.",
              "",
              "All of these debugging / print statements are in their own commits. Finally I track down the bug, fix it, and rejoice!",
              "",
              "Only problem is that I now need to get my `bugFix` back into the `main` branch. If I simply fast-forwarded `main`, then `main` would get all my debug statements which is undesirable. There has to be another way..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "We need to tell git to copy only one of the commits over. This is just like the levels earlier on moving work around -- we can use the same commands:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "To achieve this goal."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "This is a later level so we will leave it up to you to decide which command you want to use, but in order to complete the level, make sure `main` receives the commit that `bugFix` references."
            ]
          }
        }
      ]
    },
    "hi_IN": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Locally stacked commits",
              "",
              "एक development situation जो अक्सर होती है: मैं एक bug ढूंढ रहा हूँ लेकिन वो बहुत चालाकी से छिपा है। अपनी detective work में मदद के लिए मैं कुछ debug कमांड और कुछ print statements डाल देता हूँ।",
              "",
              "ये सारे debugging / print statements अपने-अपने commits में हैं। आखिरकार मुझे bug मिल जाता है, मैं उसे fix करता हूँ और खुश हो जाता हूँ!",
              "",
              "बस एक दिक्कत है -- अब मुझे अपना `bugFix` वापस `main` branch में ले जाना है। अगर मैं `main` को सीधे fast-forward कर दूँ, तो `main` में मेरे सारे debug statements भी चले जाएंगे, जो ठीक नहीं है। कोई और रास्ता होना चाहिए..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "हमें git को बताना है कि सिर्फ एक commit को कॉपी करे। यह बिल्कुल पिछले levels जैसा है जहाँ हमने work इधर-उधर किया था -- हम वही कमांड इस्तेमाल कर सकते हैं:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "इस goal को पाने के लिए।"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "यह एक बाद का level है, इसलिए कौन सी कमांड इस्तेमाल करनी है यह फैसला आप पर छोड़ रहे हैं, लेकिन level पूरा करने के लिए ध्यान रखें कि `main` को वही commit मिले जिसे `bugFix` point कर रहा है।"
            ]
          }
        }
      ]
    },
    "ar": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## التزامات متراكمة محليًا",
              "",
              "إليك موقفًا شائعًا في التطوير: أحاول تتبع خطأ برمجي صعب الإيجاد. لمساعدتي في عملي البحثي، أضفت بعض أوامر التصحيح وبعض عبارات الطباعة.",
              "",
              "جميع هذه أوامر التصحيح والطباعة موجودة في التزاماتها الخاصة. أخيرًا أجد الخطأ وأصلحه وأبتهج!",
              "",
              "المشكلة الوحيدة هي أنني أحتاج الآن إلى إعادة `bugFix` إلى فرع `main`. إذا قمت بتقديم `main` سريعًا، ستنتقل إليه جميع أوامر التصحيح وهو أمر غير مرغوب فيه. لا بد أن هناك طريقة أخرى..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "نحتاج إلى إخبار git بنسخ التزام واحد فقط. هذا مشابه للمستويات السابقة في نقل العمل — يمكننا استخدام نفس الأوامر:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "لتحقيق هذا الهدف."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "هذا مستوى متقدم لذا سنترك لك قرار اختيار الأمر المناسب، لكن لإكمال المستوى تأكد من أن `main` يحصل على الالتزام الذي يشير إليه `bugFix`."
            ]
          }
        }
      ]
    },
    "fa": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## کامیت‌های پشته شده محلی",
              "",
              "در اینجا یک وضعیت توسعه وجود دارد که اغلب اتفاق می‌افتد: من سعی می‌کنم یک باگ را ردیابی کنم اما بسیار گریزان است. برای کمک به کار کارآگاهی خودم، چند دستور دیباگ و چند دستور چاپ (print) اضافه می‌کنم.",
              "",
              "همه این دستورات دیباگ / چاپ در کامیت‌های خودشان هستند. در نهایت من باگ را پیدا می‌کنم، آن را رفع می‌کنم و خوشحالی می‌کنم!",
              "",
              "تنها مشکل این است که من اکنون باید `bugFix` خود را به شاخه `main` برگردانم. اگر من به سادگی `main` را fast-forward کنم، آنگاه `main` تمام دستورات دیباگ من را دریافت خواهد کرد که نامطلوب است. باید راه دیگری وجود داشته باشد..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "ما باید به git بگوییم که فقط یکی از کامیت‌ها را کپی کند. این دقیقاً مانند مراحل قبلی در مورد جابجایی کار است -- ما می‌توانیم از همان دستورات استفاده کنیم:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "برای رسیدن به این هدف."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "این یک مرحله جلوتر است، بنابراین ما تصمیم‌گیری در مورد اینکه از کدام دستور می‌خواهید استفاده کنید را به عهده شما می‌گذاریم، اما برای تکمیل مرحله، مطمئن شوید که `main` کامیتی را که `bugFix` به آن اشاره می‌کند، دریافت می‌کند."
            ]
          }
        }
      ]
    },
    "fr_FR": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Les commits empilés localement",
              "",
              "Voici une situation qui arrive souvent : j'ai un bug assez difficile à trouver et corriger. Pour localiser la source du problème je rajoute des commandes et prints de debug à travers le code.",
              "",
              "Tous ces debug se retrouvent dans une branche particulière. Je trouve le bug et le répare, comme toujours !",
              "",
              "Le problème c'est que je ne peux pas faire de merge ou rebase, car tous ces commits de debug seront dans le main. Il doit y avoir une autre façon..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Pour réussir ce niveau, nous avons besoin de dire à Git quel commit particulier recopier. C'est comme pour le niveau précédent : nous pouvons utiliser les mêmes commandes :",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "C'est un niveau avancé, donc à vous de choisir quelle commande utiliser, mais pour réussir ce niveau, assurez-vous que `main` reçoive le même commit que `bugFix` référence."
            ]
          }
        }
      ]
    },
    "es_AR": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Commits localmente stackeados",
              "",
              "Esta es una escena que suele pasar cuando uno desarrolla: estoy tratando de encontrar un bug bastante escurridizo. Para ayudar en mi tarea de detective, agrego un par de comandos de debug, y algunas sentencias para imprimir el estado de mi sistema.",
              "",
              "Todas estas cosas de imprimir y debuggear estan en su propia rama. Finalmente encuentro el problema, lo soluciono, ¡y disfruto!",
              "",
              "El único problema es que ahora necesito llevar mi `bugFix` a la rama `main`. Si simplemente fast-forwardeo `main`, entonces `main` va a tener todos mis agregados de debugging, que es indeseado. Tiene que haber otro modo..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Necesitamos decirle a git que sólo copie uno de los commits. Esto es tal como los niveles anteriores de mover commits por ahí -- podemos usar los mismos comandos:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Para conseguir este resultado."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este es un nivel más avanzado, así que está en vos decidir cuál de los dos comandos querés usar, pero para completar el nivel asegurate de que `main` recibe el commit que `bugFix` referencia."
            ]
          }
        }
      ]
    },
    "es_ES": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Commits localmente stackeados",
              "",
              "Esta es una escena que suele pasar cuando uno desarrolla: estoy tratando de encontrar un bug bastante escurridizo. Para ayudar en mi tarea de detective, agrego un par de comandos de debug, y algunas sentencias para imprimir el estado de mi sistema.",
              "",
              "Todas estas cosas de imprimir y debuggear estan en su propia rama. Finalmente encuentro el problema, lo soluciono, ¡y disfruto!",
              "",
              "El único problema es que ahora necesito llevar mi `bugFix` a la rama `main`. Si simplemente fast-forwardeo `main`, entonces `main` va a tener todos mis agregados de debugging, lo cual no es deseable. Tiene que haber otro modo..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Necesitamos decirle a git que sólo copie uno de los commits. Esto es tal como los niveles anteriores de mover commits por ahí -- podemos usar los mismos comandos:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Para conseguir este resultado."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este es un nivel más avanzado, así que debes decidir cuál de los dos comandos quieres usar, pero para completar el nivel asegurate de que `main` recibe el commit que `bugFix` referencia."
            ]
          }
        }
      ]
    },
    "es_MX": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Commits localmente apilados",
              "",
              "Esta es una situación que suele pasar cuando uno desarrolla: estoy tratando de encontrar un bug bastante escurridizo. Para ayudar en mi tarea de detective, agrego un par de comandos de depuración y algunas sentencias para imprimir el estado de mi sistema.",
              "",
              "Todas estas cosas de imprimir y depurar estan en su propia rama. Finalmente encuentro el problema, lo soluciono y ¡disfruto!",
              "",
              "El único problema es que ahora necesito llevar mi `bugFix` a la rama `main`. Si simplemente fast-forwardeo `main`, entonces `main` va a tener todos mis agregados de depuración, lo cual no es deseable. Tiene que haber otro modo..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Necesitamos decirle a Git que sólo copie uno de los commits. Esto es tal como los niveles anteriores de mover commits por ahí -- podemos usar los mismos comandos:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Para conseguir este resultado."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este es un nivel más avanzado, así que debes decidir cuál de los dos comandos quieres usar, pero para completar el nivel asegurate de que `main` recibe el commit que `bugFix` referencia."
            ]
          }
        }
      ]
    },
    "pt_BR": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Commits empilhados localmente",
              "",
              "Aqui está uma situação de acontece frequentemente com desenvolvedores: Estou tentando encontrar um bug, mas ele é escorregadio. Para auxiliar meu trabalho de detetive, eu coloco alguns comandos de debug e prints.",
              "",
              "Todos esses comandos de debug e mensagens estão em suas próprias branches. Finalmente eu encontro o bug, corrijo, e me alegro!",
              "",
              "O único problema é que agora eu preciso devolver minha `bugFix` à branch `main`. Se eu simplesmente der um fast-forward na `main`, então a `main` terminará contendo todos os comandos de debug, o que é indesejável. Deve existir alguma outra forma..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Precisamos dizer ao git para copiar somente um dos commits. Esta situação é exatamente a mesma dos níveis anteriores a respeito de como mover trabalho -- podemos usar os mesmos comandos:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Para alcançar o objetivo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este é um nível avançado, então vamos deixar para você a decisão de qual comando usar, mas para completar este nível, certifique-se de que a `main` receba o commit referenciado pela `bugFix`."
            ]
          }
        }
      ]
    },
    "pt_PT": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Commits empilhados localmente",
              "",
              "Eis uma situação que acontece muitas vezes durante o desenvolvimento: estou a tentar encontrar um bug, mas ele não se deixa apanhar facilmente. Para ajudar no meu trabalho de detetive, acrescento alguns comandos de depuração e algumas instruções de print.",
              "",
              "Todas estas instruções de depuração / print ficam nos seus próprios commits. Finalmente encontro o bug, corrijo-o e festejo!",
              "",
              "O único problema é que agora tenho de levar o meu `bugFix` de volta para o branch `main`. Se eu simplesmente fizesse fast-forward do `main`, o `main` ficaria com todas as minhas instruções de depuração, o que não interessa a ninguém. Tem de haver outra forma..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Temos de dizer ao git para copiar só um dos commits. É tal e qual como nos níveis anteriores sobre mover trabalho de um lado para o outro -- podemos usar os mesmos comandos:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Para o conseguir."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este já é um nível mais avançado, por isso deixamos-te escolher o comando que queres usar. Mas, para completar o nível, garante que o `main` recebe o commit que o `bugFix` referencia."
            ]
          }
        }
      ]
    },
    "gl": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Commits apilados localmente",
              "",
              "Aquí estamos nunha situación que acontece de cotio con desenvolvedores: Estou intentando atopar un erro, mais é escorredizo. Para axudar ó meu traballo de detective, eu coloco algúns comandos de debug e prints.",
              "",
              "¡Todos esos comandos de debug e mensaxes están nas súas ramas propias. Finalmente eu atopo o erro, arránxoo e reorganizo!",
              "",
              "O único problema é que agora eu preciso devolver o meu `bugFix` á rama `main`. Se eu fixera simplemente un fast-forward en `main`, entón o `main` rematará contendo tódolos comandos de debug, o que é indesexable. Debe existir algunha outra forma..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Precisamos decirlle a git que copie só os commits que nos interesa. Esta situación é exatamente a mesma dos niveis anteriores respecto de como mover o traballo -- podemos usar os mesmos comandos:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Para acadar o objetivo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este é un nivel avanzado, entón imos deixarche a decisión de qué comando empregar, pero para completar este nivel, asegurate de que a rama `main` colla o commit referenciado por `bugFix`."
            ]
          }
        }
      ]
    },
    "de_DE": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Lokale Commit-Haufen",
              "",
              "Folgende Situation habe ich beim Entwickeln des Öfteren: Ich bin auf der Suche nach einem Bug, aber er ist echt schwer zu finden. Um ihm auf die Spur zu kommen schreibe ich mehrere Debug-Kommandos und print-Befehle in den Code.",
              "",
              "Die committe ich auch immer wieder, je weiter die Suche mich trägt; natürlich in einem lokalen Branch. Schließlich finde ich den Bug, fixe ihn und freue mich!",
              "",
              "Einziges Problem ist, dass ich diesen `bugFix` jetzt zurück in den `main` kriegen muss. Wenn ich einfach den `main` vorspule oder meinen Branch hinein merge, bekäme der `main` auch die ganzen Debug-Befehle, was nicht gewünscht ist. Das muss anders gehen ..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Wir müssten Git sagen können, dass es nur einen Commit herüber kopieren soll. Das ist genauso wie die Level vorhin zum Code-Verschieben. Wir können dieselben Befehle benutzen:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              ""
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Da dies ein späterer Level ist, überlasse ich es dir zu entscheiden, welchen Befehl du benutzen willst. Aber um das Level zu schaffen musst du irgendwie sicherstellen, dass `main` den Commit bekommt, auf den `bugFix` zeigt."
            ]
          }
        }
      ]
    },
    "ja": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## ローカルに積み上がったコミット",
              "",
              "実際の開発ではこういうケースがよくあります：「バグの原因調査を試みているがバグの再現性がかなり低い。調査の補助のために、いくつかのデバッグ用の命令やprint文を差し込んでいる。」",
              "",
              "これらのデバッグ用のコードはバグ修正用のブランチにコミットされています。そしてついにバグの原因を突き止めて、修正した！やった！",
              "",
              "あとは`bugFix`ブランチを`main`ブランチに統合できればOK。そこで単純に`main`をfast-forwardすればよいかというと、それでは`main`ブランチの中にデバッグ用のコードも混入してしまいます。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "ここでGitの魔法が力を発揮します。解決のためにはいくつかの方法がありますが、最も素直な解決方法は2つあって：",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "インタラクティブモードの（`-i`オプションつきの）rebaseによって、保持したいコミットと破棄したいコミットを選り分けることができます。コミットの順序を変更することも可能です。この方法は、一部の変更をどこかへやってしまいたい時に便利です。",
              "",
              "もう一方のcherry-pickを使うと、持っていきたいコミットを選んで`HEAD`の先にストンと落とすことができます。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "後半の章ですのでどう解決するかをもう自分で考えることができると思います。このレベルをクリアするためには、`bugFix`が持っているコミットを`main`ブランチが受け取る必要がある点には注意してください。"
            ]
          }
        }
      ]
    },
    "zh_CN": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## 本地栈式提交",
              "",
              "来看一个在开发中经常会遇到的情况：我正在解决某个特别棘手的 Bug，为了便于调试而在代码中添加了一些调试命令并向控制台打印了一些信息。",
              "",
              "这些调试和打印语句都在它们各自的提交记录里。最后我终于找到了造成这个 Bug 的根本原因，解决掉以后觉得沾沾自喜！",
              "",
              "最后就差把 `bugFix` 分支里的工作合并回 `main` 分支了。你可以选择通过 fast-forward 快速合并到 `main` 分支上，但这样的话 `main` 分支就会包含我这些调试语句了。你肯定不想这样，应该还有更好的方式……"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "实际我们只要让 Git 复制解决问题的那一个提交记录就可以了。跟之前我们在“整理提交记录”中学到的一样，我们可以使用",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "来达到目的。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "由于我们刚刚闯过类似的关卡，所以要不要再尝试一次就看你自己了。但是如果你想试一把的话，确保 `main` 分支能得到 `bugFix` 分支上的相关提交。"
            ]
          }
        }
      ]
    },
    "zh_TW": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## 在 local 的堆疊的 commit",
              "",
              "有一個經常發生的情況：我在追蹤一個有點棘手的 bug，但是它實在太難抓出來了，在不得已的情況下我加入了一些 debug 的指令，並且做了一些 commit。",
              "",
              "所有的這些 debug 的指令都只在 `bugFix` 這個 branch 裡面。最後我終於找到這個 bug，並且 fix 掉它，接著撒花慶祝一下！",
              "",
              "現在唯一的問題就是要把我在 `bugFix` branch 裡面所做的修改 merge 回 `main` branch。我可以簡單地透過 fast-forward 來 merge ，但這樣的話 `main` branch 就會包含這些含有 debug 指令的 commit 了。我相信一定有其它方法..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "我們需要告訴 git 只去複製其中一個 commit。 這種情況跟之前的關卡有一點類似，我們可以使用一樣的指令",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "來完成這個目的。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "這一個關卡是比較後面的關卡，你可以隨意決定你要選擇使用哪個指令，但是 `bugFix` 所指向的那個 commit 一定要可以被 `main` branch 包含到。"
            ]
          }
        }
      ]
    },
    "ko": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## 로컬에 쌓인 커밋들",
              "",
              "개발 중에 종종 이런 상황이 생깁니다: 눈에 잘 띄지 않는 버그를 찾아서 해결하려고, 어떤 부분의 문제인지를 찾기 위해 디버그용 코드와 화면에 정보를 프린트하는 코드 몇 줄 넣습니다. ",
              "",
              "디버깅용 코드나 프린트 명령은 그 브랜치에 들어있습니다. 마침내 버그를 찾아서 고쳤고, 원래 작업하는 브랜치에 합치면 됩니다!",
              "",
              "이제 `bugFix`브랜치의 내용을 `main`에 합쳐 넣으려 하지만, 한 가지 문제가 있습니다. 그냥 간단히 `main`브랜치를 최신 커밋으로 이동시킨다면(fast-forward) 그 불필요한 디버그용 코드들도 함께 들어가 버린다는 문제죠."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "여기에서 Git의 마법이 드러납니다. 이 문제를 해결하는 여러가지 방법이 있습니다만, 가장 간단한 두가지 방법 아래와 같습니다:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "대화형 (-i 옵션) 리베이스(rebase)로는 어떤 커밋을 취하거나 버릴지를 선택할 수 있습니다. 또 커밋의 순서를 바꿀 수도 있습니다. 이 커맨드로 어떤 작업의 일부만 골라내기에 유용합니다.",
              "",
              "체리픽(cherry-pick)은 개별 커밋을 골라서 `HEAD`위에 떨어뜨릴 수 있습니다."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "이번 레벨을 통과하기 위해 어떤 방법을 쓰시든 자유입니다만, `main`브랜치가 `bugFix` 브랜치의 커밋을 일부 가져오게 해주세요."
            ]
          }
        }
      ]
    },
    "ro": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Commit-uri salvate local",
              "",
              "Iată o situație de dezvoltare care apare frecvent: încerc să găsesc un bug, dar este destul de greu de găsit. Pentru a mă ajuta în munca mea de detectiv, adaug câteva comenzi de debug și câteva instrucțiuni de printare.",
              "",
              "Toate aceste comenzi de depanare și instrucțiuni de printare sunt în propriile lor commit-uri. În cele din urmă, găsesc bug-ul, îl repar și mă bucur!",
              "",
              "Singura problemă este că acum trebuie să aduc `bugFix` înapoi în ramura `main`. Dacă pur și simplu fac un fast-forward la `main`, atunci `main` va primi toate instrucțiunile mele de depanare, ceea ce nu este de dorit. La sigur trebuie să existe o altă modalitate..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Trebuie să spunem lui git să copie doar unul dintre commit-uri. Aceasta este exact ca nivelurile anterioare de mutare a muncii -- putem folosi aceleași comenzi:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Pentru a atinge acest obiectiv."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Acesta este un nivel mai avansat, așa că lăsăm la discreția ta decizia de a alege ce comandă vrei să folosești, dar pentru a finaliza nivelul, asigură-te că `main` primește commit-ul la care se referă `bugFix`."
            ]
          }
        }
      ]
    },
    "bg": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Локално натрупани комити",
              "",
              "Ето една ситуация при разработка, която се случва често: опитвам се да проследя бъг, но той е доста неуловим. За да подпомогна детективската си работа, вмъквам няколко команди за дебъгване и няколко print израза.",
              "",
              "",
              "",
              "Всички тези команди за дебъгване / принтиране са в собствени комити. Накрая откривам бъга, поправям го и ликувам!",
              "",
              "Единственият проблем е, че сега трябва да върна моя `bugFix` обратно в клона `main`. Ако просто превъртя напред (`fast-forward`) `main`, тогава `main` ще получи всичките ми команди за дебъгване, което е нежелателно. Трябва да има друг начин..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Трябва да кажем на git да копира само един от комитите. Това е точно както в по-ранните нива за преместване на работа -- можем да използваме същите команди:",
              "",
              "",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "За да постигнем тази цел."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Това е по-късно ниво, така че ще оставим на вас да решите коя команда искате да използвате, но за да завършите нивото, уверете се, че `main` получава комита, към който сочи `bugFix`."
            ]
          }
        }
      ]
    },
    "ru_RU": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Вот ситуация, которая часто случается при разработке: мы пытаемся отследить ошибку, но она не очень очевидна. Для того, чтобы достичь успеха на этом поприще, мы используем несколько команд для отладки и вывода",
              "",
              "Каждая отладочная команда (команды) вывода находится в своём коммите. В итоге мы нашли ошибку, исправили её и порадовались!",
              "",
              "Но проблема в том, что мы хотим добавить в `main` только исправление ошибки из ветки `bugFix`. Если мы воспользуемся простым fast-forward, то в `main` попадут также отладочные команды. Должен быть другой способ..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Надо заставить git копировать только один из коммитов. Это почти как в предыдущем уровне – мы можем использовать уже известные нам команды: ",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Чтобы достичь желаемого результата."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "В этом уровне тебе решать, какую команду использовать, но чтобы закончить уровень, убедись, что в ветку `main` попал коммит, на который ссылается `bugFix`."
            ]
          }
        }
      ]
    },
    "uk": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Локально складені коміти",
              "",
              "Ось ситуація з життя рядового програміста: я намагаюся відслідкувати баг, але це не завжди вдається. Щоб допомогти собі, я додаю кілька дебаг-команд та ще кілька println'ів.",
              "",
              "Всі ці команди для відлагодження та виводу даних знаходяться в своїх власних комітах. Врешті-решт я знаходжу баг, фікшу його та щиро радію!",
              "",
              "От тільки лишається проблема, що потрібно мій фікс перенести з `bugFix` назад в гілку `main`. Якщо я просто зроблю фастфорвард (fast-forwarded) в `main`, тоді в `main` потраплять всі мої println'и, що є зайвим. Має бути інший шлях..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ми маємо сказати гіту скопіювати лише один коміт. Це все те ж саме, що й у попередніх рівнях, і ми можемо використати ті ж самі команди:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "для досягнення мети."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "На цьому рівні Вам вирішувати якими командами користуватися, але щоб пройти цей рівень, впевнись що в `main` потрапить коміт, на який посилається `bugFix`."
            ]
          }
        }
      ]
    },
    "vi": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Commit xếp chồng cục bộ",
              "",
              "Có tình huống thế này thường hay xảy ra trong quá trình phát triển: Tôi đang cố dò lỗi nhưng mà nó lại khá khó tìm. Để hỗ trợ cho việc này, tôi thêm vào vài dòng lệnh gỡ lỗi và lệnh in.",
              "",
              "Mấy lệnh gỡ lỗi và in này nằm yên trong commit của chúng. Cuối cùng thì tôi cũng tìm ra lỗi, gỡ xong, ngon rồi!",
              "",
              "Bây giờ thì lại phải đưa `bugFix` trở về nhánh `main`. Nếu mà đơn giản dùng fast-forwarded lên `main`, thì `main` lại có tất cả các lệnh gỡ lỗi kia, chẳng muốn chút nào. Phải có cách khác chứ nhỉ..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ta cần phải bảo Git chỉ sao chép 1 commit thôi. Điều này giống với cấp độ trước về điều chỉnh vị trí -- ta có thể dùng các câu lệnh tương tự:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Để đạt được mục tiêu này."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bây giờ là cấp độ cao hơn rồi nên bạn hãy tự quyết định nên dùng câu lệnh nào, nhưng để hoàn thành được cấp độ, hãy đàm bảo rằng `main` nhận được commit mà `bugFix` tham chiếu tới."
            ]
          }
        }
      ]
    },
    "sl_SI": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Lokalno naloženi commiti",
              "",
              "Tu je razvijalska situacija, ki se zgodi pogosto: Hočem najti bug, ampak se kar izmika. V pomoč mojemu detektivskemu delu, sem dodal nekaj ukazov za debuggiranje in izpis.",
              "",
              "Vsi te ukazi za debuggiranje / izpisovanje so v svojih commitih. Končno odkrijem bug, ga popravim in se veselim!",
              "",
              "Edini problem je, da morem sedaj spraviti moj `bugFix` nazaj v `main` branch. Če uporabim samo fast-forward na `masterju`, potem bi `main` vseboval vse moje debug vrstice, česar si ne želim. Mora obstajati še neka druga pot ..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Gitu moramo povedati naj skopira čez samo en commit. To je podobno stopnjam prej, ko smo premikali delo okoli -- uporabimo lahko iste ukaze:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "da dosežemo ta cilj."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Tebi prepuščam, da se odločiš, kateri ukaz boš uporabil, da končaš stopnjo. Poskrbi samo, da `main` dobi commit na katerega kaže `bugFix` referenca."
            ]
          }
        }
      ]
    },
    "pl": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Lokalnie nałożone commity",
              "",
              "Oto sytuacja, która często się zdarza podczas pisania kodu: próbuję wytropić buga, ale jest on nieuchwytny. Aby pomóc sobie w poszukiwaniach, dodaję kilka poleceń debugowania i kilka instrukcji print.",
              "",
              "Wszystkie te polecenia debugowania / drukowania znajdują się w osobnych commitach. W końcu namierzam błąd, naprawiam go i cieszę się!",
              "",
              "Jedynym problemem jest to, że teraz muszę przywrócić mój `bugFix` do gałęzi `main`. Jeśli po prostu zrobiłbym fast-foward `main`, wtedy `main` dostałby wszystkie moje deklaracje debugowania, a tego bym nie chciał. Musi być na to inny sposób..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Musimy powiedzieć Gitowi, żeby skopiował tylko jeden z commitów. Dokładnie w ten sam sposób jak we wcześniejszych poziomach z przenoszeniem pracy -- używając tych samych poleceń:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "aby osiągnać ten cel."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Jest to wyższy poziom, więc pozostawimy ci decyzję, której komendy chcesz użyć, ale aby ukończyć poziom, upewnij się, że `main` otrzyma commit, do którego odwołuje się `bugFix`."
            ]
          }
        }
      ]
    },
    "it_IT": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Commit impilati localmente",
              "",
              "Ecco una situazione che accade spesso in fase di sviluppo: Sto cercando di scovare un bug. Per aiutarmi nel mio lavoro di detective, inserisco alcuni comandi per il debug e alcune print per fare stampe.",
              "",
              "Questi comandi aggiunti per il debug vengono salvati con un commit loro dedicato. Finalmente riesco a beccare il bug, sistemo il tutto, e brindo!",
              "",
              "Ora l'unico problema è che devo salvare il lavoro di `bugFix` nel ramo `main`. Se eseguo un semplice fast-forwarded `main`, allora il `main` andrebbe a prendere anche tutto ciò che è stato aggiunto per il debug. Se solo ci fosse un altro modo..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Dobbiamo dire a Git di fare la copia di un solo commit. Questo assomiglia a quanto visto in precedenza -- possiamo riusare gli stessi comandi:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Per raggiungere l'obiettivo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Questo è un livello più avanzato, lascerò a te la libertà di decidere quale comando usare, ma per concludere il livello, assicurati che `main` riceva il commit puntato da `bugFix`."
            ]
          }
        }
      ]
    },
    "ta_IN": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## உள்ளூரியாக அடுக்கப்பட்ட commits",
              "",
              "இங்கே அடிக்கடி நிகழும் ஒரு மேம்பாட்டு நிலைமை: நான் ஒரு பிழையை கண்டறிய முயற்சி செய்கிறேன், ஆனால் அது மிகவும் பிடிக்க முடியாதது. எனது விசாரணை பணிக்கு உதவ, நான் சில டிபக் கமாண்டுகளை மற்றும் சில பிரிண்ட் அறிக்கைகளை சேர்க்கிறேன்.",
              "",
              "இந்த அனைத்து டிபக்/பிரிண்ட் அறிக்கைகளும் தனிப்பட்ட commitகளில் உள்ளன. இறுதியாக, நான் பிழையை கண்டறிந்து சரிசெய்து மகிழ்ச்சியடைந்தேன்!",
              "",
              "ஒரே பிரச்சனை என்னவென்றால், நான் என் `bugFix` ஐ `main` கிளைக்கு திரும்பப் போட வேண்டும். நான் வெறும் fast-forward செய்வதாக இருந்தால், `main` கிளை அனைத்தும் எனது டிபக் அறிக்கைகளைப் பெறும், இது விரும்பத்தக்கதல்ல. மற்றொரு வழி இருக்க வேண்டும்..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "நாம் git ஐ ஒரு commit ஐ மட்டும் நகலெடுக்கச் சொல்ல வேண்டும். இது முந்தைய நிலைகளில் வேலைகளை நகர்த்துவதற்கு மாறுபட்டது - அதே கட்டளைகளை நாம் பயன்படுத்தலாம்:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "இந்த இலக்கை அடைய."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "இது ஒரு பின்னேட்ட நிலை என்பதால், நீங்கள் எந்த கட்டளையை பயன்படுத்த விரும்புகிறீர்கள் என்பதை நீங்கள் தீர்மானிக்க முடியும், ஆனால் நிலையை முடிக்க, `bugFix` குறிப்பிடும் commit ஐ `main` பெறுவதில் உறுதி செய்யவும்."
            ]
          }
        }
      ]
    },
    "te_IN": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## ఒకే ఒక commit ను తీసుకోవడం",
              "",
              "Interactive rebase చాలా శక్తివంతంగా ఉంటుంది, కానీ మనకు అవసరమైనది ఒకే ఒక commit ను తీసుకోవడం."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "మీరు `git cherry-pick` ను ఉపయోగించి ఒక specific commit ను తీసుకోవచ్చు."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "ఇది advanced level, కాబట్టి మీరు ఏ command ఉపయోగించాలనుకుంటున్నారో మీ ఇష్టం, కానీ `bugFix` సూచించే commit ను `main` పొందేలా చూడండి."
            ]
          }
        }
      ]
    },
    "tr_TR": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Yerel Olarak Birikmiş Commitler",
              "",
              "Şu sıkça karşılaşılan bir geliştirme senaryosudur: Bir hatayı izlemeye çalışıyorum, ancak bu hata oldukça belirsiz. Dedektiflik çalışmalarıma yardımcı olmak için bazı hata ayıklama komutları ve yazdırma ifadeleri eklerim.",
              "",
              "Bu hata ayıklama veya yazdırma ifadeleri, her biri kendi commit'lerine sahiptir. Sonunda hatayı bulurum, düzeltirim ve sevinirim!",
              "",
              "Tek sorun şu ki şimdi `bugFix` branch'imdeki çalışmayı `main` branch'ine geri almam gerekiyor. Eğer sadece `main` branch'ini fast-forward yaparsam, `main` branch'i tüm hata ayıklama ifadelerimi de alır ki bu istenmeyen bir durumdur. Bunun için başka bir yol bulunmalıdır..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git'e sadece bir commit'i kopyalamasını söylememiz gerekiyor. Bu, daha önce yaptığımız işleri taşımak için yaptığımız işlemler gibi, orada kullandığımız;",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "komutlarını burada da kullanabiliriz."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu biraz daha ileri bir seviye olduğundan hangi komutu kullanmak istediğiniz size kalmış, ancak seviyeyi tamamlamak için `main`'in, `bugFix`'in işaret ettiği commit'i alması gerektiğinden emin olun."
            ]
          }
        }
      ]
    },
    "hu_HU": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Helyi commitok halmaza",
              "",
              "Íme egy fejlesztési helyzet, ami elég gyakran előfordul: nyomon követek egy hibát, de az igen nehezen megfogható. Detektív munkám segítéséhez beillesztek néhány debug parancsot és néhány print utasítást.",
              "",
              "Ezek a debug/print utasítások mind külön commitokban vannak. Végül megtalálom a hibát, kijavítom, és örülök!",
              "",
              "Az egyetlen probléma az, hogy most a `bugFix`-et vissza kell juttatnom a `main` ágba. Ha egyszerűen fast-forward-olom a `main`-t, akkor a `main` megkapja az összes debug utasítást is, ami nem kívánatos. Kell lennie más megoldásnak is..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Azt kell mondanunk a gitnek, hogy csak az egyik commitot másolja át. Ez ugyanolyan, mint a korábbi szinteken a munka mozgatása -- ugyanazokat a parancsokat használhatjuk:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "A cél elérése érdekében."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ez egy haladóbb szint, ezért rád bízzuk, hogy melyik parancsot szeretnéd használni, de a szint teljesítéséhez gondoskodj arról, hogy a `main` megkapja azt a commitot, amelyre a `bugFix` mutat."
            ]
          }
        }
      ]
    },
    "az": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Lokal olaraq üst-üstə yığılmış commit-lər",
              "",
              "Tez-tez rast gəlinən development vəziyyəti: bir bug-ı izləməyə çalışıram, amma o kifayət qədər çətin tapılandır. Detektiv işimə kömək etmək üçün bir neçə debug əmri və bir neçə print ifadəsi əlavə edirəm.",
              "",
              "Bütün bu debugging / print ifadələri öz commit-lərindədir. Nəhayət bug-ı tapıram, düzəldirəm və sevinirəm!",
              "",
              "Yeganə problem odur ki, indi `bugFix`-i `main` branch-ına qaytarmalıyam. Əgər sadəcə `main`-i fast-forward etsəm, onda `main` bütün debug ifadələrimi alacaq ki, bu da arzuolunmazdır. Mütləq başqa bir yol olmalıdır..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git-ə deməliyik ki, commit-lərdən yalnız birini kopyalasın. Bu, işi daşımaqla bağlı əvvəlki bölümlərlə eynidir -- eyni əmrlərdən istifadə edə bilərik:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Bu məqsədə çatmaq üçün."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu, sonrakı bölümlərdən biridir, ona görə də hansı əmrdən istifadə etmək istədiyini sənə buraxırıq, amma bölümü bitirmək üçün `main`-in `bugFix`-in işarə etdiyi commit-i aldığından əmin ol."
            ]
          }
        }
      ]
    },
    "bn_BD": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## স্থানীয়ভাবে স্তূপ করা commit",
              "",
              "ডেভেলপমেন্টে প্রায়ই এমন একটি পরিস্থিতি হয়: আমি একটি bug খুঁজে বের করার চেষ্টা করছি, কিন্তু সেটা বেশ লুকোচুরি খেলছে। আমার গোয়েন্দাগিরিতে সাহায্য করতে আমি কিছু debug কমান্ড আর কিছু print statement বসিয়ে দিই।",
              "",
              "এই সব debugging / print statement নিজ নিজ commit-এ আছে। অবশেষে আমি bug-টি খুঁজে পাই, ঠিক করি এবং আনন্দ করি!",
              "",
              "একমাত্র সমস্যা হলো, এখন আমার `bugFix`-কে আবার `main` branch-এ আনতে হবে। আমি যদি সরাসরি `main`-কে fast-forward করে দিই, তাহলে `main`-এ আমার সব debug statement-ও চলে আসবে, যা কাম্য নয়। নিশ্চয়ই অন্য কোনো উপায় আছে..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "আমাদের git-কে বলতে হবে যেন শুধু একটি commit কপি করে। এটা ঠিক আগের সেই কাজ সরানোর level-গুলোর মতোই -- আমরা একই কমান্ডগুলো ব্যবহার করতে পারি:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "এই লক্ষ্যে পৌঁছানোর জন্য।"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "এটি পরের দিকের একটি level, তাই কোন কমান্ড ব্যবহার করবে তা তোমার সিদ্ধান্তের ওপর ছেড়ে দিচ্ছি, তবে level সম্পূর্ণ করতে নিশ্চিত করো যে `bugFix` যে commit-কে নির্দেশ করছে, `main` সেটি পাচ্ছে।"
            ]
          }
        }
      ]
    },
    "id_ID": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Commit yang bertumpuk di lokal",
              "",
              "Berikut situasi pengembangan yang sering terjadi: aku sedang berusaha melacak bug yang licin banget. Untuk membantu kerja detektifku, aku menambahkan beberapa perintah debug dan pernyataan print.",
              "",
              "Semua perintah debug / print itu tersimpan dalam commit-commit terpisah. Akhirnya aku menemukan bug-nya, memperbaikinya, dan bersorak lega!",
              "",
              "Satu-satunya masalah adalah aku sekarang harus memasukkan `bugFix` kembali ke branch `main`. Kalau aku langsung fast-forward `main`, maka `main` akan ikut kemasukan semua commit debug tadi -- jelas tidak kita inginkan. Pasti ada cara lain..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Kita perlu menyuruh git untuk menyalin satu commit itu saja. Ini persis seperti level-level sebelumnya tentang memindahkan pekerjaan -- kita bisa memakai perintah yang sama:",
              "",
              "* `git rebase -i`",
              "* `git cherry-pick`",
              "",
              "Untuk mencapai tujuan ini."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Karena ini sudah level lanjutan, kami serahkan padamu mau memilih perintah yang mana, tetapi untuk menyelesaikan level ini, pastikan `main` menerima commit yang dirujuk oleh `bugFix`."
            ]
          }
        }
      ]
    }
  }
};
