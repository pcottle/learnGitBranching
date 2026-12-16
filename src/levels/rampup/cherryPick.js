exports.level = {
  "goalTreeString": "%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C7%27%22%2C%22id%22%3A%22main%22%7D%2C%22bugFix%22%3A%7B%22target%22%3A%22C3%22%2C%22id%22%3A%22bugFix%22%7D%2C%22side%22%3A%7B%22target%22%3A%22C5%22%2C%22id%22%3A%22side%22%7D%2C%22another%22%3A%7B%22target%22%3A%22C7%22%2C%22id%22%3A%22another%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C4%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C4%22%7D%2C%22C5%22%3A%7B%22parents%22%3A%5B%22C4%22%5D%2C%22id%22%3A%22C5%22%7D%2C%22C6%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C6%22%7D%2C%22C7%22%3A%7B%22parents%22%3A%5B%22C6%22%5D%2C%22id%22%3A%22C7%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%27%22%7D%2C%22C4%27%22%3A%7B%22parents%22%3A%5B%22C3%27%22%5D%2C%22id%22%3A%22C4%27%22%7D%2C%22C7%27%22%3A%7B%22parents%22%3A%5B%22C4%27%22%5D%2C%22id%22%3A%22C7%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D",
  "solutionCommand": "git cherry-pick C3 C4 C7",
  "compareOnlyMainHashAgnostic": true,
  "disabledMap": {
    "git rebase": true
  },
  "startTree": "{\"branches\":{\"main\":{\"target\":\"C1\",\"id\":\"main\"},\"bugFix\":{\"target\":\"C3\",\"id\":\"bugFix\"},\"side\":{\"target\":\"C5\",\"id\":\"side\"},\"another\":{\"target\":\"C7\",\"id\":\"another\"}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"},\"C2\":{\"parents\":[\"C1\"],\"id\":\"C2\"},\"C3\":{\"parents\":[\"C2\"],\"id\":\"C3\"},\"C4\":{\"parents\":[\"C1\"],\"id\":\"C4\"},\"C5\":{\"parents\":[\"C4\"],\"id\":\"C5\"},\"C6\":{\"parents\":[\"C1\"],\"id\":\"C6\"},\"C7\":{\"parents\":[\"C6\"],\"id\":\"C7\"}},\"HEAD\":{\"target\":\"main\",\"id\":\"HEAD\"}}",
  "name": {
    "fr_FR": "Introduction à cherry-pick",
    "en_US": "Cherry-pick Intro",
    "fa": "معرفی Cherry-pick",
    "de_DE": "Einführung in Cherry-pick",
    "ja": "cherry-pick入門",
    "es_AR": "Introducción a cherry-pick",
    "es_ES": "Introducción a cherry-pick",
    "es_MX": "Introducción a cherry-pick",
    "pt_BR": "Introdução ao cherry-pick",
    "pt_PT": "Introdução ao cherry-pick",
    "gl": "Introuducción a cherry-pick",
    "zh_CN": "Git Cherry-pick",
    "zh_TW": "介紹 cherry-pick",
    "ro": "Introducere în cherry-pick",
    "bg": "Въведение в cherry-pick",
    "ru_RU": "Введение в Cherry-pick",
    "ko": "Cherry-pick 소개",
    "uk": "Знайомство з cherry-pick",
    "vi": "Giới thiệu về cherry-pick",
    "sl_SI": "Uvod v Cherry-pick",
    "it_IT": "Introduzione al cherry-pick",
    "pl": "Wprowadzenie do cherry-pick",
    "ta_IN": "Cherry-pick அறிமுகம்",
    "te_IN": "Cherry-pick పరిచయం",
    "hi_IN": "Cherry-pick का परिचय",
    "tr_TR": "Cherry-pick işlemine giriş",
    "hu_HU": "Cherry-pick bevezetés",
    "az": "Cherry-pick-ə Giriş",
    "bn_BD": "Cherry-pick-এর পরিচিতি",
    "id_ID": "Pengenalan Cherry-pick"
  },
  "hint": {
    "fr_FR": "git cherry-pick suivi par les noms de commits",
    "en_US": "git cherry-pick followed by commit names!",
    "fa": "دستور git cherry-pick به همراه نام کامیت‌ها!",
    "de_DE": "git cherry-pick gefolgt von Commit-Namen.",
    "ja": "git cherry-pickの後にコミット名を追加",
    "es_AR": "git cherry-pick seguido de los nombres de los commits",
    "es_MX": "¡git cherry-pick seguido de los nombres de los commits!",
    "es_ES": "git cherry-pick seguido de los nombres de los commits",
    "pt_BR": "git cherry-pick seguido dos nomes dos commits",
    "pt_PT": "git cherry-pick seguido dos nomes dos commits!",
    "gl": "git cherry-pick seguido das referencias a commits",
    "zh_CN": "git cherry-pick 后面要跟提交的名字",
    "zh_TW": "git cherry-pick 後面要接著 commit 的名稱",
    "ro": "git cherry-pick urmat de numele commit-urilor",
   "bg": "git cherry-pick последван от имената на комитите!",
    "ru_RU": "git cherry-pick основывается на именах коммитов!",
    "ko": "커밋의 이름들로 git cherry-pick 하세요!",
    "uk": "git cherry-pick базується на іменах комітів!",
    "vi": "git cherry-pick sau đó là tên commit!",
    "sl_SI": "git cherry-pick nato pa imena commitov.",
    "it_IT": "git cherry-pick seguito dai nomi dei commit!",
    "pl": "git cherry-pick a po nim nazwy commitów!",
    "ta_IN": "git cherry-pick க்கு பிறகு commit பெயர்களை பின்தொடரவும்!",
    "te_IN": "git cherry-pick తర్వాత commit hashes ను అనుసరించండి!",
    "hi_IN": "git cherry-pick के बाद commits के नाम लिखें!",
    "tr_TR": "git cherry-pick  komutunun ardından, seçilen commit'lerin adlarını yazın!",
    "hu_HU": "A git cherry-pick után add meg a commit neveket!",
    "az": "git cherry-pick-dən sonra commit adlarını yaz!",
    "bn_BD": "git cherry-pick-এর পরে commit-গুলোর নাম লেখো!",
    "id_ID": "git cherry-pick diikuti nama-nama commit!"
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
              "## Moving Work Around",
              "",
              "So far we've covered the basics of git -- committing, branching, and moving around in the source tree. Just these concepts are enough to leverage 90% of the power of git repositories and cover the main needs of developers.",
              "",
              "That remaining 10%, however, can be quite useful during complex workflows (or when you've gotten yourself into a bind). The next concept we're going to cover is \"moving work around\" -- in other words, it's a way for developers to say \"I want this work here and that work there\" in precise, eloquent, flexible ways.",
              "",
              "This may seem like a lot, but it's a simple concept."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "The first command in this series is called `git cherry-pick`. It takes on the following form:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "It's a very straightforward way of saying that you would like to copy a series of commits below your current location (`HEAD`). I personally love `cherry-pick` because there is very little magic involved and it's easy to understand.",
              "",
              "Let's see a demo!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Here's a repository where we have some work in branch `side` that we want to copy to `main`. This could be accomplished through a rebase (which we have already learned), but let's see how cherry-pick performs."
            ],
            "afterMarkdowns": [
              "That's it! We wanted commits `C2` and `C4` and git plopped them down right below us. Simple as that!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "To complete this level, simply copy some work from the three branches shown into main. You can see which commits we want by looking at the goal visualization.",
              ""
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
              "## काम को इधर-उधर करना",
              "",
              "अब तक हमने git की बुनियादी बातें देखी हैं -- commit करना, branch बनाना, और source tree में इधर-उधर जाना। सिर्फ यही concepts git repositories की 90% ताकत का इस्तेमाल करने के लिए काफी हैं और developers की ज़रूरतों का बड़ा हिस्सा पूरा कर देते हैं।",
              "",
              "लेकिन बचा हुआ वह 10% हिस्सा complex workflows में (या जब आप मुसीबत में फंस जाएं) काफी काम आ सकता है। अगला concept जिसे हम देखेंगे, वह है \"काम को इधर-उधर करना\" -- यानी developers का ऐसा तरीका कहने का: \"मुझे यह काम यहां चाहिए और वह काम वहां\" -- सटीक, साफ और लचीले अंदाज़ में।",
              "",
              "यह बहुत ज़्यादा लग सकता है, लेकिन concept सिंपल है।"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "इस series की पहली कमांड है `git cherry-pick`। यह इस तरह इस्तेमाल होती है:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "यह बिल्कुल सीधा-सपाट तरीका है यह बताने का कि आप commits की एक series को अपनी मौजूदा जगह (`HEAD`) के नीचे copy करना चाहते हैं। मुझे `cherry-pick` खुद से बहुत पसंद है, क्योंकि इसमें ज़्यादा जादू नहीं है और इसे समझना आसान है।",
              "",
              "चलिए एक demo देखते हैं!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "यहाँ एक repository है जिसमें `side` branch में कुछ काम है जिसे हम `main` में copy करना चाहते हैं। यह rebase से भी हो सकता था (जो हम पहले ही सीख चुके हैं), लेकिन चलिए देखते हैं कि cherry-pick कैसे काम करता है।"
            ],
            "afterMarkdowns": [
              "बस हो गया! हमें commits `C2` और `C4` चाहिए थे और git ने उन्हें हमारे ठीक नीचे रख दिया। इतना ही सिंपल!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "यह लेवल पूरा करने के लिए बस दिखाई गई तीनों branches में से कुछ काम को main में copy करें। हमें कौन-से commits चाहिए, यह आप goal visualization देखकर समझ सकते हैं।",
              ""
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
              "## جابجایی کارها",
              "",
              "تا اینجا مفاهیم اولیه git را پوشش داده‌ایم -- کامیت کردن، شاخه‌سازی، و جابجایی در درخت منبع. همین مفاهیم برای استفاده از ۹۰٪ قدرت مخازن git کافی هستند و نیازهای اصلی توسعه‌دهندگان را پوشش می‌دهند.",
              "",
              "با این حال، آن ۱۰٪ باقی‌مانده می‌تواند در جریان‌های کاری پیچیده (یا وقتی که خودتان را در مخمصه انداخته‌اید) بسیار مفید باشد. مفهوم بعدی که قرار است پوشش دهیم \"جابجایی کارها\" است -- به عبارت دیگر، راهی برای توسعه‌دهندگان است تا بگویند \"من این کار را اینجا می‌خواهم و آن کار را آنجا\" به روش‌های دقیق، رسا و انعطاف‌پذیر.",
              "",
              "این ممکن است زیاد به نظر برسد، اما مفهومی ساده است."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## دستور Git Cherry-pick",
              "",
              "اولین دستور در این سری `git cherry-pick` نام دارد. به شکل زیر استفاده می‌شود:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "این یک روش بسیار صریح برای بیان این است که می‌خواهید یک سری از کامیت‌ها را در زیر موقعیت فعلی خود (`HEAD`) کپی کنید. من شخصاً عاشق `cherry-pick` هستم چون جادوی کمی در آن وجود دارد و درک آن آسان است.",
              "",
              "بیایید یک دمو ببینیم!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "اینجا مخزنی داریم که در آن کارهایی در شاخه `side` داریم که می‌خواهیم به `main` کپی کنیم. این کار می‌توانست از طریق rebase انجام شود (که قبلاً یاد گرفته‌ایم)، اما بیایید ببینیم cherry-pick چگونه عمل می‌کند."
            ],
            "afterMarkdowns": [
              "همین بود! ما کامیت‌های `C2` و `C4` را می‌خواستیم و git آن‌ها را درست زیر ما قرار داد. به همین سادگی!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "برای تکمیل این مرحله، به سادگی برخی کارها را از سه شاخه نمایش داده شده به main کپی کنید. می‌توانید با نگاه کردن به تصویرسازی هدف ببینید کدام کامیت‌ها را می‌خواهیم.",
              ""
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
              "## Déplacer votre travail",
              "",
              "Nous avons maintenant pratiqué les bases de Git -- commits, branches, et déplacements dans l'arbre des commits. Ces seuls concepts sont suffisants pour utiliser 90% du pouvoir des dépôts Git et satisfaire les principaux besoins des développeurs.",
              "",
              "Les 10% restants, cependant, peuvent être assez utiles pour les systèmes assez complexes (ou quand vous vous êtes mis tout seul dans le pétrin). Le prochain concept que nous allons aborder est \"déplacer son travail\" (moving work around) -- en d'autres termes, c'est une façon pour les développeurs de dire  \"Je veux ce travail ici et cet autre là.\".",
              "",
              "Cela peut sembler compliqué, mais c'est un concept simple."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "La première commande de cette série est `git cherry-pick`. Elle s'utilise ainsi :",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "C'est une manière simple de dire qu'on voudrait copier une série de commits en-dessous de notre emplacement actuel (`HEAD`). Personnellement, j'adore `cherry-pick` parce qu'il y a un petit peu de magie dedans, et parce que c'est facile à comprendre.",
              "",
              "Faisons une démonstration !",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ici le dépôt que nous avons contient du travail dans la branche `side`, que nous voulons copier dans `main`. Cela pourrait être fait avec un rebase (que nous avons déjà appris), mais voyons comment cherry-pick fonctionne."
            ],
            "afterMarkdowns": [
              "Voilà ! Nous voulions les commits `C2` et `C4` et Git les a fait apparaître juste sous nos pieds. Aussi simple que ça !"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Pour finir ce niveau, copiez simplement le travail désigné dans la branche main. Vous pouvez voir les commits que nous souhaitons avoir en regardant dans la fenêtre d'objectif.",
              ""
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
              "## Moviendo el trabajo por ahí",
              "",
              "Hasta ahora cubrimos lo básico de git -- commitear, branchear, y movernos por el árbol de commits. Estos conceptos alcanzan para aprovechar el 90% del poder de los repositorios de git y cubrir las necesidades principales de quienes programan.",
              "",
              "El 10% restante, sin embargo, puede ser bastante útil en flujos de trabajo complejos (o cuando te metiste en algún problema complicado). El próximo concepto que vamos a cubrir es el de \"mover el trabajo por ahí\" -- en otras palabras, una forma que tienen quienes programan de decir \"Quiero este trabajo allá y este otro allá\" de una manera precisa, elocuente y flexible.",
              "",
              "Puede parecer un montón, pero es un concepto bastante simple."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "El primer comando en esta serie se llama `git cherry-pick`. Tiene la siguiente forma:",
              "",
              " `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Es una manera bastante directa de decir que querés copiar una serie de commits sobre tu ubicación actual (`HEAD`). Personalmente amo `cherry-pick` porque hay muy poca magia involucrada y es bastante simple de entender.",
              "",
              "¡Veamos una demo!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Acá tenemos un repositorio con algo de trabajo en la rama `side` que queremos copiar a `main`. Podríamos lograrlo con un rebase (y ya aprendimos cómo), pero veamos cómo se comporta cherry-pick."
            ],
            "afterMarkdowns": [
              "¡Eso es todo! Queríamos los commits `C2` y `C4` y git los aplicó justo donde estábamos. ¡Tan simple como eso!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nivel, simplemente copiá algo de trabajo desde otras tres ramas a main. Podés ver qué commits queremos en la visualización del objetivo.",
              ""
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
              "## Moviendo el trabajo por ahí",
              "",
              "Hasta ahora cubrimos lo básico de git -- hacer commits, crear ramas, y movernos por el árbol de commits. Estos conceptos alcanzan para aprovechar el 90% del poder de los repositorios de git y cubrir las necesidades principales de los desarrolladores.",
              "",
              "El 10% restante, sin embargo, puede ser bastante útil en flujos de trabajo complejos (o cuando te metiste en algún problema complicado). El próximo concepto que vamos a cubrir es el de \"mover el trabajo por ahí\" -- en otras palabras, una forma que tienen los desarrolladores de decir \"Quiero este trabajo aquí y este otro allí\" de una manera precisa, elocuente y flexible.",
              "",
              "Puede parecer un montón, pero es un concepto bastante simple."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "El primer comando en esta serie se llama `git cherry-pick`. Tiene la siguiente forma:",
              "",
              " `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Es una manera bastante directa de decir que quieres copiar una serie de commits sobre tu ubicación actual (`HEAD`). Personalmente amo `cherry-pick` porque hay muy poca magia involucrada y es bastante simple de entender.",
              "",
              "¡Veamos una demo!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "A continuación tenemos un repositorio con algo de trabajo en la rama `side` que queremos copiar a `main`. Podríamos lograrlo con un rebase (y ya aprendimos cómo), pero veamos cómo se comporta cherry-pick."
            ],
            "afterMarkdowns": [
              "¡Eso es todo! Queríamos los commits `C2` y `C4` y git los aplicó justo donde estábamos. ¡Tan simple como eso!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nivel, simplemente copia algo de trabajo desde otras tres ramas a main. Puedes ver qué commits queremos en la visualización del objetivo.",
              ""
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
              "## Moviendo el trabajo por ahí",
              "",
              "Hasta ahora hemos cubierto lo básico de Git -- hacer confirmaciones, crear ramas y movernos por el árbol de confirmaciones. Estos conceptos alcanzan para aprovechar el 90% del poder de los repositorios de Git y cubrir las necesidades principales de los desarrolladores.",
              "",
              "El 10% restante, sin embargo, puede ser bastante útil en flujos de trabajo complejos (o cuando te metiste en algún problema complicado). El próximo concepto que vamos a cubrir es el de \"mover el trabajo por ahí\" -- en otras palabras, una forma que tienen los desarrolladores de decir \"Quiero este trabajo aquí y este otro allí\" de una manera precisa, elocuente y flexible.",
              "",
              "Puede parecer un montón, pero es un concepto bastante simple."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "El primer comando en esta serie se llama `git cherry-pick`. Tiene la siguiente forma:",
              "",
              " `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Es una manera bastante directa de decir que quieres copiar una serie de commits sobre tu ubicación actual (`HEAD`). Personalmente amo `cherry-pick` porque hay muy poca magia involucrada y es bastante simple de entender.",
              "",
              "¡Veamos una demostración!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Aquí tenemos un repositorio donde tenemos algo de trabajo en la rama `side` que queremos copiar a `main`. Podríamos lograrlo con un rebase (y ya aprendimos cómo), pero veamos cómo se comporta cherry-pick."
            ],
            "afterMarkdowns": [
              "¡Eso es todo! Queríamos los commits `C2` y `C4` y Git los aplicó justo donde estábamos. ¡Tan simple como eso!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nivel, simplemente copia algo de trabajo desde otras tres ramas a main. Puedes ver qué commits queremos en la visualización del objetivo.",
              ""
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
              "## Movendo o trabalho por aí",
              "",
              "Por enquanto nós abordamos o básico do Git -- commitar, criar branches, e mover-se pela árvore. Apenas esses conceitos já são suficientes para utilizar 90% do poder dos repositórios Git, e cobrem as principais necessidades dos desenvolvedores.",
              "",
              "Os 10% restantes, entretanto, podem ser extremamente úteis em fluxos de trabalho complexos (ou quando você estiver em uma enrascada). O próximo conceito que vamos abordar é \"movendo trabalho por aí\" -- em outras palavras, veremos as formas como o desenvolvedor pode dizer \"eu quero este trabalho aqui, e aquele ali\" de formas precisas, eloquentes e flexíveis.",
              "",
              "Isso pode parecer muito, mas os conceitos são simples."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "O primeiro comando desta série é o `git cherry-pick`. Ele é chamado da seguinte forma:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Trata-se de uma forma bastante direta de dizer que você gostaria de copiar uma série de commits abaixo do seu local atual (`HEAD`). Eu pessoalmente amo o  `cherry-pick` porque há muito pouca mágica envolvida e é fácil de entender o funcionamento.",
              "",
              "Vejamos uma demonstração!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Aqui está um repositório onde temos algum trabalho na branch `side` que desejamos copiar para a `main`. Isso poderia ser obtido por meio de um rebase (que já aprendemos), mas vamos ver como o cherry-pick se sai."
            ],
            "afterMarkdowns": [
              "É isso! Queríamos os commits `C2` e `C4` e o git os inseriu logo abaixo de nós. Simples assim!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nível, simplesmente copie algum trabalho das outras três branches para a main. Você pode ver quais commits queremos copiar na visualização do objetivo.",
              ""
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
              "## Mover trabalho de um lado para o outro",
              "",
              "Até agora vimos o básico do git -- fazer commits, criar branches e andar pela árvore de commits. Só estes conceitos chegam para aproveitar 90% do poder dos repositórios git e cobrir as principais necessidades dos programadores.",
              "",
              "Os restantes 10%, no entanto, podem ser bastante úteis em fluxos de trabalho complexos (ou quando te metes numa alhada). O próximo conceito que vamos ver é \"mover trabalho de um lado para o outro\" -- por outras palavras, é uma forma de os programadores dizerem \"quero este trabalho aqui e aquele ali\" de maneira precisa, elegante e flexível.",
              "",
              "Pode parecer muita coisa, mas é um conceito simples."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "O primeiro comando desta série chama-se `git cherry-pick`. Tem a seguinte forma:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "É uma forma muito direta de dizer que queres copiar uma série de commits para debaixo da tua posição atual (`HEAD`). Pessoalmente, adoro o `cherry-pick` porque envolve muito pouca magia e é fácil de perceber.",
              "",
              "Vamos ver uma demonstração!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Aqui está um repositório com algum trabalho no branch `side` que queremos copiar para o `main`. Podíamos fazê-lo com um rebase (que já aprendemos), mas vamos ver como se porta o cherry-pick."
            ],
            "afterMarkdowns": [
              "É só isto! Queríamos os commits `C2` e `C4` e o git largou-os mesmo por baixo de nós. Mais simples não há!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nível, basta copiares algum trabalho dos três branches indicados para o main. Para saberes que commits queremos, olha para a visualização do objetivo.",
              ""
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
              "## Movendo traballo por ahí",
              "",
              "Ata agora cubrimos o uso básico de git -- facer commit, crear ramas, e moverse pola árbore. Estes conceptos chegan para aproveitar o 90% do poder dos repositorios de git e cubrilas necesidades principais dos desenvolvedores.",
              "",
              "O 10% restante, ademáis, poden ser extremadamente útiles nos fluxos de traballo complexos (ou cando te meteches nalgún problema complicado). O próximo concepto que imos abordar é \"movendo o traballo por ahí\" -- noutras verbas, unha forma que teñen os desenvolvedores de dicir \"eu quero este traballo aquí, e aquel alí\" de forma precisa, elocuente e flexible.",
              "",
              "Eso pode ser moito, pero os conceptos son simples."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "O primeiro comando desta serie é `git cherry-pick`. O comando emprégase da seguinte forma:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Trátase dunha forma bastante directa de dicir que queres copiar unha serie de commits sobre a túa ubicación actual (`HEAD`). Eu persoalmente adoro `cherry-pick` porque hai moita maxia envolta e é  un funcionamento sinxelo de entender.",
              "",
              "Vexamos unha demostración!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Aquí está un repositorio onde hai algún traballo na rama `side` que desexamos copiar para a rama `main`. Iso podería ser obtido por medio dun rebase (que xa aprendemos), pero imos ver como o resolve cherry-pick."
            ],
            "afterMarkdowns": [
              "¡Eso é! Queríamos os commits `C2` e `C4` e git insertounos por baixo de nós. ¡Moi sinxelo!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nivel, copia algo de traballo das outras ramas na main. Podes ver qué commits queremos copiar na visualización do obxectivo.",
              ""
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
              "移動 commit",
              "",
              "目前為止我們已經講了 git 的基礎，這些基礎包括 commit、branch 以及在 commit tree 中移動，只要有這些概念你就能發揮 git 90% 的功力，而且對於程式設計師來說，這樣就很夠了。",
              "",
              "而剩下的 10%，在很複雜的專案上面，是非常有用的（或者當你陷入困惑時），我們下一個要講的概念是 \"移動 commit\"，換句話說，當你會這個非常有彈性的招數之後，你就可以說\"我想要把這個 commit 放這裡，而那個 commit 放在那裡\"。",
              "",
              "這看起來很複雜，但其實它很簡單。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## git cherry-pick",
              "",
              "我們要講的第一個指令叫作 `git cherry-pick`，它的用法如下：",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "當你想要複製幾個 commit 並且接在你目前的位置（`HEAD`）下面的時候，這會是一個非常直接的方式。我個人非常喜歡用 `cherry-pick`，因為它並不複雜，很容易就可以了解。",
              "",
              "讓我們來看一個例子！",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "這裡有一個 repo，在 `side` branch 中，我們有一些 commit 想要複製到 `main` branch 上，這可以透過一個 rebase 來完成（我們之前已經學到了），但是讓我們看看 `git cherry-pick` 怎麼做。"
            ],
            "afterMarkdowns": [
              "就是那樣！我們複製了 `C2` 以及 `C4` 並且把它們放到我們的後面，很簡單吧！"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "要完成這個關卡，只需要從三個 branch 複製幾個 commit 到 `main` 下面，你可以從視覺化的目標看到我們需要哪些 commit。",
              ""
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
              "## 移动工作",
              "",
              "到目前为止，我们已经涵盖了 Git 的基础知识 —— 提交、分支以及在源码树中移动。仅凭这些概念就足以发挥 Git 仓库 90% 的强大功能，并满足开发者的主要需求。",
              "",
              "然而, 剩余的 10% 在处理复杂的工作流时(或者当你陷入困惑时）可能就显得尤为重要了。接下来要讨论的这个话题是“移动工作” —— 换句话说，它能让开发者以一种精确、简洁且灵活的方式表达“我想要这个工作到这里，那个工作到那里”。",
              "",
              "看起来挺复杂, 其实是个很简单的概念。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "本系列的第一个命令是 `git cherry-pick`, 命令形式为: ",
              "",
              "* `git cherry-pick <提交1> <提交2> <...>`",
              "",
              "这是一种非常直接的方式，用来表达你想将一些提交复制到当前所在的位置（`HEAD`）下面。我个人非常喜欢 `cherry-pick`，因为它几乎没什么魔法成分，而且很容易理解。",
              "",
              "让我们来看个演示！"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "这里有一个仓库, 我们想将 `side` 分支上的工作复制到 `main` 分支。这可以通过变基（即 rebase，我们已经学过了）来完成，但我们来看看 cherry-pick 是怎么做的。"
            ],
            "afterMarkdowns": [
              "就是这样！我们想要提交 `C2` 和 `C4`，所以 Git 就将被它们抓过来放到当前分支下了。 就是这么简单!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "要通过此关, 只需将三个分支中的提交记录复制到 main 上即可。目标窗口展示了我们想要哪些提交记录。",
              ""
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
              "## Inhalte verschieben",
              "",
              "Bis jetzt haben wir uns die Grundlagen von Git angeschaut -- committen, verzweigen und sich im Commit-Baum bewegen. Nur damit lässt sich schon 90% der Macht von Git-Repositorys nutzen und die meisten Anforderungen von Entwicklern erfüllen.",
              "",
              "Die übrigen 10% jedoch können in komplexeren Abläufen sehr hilfreich sein (oder wenn man sich in eine schwierige Lage manövriert hat). Das nächste was wir uns anschauen, ist, Inhalte durch den Commit-Baum zu schieben. Es gibt dem Entwickler die Möglichkeit in präziser, eloquenter Manier zu sagen \"Ich will diese Inhalte hier und diese dort haben\".",
              "",
              "Das klingt vielleicht nach einer Menge, aber es ist sehr einfach."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## git cherry-pick",
              "",
              "Der erste Befehl in dieser Serie ist `git cherry-pick`. Er sieht so aus:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Er ist eine einfache Möglichkeit um auszudrücken, dass du eine Folge von Commits unter deinen aktuellen Checkout (also `HEAD`) hängen möchtest. Ich persönlich liebe `cherry-pick`, weil es wenig Magie enthält und einfach zu verstehen ist.",
              "",
              "Schauen wir's uns mal an.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Hier haben wir ein Repository mit einigem Zeugs im Branch `side`, das wir in den Branch `main` kopieren wollen. Das könnten wir mit einem Rebase machen (wie bereits gesehen), aber schauen wir mal, wie das mit `cherry-pick` geht."
            ],
            "afterMarkdowns": [
              "Das war's! Wir wollten die Commits `C2` und `C4` und Git hat die einfach unter unseren aktuellen Checkout kopiert. So einfach ist das."
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Um dieses Level zu schaffen, musst du einfach nur einige Commits aus den drei gezeigten Branches in den `main` kopieren. Der Zielbaum zeigt dir, welche.",
              ""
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
              "## コードの移動",
              "",
              "今まででは、gitの基本をひたすら見てきました -- コミットしたりブランチを派生したり、そしてソースツリーの中の色々な場所に移動することなどです。これらの概念だけで、gitリポジトリの力を90%使いこなすことができ、開発者としての主な需要を満たしています。",
              "",
              "しかし最後の10%はより複雑なワークフローやちょっとトラブった時にとても役にたちます。これから取り上げる次の課題は「作業内容の移動」 –- 詳しく言えば、「この作業はここに置き、その作業はそこに置きたい」と言う開発者のために、優しく具体的で正確にその方法をお教えしましょう。",
              "",
              "ちょっと複雑に聞こえるかもしれませんが、概念は簡単です。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "このシリーズの一つ目のコマンドは、`git cherry-pick`。このコマンドの使い方は、次の形になります:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "現在の位置(`HEAD`)の下に一連のコミットをコピーしたいという意を単純に表す方法です。分かりにくいところが少ないので、個人的に私がとても好きなコマンドです。",
              "",
              "デモを見ていきましょう!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "このリポジトリには、現在`side`ブランチから`main`にコピーしたいコードがあります。この前に学んだrebaseコマンドでも実現可能ですが、ここではcherry-pickの動作を見ていきましょう。"
            ],
            "afterMarkdowns": [
              "これだけで終わりです！コミット`C2` と `C4`を取得したかったわけですが、gitが現在の位置の直下に落としてくれました。単純ですね！"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "このレベルをクリアするには、３つのブランチからmainにコードをコピーしてください。どのコミットを取得するかについてはゴールのツリーをみてください。",
              ""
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
              "## Mutarea Modificărilor",
              "",
              "Până acum am acoperit conceptele de bază ale git -- commit-uri, ramuri și navigarea în arborele sursă. Aceste concepte sunt suficiente pentru a profita de 90% din puterea repozitoriilor git și pentru a acoperi nevoile principale ale dezvoltatorilor.",
              "",
              "Restul 10% pot fi foarte utile în fluxuri de lucru complexe (sau atunci când te-ai pus singur într-o situație dificilă). Următorul concept pe care îl vom aborda este \"mutarea modificărilor/comit-urilor\" -- în alte cuvinte, este o modalitate pentru dezvoltatori de a spune \"Vreau acest lucru aici și acel lucru acolo\" într-un mod precis, elocvent și flexibil.",
              "",
              "Aceasta poate părea complicat, însă este defapt un concept simplu."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "Prima comandă din această serie este `git cherry-pick`. Se folosește în următorul mod:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Este o modalitate foarte directă de a spune că dorești să copiezi o serie de commit-uri sub locația ta curentă (`HEAD`). Personal, îmi place foarte mult `cherry-pick` deoarece nu are prea multă magie și este ușor de înțeles.",
              "",
              "Să vedem o demonstrație!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Iată un repozitoriu în care avem unele modificări în ramura `side` pe care dorim să le copiem în `main`. Acest lucru ar putea fi realizat printr-un rebase (pe care l-am învățat deja), dar să vedem cum se comportă cherry-pick."
            ],
            "afterMarkdowns": [
              "Asta e tot! Am vrut commit-urile `C2` și `C4`, iar git le-a plasat imediat sub noi. Simplu, nu?"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Pentru a finaliza acest nivel, pur și simplu copiază modificările din cele trei ramuri în `main`. Poți vedea ce commit-uri dorim să copiem în vizualizarea obiectivului.",
              ""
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
              "## Преместване на работа",
              "",
              "Досега разгледахме основите на git — комитване, разклоняване и навигация в дървото на сорс кода. Само тези концепции са достатъчни, за да използвате 90% от мощта на git хранилищата и да покриете основните нужди на разработчиците.",
              "",
              "Оставащите 10% обаче могат да бъдат много полезни при по-сложни работни процеси (или когато сте се поставили в трудна ситуация). Следващата концепция е „преместване на работа“ — с други думи, начин разработчиците да кажат „Искам тази работа тук, а онази — там“ по прецизен, ясен и гъвкав начин.",
              "",
              "Може да звучи сложно, но всъщност е проста концепция."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "Първата команда в тази серия се нарича `git cherry-pick`. Тя има следната форма:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Това е много директен начин да кажете, че искате да копирате поредица от комити под текущата си позиция (`HEAD`). Лично аз харесвам `cherry-pick`, защото в него няма много „магия“ и е лесен за разбиране.",
              "",
              "Нека видим демонстрация!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Тук имаме хранилище, в което има работа в клона `side`, която искаме да копираме в `main`. Това може да стане с rebase (който вече научихме), но нека видим как се справя cherry-pick."
            ],
            "afterMarkdowns": [
              "Това е всичко! Искахме комитите `C2` и `C4`, а git ги постави точно под текущата ни позиция. Толкова е просто!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "За да завършите това ниво, просто копирайте част от работата от трите показани клона в main. Можете да видите кои комити са нужни, като погледнете целевата визуализация.",
              ""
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
              "## Поперемещаем изменения",
              "",
              "Итак, мы уже освоили основы Git: коммиты, ветки, перемещение по дереву изменений. Уже этих знаний достаточно, чтобы овладеть 90% мощи Git-репозиториев и покрыть нужды разработчиков.",
              "",
              "А оставшиеся 10% будут очень полезны при сложных workflow (или если ты попал в сложную ситуацию). Теперь речь пойдёт о перемещении изменений — возможности, позволяющей разработчику сказать \"Хочу, чтобы эти изменения были вот тут, а вот эти — вон там\" и получить точные, правильные результаты, не теряя при этом гибкости разработки.",
              "",
              "На первый взгляд запутанно, но на самом деле всё просто."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "Первая из таких команд - это `git cherry-pick`. Она выглядит вот так:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Это очень простой и прямолинейный способ сказать, что ты хочешь копировать несколько коммитов на место, где сейчас находишься (`HEAD`). Мы обожаем `cherry-pick` за то, что в нём очень мало магии и его очень просто понять и применять.",
              "",
              "Посмотрим на демонстрацию.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Вот репозиторий, где есть некие изменения в ветке `side`, которые мы хотим применить и в ветку `main`. Мы можем сделать это при помощи команды rebase, которую мы уже прошли, но давай посмотрим, как cherry-pick справится с этой задачей."
            ],
            "afterMarkdowns": [
              "Вуаля! Мы хотели перенести коммиты `C2` и `C4`, Git дал нам их там, где они нужны. Всё просто!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Чтобы пройти этот уровень, просто скопируй изменения из этих трёх веток в мастер. Чтобы понять, какие коммиты копировать, посмотри на визуализацию уровня.",
              ""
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
              "## 작업을 여기저기로 옮기기",
              "",
              "지금까지 우리는 git의 기초를 배웠습니다. -- 커밋을하고, 브랜치를 만들고, 소스 트리 여기저기를 돌아다녔습니다. 이런 개념들을 아는 것만으로도 git repository의 힘을 90%이상 사용하고 개발자들이 필요로하는 작업의 대부분을 할 수 있습니다.",
              "",
              "그 나머지 10% 기능이, 복잡한 작업(또는 작업중 막혔을때) 중에 꽤 유용할 수 있습니다. 이제 배워 볼 다음 개념은 \"작업을 여기저로 옮기기\" 다시 말해, 개발자들의 언어로 \"이 일은 여기에, 저 일은 저기에 두고 싶어\" 정확하고 우아하고 유연하게.",
              "",
              "다소 과해 보일 수 있지만, 간단한 개념입니다."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git 체리-픽 (Cherry-pick)",
              "",
              "이 시리즈의 첫 명령어는 `git cherry-pick` 입니다. 다음 과 같은 형태로 사용합니다:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "현재 위치(`HEAD`) 아래에 있는 일련의 커밋들에대한 복사본을 만들겠다는 것을 간단히 줄인 말입니다. 개인적으로 저는 `cherry-pick`을 아주 좋아합니다 왜냐하면 조금의 마법이 첨가되있고 이해하기 쉽기 때문입니다.",
              "",
              "데모를 확인해봅시다",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "여기 repository가 있습니다. `main` 으로 복사하고 싶은 작업이 있는 브랜치 `side`가 있습니다. 이것은 rebase를 통해서 할 수 있습니다(이미 배운), 하지만 체리-픽이 이 작업을 어떻게 수행하는지 확인해 봅시다."
            ],
            "afterMarkdowns": [
              "됐습니다! 우리는 `C2`와 `C4` 커밋을 원했고 git이 우리가 원하는 곳 바로 밑에 톡 떨어뜨려 줬습니다. 아주 간단하죠!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "이 레벨을 통과하기 위해서는 몇개의 작업을 세개의 브랜치들에서 `main` 브랜치로 복사해와야합니다. 어떤 커밋들이 필요한지는 goal을 보고 확인하면 됩니다.",
              ""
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
              "## Переміщуємо зміни",
              "",
              "Поки що ми розглядали основи git -- як працювати з комітами та гілками й переміщення по дереву комітів. Цього вже достатньо щоб використовувати 90% фунцкій гіт та мати змогу ефективно працювати з гіт як розробник.",
              "",
              "Решта 10%, тим не менш, можуть бути надзвичайно корисними при роботі зі складними робочими процесами (workflow), чи коли Ви чи ще хтось щось зробили не так і Ви хочете це виправити. Наступна концепція з якою ми познайомимось це \"перенесення змін\" -- іншими словами, це можливість розробника переміщувати коміти між гілками в простий та зручний спосіб.",
              "",
              "Це може видаватися складним, але насправді це дуже проста концепція."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "Перша команда в цій серії називається `git cherry-pick`. Вона має наступну форму:",
              "",
              "* `git cherry-pick <Коміт1> <Коміт2> <...>`",
              "",
              "Це надзвичайно простий спосіб вказати гіту що потрібно скопіювати серію комітів до поточного розташування (`HEAD`). Персонально я обожнюю `cherry-pick` за його прямолінійнсть, це дуже зрозуміла концепція що не використовує прихованої магії",
              "",
              "Давайте подивимось на практиці!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ми бачимо репозиторій де є певні зміни в гілці `side` які ми хочемо скопіювати в  `main`. Для цього можна використати rebase (який ми вже вивчили), але подивимось як з цим впорається cherry-pick."
            ],
            "afterMarkdowns": [
              "Овва! Ми хотіли коміти `C2` та `C4` і git додав їх до поточного розташування. Просто й доступно!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Щоб пройти це рівень, просто скопіюйте якісь зміни з трьох гілок показаних на діаграмі в main. В візуалізації видно які коміти потрібно скопіювати.",
              ""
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
              "## Di Chuyển Commit",
              "",
              "Cho đến giờ thì ta đã nắm được cơ bản về Git -- commit, rẽ nhánh, và dịch chuyển qua lại trên cây mã nguồn. Chừng ấy khái niệm là đã đủ để tận dụng đến 90% sức mạnh của Git và đáp ứng đủ nhu cầu chính cho nhà phát triển phần mềm.",
              "",
              "Tuy nhiên 10% còn lại thì lại khá hữu ích trong các quy trình làm việc phức tạp (hoặc khi bạn vướng phải tình huống khó khăn). Khái niệm tiếp theo chúng ta sẽ đề cập đến là \"di chuyển commit\" -- đó là cách để nhà phát triển nói rằng \"Tôi muốn lấy bản ghi ở đây và cả bản ghi ở đó\" một cách chính xác, trôi chảy và linh hoạt.",
              "",
              "Nghe thì có vẻ phức tạp, nhưng thực ra khái niệm này khá đơn giản."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "Lệnh đầu tiên của loạt bài này là `git cherry-pick`, dạng lệnh là:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Đó là cách rất trực tiếp để copy một loạt commit xuống dưới vị trí hiện tại của bạn (`HEAD`). Cá nhân tôi thì rất thích `cherry-pick` bởi tính tiện dụng và dễ hiểu của nó.",
              "",
              "Hãy xem qua một ví dụ!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ở đây ta có một kho chứa mà ta muốn sao chép thành quả công việc từ nhánh `side` sang nhánh `main`. Có thể dùng rebase để làm việc này (kỹ thuật mà ta đã học), nhưng hãy xem thử cherry-pick làm điều này ra sao."
            ],
            "afterMarkdowns": [
              "Thế thôi! Chúng ta chỉ cần các commit `C2` và `C4`, vì vậy Git sẽ lấy chúng và đặt chúng dưới nhánh hiện tại. Thật đơn giản!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Để hoàn thành cấp độ này, hãy copy thành quả công việc từ 3 nhánh khác vào main. Bạn có thể nhìn vào mô tả mục tiêu để biết chúng ta cần những commit nào.",
              ""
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
              "## Premikanje dela naokoli",
              "",
              "Zaenkrat smo pokrili osnove gita -- commitanje, branchanje in pomikanje po drevesu. Samo te koncepti so dovolj za koriščenje 90% moči git repozitorijev in pokrijejo večino potreb razvijalcev.",
              "",
              "Preostalih 10% pa je lahko kar uporabnih med reševanjem kompleksnejših situacij (ali ko ste zašli v zagato). Naslednji koncept, ki ga bomo pokrili je \"premikanje dela naokoli\" -- z drugimi besedami, tako razvijalci rečejo \"Rad bi to delo tu in tisto delo tam\" na natančen, zgovoren in prilagodljiv način.",
              "",
              "Morda se zdi veliko, a gre za preprost koncept."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "Prvi ukaz v zaporedju je `git cherry-pick`. Je sledeče oblike:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Gre za jasen način, da povemo, da bi radi skopirali zaporedje commitov pod trenutno lokacijo (`HEAD`). Sam imam rad `cherry-pick`, ker je vključeno le malo čarovnije in je preprost za razumet.",
              "",
              "Poglejmo predstavitev!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Tu je repozitorij, kjer imamo nekaj dela na branchu `side`, ki bi ga radi skopirali na `main`. To bi lahko dosegli z rebase-om (kar smo se že naučili), ampak poglejmo kako se odreže cherry-pick."
            ],
            "afterMarkdowns": [
              "To je to! Želeli smo commita `C2` in `C4` in git ju je prilimal točno pod nas. Preprosto!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Za končanje te stopnje enostavno skopiraj nekaj dela iz predstavljenih treh branchev v main. V priloženi vizualizaciji lahko vidiš katere commite.",
              ""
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
              "## Przenoszenie pracy",
              "",
              "Do tej pory zajmowaliśmy się podstawami Gita - commitami, gałęziami i poruszaniem się w drzewie źródłowym. Samo to wystarczy, aby wykorzystać 90% mocy repozytoriów Git i zaspokoić główne potrzeby programistów.",
              "",
              "Pozostałe 10% może być jednak dość użyteczne podczas niecodziennych zadań (lub kiedy wpakujesz się w kłopoty). Kolejny temat, który zamierzamy omówić, to \"przenoszenie pracy\" - innymi słowy, jest to sposób, w jaki programiści mogą powiedzieć: \"Chcę te zmiany tu, a tamte tam\" w precyzyjny, elegancki i elastyczny sposób.",
              "",
              "Może się to wydawać skomplikowane, ale tak nie jest."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git cherry-pick",
              "",
              "Pierwsze polecenie w tej serii nazywa się `git cherry-pick`. Przyjmuje ono następującą formę:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Jest to bardzo prosty sposób określenia, że chcesz przenieść zmiany poniżej swojej obecnej lokalizacji (`HEAD`). Osobiście uwielbiam `cherry-pick`, ponieważ działa prosto i skutecznie.",
              "",
              "Zobaczmy demo!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "W tym repozytorium mamy trochę pracy na gałęzi `side`, którą chcemy skopiować do gałęzi `main`. Można by to osiągnąć przy użyciu rebase (którego już się nauczyliśmy), ale zobaczmy, jak działa cherry-pick."
            ],
            "afterMarkdowns": [
              "No i fajnie! Chcieliśmy commity `C2` i `C4` i Git zrzucił je nam zaraz pod spód. Bułka z masłem!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Aby ukończyć ten poziom, po prostu skopiuj część pracy z trzech pokazanych gałęzi do `main`. Commity, które należy skopiować, znajdują się na wizualizacji celu.",
              ""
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
              "## Spostare il lavoro in giro",
              "",
              "Finora abbiamo intravisto le basi di git -- creazione di commit, rami, e come spostarsi sull'albero dei commit. Questi concetti sono sufficienti per sfruttare il 90% della potenza di git, e soddisfano gli utilizzi standard degli sviluppatori.",
              "",
              "Il restante 10%, può rivelarsi utile in situazioni più complesse (o se ti sei messo nei guai). Il prossimo concetto che affronteremo è lo \"spostare il lavoro in giro\" -- in altre parole, è un modo per gli sviluppatori di dire \"Voglio questo lavoro qua e quel lavoro là\" in maniera chiara e precisa.",
              "",
              "Sembra un grosso lavoro, ma è un concetto semplice."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "Il primo comando si chiama `git cherry-pick`. Il comando ha il seguente aspetto:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "È un modo chiaro e diretto di dire che vuoi la copia di una serie di commit da applicare sulla posizione in cui ti trovi attualmente (`HEAD`). Io personalmente adoro `cherry-pick` perché semplice e facile da capire.",
              "",
              "Vediamo una demo!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "In questo repository abbiamo del lavoro nel ramo `side` che vogliamo copiare nel `main`. Questo può essere eseguito tramite rebase (che abbiamo già imparato), ma vediamo il cherry-pick all'opera."
            ],
            "afterMarkdowns": [
              "Ecco qua! Volevamo i commit `C2` e `C4` e git li ha copiati sotto di noi. Semplicissimo!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Per completare questo livello, copia il lavoro dai tre rami sul main. Puoi vedere quali sono i commit richiesti guardando l'obiettivo.",
              ""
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
              "## பணியை இங்கே எடுத்து போகும் முறை",
              "",
              "இப்போது நாம் git இன் அடிப்படை அம்சங்களை கற்றுக்கொண்டோம் - commit செய்தல், கிளைகள் உருவாக்குதல் மற்றும் source tree இல் சுற்றிக்கொள்வது. இந்த அடிப்படை கான்செப்டுகள் git repository களைப் பயன்படுத்துவதற்கான 90% சக்தியைப் பயன்படுத்துவதற்கும், டெவலப்பர்களின் முக்கிய தேவைகளைப் பூர்த்தி செய்யத் தயாராக இருக்கின்றன.",
              "",
              "ஆனால், இந்த 10% கெஞ்சுவதன் மூலம் சிக்கலான workflow களின் போது (அல்லது நீங்கள் ஒரு சிக்கலில் இருந்து வெளியே வரும்போது) மிகவும் பயனுள்ளதாக இருக்கும். அடுத்த கான்செப்ட் நாம் கற்றுக்கொள்ளப்போகும் ஒன்று \"பணியை இங்கே எடுத்து போகும் முறை\" - மற்றொரு வார்த்தையில், இது டெவலப்பர்களுக்கு \"இந்தப் பணியை இங்கே, அந்தப் பணியை அங்கே\" எனச் சொல்லுவதற்கான ஒரு முறை.",
              "",
              "இது ஒரு பெரிய விஷயம் போல் தெரிந்தாலும், இது மிகவும் எளிய கான்செப்ட்டாகும்."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "இந்த தொடரில் முதல் கட்டளையான `git cherry-pick` ஆகும். இது பின்வரும் வடிவத்தில் இருக்கும்:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "இது உங்கள் தற்போதைய இடத்திற்கு கீழே உள்ள commit களை நகலெடுக்க விரும்புவதாகச் சொல்லுவதற்கு ஒரு மிகவும் நேரடியாக வழி ஆகும் (`HEAD`). நான் தனிப்பட்ட முறையில் `cherry-pick` ஐ விரும்புகிறேன் ஏனெனில் இது சிறிது மாயாஜாலம் கொண்டது மற்றும் எளிதில் புரிந்துகொள்ளக்கூடியது.",
              "",
              "வ demonstration பார்க்கலாம்!"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "இங்கே ஒரு repository உள்ளது, இதில் நாம் `side` கிளையில் உள்ள சில பணிகளை `main` கிளைக்கு நகலெடுக்க விரும்புகிறோம். இது ஒரு rebase மூலம் சாதிக்க முடியும் (நாம் ஏற்கனவே கற்றுக்கொண்டது), ஆனால் `cherry-pick` எப்படி செயல்படுகிறது என்பதைப் பார்க்கலாம்."
            ],
            "afterMarkdowns": [
              "அது போதும்! நாம் `C2` மற்றும் `C4` commit களை வேண்டினோம், மற்றும் git அவற்றை எளிதாக நமக்கு கீழே நகலெடுத்தது. மிக எளிதானது!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "இந்த நிலையை முடிக்க, காட்டப்பட்டுள்ள மூன்று கிளைகளிலிருந்து சில பணிகளை `main` கிளைக்கு நகலெடுக்கவும். நாம் எவை commit செய்கின்றோம் என்பதை நீங்கள் goal visualization ஐப் பார்த்து தெரிந்துகொள்ளலாம்."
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
              "## Cherry-pick Intro",
              "",
              "ఇప్పటివరకు, మనం commits ను ఒక branch నుండి మరొక branch కు కలపడానికి merge మరియు rebase ను ఉపయోగించాము."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Cherry-pick అనేది ఒక specific commit ను ఒక branch నుండి మరొక branch కు కాపీ చేయడానికి ఉపయోగించే command.",
              "",
              "మీరు `git cherry-pick <commit1> <commit2> ...` అని టైప్ చేసి ఒకటి లేదా అంతకంటే ఎక్కువ commits ను cherry-pick చేయవచ్చు."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "ఇక్కడ ఒక repository ఉంది, ఇందులో మనం `side` branch లో ఉన్న కొన్ని commits ను `main` branch కు కాపీ చేయాలనుకుంటున్నాము."
            ],
            "afterMarkdowns": [
              "అంతే! మనం `C2` మరియు `C4` commits ను అడిగాము, మరియు git వాటిని సులభంగా మనకు కాపీ చేసింది. చాలా సులభం!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "ఈ స్థాయిని పూర్తి చేయడానికి, చూపించిన మూడు branches నుండి కొన్ని commits ను `main` branch కు కాపీ చేయండి. మనం ఏ commits కావాలో goal visualization ను చూసి తెలుసుకోవచ్చు."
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
              "## Çalışmayı Taşımak",
              "",
              "Şimdiye kadar git'in temellerini inceledik — commit yapma, branch oluşturma ve kaynak ağacında (source tree) gezinme. Bu temel kavramlar, git repolarının gücünün %90'ını kullanmak ve geliştiricilerin ana ihtiyaçlarını karşılamak için yeterlidir.",
              "",
              "Ancak geriye kalan %10, karmaşık iş akışlarında (veya zor bir duruma düştüğünüzde) oldukça faydalı olabilir. Şimdi ele alacağımız kavram \"çalışmayı taşımak\" — bir başka deyişle, geliştiricilerin değişikliklerini \"Bu çalışmayı burada, şunu ise orada istiyorum\" şeklinde kesin, etkili ve esnek bir şekilde ifade etmelerinin bir yoludur.",
              "",
              "Bu, başlangıçta karmaşık görünebilir, ancak aslında basit bir kavramdır."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "Bu serideki ilk komut `git cherry-pick` olarak adlandırılır. Aşağıdaki şekilde kullanılır:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Bu, şu anki konumunuzun (`HEAD`) altına bir dizi commit kopyalamak istediğinizi belirten çok basit bir komuttur. Kişisel olarak `cherry-pick` komutunu çok severim çünkü içinde çok fazla gizem yoktur ve anlaşılması kolaydır.",
              "",
              "Hadi bir demo yapalım!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "İşte `side` branch'inde bazı çalışmaların bulunduğu ve bunları `main` branch'ine kopyalamak istediğimiz bir repo. Bu işlem bir rebase ile yapılabilir (bunu zaten öğrendik), ancak `cherry-pick` komutunun nasıl çalıştığını görelim."
            ],
            "afterMarkdowns": [
              "Ve işte bu kadar! `C2` ve `C4` commit'lerini istedik, ve git, bunları tam istediğimiz yere yerleştirdi. Bu kadar basit!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu seviyeyi tamamlamak için, gösterilen üç branch'ten bazı çalışmaları main branch'ine kopyalayın. Hangi commit'leri istediğimizi, hedef görsellemesini inceleyerek görebilirsiniz.",
              ""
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
              "## Munka mozgatása",
              "",
              "Eddig a git alapjait fedtük le -- commitolás, branchelés, és mozgás a forrás fában. Ezek a fogalmak elegendők a git tárolók erejének 90%-ának kihasználásához és a fejlesztők fő igényeinek kielégítéséhez.",
              "",
              "A fennmaradó 10% azonban nagyon hasznos lehet összetett munkafolyamatoknál (vagy amikor szorult helyzetbe kerülsz). A következő fogalom, amelyet bemutatunk, a \"munka mozgatása\" -- más szóval, ez egy módja annak, hogy a fejlesztők pontosan, ékesszólóan és rugalmasan mondhassák: \"Ezt a munkát ide, azt a munkát oda szeretném\".",
              "",
              "Ez talán soknak tűnik, de egyszerű fogalom."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "A sorozat első parancsa a `git cherry-pick`. A következő formában használjuk:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Ez egy nagyon egyszerű módja annak, hogy jelezd: egy sor commitot szeretnél másolni az aktuális helyzetedtől (`HEAD`) lefelé. Személyesen szeretem a `cherry-pick`-et, mert kevés varázslat van benne, és könnyen megérthető.",
              "",
              "Nézzük meg egy bemutatón!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Van egy tároló, ahol a `side` branchben van néhány munka, amelyet a `main`-be akarunk másolni. Ez elvégezhető rebase-zel (amelyet már megtanultunk), de nézzük meg, hogyan teljesít a cherry-pick."
            ],
            "afterMarkdowns": [
              "Ennyi! A `C2` és `C4` commitokat akartuk, és a git pontosan alánk tette őket. Ilyen egyszerű!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "A szint teljesítéséhez egyszerűen másold át a három branchből a munkát a main-be. Megláthatod, melyik commitokat szeretnénk, ha megnézed a cél vizualizációt.",
              ""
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
              "## İşi Daşımaq",
              "",
              "İndiyə qədər git-in əsaslarını öyrəndik -- commit etmək, branch yaratmaq və source tree daxilində hərəkət etmək. Bu anlayışlar git repozitoriyalarının gücünün 90%-indən istifadə etmək və proqramçıların əsas ehtiyaclarını ödəmək üçün kifayətdir.",
              "",
              "Ancaq qalan 10%, mürəkkəb iş axınları zamanı (və ya özünü çətin vəziyyətə saldığın zaman) olduqca faydalı ola bilər. Növbəti öyrənəcəyimiz anlayış \"işi daşımaq\"dır -- başqa sözlə, bu, proqramçıların \"bu işi burada, o işi isə orada istəyirəm\" deməsinin dəqiq, aydın və çevik bir yoludur.",
              "",
              "Bu, çox kimi görünə bilər, amma sadə bir anlayışdır."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "Bu seriyadakı ilk əmr `git cherry-pick` adlanır. Aşağıdakı formada istifadə olunur:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Bu, hazırkı mövqeyinin (`HEAD`) altına bir sıra commit-i kopyalamaq istədiyini bildirmək üçün çox sadə bir yoldur. Şəxsən mən `cherry-pick`-i çox sevirəm, çünki içində çox az sehr var və başa düşülməsi asandır.",
              "",
              "Gəl bir demo görək!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Budur, `side` branch-ında `main`-ə kopyalamaq istədiyimiz bəzi işlərin olduğu bir repozitoriya. Bu, artıq öyrəndiyimiz rebase vasitəsilə də edilə bilərdi, amma gəl cherry-pick-in necə işlədiyinə baxaq."
            ],
            "afterMarkdowns": [
              "Hamısı bu qədər! Biz `C2` və `C4` commit-lərini istəyirdik və git onları düz altımıza qoydu. Bu qədər sadədir!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu bölümü bitirmək üçün sadəcə göstərilən üç branch-dan bəzi işləri main-ə kopyala. Hansı commit-ləri istədiyimizi hədəf vizuallaşdırmasına baxaraq görə bilərsən.",
              ""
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
              "## কাজ এদিক-ওদিক সরানো",
              "",
              "এখন পর্যন্ত আমরা git-এর মৌলিক বিষয়গুলো দেখেছি -- commit করা, branch তৈরি করা এবং source tree-তে ঘুরে বেড়ানো। শুধু এই ধারণাগুলোই git repository-র ৯০% ক্ষমতা কাজে লাগাতে এবং ডেভেলপারদের প্রধান প্রয়োজন মেটাতে যথেষ্ট।",
              "",
              "তবে বাকি ১০% জটিল workflow-তে (অথবা যখন তুমি নিজেই কোনো ঝামেলায় জড়িয়ে পড়ো) বেশ কাজে লাগতে পারে। পরবর্তী যে ধারণাটি আমরা দেখব তা হলো \"কাজ এদিক-ওদিক সরানো\" -- অর্থাৎ, ডেভেলপাররা যেন নিখুঁত, সাবলীল ও নমনীয়ভাবে বলতে পারে \"আমি এই কাজটা এখানে চাই আর ওই কাজটা ওখানে\"।",
              "",
              "শুনতে অনেক কিছু মনে হতে পারে, কিন্তু ধারণাটি আসলে সহজ।"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "এই সিরিজের প্রথম কমান্ডটির নাম `git cherry-pick`। এটি দেখতে এরকম:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "এটি খুবই সরাসরি একটি উপায় বোঝানোর জন্য যে তুমি কয়েকটি commit তোমার বর্তমান অবস্থানের (`HEAD`) নিচে কপি করতে চাও। আমি ব্যক্তিগতভাবে `cherry-pick` খুব পছন্দ করি, কারণ এতে জাদু খুবই কম এবং এটি বোঝা সহজ।",
              "",
              "চলো একটা demo দেখি!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "এখানে একটি repository আছে, যেখানে `side` branch-এ কিছু কাজ আছে যা আমরা `main`-এ কপি করতে চাই। এটি rebase দিয়েও করা যেত (যা আমরা আগেই শিখেছি), কিন্তু চলো দেখি cherry-pick কীভাবে কাজ করে।"
            ],
            "afterMarkdowns": [
              "ব্যস, হয়ে গেল! আমরা `C2` ও `C4` commit চেয়েছিলাম আর git সেগুলো ঠিক আমাদের নিচেই বসিয়ে দিয়েছে। এত সহজ!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "এই level সম্পূর্ণ করতে, দেখানো তিনটি branch থেকে কিছু কাজ main-এ কপি করো। আমরা কোন commit-গুলো চাই তা goal visualization দেখে বুঝে নিতে পারবে।",
              ""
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
              "## Memindah-mindahkan Pekerjaan",
              "",
              "Sejauh ini kita sudah membahas dasar-dasar git -- commit, branching, dan berpindah di pohon sumber. Konsep-konsep itu saja sudah cukup untuk memanfaatkan 90% kekuatan repository git dan memenuhi kebutuhan utama developer.",
              "",
              "Namun sisa 10%-nya bisa sangat berguna saat alur kerja rumit (atau ketika kamu terjebak masalah). Konsep berikutnya yang akan kita bahas adalah \"memindahkan pekerjaan\" -- dengan kata lain, cara bagi developer untuk berkata \"Aku mau kerjaan yang ini di sini, dan yang itu di sana\" secara presisi, rapi, dan fleksibel.",
              "",
              "Terdengar banyak, padahal konsepnya sederhana kok."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Git Cherry-pick",
              "",
              "Perintah pertama dalam seri ini disebut `git cherry-pick`. Bentuk penggunaannya seperti ini:",
              "",
              "* `git cherry-pick <Commit1> <Commit2> <...>`",
              "",
              "Ini cara yang sangat lugas untuk menyatakan bahwa kamu ingin menyalin serangkaian commit tepat di bawah posisimu saat ini (`HEAD`). Aku pribadi suka sekali dengan `cherry-pick` karena tidak ada sihir tersembunyi dan sangat mudah dipahami.",
              "",
              "Mari lihat demonya!",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Di sini ada repository dengan beberapa pekerjaan di branch `side` yang ingin kita salin ke `main`. Ini bisa saja dicapai lewat rebase (yang sudah kita pelajari), tapi mari lihat bagaimana cherry-pick melakukannya."
            ],
            "afterMarkdowns": [
              "Beres! Kita menginginkan commit `C2` dan `C4`, dan git langsung menyalin keduanya tepat di bawah posisi kita. Sesimpel itu!"
            ],
            "command": "git cherry-pick C2 C4",
            "beforeCommand": "git switch -c side; git commit; git commit; git commit; git switch main; git commit;"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Untuk menyelesaikan level ini, cukup salin beberapa pekerjaan dari ketiga branch yang terlihat ke dalam `main`. Kamu bisa melihat commit mana saja yang dibutuhkan pada visualisasi target.",
              ""
            ]
          }
        }
      ]
    }
  }
};
