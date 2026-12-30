exports.level = {
  "goalTreeString": "%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C4%27%22%2C%22id%22%3A%22main%22%7D%2C%22overHere%22%3A%7B%22target%22%3A%22C1%22%2C%22id%22%3A%22overHere%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C4%22%3A%7B%22parents%22%3A%5B%22C3%22%5D%2C%22id%22%3A%22C4%22%7D%2C%22C5%22%3A%7B%22parents%22%3A%5B%22C4%22%5D%2C%22id%22%3A%22C5%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%27%22%7D%2C%22C5%27%22%3A%7B%22parents%22%3A%5B%22C3%27%22%5D%2C%22id%22%3A%22C5%27%22%7D%2C%22C4%27%22%3A%7B%22parents%22%3A%5B%22C5%27%22%5D%2C%22id%22%3A%22C4%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D",
  "solutionCommand": "git rebase -i overHere --solution-ordering C3,C5,C4",
  "compareOnlyMainHashAgnostic": true,
  "disabledMap": {
    "git cherry-pick": true
  },
  "startTree": "{\"branches\":{\"main\":{\"target\":\"C5\",\"id\":\"main\"},\"overHere\":{\"target\":\"C1\",\"id\":\"overHere\"}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"},\"C2\":{\"parents\":[\"C1\"],\"id\":\"C2\"},\"C3\":{\"parents\":[\"C2\"],\"id\":\"C3\"},\"C4\":{\"parents\":[\"C3\"],\"id\":\"C4\"},\"C5\":{\"parents\":[\"C4\"],\"id\":\"C5\"}},\"HEAD\":{\"target\":\"main\",\"id\":\"HEAD\"}}",
  "hint": {
    "en_US": "you can use either branches or relative refs (HEAD~) to specify the rebase target",
    "fa": "می‌تونی از شاخه‌ها یا ارجاعات نسبی (HEAD~) برای تعیین هدف rebase استفاده کنی",
    "es_AR": "podés usar tanto ramas como referencias relativas (HEAD~) para especificar el objetivo del rebase",
    "es_ES": "puedes usar tanto ramas como referencias relativas (HEAD~) para especificar el objetivo del rebase",
    "es_MX": "puedes usar tanto ramas como referencias relativas (HEAD~) para especificar el objetivo del rebase",
    "pt_BR": "Você pode usar branches ou referências relativas (HEAD~) para especificar o alvo do rebase",
    "pt_PT": "podes usar branches ou referências relativas (HEAD~) para indicar o alvo do rebase",
    "gl": "Podes usar ramas ou referencias relativas (HEAD~) para especificar o obxectivo do rebase",
    "de_DE": "Du kannst entweder Branches oder relative Ref-Angaben (z.B. HEAD~) benutzen, um das Ziel des Rebase anzugeben.",
    "fr_FR": "Vous pouvez utiliser soit les branches, soit les références relatives (HEAD~) pour spécifier la cible à rebaser",
    "zh_CN": "branch 或者是相对位置（HEAD~）都可以用來指定 rebase 的目标",
    "zh_TW": "你可以指定 branch 或者是相對位置（HEAD~）來表示 rebase 的目標",
    "ro": "Poți folosi fie ramuri, fie referințe relative (HEAD~) pentru a specifica ținta rebase-ului",
    "bg": "Можеш да използваш както имена на бранчове, така и относителни референции (HEAD~), за да укажеш целта на rebase",
    "ru_RU": "Можно использовать либо ветки, либо относительные ссылки (HEAD~), чтобы указать цель для Rebase",
    "ja": "リベースする対象の指定には、ブランチ名や相対リファレンス(HEAD~)が使えます",
    "ko": "리베이스할 타겟으로 브랜치나 상대 참조(HEAD~)를 사용할 수 있습니다",
    "uk": "Ви можете використовувати гілки чи відносні посилання (HEAD~) щоб вказувати ціль для rebase",
    "vi": "bạn có thể sử dụng tham chiếu tương đối (HEAD~) hoặc nhánh để chỉ định mục tiêu rebase",
    "sl_SI": "Uporabiš lahko bilokateri branch ali relativno referenco (HEAD~), da določiš cilj za rebase.",
    "it_IT": "Puoi usare sia i rami che i riferimenti relativi (HEAD~) per specificare l'obiettivo del rebase",
    "pl": "Możesz użyć gałęzi lub referencji względnych (HEAD~), aby określić cel rebase'a",
    "ta_IN": "நீங்கள் rebase இலக்கை குறிப்பதற்கு கிளைகள் அல்லது பொருந்திய ரெஃபரன்ஸ்கள் (HEAD~) பயன்படுத்த முடியும்",
    "te_IN": "మీరు rebase లక్ష్యాన్ని సూచించడానికి branches లేదా relative references (HEAD~) ఉపయోగించవచ్చు",
    "hi_IN": "rebase का target बताने के लिए आप branches या relative references (HEAD~) में से कुछ भी इस्तेमाल कर सकते हैं",
    "tr_TR": "Rebase hedefini belirtmek için ya dalları ya da göreli referansları (HEAD~) kullanabilirsiniz",
    "hu_HU": "A rebase célját megadhatod branchekkel vagy relatív hivatkozásokkal (HEAD~)",
    "az": "Rebase hədəfini göstərmək üçün branch-lardan və ya nisbi ref-lərdən (HEAD~) istifadə edə bilərsən",
    "bn_BD": "rebase-এর লক্ষ্য নির্দিষ্ট করতে তুমি branch অথবা আপেক্ষিক রেফারেন্স (HEAD~) যেকোনোটি ব্যবহার করতে পারো",
    "id_ID": "kamu bisa memakai branch atau relative ref (HEAD~) untuk menentukan target rebase"
  },
  "name": {
    "en_US": "Interactive Rebase Intro",
    "fa": "معرفی Interactive Rebase",
    "es_AR": "Introducción al rebase interactivo",
    "es_ES": "Introducción al rebase interactivo",
    "es_MX": "Introducción al rebase interactivo",
    "pt_BR": "Introdução ao rebase interativo",
    "pt_PT": "Introdução ao rebase interativo",
    "gl": "Introducción ó rebase interativo",
    "de_DE": "Einführung in Interaktives Rebase",
    "ja": "インタラクティブrebase入門",
    "fr_FR": "Introduction au rebase interactif",
    "zh_CN": "交互式 rebase",
    "zh_TW": "介紹互動式的 rebase",
    "ro": "Introducere în rebase interactiv",
    "bg": "Въведение в интерактивния rebase",
    "ru_RU": "Введение в интерактивный Rebase",
    "ko": "인터랙티브 리베이스 소개",
    "uk": "Знайомство з інтерактивним rebase",
    "vi": "Giới thiệu về rebase tương tác",
    "sl_SI": "Interaktivni uvod v Rebase",
    "it_IT": "Introduzione al rebase interattivo",
    "pl": "Wprowadzenie do interaktywnego rebase'a",
    "ta_IN": "இன்டராக்டிவ் ரீபெஸ் அறிமுகம்",
    "te_IN": "ఇంటరాక్టివ్ Rebase పరిచయం",
    "hi_IN": "Interactive Rebase का परिचय",
    "tr_TR": "Etkileşimli Rebase'e Giriş",
    "hu_HU": "Interaktív rebase bevezetés",
    "az": "İnteraktiv Rebase-yə giriş",
    "bn_BD": "Interactive Rebase-এর পরিচিতি",
    "id_ID": "Pengenalan Interactive Rebase"
  },
  "goalCheckReason": {
    "en_US": "Only main is checked here, and commit names are compared loosely. There is more than one valid way to reach this goal, and the other branches and the number of apostrophes on copied commits can end up different, so we only compare the shape of the main branch.",
    "ar": "يُفحص هنا الفرع main فقط، وتُقارن أسماء commits بشكل مرن. هناك أكثر من طريقة صحيحة لبلوغ هذا الهدف، وقد تختلف الفروع الأخرى وعدد علامات الفاصلة العليا في commits المنسوخة، لذلك نقارن شكل الفرع main فقط.",
    "bn_BD": "এখানে শুধু main যাচাই করা হয়, এবং commit-এর নাম শিথিলভাবে তুলনা করা হয়। এই লক্ষ্যে পৌঁছানোর একাধিক বৈধ উপায় আছে, এবং অন্য branch-গুলো ও কপি করা commit-এর অ্যাপোস্ট্রফির সংখ্যা আলাদা হতে পারে, তাই আমরা শুধু main branch-এর গঠন তুলনা করি।",
    "hi_IN": "यहाँ सिर्फ main check होती है, और commit के नामों की तुलना ढीले ढंग से की जाती है। इस goal तक पहुँचने के एक से ज़्यादा सही तरीके हैं, और बाकी branches तथा copy किए गए commits पर apostrophes की संख्या अलग हो सकती है, इसलिए हम सिर्फ main branch के आकार की तुलना करते हैं।",
    "bg": "Тук се проверява само main, а имената на комитите се сравняват свободно. Има повече от един валиден начин да стигнеш до тази цел, а другите клонове и броят на апострофите при копираните комити може да се различават, затова сравняваме само формата на клона main.",
    "fa": "اینجا فقط main بررسی می‌شه و اسم commitها به‌صورت منعطف مقایسه می‌شن. بیش از یک راه درست برای رسیدن به این هدف هست و شاخه‌های دیگه و تعداد آپاستروف‌های commitهای کپی‌شده ممکنه فرق کنن، برای همین فقط شکل شاخه main رو مقایسه می‌کنیم.",
    "fr_FR": "Seule la branche main est vérifiée ici, et les noms des commits sont comparés de façon souple. Il existe plus d'une façon valide d'atteindre cet objectif, et les autres branches ainsi que le nombre d'apostrophes des commits copiés peuvent différer ; on compare donc uniquement la forme de la branche main.",
    "de_DE": "Hier wird nur main geprüft, und Commit-Namen werden nur locker verglichen. Es gibt mehr als einen gültigen Weg zu diesem Ziel, und die anderen Branches sowie die Anzahl der Apostrophe bei kopierten Commits können abweichen, deshalb vergleichen wir nur die Form des Branches main.",
    "es_AR": "Acá sólo se chequea main, y los nombres de los commits se comparan de forma flexible. Hay más de una manera válida de llegar a este objetivo, y las otras ramas y la cantidad de apóstrofes en los commits copiados pueden terminar distintas, así que sólo comparamos la forma de la rama main.",
    "es_MX": "Aquí sólo se inspecciona main, y los nombres de los commits se comparan de forma flexible. Hay más de una manera válida de llegar a este objetivo, y las otras ramas y la cantidad de apóstrofos en los commits copiados pueden terminar distintas, así que sólo comparamos la forma de la rama main.",
    "es_ES": "Aquí sólo se comprueba main, y los nombres de los commits se comparan de forma flexible. Hay más de una forma válida de llegar a este objetivo, y las otras ramas y el número de apóstrofos de los commits copiados pueden acabar distintos, así que sólo comparamos la forma de la rama main.",
    "pt_BR": "Aqui apenas a main é verificada, e os nomes dos commits são comparados de forma flexível. Há mais de uma maneira válida de chegar a este objetivo, e as outras branches e o número de apóstrofos nos commits copiados podem acabar diferentes, então comparamos apenas o formato da branch main.",
    "pt_PT": "Aqui só o main é verificado, e os nomes dos commits são comparados de forma flexível. Há mais do que uma maneira válida de chegar a este objetivo, e os outros branches e o número de apóstrofos nos commits copiados podem acabar diferentes, por isso só comparamos a forma do branch main.",
    "gl": "Aquí só se verifica a main, e os nomes dos commits compáranse de forma flexible. Hai máis dunha forma válida de chegar a este obxectivo, e as outras ramas e o número de apóstrofos nos commits copiados poden acabar sendo distintos, así que só comparamos a forma da rama main.",
    "zh_CN": "这里只检查 main 分支，并且对提交名称进行宽松比较。达成这个目标的有效方式不止一种，其他分支以及被复制提交上的撇号数量最终可能不同，所以我们只比较 main 分支的形状。",
    "zh_TW": "這裡只會檢查 main，而且 commit 名稱是用寬鬆的方式比較。要達成這個目標有不只一種有效的方法，其他 branch 以及被複製的 commit 上的撇號數量最後可能不同，所以我們只比較 main branch 的形狀。",
    "ja": "ここではmainだけがチェックされ、コミット名は厳密には比較されません。このゴールに到達する正しい方法は複数あり、他のブランチやコピーされたコミットのアポストロフィの数は異なる場合があるため、mainブランチの形だけを比較します。",
    "ro": "Aici este verificată doar ramura main, iar numele commit-urilor sunt comparate flexibil. Există mai multe moduri valide de a ajunge la acest obiectiv, iar celelalte ramuri și numărul de apostrofuri de pe commit-urile copiate pot ajunge diferite, așa că comparăm doar forma ramurii main.",
    "ru_RU": "Здесь проверяется только ветка main, а имена коммитов сравниваются нестрого. Достичь этой цели можно не одним способом, и остальные ветки и количество апострофов у скопированных коммитов могут получиться разными, поэтому сравнивается только форма ветки main.",
    "uk": "Тут перевіряється лише гілка main, а імена комітів порівнюються нестрого. Досягти цієї цілі можна не одним способом, і інші гілки та кількість апострофів у скопійованих комітах можуть вийти різними, тому порівнюється лише форма гілки main.",
    "ko": "여기서는 main만 검사하며, 커밋 이름은 느슨하게 비교합니다. 이 목표에 도달하는 올바른 방법은 여러 가지이고, 다른 브랜치와 복사된 커밋의 어포스트로피 개수는 달라질 수 있으므로, main 브랜치의 모양만 비교합니다.",
    "vi": "Ở đây chỉ kiểm tra main, và tên commit được so sánh một cách lỏng lẻo. Có nhiều hơn một cách hợp lệ để đạt mục tiêu này, các nhánh khác và số dấu nháy đơn trên các commit được sao chép có thể khác nhau, nên chúng tôi chỉ so sánh hình dạng của nhánh main.",
    "sl_SI": "Tukaj se preverja samo main, imena commitov pa se primerjajo ohlapno. Do tega cilja vodi več veljavnih poti, drugi branchi in število opuščajev na kopiranih commitih pa se lahko razlikujejo, zato primerjamo samo obliko brancha main.",
    "pl": "Tutaj sprawdzana jest tylko gałąź main, a nazwy commitów są porównywane luźno. Do tego celu prowadzi więcej niż jedna poprawna droga, a pozostałe gałęzie i liczba apostrofów na skopiowanych commitach mogą się różnić, więc porównujemy tylko kształt gałęzi main.",
    "it_IT": "Qui viene controllato solo main e i nomi dei commit vengono confrontati in modo approssimativo. Esiste più di un modo valido per raggiungere questo obiettivo, e gli altri rami e il numero di apostrofi sui commit copiati possono risultare diversi, quindi confrontiamo solo la forma del ramo main.",
    "ta_IN": "இங்கே main மட்டுமே சரிபார்க்கப்படுகிறது, commit பெயர்கள் தளர்வாக ஒப்பிடப்படுகின்றன. இந்த இலக்கை அடைய ஒன்றுக்கு மேற்பட்ட சரியான வழிகள் உள்ளன, நகலெடுத்த commit-களில் மற்ற கிளைகளும் அப்போஸ்ட்ரோபிகளின் எண்ணிக்கையும் வேறுபடலாம், எனவே main கிளையின் வடிவத்தை மட்டுமே ஒப்பிடுகிறோம்.",
    "te_IN": "ఇక్కడ main మాత్రమే చెక్ చేయబడుతుంది, commit పేర్లు సడలింపుగా పోల్చబడతాయి. ఈ లక్ష్యాన్ని చేరుకోవడానికి ఒకటి కంటే ఎక్కువ సరైన మార్గాలు ఉన్నాయి, కాపీ చేసిన commits పై ఇతర branches మరియు అపాస్ట్రఫీల సంఖ్య భిన్నంగా ఉండవచ్చు, కాబట్టి main branch ఆకారాన్ని మాత్రమే పోలుస్తాము.",
    "tr_TR": "Burada yalnızca main kontrol edilir ve commit isimleri esnek biçimde karşılaştırılır. Bu hedefe ulaşmanın birden fazla geçerli yolu vardır; diğer dallar ve kopyalanan commit'lerdeki kesme işareti sayısı farklı olabilir, bu yüzden yalnızca main dalının şeklini karşılaştırırız.",
    "hu_HU": "Itt csak a main van ellenőrizve, a commit nevek összehasonlítása pedig laza. Több érvényes módja is van a cél elérésének, és a többi ág, valamint a másolt commitok aposztrófjainak száma eltérhet, ezért csak a main ág alakját hasonlítjuk össze.",
    "az": "Burada yalnız main yoxlanılır və commit adları sərbəst şəkildə müqayisə olunur. Bu hədəfə çatmağın birdən çox düzgün yolu var, digər branch-lar və köçürülmüş commit-lərdəki apostrofların sayı fərqli ola bilər, ona görə yalnız main branch-ının formasını müqayisə edirik.",
    "id_ID": "Di sini hanya main yang diperiksa, dan nama commit dibandingkan secara longgar. Ada lebih dari satu cara yang valid untuk mencapai tujuan ini, dan branch lain serta jumlah apostrof pada commit hasil salinan bisa berbeda, jadi kami hanya membandingkan bentuk branch main."
  },
  "startDialog": {
    "en_US": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Interactive Rebase",
              "",
              "Git cherry-pick is great when you know which commits you want (_and_ you know their corresponding hashes) -- it's hard to beat the simplicity it provides.",
              "",
              "But what about the situation where you don't know what commits you want? Thankfully git has you covered there as well! We can use interactive rebasing for this -- it's the best way to review a series of commits you're about to rebase.",
              "",
              "Let's dive into the details..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "All interactive rebase means is that Git is using the `rebase` command with the `-i` option.",
              "",
              "If you include this option, git will open up a UI to show you which commits are about to be copied below the target of the rebase. It also shows their commit hashes and messages, which is great for getting a bearing on what's what.",
              "",
              "For \"real\" git, the UI window means opening up a file in a text editor like `vim`. For our purposes, I've built a small dialog window that behaves the same way."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "When the interactive rebase dialog opens, you have the ability to do two things in our educational application:",
              "",
              "* You can reorder commits simply by changing their order in the UI (via dragging and dropping with the mouse).",
              "* You can choose to keep all commits or drop specific ones. When the dialog opens, each commit is set to be included by the `pick` button next to it being active. To drop a commit, toggle off its `pick` button.",
              "",
              "*It is worth mentioning that in the real git interactive rebase you can do many more things like squashing (combining) commits, amending commit messages, and even editing the commits themselves. For our purposes though we will focus on these two operations above.*",
              "",
              "Great! Let's see an example."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "When you hit the button, an interactive rebase window will appear. Reorder some commits around (or feel free to unpick some) and see the result!"
            ],
            "afterMarkdowns": [
              "Boom! Git copied down commits in the exact same way you specified through the UI."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "To finish this level, do an interactive rebase and achieve the order shown in the goal visualization. Remember you can always `undo` or `reset` to fix mistakes :D"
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
              "## Git Interactive Rebase",
              "",
              "Git cherry-pick तब बहुत बढ़िया है जब आपको पता हो कि आपको कौन-से commits चाहिए (_और_ उनके hashes भी पता हों) -- इसकी सिंपlicity से बेहतर कुछ नहीं।",
              "",
              "लेकिन अगर आपको पता नहीं कि आपको कौन-से commits चाहिए तो? शुक्रिया, git ने वहां भी आपको सोच रखा है! इसके लिए हम interactive rebasing इस्तेमाल कर सकते हैं -- जिन commits को आप rebase करने जा रहे हैं, उन्हें review करने का यह सबसे अच्छा तरीका है।",
              "",
              "चलिए बारीकी में उतरते हैं..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Interactive rebase का यही मतलब है कि Git `rebase` कमांड को `-i` option के साथ इस्तेमाल कर रहा है।",
              "",
              "अगर आप यह option जोड़ते हैं, तो git एक UI खोलेगा जिसमें दिखेगा कि कौन-से commits rebase के target के नीचे copy होने वाले हैं। यह उनके commit hashes और messages भी दिखाता है, जिससे यह समझने में आसानी होती है कि क्या क्या है।",
              "",
              "\"असली\" git में, यह UI window का मतलब है कि एक file `vim` जैसे text editor में खुलती है। हमारी ज़रूरत के लिए मैंने एक छोटा dialog window बनाया है जो उसी तरह काम करता है।"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "जब interactive rebase का dialog खुलता है, तो आप इस educational app में दो काम कर सकते हैं:",
              "",
              "* आप commits का क्रम बदल सकते हैं, बस UI में उनकी जगह बदलकर (माउस से drag करके छोड़ देकर)।",
              "* आप चुन सकते हैं कि सारे commits रखने हैं या कुछ खास commits हटाने हैं। Dialog खुलने पर हर commit शामिल होने के लिए सेट रहता है, उसके पास वाला `pick` बटन चालू रहता है। किसी commit को हटाने के लिए उसका `pick` बटन बंद कर दें।",
              "",
              "*बात करने लायक है कि असली git के interactive rebase में आप बहुत कुछ और भी कर सकते हैं, जैसे commits को squash करना (आपस में जोड़ना), commit messages बदलना, और commits को खुद भी edit करना। लेकिन हमारी ज़रूरत के लिए हम ऊपर वाले इन दो operations पर ध्यान देंगे।*",
              "",
              "बढ़िया! चलिए एक example देखते हैं।"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "जैसे ही आप बटन दबाएंगे, एक interactive rebase window खुलेगा। कुछ commits का क्रम बदलें (या मन चाहे तो कुछ commits को unpick कर दें) और नतीजा देखें!"
            ],
            "afterMarkdowns": [
              "धमाका! Git ने commits को बिल्कुल उसी तरह copy किया जैसा आपने UI से बताया था।"
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "यह लेवल पूरा करने के लिए एक interactive rebase करें और goal visualization में दिखाया गया क्रम बनाएं। याद रखें, गलती हो जाए तो आप कभी भी `undo` या `reset` कर सकते हैं :D"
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
              "## دستور Git Interactive Rebase",
              "",
              "دستور git cherry-pick زمانی عالی است که می‌دانید کدام کامیت‌ها را می‌خواهید (_و_ هش‌های مربوط به آن‌ها را هم می‌دانید) -- سادگی آن بی‌نظیر است.",
              "",
              "اما در شرایطی که نمی‌دانید کدام کامیت‌ها را می‌خواهید چطور؟ خوشبختانه git اینجا هم به کمکتان می‌آید! ما می‌توانیم از interactive rebase (ریبیس تعاملی) برای این کار استفاده کنیم -- این بهترین راه برای بازبینی یک سری از کامیت‌هایی است که می‌خواهید rebase کنید.",
              "",
              "بیایید وارد جزئیات شویم..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "منظور از interactive rebase فقط این است که Git از دستور `rebase` با گزینه `-i` استفاده می‌کند.",
              "",
              "اگر این گزینه را اضافه کنید، git یک رابط کاربری باز می‌کند تا به شما نشان دهد کدام کامیت‌ها قرار است در زیر هدف rebase کپی شوند. همچنین هش‌ها و پیام‌های آن‌ها را نشان می‌دهد که برای فهمیدن اینکه هر کدام چیست عالی است.",
              "",
              "در git \"واقعی\"، پنجره رابط کاربری به معنای باز کردن یک فایل در یک ویرایشگر متن مانند `vim` است. برای مقاصد ما، من یک پنجره گفتگوی کوچک ساخته‌ام که به همان شکل عمل می‌کند."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "وقتی کادر گفتگوی interactive rebase باز می‌شود، می‌تونی دوتا کار انجام بدی:",
              "",
              "* می‌تونی ترتیب کامیت‌ها رو به سادگی با تغییر ترتیبشون در رابط کاربری (از طریق کشیدن و رها کردن با ماوس) عوض کنی.",
              "* می‌تونی انتخاب کنی که همه کامیت‌ها رو نگه داری یا بعضی‌هاشون رو حذف کنی. وقتی کادر گفتگو باز می‌شه، دکمه `pick` کنار هر کامیت فعاله تا اون کامیت نگه داشته بشه. برای حذف یک کامیت، دکمه `pick` کنارش رو خاموش کن.",
              "",
              "*بد نیست بدونی که در interactive rebase واقعی git می‌تونی کارهای خیلی بیشتری مثل squash (ادغام) کامیت‌ها، اصلاح پیام‌های کامیت و حتی ویرایش خود کامیت‌ها انجام بدی. با این حال، برای این درس فقط روی همین دو عملیات تمرکز می‌کنیم.*",
              "",
              "عالی! بیایید یک مثال ببینیم."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "وقتی دکمه را بزنید، یک پنجره interactive rebase ظاهر می‌شود. ترتیب برخی کامیت‌ها را تغییر دهید (یا آزادانه برخی را unpick کنید) و نتیجه را ببینید!"
            ],
            "afterMarkdowns": [
              "بوم! Git کامیت‌ها را دقیقا به همان روشی که از طریق رابط کاربری مشخص کردید کپی کرد."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "برای پایان دادن به این مرحله، یک interactive rebase انجام بده و به ترتیبی که در تصویرسازی هدف نشان داده شده برس. یادت باشه که همیشه می‌تونی برای اصلاح اشتباهات از `undo` یا `reset` استفاده کنی :D"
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
              "## Git Interactive Rebase",
              "",
              "Git cherry-pick est pratique quand vous savez exactement quels commits vous voulez (_et_ que vous connaissez leurs identifiants) -- il est difficile de battre sa simplicité.",
              "",
              "Mais que faire quand vous ne connaissez pas les identifiants des commits ? Heureusement Git a pensé à vous pour ce cas-là ! Nous pouvons utiliser un rebase interactif pour cela -- c'est la meilleure façon de réexaminer une série de commits que vous vous apprêtez à rebaser.",
              "",
              "Entrons un peu plus dans les détails..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Tout rebase interactif signifie utiliser la commande `rebase` avec l'option `-i`.",
              "",
              "Si vous mettez cette option, Git va ouvrir une interface graphique pour vous montrer quels commits vont être copiés en-dessous de la cible sur laquelle vous rebasez. Elle vous montre aussi les identifiants et commentaires des commits, ce qui est pratique pour s'orienter parmi les commits.",
              "",
              "Pour le \"vrai\" Git, l'interface graphique correspond en fait à ouvrir un fichier dans un éditeur de texte comme `vim`. Pour notre exemple, j'ai construit une petite fenêtre de dialogue qui se comporte de la même façon."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Quand le rebase interactif s'ouvre, vous avez trois possibilités :",
              "",
              "* Vous pouvez réarranger les commits simplement en changeant leur ordre dans l'interface graphique (dans notre fenêtre de dialogue, cela signifie déplacer les objets avec la souris -- drag and drop).",
              "* Vous pouvez omettre certains commits. Cela est désigné par `pick` : cliquer sur `pick` désélectionne/resélectionne le commit.",
              "* Enfin, vous pouvez écraser des commits. Malheureusement notre niveau ne supporte pas cette option, nous allons donc sauter les détails concernant cette possibilité. Pour faire court, cela vous permet de mélanger des commits.",
              "",
              "Super ! Voyons un exemple."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Quand vous activez le bouton, une fenêtre de rebase interactif va s'ouvrir. Reordonnez quelques commits (ou supprimez-en certains) et regardez le résultat !"
            ],
            "afterMarkdowns": [
              "Boum ! Git a copié les commits de la même manière que vous l'aviez spécifié."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Pour finir ce niveau, faites un rebase interactif et atteignez l'ordre indiqué dans la fenêtre d'objectif. Souvenez-vous que vous pouvez toujours exécuter les commandes `undo` ou `reset` pour réparer vos erreurs :D"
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
              "## git interactive rebase",
              "",
              "當你知道你要複製哪些 commit（而且你也知道他們所對應的 hash 值），那麼 `git cherry-pick`  很適合你。",
              "",
              "但是如果你不知道你要的是哪些 commit 呢？ 很幸運的是，git 也有考慮到這個問題喔！我們可以用互動式的 rebase 來做到，當你想要檢查你想要的 commit 的時候，這會是最好的方法。",
              "",
              "讓我們來看一下這些細節..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "互動式的 rebase 相當於使用 rebase 這個指令的時候，後面加上一個 `-i` 的選項。",
              "",
              "如果你有包含了這個選項，git 就會打開一個 UI，讓你知道說有哪些 commit 會被複製下來，它也會告訴你它們的 hash 值以及可以讓你知道它們是什麼的訊息。",
              "",
              "在\"實務上\"，UI 會利用一個編輯器（例如 vim）打開一個檔案，對於我們來說，我已經設計了一個有同樣功能的對話視窗。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "當互動式的 rebase 的對話視窗打開之後，你就可以做到三件事情：",
              "",
              "* 你可以藉由改變這些 commit 在 UI 的位置（在我們的視窗中，可以透過滑鼠去拖拉），來重新排序它們的順序。",
              "* 你可以選擇完全忽略掉某些 commit，可以用滑鼠按一下，使它變暗，就表示你要忽略掉該 commit。",
              "* 最後, 你可以把 commit 合併在一起，但基於某些理由，在我們的關卡裡面並沒有這個功能。",
              "",
              "太棒了！讓我們來看一個例子！"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "當你按下按鈕的時候，一個互動式的 rebase 的視窗就會跳出來，重新排序一些 commit（大膽忽略掉某些 commit），然後看一下結果吧！"
            ],
            "afterMarkdowns": [
              "看吧！ git 根據你所選擇的 commit，把它們複製了下來。"
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "要完成這個關卡，使用互動式的 rebase，並且完成視覺化目標所表示 commit 的順序，記住！你可以經常使用 `undo` 或者 `reset` 來修正你的一些錯誤:D"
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
              "## Git 交互式变基",
              "",
              "当你知道你所需要的提交记录（**并且**还知道这些提交记录的哈希值）时, 用 cherry-pick 再好不过了 —— 没有比这更简单的方式了。",
              "",
              "但是如果你不清楚你想要的提交记录的哈希值呢? 幸运的是，Git 也有办法应对这种情况！我们可以使用交互式变基来解决这个问题 —— 这是审查你即将变基的一系列提交的最佳方式。",
              "",
              "咱们具体来看一下……"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "交互式变基就是指使用带参数 `--interactive`（或简写为 `-i`）的 `rebase` 命令",
              "",
              "如果你在命令后增加了这个选项, Git 会打开一个用户界面，向你展示哪些提交即将被复制到变基目标的下方。它还会显示这些提交的哈希值和提交信息，这对于理清脉络非常有帮助。",
              "",
              "在实际使用时，所谓的 UI 窗口一般会在像 `vim` 这样的文本编辑器中打开一个文件。出于教学目的，我构建了一个行为相同的小型对话框窗口。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "当交互式变基对话框打开时，在我们的教学应用中，你可以做两件事：",
              "",
              "* 调整提交记录的顺序（通过鼠标拖放来完成）",
              "* 选择保留所有提交，或者丢弃特定的提交。当对话框打开时，每个提交旁边的 `pick` 按钮处于激活状态，表示该提交会被包含进来。要丢弃一个提交，只需关闭它的 `pick` 按钮。",
              "",
              "*值得一提的是，在真正的 Git 交互式变基中，你还可以做更多的事情，比如压缩提交、修改提交信息，甚至编辑提交本身。不过在我们的课程中，我们将重点放在上述两个操作上。*",
              "",
              "很好！让我们来看一个例子。"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "当你点击下面的按钮时，会出现一个交互式变基对话框。试着重新排列一些提交（或者也可以取消选中一些），然后看看结果！"
            ],
            "afterMarkdowns": [
              "Git 严格按照你在对话框中指定的方式复制了提交。"
            ],
            "command": "git rebase -i HEAD~4",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "要通过本关, 请执行一次交互式变基，并实现目标可视化图中显示的提交顺序。记住，你随时都可以用 `undo` 或 `reset` 来修正错误 :D"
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
              "## git rebase interactivo",
              "",
              "git cherry-pick es genial cuando sabés cuáles commits querés (_y_ sabés sus hashes) -- es dificil superar la simpleza que provee.",
              "",
              "Pero ¿qué pasa cuando no sabés qué commits querés? Por suerte ¡git te cubre en esta situación, también! Podemos usar el rebase interactivo para esto -- es la mejor manera de revisar una serie de commits que estás por rebasear.",
              "",
              "Entremos en los detalles..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Todo rebase interactivo significa usar el comando `rebase` con la opción `-i`.",
              "",
              "Si incluís esta opción, git abrirá una UI para mostrarte qué commits están a punto de ser copiados sobre el objetivo del rebase. También muestra sus hashes y mensajes, que ayuda mucho para saber qué es cada commit.",
              "",
              "Para el git \"de verdad\", la UI significa abrir un archivo en un editor de textos como `vim`. Para nuestro propósito, hice una pequeña interfaz que se comporta de ese mismo modo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Cuando el diálogo de rebase interactivo se abre, tenés la capacidad de hacer 3 cosas:",
              "",
              "* Podés reordenar los commits con solamente cambiar su orden en la UI (en nuestra ventana, eso significa hacer drag & drop con el mouse).",
              "* Podés elegir ignorar completamente algunos commits. Esto se designa con `pick` -- no hacerle `pick` a algún commit significa que querés ignorarlo.",
              "* Finalmente, podés _squashear_ commits. Desafortunadamente, nuestros niveles no soportan esto por cuestiones logísticas, por lo que voy a ahorrarte los detalles. Haciéndola corta, te permite combinar varios commits en uno solo.",
              "",
              "¡Genial! Veamos un ejemplo."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Cuando apretes el botón, va a aparecer una ventana de rebase interactivo. Reordená los commits (sentite libre de ignorar alguno, también) ¡y mirá el resultado!"
            ],
            "afterMarkdowns": [
              "¡Boom! Git copió los commits exactamente de la misma manera que lo especificaste en la UI."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar el nivel, hacé un rebase interactivo y alcanzá el orden que se muestra en la visualización objetivo. Acordate que siempre podés hacer `undo` y `reset` para arreglar errores :D"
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
              "## git rebase interactivo",
              "",
              "git cherry-pick es genial cuando sabes qué commits quieres (_y_ sabes sus hashes) -- es dificil superar la simpleza que provee.",
              "",
              "Pero ¿qué pasa cuando no sabes qué commits quieres? Por suerte ¡git te cubre en esta situación, también! Podemos usar el rebase interactivo para esto -- es la mejor manera de revisar una serie de commits que estás a punto de rebasear.",
              "",
              "Entremos en los detalles..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Todo rebase interactivo significa usar el comando `rebase` con la opción `-i`.",
              "",
              "Si incluyes esta opción, git abrirá una UI para mostrarte qué commits están a punto de ser copiados sobre el objetivo del rebase. También muestra sus hashes y mensajes, que ayuda mucho para saber qué es cada commit.",
              "",
              "Para el git \"de verdad\", la UI signfica abrir un archivo en un editor de textos como `vim`. Para nuestro propósito, hice una pequeña interfaz que se comporta de ese mismo modo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Cuando el diálogo de rebase interactivo se abre, tienes la capacidad de hacer 3 cosas:",
              "",
              "* Puedes reordenar los commits con solamente cambiar su orden en la UI (en nuestra ventana, eso significa hacer drag & drop con el mouse).",
              "* Puedes elegir ignorar completamente algunos commits. Esto se designa con `pick` -- no hacerle `pick` a algún commit significa que quieres ignorarlo.",
              "* Finalmente, puedes _squashear_ commits. Desafortunadamente, nuestros niveles no soportan esto por cuestiones logísticas, por lo que voy a ahorrarte los detalles. Resumiendo, te permite combinar varios commits en uno solo.",
              "",
              "¡Genial! Veamos un ejemplo."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Cuando aprietes el botón, va a aparecer una ventana de rebase interactivo. Reordena los commits (siéntete libre de ignorar alguno, también) ¡y observa el resultado!"
            ],
            "afterMarkdowns": [
              "¡Zas! Git copió los commits exactamente de la misma manera que lo especificaste en la UI."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar el nivel, haz un rebase interactivo y alcanza el orden que se muestra en la visualización objetivo. Recuerda que siempre puedes hacer `undo` y `reset` para arreglar errores :D"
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
              "## Git rebase interactivo",
              "",
              "git cherry-pick es genial cuando sabes qué commits quieres (_y_ sabes sus hashes) -- es dificil superar la simpleza que provee.",
              "",
              "Pero ¿qué pasa cuando no sabes qué commits quieres? Por suerte ¡Git te cubre en esta situación también! Podemos usar el rebase interactivo para esto -- es la mejor manera de revisar una serie de commits que estás a punto de rebasear.",
              "",
              "Entremos en los detalles..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Todo rebase interactivo significa usar el comando `rebase` con la opción `-i`.",
              "",
              "Si incluyes esta opción, git abrirá una UI para mostrarte qué commits están a punto de ser copiados sobre el objetivo del rebase. También muestra sus hashes y mensajes, que ayuda mucho para saber qué es cada commit.",
              "",
              "Para el git \"de verdad\", la UI signfica abrir un archivo en un editor de textos como `vim`. Para nuestro propósito, hice una pequeña interfaz que se comporta de ese mismo modo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Cuando el diálogo de rebase interactivo se abre, tienes la capacidad de hacer 2 cosas:",
              "",
              "* Puedes reordenar las confirmaciones con solamente cambiar su orden en la UI (en nuestra ventana, eso significa arrastrar y soltar con el mouse).",
              "* Puedes elegir mantener todas las confirmciones o ignorar algunas específicas. Cuando la ventana se abre, cada confirmación se asigna como incluido por medio del botón `pick` que está activo al lado. Para ignorar una confirmación, desactiva el botón `pick`.",
              "",
              "Vale la pena mencionar que en el rebase interactivo puedes hacer muchas más cosas como combinar confirmaciones, modificar los mensajes d elas confirmaciones e incluso editar las confirmaciones. Para nuestros propósitos nos centraremos en las dos operaciones anteriores.",
              "",
              "¡Genial! Veamos un ejemplo."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Cuando presiones el botón, va a aparecer una ventana de rebase interactivo. Reordena los commits (siéntete libre de ignorar alguno, también) ¡y observa el resultado!"
            ],
            "afterMarkdowns": [
              "¡Vientos! Git copió las cofirmaciones exactamente de la misma manera que lo especificaste en la UI."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar el nivel, haz un rebase interactivo y alcanza el orden que se muestra en la visualización objetivo. Recuerda que siempre puedes hacer `undo` y `reset` para arreglar errores :D"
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
              "## Rebase Interativo do Git",
              "",
              "O cherry-pick é ótimo quando você sabe de antemão quais commits você quer (_e_ você sabe os hashes correspondentes) -- é difícil bater a simplicidade que ele oferece.",
              "",
              "Mas e quando você não sabe quais commits você quer? Felizmente o git pode te ajudar nesta situação também! Podemos usar o rebase interativo para isso -- trata-se da melhor forma de rever uma série de commits sobre os quais você está prestes a fazer um rebase.",
              "",
              "Mergulhemos nos detalhes..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "O rebase interativo é simplesmente o comando `rebase` com a opção `-i`.",
              "",
              "Se você incluir essa opção, o git abrirá uma interface para mostrar quais commits estão prestes a serem copiados abaixo do alvo do rebase. Ele também mostra os hashes e as mensagens dos commits, o que é ótimo para ter noção do que é o que.",
              "",
              "No git \"de verdade\", a interface nada mais é que um arquivo aberto em um editor de texto (por exemplo o `vim`). Para os nossos propósitos, eu montei uma pequena janela que se comporta da mesma forma."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Quando a janela de rebase interativo abrir, você pode fazer 3 coisas diferentes:",
              "",
              "* Você pode reordenar os commits simplesmente mudando sua ordem na interface (na nossa janela isso significa arrastar e soltar com o mouse).",
              "* Você pode escolher simplesmente omitir alguns commits. Para isso, clique no botão `pick` -- deixar o `pick` desligado significa que você quer descartar o commit.",
              "* Por fim, você pode \"esmagar\" (fazer squash) nos commits. Infelizmente, nosso tutorial não será capaz de cobrir essa funcionalidade por alguns motivos logísticos, então vamos pular os detalhes disto. Em resumo, no entanto, o squash permite que você combine commits.",
              "",
              "Ótimo! Vejamos um exemplo."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Quando você clicar o botão, uma janela de rebase interativo se abrirá. Reordene alguns commits da forma como você preferir (ou sinta-se livre para desmarcar o `pick` de alguns) e veja o resultado!"
            ],
            "afterMarkdowns": [
              "Boom! O Git copiou alguns commits exatamente da mesma forma que você os especificou na janela."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para finalizar este nível, faça um rebase interativo e obtenha a ordem mostrada na visualização do objetivo. Lembre-se que você pode usar os comandos `undo` ou `reset` para corrigir erros :D"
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
              "## Rebase interativo no Git",
              "",
              "O git cherry-pick é ótimo quando sabes que commits queres (_e_ sabes os hashes correspondentes) -- é difícil bater a simplicidade que oferece.",
              "",
              "Mas e quando não sabes que commits queres? Felizmente, o git também tem solução para isso! Podemos usar o rebase interativo -- é a melhor forma de rever uma série de commits antes de fazeres rebase deles.",
              "",
              "Vamos aos pormenores..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Rebase interativo quer simplesmente dizer que o Git está a usar o comando `rebase` com a opção `-i`.",
              "",
              "Se incluíres esta opção, o git abre uma interface que mostra que commits estão prestes a ser copiados para debaixo do alvo do rebase. Também mostra os hashes e as mensagens dos commits, o que é ótimo para perceberes o que é o quê.",
              "",
              "No git \"a sério\", essa janela é um ficheiro aberto num editor de texto como o `vim`. Para o nosso caso, criei uma pequena janela de diálogo que se comporta da mesma forma."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Quando a janela do rebase interativo se abre, podes fazer duas coisas na nossa aplicação educativa:",
              "",
              "* Podes reordenar os commits simplesmente mudando a ordem deles na interface (arrastando-os com o rato).",
              "* Podes escolher manter todos os commits ou descartar alguns. Quando a janela se abre, cada commit está marcado para ser incluído, porque o botão `pick` ao lado dele está ativo. Para descartar um commit, desativa o botão `pick` dele.",
              "",
              "*Vale a pena referir que, no rebase interativo do git a sério, podes fazer muito mais coisas, como fazer squash (juntar) de commits, alterar mensagens de commits e até editar os próprios commits. Mas, para o nosso caso, vamos concentrar-nos nestas duas operações.*",
              "",
              "Ótimo! Vamos ver um exemplo."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Quando carregares no botão, vai aparecer uma janela de rebase interativo. Muda a ordem de alguns commits (ou, se quiseres, desativa o pick de alguns) e vê o resultado!"
            ],
            "afterMarkdowns": [
              "Pumba! O Git copiou os commits exatamente da forma que indicaste na interface."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para terminar este nível, faz um rebase interativo e chega à ordem mostrada na visualização do objetivo. Lembra-te de que podes sempre usar `undo` ou `reset` para corrigir erros :D"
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
              "## Rebase Interativo en Git",
              "",
              "Empregar cherry-pick é xenial cando coñeces qué commits queres (_e_ coñeces os seus códigos hash) -- é difícil mellorar a súa simplicidade.",
              "",
              "Pero ¿qué pasa cando non sabes qué commits son os que queres? Por sorte, ¡git cúbrete nesta situación tamén! Podemos empregar o rebase interactivo para esto -- é a mellor forma de revisar unha serie de commits que estás a rebasar.",
              "",
              "Mergullémonos nos detalles..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "O rebase interativo é o comando `rebase` coa opción `-i`.",
              "",
              "Se ti inclúes esta opción, o git abrirá unha interfaz para mostrar qué commits están hábiles para ser copiados sobre o obxectivo do rebase. Tamén amosa os seus códigos hash e mensaxes dos commits, o cal axuda moito para saber qué é cada commit.",
              "",
              "En git \"de verdade\", a interfaz significa abrir un arquivo de texto nun editor (por exemplo `vim`). Para os nosos propósitos, aquí aparecerá unha pequena ventá que se comporta do mesmo xeito."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Cando a xanela de rebase interativo abra, poderás facer 3 cousas distintas:",
              "",
              "* Podes reordenar os commits simplemente cambiando a súa orde na interface (na nosa ventá significa arrastrar e soltar os commits).",
              "* Podes escoller a opción de omitir algúns commits. Para iso, pincha no botón `pick` -- deixar o `pick` desligado significa que queres descartar o commit.",
              "* Ademáis, ti podes \"esmagar\" (fazer squash) nos commits. Tristemente, este tutorial non será capaz de cubrir esa funcionalidade por algúns motivos loxísticos, entón imos pulir algúns detalles ó respecto. Resumindo, o squash permite combinar commits.",
              "",
              "¡Xenial! Vexamos un exemplo."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Cando pinches o botón, unha ventá de rebase interativo abrirase. Reordena algúns commits da forma que ti prefieras (ou se o prefires desmarca o `pick` de algúns) e mira o seu resultado!"
            ],
            "afterMarkdowns": [
              "¡Veña! Git copiou algúns commits exatamente da mesma forma que o indicaches na ventá."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para finalizar este nivel, fai un rebase interativo e obteñaa a orde amosada na visualización do obxectivo. Lembra que podes usar os comandos `undo` ou `reset` para correxir erros :D"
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
              "## Interaktiver Rebase",
              "",
              "Cherry-pick ist großartig, wenn du genau weißt, welche Commits du willst (_und_ ihre jeweiligen Hashes kennst) -- es ist dann schwer an Einfachheit zu überbieten.",
              "",
              "Aber wie sieht es aus, wenn du die benötigten Commits nicht genau kennst? Zum Glück bietet Git auch dafür eine Lösung an. Das können wir mit interaktivem Rebase machen -- die beste Art sich eine Serie von Commits in einem Rebase genau anzusehen.",
              "",
              "Schauen wir uns die Details an ..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Interaktives Rebase bedeutet einfach nur, dass man dem `rebase` Befehl die Option `-i` hinzufügt.",
              "",
              "Wenn du das machst, zeigt Git dir jeden einzelnen Commit, der durch den Rebase kopiert werden würde. Es zeigt dir die Hashes und Kommentare, was gut ist um einen Überblick zu bekommen.",
              "",
              "Im \"echten\" Git werden die Commits in einem Text-Editor angezeigt (z.B. in `vim`). Für unsere Zwecke habe ich ein kleines Dialog-Fenster gebaut, das sich ähnlich verhält."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Wenn sich der Dialog für den interaktiven Rebase öffnet, kannst du drei Dinge tun:",
              "",
              "* Du kannst die Reihenfolge der Commits durch Ziehen und Ablegen ändern.",
              "* Du kannst einen Commit beim Rebase ignorieren, indem du im Dialog auf die Schaltfläche `omit` klickst. Du kannst einen Commit wieder aufnehmen, indem du auf `pick` klickst.",
              "* Außerdem kannst du Commits zusammenfassen (squash). Leider wird das hier nicht unterstützt, aber im echten Git fasst es Commits zu einem zusammen.",
              "",
              "Super! Schauen wir uns ein Beispiel an."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Wenn du die Schaltfläche anklickst, wird sich der Rebase-Dialog öffnen. Verändere die Reihenfolge der Commits oder klicke bei einigen auf `pick` bzw. `omit` und schaue dir das Ergebnis an."
            ],
            "afterMarkdowns": [
              "Bämm! Git hat die Commits genau so kopiert, wie du es ausgewählt hast."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Um dieses Level zu schaffen mach einen interaktiven Rebase, um genau die Reihenfolge zu erzeugen, die im Ziel-Baum angezeigt wird. Denk daran, dass du jederzeit mit `undo` oder `reset` Fehler rückgängig machen kannst. :D"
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
              "## Git インタラクティブrebase",
              "",
              "どのコミットを操りたいか（そしてそれを指定するハッシュ）がわかる時に`git cherry-pick`はとても便利で、その簡単さはとてもありがたいです。 ",
              "",
              "しかし、どのコミットを操りたいかがわからない時はどうでしょう？ありがたいことに、そんな時にぴったりのコマンドがgitに備わっています。このためにgitのインタラクティブrebaseを使えます。rebaseしたい一連のコミットを一括で見るベストな方法です。",
              "",
              "具体的に見てみましょう..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "インタラクティブrebaseとは単に、`rebase`コマンドに`-i`オプションを合わせて使うことです。",
              "",
              "このオプションをつければ、gitがインタフェースを開き、どのコミットがrebase対象の下にコピーされるかを確認できます。それらのコミットのハッシュやメッセージも表示され、rebaseの概要を一眼で見るのに便利です。",
              "",
              "\"ホンモノ\"のgitでは、その「インターフェース」とは`vim`などのテキストエディタの中でファイルが開くだけです。ここでコンセプトを見せるために同じような動作をする小さなダイアログウィンドウを作りました。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "インタラクティブrebaseダイアログが開くと、３つの操作から選べます:",
              "",
              "* UIウィンドウのなかで順番を調整するだけでコミットの順番を変えられます（こちらのダイアログでは、マウスでドラッグアンドドロップで操作します）。",
              "* 特定のコミットを丸ごと除くこともできます。除きたいコミットを指定するには`pick`をオフにします。",
              "* 最後に、コミットを組み合わせられます。技術的に制限があり再現できないのでその詳細な説明を省きますが、短く言いますと、複数のコミットを一つにまとめることができる機能です。",
              "",
              "さて、例を見てみましょう。"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "ボタンを押せば、インタラクティブrebaseウィンドウが現れます。コミットの順番を変更したり、`pick`を外したりしてみて、その結果を見てみましょう！"
            ],
            "afterMarkdowns": [
              "よっしゃー。gitがUIで指定されたようにコミットをコピーしました！"
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "このレベルをクリアするにはインタラクティブrebaseを実行し、ゴールのビジュアライズに表示されている順番を実現しましょう。ミスがあれば`undo`や`reset`で修正できるのをお忘れなく。"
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
              "## Git Rebase Interactiv",
              "",
              "Git cherry-pick este grozav atunci când știi ce commit-uri vrei (_și_ știi hash-urile lor) -- e greu să depășești simplitatea pe care o oferă.",
              "",
              "Dar ce se întâmplă când nu știi ce commit-uri vrei? Din fericire, git te ajută și în această situație! Putem folosi rebase-ul interactiv pentru asta -- este cea mai bună modalitate de a revizui o serie de commit-uri cărora urmează să le faci rebase.",
              "",
              "Hai să ne uităm în detalii..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Rebase-ul interactiv înseamnă pur și simplu că folosești comanda `rebase` cu opțiunea `-i`.",
              "",
              "Dacă incluzi această opțiune, git va deschide o interfață pentru a-ți arăta ce commit-uri sunt pe cale să fie copiate sub ținta rebase-ului. De asemenea, îți arată hash-urile și mesajele commit-urilor, ceea ce este grozav pentru a înțelege ce reprezintă fiecare.",
              "",
              "În git-ul \"adevărat\", interfața înseamnă deschiderea unui fișier într-un editor de text (de exemplu `vim`). Pentru scopurile noastre, am construit o mică fereastră de dialog care se comportă la fel."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Când dialogul de rebase interactiv se deschide, ai posibilitatea de a face 3 lucruri diferite:",
              "",
              "* Poți reordona commit-urile pur și simplu schimbând ordinea lor în interfață (în fereastra noastră, asta înseamnă să tragi și să lași cu mouse-ul).",
              "* Poți alege să păstrezi toate commit-urile sau să omiți unele. Fiecare commit este setat să fie inclus prin butonul `pick` activ lângă el. Pentru a omite un commit, dezactivează butonul `pick`.",
              "",
              "* Merită de știut că în rebase-ul interactiv poți face multe alte lucruri, cum ar fi combinarea commit-urilor (squashing), modificarea mesajelor commit-urilor și chiar editarea lor. Pentru scopurile noastre, ne vom concentra doar pe aceste două operațiuni de mai sus.",
              "",
              "Perfect! Să vedem un exemplu."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Când apeși butonul, va apărea o fereastră de rebase interactiv. Reordonează unele commit-uri (sau simte-te liber să omiți unele) și vezi rezultatul!"
            ],
            "afterMarkdowns": [
              "Boom! Git a copiat commit-urile exact așa cum le-ai specificat în interfață."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Pentru a finaliza acest nivel, fă un rebase interactiv și obține ordinea afișată în vizualizare. Amintește-ți că poți folosi întotdeauna `undo` sau `reset` pentru a corecta greșelile :D"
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
          "## Git интерактивен rebase",
          "",
          "`git cherry-pick` е чудесен, когато знаеш кои комити искаш (_и_ знаеш съответните им хешове) — трудно е да се победи простотата му.",
          "",
          "Но какво става, когато не знаеш точно кои комити ти трябват? За щастие git има решение и за това! Можем да използваме интерактивен rebase — това е най-добрият начин да прегледаш поредица от комити, които предстои да rebase-неш.",
          "",
          "Нека навлезем в детайлите..."
        ]
      }
    },
    {
      "type": "ModalAlert",
      "options": {
        "markdowns": [
          "Интерактивният rebase означава просто използване на командата `rebase` с опцията `-i`.",
          "",
          "Когато добавиш тази опция, git ще отвори интерфейс, който показва кои комити ще бъдат копирани под целта на rebase-а. Показват се и техните хешове и съобщения, което много помага за ориентация.",
          "",
          "В \"истинския\" git този интерфейс представлява файл, отворен в текстов редактор като `vim`. За целите на това обучение сме изградили малък диалогов прозорец, който се държи по същия начин."
        ]
      }
    },
    {
      "type": "ModalAlert",
      "options": {
        "markdowns": [
          "Когато се отвори диалогът за интерактивен rebase, в нашето обучително приложение можеш да направиш две неща:",
          "",
          "* Можеш да пренареждаш комитите, като просто променяш реда им в интерфейса (чрез drag & drop с мишката).",
          "* Можеш да избереш дали да запазиш всички комити или да премахнеш конкретни. По подразбиране всеки комит е включен чрез активния бутон `pick`. За да премахнеш комит, изключи бутона `pick` до него.",
          "",
          "*Струва си да се спомене, че в реалния интерактивен rebase на git можеш да правиш още много неща — като squash (обединяване) на комити, редактиране на съобщения и дори промяна на самите комити. За нашите цели обаче ще се фокусираме само върху горните две операции.*",
          "",
          "Страхотно! Нека видим пример."
        ]
      }
    },
    {
      "type": "GitDemonstrationView",
      "options": {
        "beforeMarkdowns": [
          "Когато натиснеш бутона, ще се появи прозорец за интерактивен rebase. Пренареди някои комити (или свободно премахни някои) и виж резултата!"
        ],
        "afterMarkdowns": [
          "Бум! Git копира комитите точно по начина, който зададе чрез интерфейса."
        ],
        "command": "git rebase -i HEAD~4 --aboveAll",
        "beforeCommand": "git commit; git commit; git commit; git commit"
      }
    },
    {
      "type": "ModalAlert",
      "options": {
        "markdowns": [
          "За да завършиш това ниво, направи интерактивен rebase и постигни подредбата, показана в целевата визуализация. Помни, че винаги можеш да използваш `undo` или `reset`, за да поправиш грешки :D"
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
              "## Git Interactive Rebase",
              "",
              "Git cherry-pick прекрасен, когда точно известно, какие коммиты нужны (и известны их точные хеши)",
              "",
              "Но как быть в случае, когда точно не известно какие коммиты нужны? К счастью, Git позаботился о таких ситуациях! Можно использовать интерактивный rebase для этого - лучший способ отобрать набор коммитов для rebase.",
              "",
              "Углубимся в детали."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Всё, что нужно для интерактивного rebase - это опция `-i`",
              "",
              "Если добавить эту опцию, Git откроет интерфейс просмотра того, какие коммиты готовы к копированию на цель rebase (target). Также показываются хеши коммитов и комментарии к ним, так что можно легко понять что к чему.",
              "",
              "Для \"реального\" Git, этот интерфейс означает просто открытие файла в редакторе типа vim. Для этой обучалки, я сделал небольшое диалоговое окно, которое по сути делает то же, что и редактор."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "После открытия окна интерактивного rebase есть три варианта для каждого коммита:",
              "",
              "* Можно сменить положение коммита по порядку, переставив строчку с ним в редакторе (у нас в окошке строку с коммитом можно перенести просто мышкой).",
              "* Можно \"выкинуть\" коммит из ребейза. Для этого есть `pick` - переключение его означает, что нужно выкинуть коммит.",
              "* Наконец, можно соединить коммиты. В этом уровне игры у нас не реализована эта возможность, но, вкратце, при помощи этой функции можно объединять изменения двух коммитов.",
              "",
              "Ну что ж, посмотрим на примеры!"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "После нажатия на эту кнопку появится окно интерактивного rebase. Переставь несколько коммитов (или удали кое-какие) и посмотри, что получится в итоге!"
            ],
            "afterMarkdowns": [
              "Бах! Git скопировал коммиты в точности так, как было указано через интерфейс!"
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Чтобы пройти этот уровень, переставь коммиты при помощи интерактивного rebase в таком порядке, как указано на визуализации. На всякий случай, помни, что всегда можно исправить ошибку, вызвав команду undo или reset."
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
              "## Git 인터렉티브 리베이스(Interactive Rebase)",
              "",
              "Git 체리-픽은 여러분이 원하는 커밋이 무엇인지 알때(각각의 해시값도) 아주 유용합니다 -- 체리-픽이 제공하는 간단함은 아주 매력적입니다.",
              "",
              "하지만 원하는 커밋을 모르는 상황에는 어쩌죠? 고맙게도 git은 이런상황에 대한 대안이 있습니다. 우리는 이럴 때 인터렉티브 리베이스를 사용하면됩니다 -- 리베이스할 일련의 커밋들을 검토할 수 있는 가장 좋은 방법입니다.",
              "",
              "자세히 알아보죠..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "인터렉티브 리베이스가 의미하는 뜻은 `rebase` 명령어를 사용할 때 `-i` 옵션을 같이 사용한다는 것입니다.",
              "",
              "이 옵션을 추가하면, git은 리베이스의 목적지가 되는 곳 아래에 복사될 커밋들을 보여주는 UI를 띄울것 입니다. 각 커밋을 구분할 수 있는 각각의 해시들과 메시지도 보여줍니다.",
              "",
              "\"실제\" git 에서는 UI창을 띄우는것 대신에 `vim`과 같은 텍스트 편집기에서 파일을 엽니다. 저희는 배우는 것이 목적이기에 같은 역할을 하는 작은 대화창을 만들어서 대신했습니다."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "인터렉티브 리베이스 대화창이 열리면, 3가지를 할 수 있습니다:",
              "",
              "* 적용할 커밋들의 순서를 UI를 통해 바꿀수 있습니다(여기서는 마우스 드래그앤 드롭으로 가능합니다)",
              "* 원하지 않는 커밋들을 뺄 수 있습니다. 이것은 `pick`을 이용해 지정할 수 있습니다(여기서는 `pick`토글 버튼을 끄는것으로 가능합니다)",
              "* 마지막으로, 커밋을 스쿼시(squash)할 수 있습니다. 불행히도 저희 레벨은 몇개의 논리적 문제들 때문에 지원을 하지 않습니다. 이거에 대해서는 넘어가겠습니다. 요약하자면 커밋을 합칠 수 있습니다",
              "",
              "자! 예시를 확인해 봅시다."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "버튼을 누르면 인터렉티브 리베이스 대화창이 뜰 것 입니다. 커밋들의 순서를 바꿔보고(커밋을 빼 봐도 됩니다) 결과를 확인해봅시다!"
            ],
            "afterMarkdowns": [
              "Boom! Git이 UI를 통해 명시한 그대로 커밋들을 복사했습니다."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "이번 레벨을 통과하기 위해서 goal에 나타난 순서대로 만들기 위해 인터렉티브 리베이스를 사용해봅시다. `undo`와 `reset`을 통해 했던 실수들은 되돌릴 수 있습니다 :D"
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
              "## Інтерактивний Rebase",
              "",
              "Git cherry-pick зручно користуватись, коли Ви знаєте які коміти Вам потрібні (_і_ Ви знаєте їхні хеші) -- важко вигадати щось простіше.",
              "",
              "Але що робити в ситуації, коли Ви не знаєте які коміти потрібні? На щастя git може впоратись і з цим! Для цього випадку використовують інтерактивний rebase -- це найкращий спосіб перевірити серію комітів які потрібно заребейсити.",
              "",
              "Розглянемо це детальніше..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Інтерактивний rebase це насправді команда  `rebase` з опцією `-i`.",
              "",
              "Якщо додати цю опцію, git відкриє діалог в якому покаже які коміти будуть скопійовані до кінцевого призначення. Він також покаже хеші комітів та їхні повідомлення, що допоможе розібратися що й до чого.",
              "",
              "В \"справжньому\" git, замість UI вікна відкриється файл в сконфігурованому текстовому редакторі, можливо `vim`. Для цього туторіалу я створив невеличке діалогове вікно що поводиться приблизно так само."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Коли відкриється вікно інтерактивного rebase Ви можете зробити три речі:",
              "",
              "* Ви можете переставити коміти між собою просто змінивши їх порядок в діалозі (в нашому вікні Ви зможете перетягнути їх мишкою).",
              "* Ви можете повністю пропустити якісь коміти. В туторіалі потрібно вимкнути опцію `pick`, але в справжньому гіт потрібно просто видалити відповідний рядок.",
              "* Також можна розчавити (squash) якісь коміти. На жаль наш туторіал не підтримує цю фічу (оскільки ми не підтримуємо роботу з файлами), але це дуже зручна опція в справжньому гіт. За її допомогою можна декілька різніх комітів об’єднати в один.",
              "",
              "Чудово! Розгляньмо це на прикладі"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Коли Ви натиснеш кнопку, відкриється вікно інтерактивного rebase. Перестав якісь коміти (можете пропустити якісь якщо хочете), і подивіться що вийде!"
            ],
            "afterMarkdowns": [
              "Ка-бум! Git cкопіював коміти відповідно до того що було вказано в UI."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Щоб пройти цей рівень за допомогою інтерактивного rebase впорядкуй коміти як показано на візуалізації. Пам’ятай що Ви завжди можете використати `undo` чи `reset` щоб виправити помилку :D"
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
              "## Git Rebase Tương tác",
              "",
              "Khi bạn biết rõ mình muốn những commit nào (và mã băm tương ứng của chúng) thì Git cherry-pick là công cụ tuyệt vời -- nó đơn giản đến bất ngờ.",
              "",
              "Nhưng mà lỡ như bạn không biết mình cần commit nào thì sao? May mà Git cũng có công cụ cho việc này! Ta có thể dùng rebase tương tác cho việc này -- đó là cách tốt nhất để cân nhắc lựa chọn các commit mà bạn muốn rebase.",
              "",
              "Hãy đi sâu vào chi tiết nào..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Rebase tương tác nghĩa là dùng lệnh `rebase` với tùy chọn `-i`.",
              "",
              "Nếu lệnh của bạn có bao hàm tùy chọn này, Git sẽ mở một giao diện người dùng để cho bạn biết những commit nào sẽ được sao chép xuống dưới mục tiêu rebase. Nó cũng đồng thời thể hiện mã băm và thông điệp của commit, điều này thật tuyệt bởi nhờ đó ta có thể phân biệt được chúng.",
              "",
              "Với Git \"thật\", cửa sổ UI (giao diện người dùng) sẽ được mở thông qua một tệp nhờ công cụ chỉnh sửa văn bản như là `vim`. Vì mục đích học tập, tôi đã xây dựng một hộp thoại nhỏ mà nó hành xử cũng tương tự như vậy."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Khi hộp thoại rebase tương tác bật lên, trong ứng dụng giáo dục của chúng tôi, bạn có khả năng làm hai điều sau:",
              "",
              "* Bạn có thể sắp xếp lại commit một cách đơn giản thông qua UI (bằng cách kéo thả trên công cụ của chúng tôi).",
              "* Bạn có thể chọn hoặc loại bỏ một vài commit cụ thể. Điều này được thể hiện qua nút `pick` -- tắt nút `pick` nghĩa là bạn loại bỏ commit đó.",
              "",
              "*Chú ý rằng, đối với rebase tương tác trong thực tế, bạn có thể làm nhiều thứ hơn như squash (kết hợp) commit, sửa đổi commit message, thậm chí là chỉnh sửa commit. Tuy nhiên, chúng ta chỉ cần tập trung vào hai thao tác trên.*",
              "",
              "Tuyệt! Cùng xem qua một ví dụ nào."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Khi bấm nút, một cửa sổ rebase tương tác sẽ xuất hiện. Bạn có thể sắp xếp lại một số commit (hoặc có thể xóa bớt) và xem thử kết quả!"
            ],
            "afterMarkdowns": [
              "BÙÙM! Git sao chép chính xác các commit mà bạn chọn thông qua UI."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Để hoàn thành cấp độ này, thực hiện rebase tương tác sao cho thứ tự commit giống với mục tiêu. Hãy nhớ rằng nếu gặp lỗi bạn luôn có thể hoàn tác hoặc đặt lại :D"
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
              "## Git Interaktivni Rebase",
              "",
              "Git cherry-pick je odličen način, ko veš katere commite bi rad (in poznaš njihove hashe) -- težko je premagati njegovo enostavnost.",
              "",
              "Ampak kaj pa situacija, ko ne veš katere commite želiš? K sreči ima git pokrito tudi to! Uporabimo lahko interaktivni rebase -- gre za najboljši način za pregled commitov, ki jih želiš rebaseati.",
              "",
              "Spustimo se v podrobnosti ..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Vse kar interaktvini rebase pomeni je, da uporabimo `rebase` ukaz z opcijo `-i`.",
              "",
              "Če vključiš to opcijo, bo git odprl okno, da ti pokaže, kateri commiti bodo skopirani pod naš ciljni commit rebaseanja. Prav tako pokaže tudi njihove hashe in sporočila, kar je super za razumevanje kaj je kaj.",
              "",
              "Za \"pravi\" git, odpiranje okna pomeni odpiranje datoteke v urejevalniku kot je `vim`. Za naš namen sem zgradil majhno okno, ki se obnaša enako."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ko se odpre okno za interaktivno rebaseanje, imaš možnost narediti 3 stvari:",
              "",
              "* Enostavno lahko preurediš commite v vrstni red, ki ga želiš (v našem oknu to dosežeš kar s klikom in vlečenjem miške).",
              "* Odločiš se lahko, da čisto izpustiš nekatere commite. To je omogočeno s `pick` -- izklop `pick` opcije pomeni, da bi rad commit izpustil.",
              "* Nenazadnje, commite lahko tudi stisnemo. Nažalost naše stopnje tega ne podpirajo zaradi logističnih razlogov, zato bom preskočil podrobnosti tega. Toda če povzamem -- omogoča združevanje commitov.",
              "",
              "Super! Poglejmo primer."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ko pritisneš gumb, se bo pojavilo interaktivno okno. Prerazporedi nekaj commitov okoli (ali pa jih odstrani z omit) in poglej rezultat!"
            ],
            "afterMarkdowns": [
              "Boom! Git je na dno skopiral commite v točno takšnem vrstnem redu, kot si ga določil v oknu."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Za dokončanje te stopnje naredi interaktvini rebase in doseži vrstni red, kot je predstavljen v ciljni vizualizaciji. Vedno lahko razveljavjiš z `undo` ali ponastaviš z `reset` ukazom, da popraviš napake :D"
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
              "## Interaktywny rebase w Gicie",
              "",
              "Cherry-pick jest świetny, gdy wiesz, które commity chcesz przenieść (_oraz_ znasz ich hasze) - trudno jest dyskutować z prostotą, którą zapewnia.",
              "",
              "Ale co w sytuacji, gdy nie wiesz, które commity chcesz przenieść? Na szczęście Git jest przygotowany również na tę sytuację! Możemy wykorzystać do tego interaktywny rebase - to najlepszy sposób, aby przejrzeć serię commitów, które zamierzasz rebase'ować (czyli: przebazować).",
              "",
              "Przejdźmy do szczegółów..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Wszystkie interaktywne znaczniki rebase używają polecenia `rebase` z opcją `-i`.",
              "",
              "Jeśli włączysz tę opcję, Git otworzy okno, aby pokazać ci, które commity mają być skopiowane poniżej wskazanego celu przebazowania (np. HEADa). W oknie pokażą się również wiadomości i hasze commitów, żeby ułatwić ci zrozumienie, co jest czym.",
              "",
              "Dla \"prawdziwego\" Gita otwarte okno oznacza otwarcie pliku w edytorze tekstu, takim jak np. `vim`. Dla naszych potrzeb zbudowałem małe okno dialogowe, które zachowuje się tak samo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Kiedy otworzy się okno dialogowe do interaktywnego przebazowania, masz możliwość zrobienia dwóch rzeczy w naszej aplikacji edukacyjnej:",
              "",
              "* Możesz zmienić kolejność commitów, po prostu przeciągając i upuszczając je myszką w oknie.",
              "* Możesz zdecydować się zachować wszystkie commity lub pominąć niektóre z nich. Jest to oznaczone przez aktywny przycisk `pick`. Wyłączenie przycisku spowoduje pominięciu commitu.",
              "",
              "* Warto wspomnieć, że w prawdziwym interaktywnym rebase'ie możesz zrobić wiele innych rzeczy, takich jak squash (łączenie) commitów, poprawianie wiadomości commitów, a nawet edycja samych commitów. Dla naszych potrzeb jednak wystarczy, że skupimy się na dwóch omówionych operacjach.",
              "",
              "Świetnie! Spójrzmy na przykład."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Po naciśnięciu przycisku pojawi się interaktywne okno przebazowania. Zmień kolejność niektórych commitów (lub usuń niektóre z nich, a co!) i zobacz wynik!"
            ],
            "afterMarkdowns": [
              "Tadam! Git skopiował commity w sposób podany w oknie."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Aby ukończyć ten poziom, zrób interaktywny rebase i ustaw kolejność pokazaną w wizualizacji celu. Pamiętaj, że zawsze możesz użyć `undo` lub `reset`, aby naprawić błędy :D"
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
              "## Git rebase interattivo",
              "",
              "Git cherry-pick è fantastico quando sai quale commit vuoi (_e_ conosci l'hash corrispondente) -- è difficile avere di meglio.",
              "",
              "Ma cosa accade se non sai quale commit ti serve? Per fortuna git ci viene in contro anche in questo caso! Possiamo usare il rebase interattivo -- è il miglior modo per rivedere la sequenza di commit di cui stai per fare il rebase.",
              "",
              "Vediamolo nel dettaglio..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Fare rebase interattivo significa usare il comando `rebase` con l'opzione `-i`.",
              "",
              "Se aggiungi quest'opzione, git aprirà un'interfaccia per mostrarti quali commit stanno per essere copiati sotto il commit su cui vuoi fare il rebase. Verrà anche mostrato l'hash e il messaggio del commit, il che è grandioso per darci l'idea di cosa è cosa",
              "",
              "Nel git \"vero\", l'interfaccia che si apre in realtà è un editor di testo come `vim`. Nel nostro caso, ho creato una piccola finestra che si comporta allo stesso modo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Quando la finestra si apre, hai la possibilità di fare due cose:",
              "",
              "* Puoi riordinare i commit modificandone l'ordine (drag & drop con il mouse).",
              "* Puoi decidere se conservare tutti i commit o rimuoverne qualcuno. Quando la finestra si apre, ogni commit è considerato preso dal pulsante `pick` attivo affianco a esso. Per scartare un commit, disattiva il suo pulsante `pick`.",
              "",
              "*Vale la pena ricordare che nel vero rebase interattivo puoi fare molte più cose come lo squashing (combinazione) di commit, la modifica del messaggio di commit (amending), e perfino la modifica dello stesso commit. Noi ci concentreremo sulle due funzioni descritte sopra.*",
              "",
              "Bene! Vediamo un esempio."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Quando premi il pulsante, apparirà la finestra del rebase interattivo. Riordina qualche commit (o sentiti libero di scartarne qualcuno) e vediamo il risultato!"
            ],
            "afterMarkdowns": [
              "Boom! Git ha fatto la copia nell'ordine esatto che hai specificato nell'interfaccia grafica."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Per concludere questo livello, esegui un rebase interattivo e raggiungi l'obiettivo mostrato. Ricordati che puoi sempre fare `undo` o `reset` per correggere gli errori :D"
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
              "## Git Etkileşimli Rebase",
              "",
              "Git cherry-pick, hangi commit'leri istediğinizi biliyorsanız (ve onların karşılık gelen hash'lerini de biliyorsanız) harikadır – sağladığı sadeliği geçmek zordur.",
              "",
              "Peki, hangi commit'leri istediğinizi bilmediğiniz bir durumla karşılaşırsanız ne olur? Neyse ki git bu konuda da sizi destekliyor! Bunu çözmek için etkileşimli rebase kullanabiliriz – bu, rebase yapacağınız commit'lerin bir serisini gözden geçirmenin en iyi yoludur.",
              "",
              "Hadi detaylara dalalım..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Etkileşimli rebase, git'in `rebase` komutunu `-i` seçeneği ile kullanması anlamına gelir.",
              "",
              "Bu seçeneği eklediğinizde, git rebase'in hedefinin altına kopyalanacak commit'leri gösteren bir kullanıcı arayüzü açar. Bu arayüz, commit'lerin hash'lerini ve mesajlarını da gösterir, bu da neyin ne olduğunu anlamak için harikadır.",
              "",
              "Gerçek git'te, bu kullanıcı arayüzü, `vim` gibi bir metin düzenleyicisinde bir dosya açmak anlamına gelir. Bizim amacımız için ise, aynı şekilde davranan küçük bir iletişim kutusu oluşturdum."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Etkileşimli rebase iletişim kutusu açıldığında, eğitim uygulamamızda iki şey yapabilirsiniz:",
              "",
              "* Commit'leri, UI'de sıralarını değiştirerek (fareyle sürükleyip bırakarak) yeniden sıralayabilirsiniz.",
              "* Tüm commit'leri tutabilir veya belirli olanları silebilirsiniz. İletişim kutusu açıldığında, her commit, yanındaki `pick` düğmesinin aktif olmasıyla dahil edilmek üzere ayarlanır. Bir commit'i silmek için, `pick` düğmesini kapatın.",
              "",
              "*Gerçek git'te etkileşimli rebase ile daha birçok şey yapılabilir, örneğin commit'leri birleştirme (squash), commit mesajlarını değiştirme ve hatta commit'leri düzenleme. Ancak bizim amacımız için yalnızca yukarıdaki iki işleme odaklanacağız.*",
              "",
              "Harika! Hadi bir örneğe bakalım."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Düğmeye tıkladığınızda, etkileşimli bir rebase penceresi açılacaktır. Bazı commit'leri sıralayın (veya bazılarını seçmeyin) ve sonucu görün!"
            ],
            "afterMarkdowns": [
              "Boom! Git, commit'leri tam olarak UI üzerinden belirttiğiniz şekilde kopyaladı."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu seviyeyi bitirmek için etkileşimli rebase yapın ve hedef görselleştirmesinde gösterilen sıralamayı elde edin. Unutmayın, her zaman `undo` veya `reset` komutlarını kullanarak hataları düzeltebilirsiniz :D"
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
              "## Git இன்டராக்டிவ் ரீபெஸ்",
              "",
              "நீங்கள் எந்த commitகளையும் விரும்புகிறீர்கள் என்று தெரிந்திருப்பின் (அல்லது அவற்றின் hashகளைப் பெறுவது தெரிந்திருந்தால்) Git cherry-pick அருமையாக இருக்கிறது -- அது வழங்கும் எளிமையை ஆஸ்தி வைத்து எதிர்க்க முடியாது.",
              "",
              "ஆனால் நீங்கள் எந்த commitகளையும் விரும்புகிறீர்கள் என்று தெரியாத சந்தர்ப்பத்தில் என்ன செய்வது? அதற்காக Git இல் இன்டராக்டிவ் ரீபெசிங் உதவிகரமாக இருக்கும்! இது நீங்கள் ரீபெஸ் செய்யும் commitகளை பார்வையிடுவதற்கான சிறந்த வழி.",
              "",
              "விவரங்களுக்குள் விரைவில் செல்கின்றோம்..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "எல்லா இன்டராக்டிவ் ரீபெஸ் என்று பொருள் Git `rebase` கமாண்டுடன் `-i` விருப்பத்தைப் பயன்படுத்துவதாகும்.",
              "",
              "இந்த விருப்பத்தை சேர்த்தால், Git உங்கள் ரீபெஸ் இலக்கின் கீழ் படிபடும் commitகளைக் காண்பிக்கும் UIவை திறக்கும். அது commit hashes மற்றும் messagesஐவும் காட்டுகிறது, இது என்னவென்றால் என்ன என்பதை அறிய உதவும்.",
              "",
              "சதா Git-இல், UI விண்டோவாக இருந்தால், அது `vim` போன்ற ஒரு உரைத் தொகுப்பியில் ஒரு கோப்பைத் திறப்பதாகும். ஆனால் இங்கு, நான் அதேவாறு செயல்படும் சிறிய டயலாக் விண்டோவை உருவாக்கினேன்."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "இன்டராக்டிவ் ரீபெஸ் டயலாக் திறக்கப்பட்டவுடன், நீங்கள் நம்முடைய கல்வி பயன்பாட்டில் இரண்டு செயல்களை செய்ய முடியும்:",
              "",
              "* நீங்கள் commitகளை UIவில் அவர்களின் வரிசையை மாற்றுவதன் மூலம் திருப்பிசெய்யலாம் (முழுவதும் திரும்ப வைக்கும் மாறும்போது).",
              "* நீங்கள் அனைத்து commitகளையும் வைத்திருப்பதற்கும், குறிப்பிட்ட commitகளை விட்டு வைக்க முடியும். டயலாக் திறக்கும்போது, ஒவ்வொரு commitக்கும் `pick` பொத்தானுடன் சேர்க்கப்பட்டுள்ளது.",
              "",
              "*உண்மையான Git-இல் இன்டராக்டிவ் ரீபெஸில் பல மேலதிக செயல்களையும் செய்ய முடியும், உதாரணமாக commitகளை சேர்க்க, commit messageஐ திருத்த, commitகளை திருத்துவதற்கும் கூட. ஆனால் இங்கு, நாம் மேலே குறிப்பிடப்பட்ட இரண்டு செயல்களுக்கே கவனம் செலுத்துவோம்.*",
              "",
              "சிறப்பாக! ஒரு உதாரணத்தைப் பார்ப்போம்."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "பொத்தானை அழுத்தினால், ஒரு இன்டராக்டிவ் ரீபெஸ் விண்டோ திறக்கப்படும். commitகளை வரிசைப்படுத்துங்கள் (அல்லது அவற்றை unpick செய்யவும்) மற்றும் முடிவைப் பாருங்கள்!"
            ],
            "afterMarkdowns": [
              "பூம்! Git commitகளை UI வழியாக நீங்கள் குறிப்பிடும் வகையில் அதேபோல கொடுத்து விடும்."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "இந்த நிலையை முடிக்க, ஒரு இன்டராக்டிவ் ரீபெஸ் செய்யவும் மற்றும் இலக்கக் காட்சி காட்டிய வரிசையை அடையவும். தவறுகளை சரிசெய்ய `undo` அல்லது `reset` எப்போது வேண்டுமானாலும் பயன்படுத்தலாம் :D"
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
              "## Interactive Rebase Intro",
              "",
              "Interactive rebase అనేది Git లోని అత్యంత శక్తివంతమైన ఫీచర్లలో ఒకటి, కానీ దీన్ని వివరించడం కష్టం."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Interactive rebase మీరు ముందుగా నిర్ణయించిన commits ను క్రమంలో మార్చడానికి, తొలగించడానికి, లేదా సవరించడానికి అనుమతిస్తుంది."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Interactive rebase ను ప్రారంభించడానికి, `git rebase -i HEAD~<n>` అని టైప్ చేయండి, ఇక్కడ `<n>` మీరు మార్చాలనుకుంటున్న commits సంఖ్య."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "బటన్ ను నొక్కితే, interactive rebase window తెరుస్తుంది. commits ను క్రమంలో మార్చండి (లేదా వాటిని తొలగించండి) మరియు ఫలితాన్ని చూడండి!"
            ],
            "afterMarkdowns": [
              "బూమ్! Git మీరు UI లో సూచించిన విధంగానే commits ను కాపీ చేసింది."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "ఈ స్థాయిని పూర్తి చేయడానికి, interactive rebase చేసి goal visualization లో చూపించిన క్రమాన్ని సాధించండి. తప్పులను సరిదిద్దడానికి `undo` లేదా `reset` ను ఎప్పుడైనా ఉపయోగించవచ్చు :D"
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
              "## Git Interaktív Rebase",
              "",
              "A Git cherry-pick remek, ha tudod, melyik commitokat szeretnéd (_és_ ismered a megfelelő hash-eiket) -- nehéz legyőzni az egyszerűségét.",
              "",
              "De mi a helyzet, ha nem tudod, melyik commitokat szeretnéd? Szerencsére a git erre is megoldást kínál! Használhatjuk az interaktív rebase-t -- ez a legjobb módja egy sor commit áttekintésének, mielőtt rebaselnéd őket.",
              "",
              "Merüljünk el a részletekben..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Az interaktív rebase azt jelenti, hogy a Git a `rebase` parancsot a `-i` opcióval használja.",
              "",
              "Ha hozzáadod ezt az opciót, a git megnyit egy felhasználói felületet, amely megmutatja, mely commitok kerülnek majd a rebase célpontja alá másolásra. Az commit hash-eket és üzeneteket is megmutatja, ami nagyszerű az eligazodáshoz.",
              "",
              "A \"valódi\" gitben a felhasználói felület egy szövegszerkesztőben (pl. `vim`) megnyitott fájlt jelent. A mi céljainkra egy kis párbeszédablakot készítettem, amely ugyanúgy működik."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Amikor megnyílik az interaktív rebase párbeszédablak, két dolgot tehetsz az oktatási alkalmazásban:",
              "",
              "* Átrendezhetid a commitokat egyszerűen azáltal, hogy megváltoztatod a sorrendjüket a felhasználói felületen (fogd és vidd az egérrel).",
              "* Dönthetesz, hogy megtartod az összes commitot, vagy kihagysz bizonyosakat. A párbeszédablak megnyitásakor minden commit mellett aktív a `pick` gomb. Egy commit kihagyásához kapcsold ki a `pick` gombját.",
              "",
              "*Érdemes megjegyezni, hogy a valódi git interaktív rebase-ben sokkal több mindent megtehetsz, például összevonhatod (squash) a commitokat, módosíthatod a commit üzeneteket, sőt szerkesztheted magukat a commitokat. A mi céljainkra azonban a fenti két műveletre összpontosítunk.*",
              "",
              "Remek! Nézzünk meg egy példát."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ha megnyomod a gombot, megjelenik egy interaktív rebase ablak. Rendezd át a commitokat (vagy hagyd ki néhányat), és nézd meg az eredményt!"
            ],
            "afterMarkdowns": [
              "Bumm! A Git pontosan úgy másolta le a commitokat, ahogyan a felhasználói felületen megadtad."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "A szint befejezéséhez végezz el egy interaktív rebase-t, és érd el a cél vizualizációban látható sorrendet. Ne feledd, hogy mindig használhatod az `undo` vagy `reset` parancsot a hibák javítására :D"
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
              "## Git İnteraktiv Rebase",
              "",
              "Git cherry-pick, hansı commit-ləri istədiyini bildiyin zaman (_və_ onların uyğun hash-lərini də bildiyin zaman) əladır -- verdiyi sadəliyi keçmək çətindir.",
              "",
              "Bəs hansı commit-ləri istədiyini bilmədiyin vəziyyətdə nə etməli? Xoşbəxtlikdən git bunu da düşünüb! Bunun üçün interaktiv rebase-dən istifadə edə bilərik -- bu, rebase etmək istədiyin bir sıra commit-ə nəzər salmağın ən yaxşı yoludur.",
              "",
              "Gəl detallara keçək..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "İnteraktiv rebase sadəcə Git-in `rebase` əmrini `-i` seçimi ilə istifadə etməsi deməkdir.",
              "",
              "Bu seçimi əlavə etsən, git rebase-in hədəfinin altına kopyalanacaq commit-ləri göstərən bir interfeys açacaq. Həmçinin onların commit hash-lərini və mesajlarını da göstərir ki, bu da nəyin nə olduğunu anlamaq üçün əladır.",
              "",
              "\"Əsl\" git-də, bu interfeys pəncərəsi `vim` kimi bir mətn redaktorunda fayl açmaq deməkdir. Bizim məqsədimiz üçün isə eyni şəkildə davranan kiçik bir dialoq pəncərəsi qurmuşam."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "İnteraktiv rebase dialoqu açıldıqda, tədris tətbiqimizdə iki şey etmək imkanın var:",
              "",
              "* Commit-lərin sırasını sadəcə interfeysdə (siçanla sürükləyib buraxaraq) dəyişməklə yenidən sıralaya bilərsən.",
              "* Bütün commit-ləri saxlamağı və ya müəyyən olanları atmağı seçə bilərsən. Dialoq açıldıqda, hər commit yanındakı `pick` düyməsi aktiv olduğu üçün daxil edilməyə təyin olunub. Bir commit-i atmaq üçün onun `pick` düyməsini söndür.",
              "",
              "*Qeyd etmək lazımdır ki, əsl git-in interaktiv rebase-ində squash etmək (birləşdirmək), commit mesajlarını dəyişmək və hətta commit-lərin özünü redaktə etmək kimi daha çox şey edə bilərsən. Bizim məqsədimiz üçün isə yuxarıdakı iki əməliyyata fokuslanacağıq.*",
              "",
              "Əla! Gəl bir nümunəyə baxaq."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Düyməyə basdıqda, interaktiv rebase pəncərəsi görünəcək. Bəzi commit-lərin sırasını dəyiş (yaxud bəzilərini seçmə) və nəticəyə bax!"
            ],
            "afterMarkdowns": [
              "Bum! Git commit-ləri tam olaraq interfeys vasitəsilə göstərdiyin kimi kopyaladı."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu bölümü bitirmək üçün interaktiv rebase et və hədəf vizuallaşdırmasında göstərilən sıraya nail ol. Unutma ki, səhvləri düzəltmək üçün həmişə `undo` və ya `reset` edə bilərsən :D"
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
              "## Git Interactive Rebase",
              "",
              "তুমি যখন জানো কোন commit-গুলো চাও (_এবং_ সেগুলোর hash-ও জানো), তখন Git cherry-pick দারুণ -- এর সরলতাকে হারানো কঠিন।",
              "",
              "কিন্তু যদি তুমি না জানো কোন commit-গুলো চাও, তখন কী হবে? সৌভাগ্যবশত git সেখানেও তোমার পাশে আছে! এর জন্য আমরা interactive rebasing ব্যবহার করতে পারি -- rebase করতে যাওয়া commit-গুলোর সারি পর্যালোচনা করার এটাই সবচেয়ে ভালো উপায়।",
              "",
              "চলো বিস্তারিত দেখি..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "interactive rebase মানে শুধু এটুকুই যে Git `rebase` কমান্ড `-i` অপশনসহ ব্যবহার করছে।",
              "",
              "এই অপশনটি দিলে git একটি UI খুলবে, যেখানে দেখা যাবে rebase-এর লক্ষ্যের নিচে কোন commit-গুলো কপি হতে যাচ্ছে। এতে সেগুলোর commit hash ও বার্তাও দেখানো হয়, যা কোনটা কী তা বুঝতে দারুণ সাহায্য করে।",
              "",
              "\"আসল\" git-এ UI window মানে `vim`-এর মতো কোনো text editor-এ একটি ফাইল খোলা। আমাদের উদ্দেশ্যের জন্য আমি একটি ছোট dialog window বানিয়েছি, যা একই রকম আচরণ করে।"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "interactive rebase-এর dialog খুললে, আমাদের এই শিক্ষামূলক অ্যাপ্লিকেশনে তুমি দুটি কাজ করতে পারবে:",
              "",
              "* UI-তে commit-গুলোর ক্রম বদলে (মাউস দিয়ে drag ও drop করে) তুমি সেগুলো নতুনভাবে সাজাতে পারো।",
              "* তুমি সব commit রাখতে অথবা নির্দিষ্ট কিছু বাদ দিতে পারো। dialog খোলার সময় প্রতিটি commit-এর পাশের `pick` বাটন সক্রিয় থাকায় সেগুলো অন্তর্ভুক্ত থাকে। কোনো commit বাদ দিতে তার `pick` বাটন বন্ধ করে দাও।",
              "",
              "*উল্লেখ করা দরকার যে আসল git interactive rebase-এ আরও অনেক কিছু করা যায়, যেমন commit squash করা (একসাথে জুড়ে দেওয়া), commit বার্তা সংশোধন করা, এমনকি commit-গুলো নিজেই edit করা। তবে আমাদের উদ্দেশ্যে আমরা ওপরের এই দুটি কাজেই মনোযোগ দেব।*",
              "",
              "দারুণ! চলো একটি উদাহরণ দেখি।"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "বাটনে ক্লিক করলে একটি interactive rebase window দেখা যাবে। কিছু commit-এর ক্রম বদলে দেখো (অথবা নির্দ্বিধায় কিছু unpick করো) এবং ফলাফল দেখো!"
            ],
            "afterMarkdowns": [
              "বুম! তুমি UI-তে যেভাবে নির্দেশ দিয়েছিলে, git ঠিক সেভাবেই commit-গুলো কপি করে নিয়ে এসেছে।"
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "এই level শেষ করতে, একটি interactive rebase করো এবং goal visualization-এ দেখানো ক্রমটি অর্জন করো। মনে রেখো, ভুল ঠিক করতে তুমি সবসময় `undo` বা `reset` করতে পারো :D"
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
              "## Git Interactive Rebase",
              "",
              "`git cherry-pick` sangat mantap saat kamu tahu persis commit mana yang diinginkan (_dan_ tahu hash-nya) -- kesederhanaannya sulit dikalahkan.",
              "",
              "Tapi bagaimana kalau kamu belum tahu pasti commit mana yang diinginkan? Untungnya git punya solusinya juga! Kita bisa memakai interactive rebase -- cara terbaik untuk meninjau rangkaian commit sebelum di-rebase.",
              "",
              "Mari kita lihat detailnya..."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Interactive rebase sederhananya berarti Git menjalankan perintah `rebase` dengan opsi `-i`.",
              "",
              "Jika kamu menyertakan opsi ini, git akan membuka antarmuka untuk menunjukkan commit mana saja yang akan disalin di bawah target rebase. Ia juga menampilkan hash dan pesan commit-nya, sehingga mudah sekali melihat mana yang mana.",
              "",
              "Di git \"asli\", antarmuka ini berarti membuka sebuah file di editor teks seperti `vim`. Untuk keperluan belajar kita, saya membuat jendela dialog kecil yang bekerja dengan cara yang sama."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Saat dialog interactive rebase terbuka, kamu bisa melakukan dua hal di aplikasi edukasi kita:",
              "",
              "* Mengubah urutan commit cukup dengan menggeser urutannya di UI (drag and drop memakai mouse).",
              "* Memilih mempertahankan semua commit atau membuang commit tertentu. Saat dialog terbuka, tiap commit aktif lewat tombol `pick` di sampingnya. Untuk membuang commit, matikan tombol `pick`-nya.",
              "",
              "*Perlu diketahui bahwa di interactive rebase git sungguhan, kamu bisa melakukan lebih banyak hal seperti squash (menggabungkan commit), mengubah pesan commit, bahkan mengedit isi commit itu sendiri. Namun untuk latihan kita, kita fokus pada dua operasi di atas.*",
              "",
              "Sip! Mari lihat contohnya."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ketika kamu menekan tombolnya, jendela interactive rebase akan muncul. Ubah urutan beberapa commit (atau coba nonaktifkan salah satu) dan lihat hasilnya!"
            ],
            "afterMarkdowns": [
              "Jadi deh! Git menyalin commit persis seperti urutan yang kamu atur lewat UI."
            ],
            "command": "git rebase -i HEAD~4 --aboveAll",
            "beforeCommand": "git commit; git commit; git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Untuk menamatkan level ini, lakukan interactive rebase agar urutannya sesuai dengan visualisasi target. Ingat kamu selalu bisa memakai `undo` atau `reset` untuk memperbaiki kesalahan :D"
            ]
          }
        }
      ]
    }
  }
};
