exports.level = {
  "goalTreeString": "{\"branches\":{\"main\":{\"target\":\"C2\",\"id\":\"main\",\"remoteTrackingBranchID\":null},\"side\":{\"target\":\"C4\",\"id\":\"side\",\"remoteTrackingBranchID\":null},\"bugFix\":{\"target\":\"C7\",\"id\":\"bugFix\",\"remoteTrackingBranchID\":null}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"},\"C2\":{\"parents\":[\"C1\"],\"id\":\"C2\"},\"C3\":{\"parents\":[\"C1\"],\"id\":\"C3\"},\"C4\":{\"parents\":[\"C3\"],\"id\":\"C4\"},\"C5\":{\"parents\":[\"C3\"],\"id\":\"C5\"},\"C6\":{\"parents\":[\"C5\"],\"id\":\"C6\"},\"C7\":{\"parents\":[\"C6\"],\"id\":\"C7\"}},\"tags\":{\"v0\":{\"target\":\"C0\",\"id\":\"v0\",\"type\":\"tag\"},\"v1\":{\"target\":\"C3\",\"id\":\"v1\",\"type\":\"tag\"}},\"HEAD\":{\"target\":\"bugFix\",\"id\":\"HEAD\"}}",
  "solutionCommand": "git commit ",
  "startTree": "{\"branches\":{\"main\":{\"target\":\"C2\",\"id\":\"main\",\"remoteTrackingBranchID\":null},\"side\":{\"target\":\"C4\",\"id\":\"side\",\"remoteTrackingBranchID\":null},\"bugFix\":{\"target\":\"C6\",\"id\":\"bugFix\",\"remoteTrackingBranchID\":null}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"},\"C2\":{\"parents\":[\"C1\"],\"id\":\"C2\"},\"C3\":{\"parents\":[\"C1\"],\"id\":\"C3\"},\"C4\":{\"parents\":[\"C3\"],\"id\":\"C4\"},\"C5\":{\"parents\":[\"C3\"],\"id\":\"C5\"},\"C6\":{\"parents\":[\"C5\"],\"id\":\"C6\"}},\"tags\":{\"v0\":{\"target\":\"C0\",\"id\":\"v0\",\"type\":\"tag\"},\"v1\":{\"target\":\"C3\",\"id\":\"v1\",\"type\":\"tag\"}},\"HEAD\":{\"target\":\"bugFix\",\"id\":\"HEAD\"}}",
  "onlyEvaluateAsserts": true,
  "goalAsserts": {
    "bugfix": [
      function (data) {
        return data.__num_commits_upstream > 5;
      },
    ]
  },
  "name": {
    "en_US": "Git Describe",
    "ar": "وصف Git",
    "fa": "توصیف گیت (Git Describe)",
    "fr_FR": "Git describe",
    "de_DE": "Git Describe",
    "ja": "Git Describe",
    "es_AR": "Git Describe",
    "es_MX": "Git Describe",
    "es_ES": "Git Describe",
    "pt_BR": "Git Describe",
    "pt_PT": "Git describe",
    "gl": "Git Describe",
    "zh_TW": "git describe",
    "zh_CN": "Git Describe",
    "ro": "Git Describe",
    "bg": "Git Describe",
    "ru_RU": "Git describe",
    "ko": "Git 설명",
    "uk": "Git Describe",
    "vi": "Git Describe (mô tả)",
    "sl_SI": "Git Describe",
    "it_IT": "Git Describe",
    "pl": "Git describe",
    "tr_TR": "Git Describe",
    "ta_IN": "Git விவரம்",
    "te_IN": "Git వివరణ",
    "hi_IN": "Git Describe",
    "hu_HU": "Git describe",
    "az": "Git Describe",
    "bn_BD": "Git Describe",
    "id_ID": "Git Describe"
  },
  "hint": {
    "en_US": "Just commit once on bugFix when you're ready to move on",
    "ar": "فقط أجرِ التزامًا واحدًا على bugFix عندما تكون مستعدًا للمضي قدمًا",
    "fa": "زمانی که آماده حرکت به جلو هستید، فقط یک بار در bugFix کامیت کنید",
    "fr_FR": "Faites un commit sur bugFix quand vous êtes prêt",
    "de_DE": "Committe nur einmal auf bugFix, wenn du soweit bist",
    "ja": "次に進む準備が整ったなら、bugFixに対して一回commitしてください",
    "es_AR": "Simplemente commiteá una vez en bugFix cuando estés listo para seguir",
    "es_MX": "Simplemente crea un commit en la rama bugFix cuando estés listo para continuar",
    "es_ES": "Simplemente crea un commit en la rama bugFix cuando estés listo para seguir",
    "pt_BR": "Simplesmente commite uma vez em bugFix quando quiser parar de experimentar",
    "pt_PT": "Quando quiseres avançar, basta fazeres um commit no bugFix",
    "gl": "Simplemente fai commit en bugFix cando estés listo para continuar.",
    "zh_TW": "當你要移動的時候，只要在 bugFix 上面 commit 就好了",
    "zh_CN": "当你准备好时，在 bugFix 分支上面提交一次就可以了",
    "ro": "Când ești gata să continui, fă un commit în bugFix",
    "bg": "Просто направете един комит в bugFix, когато сте готови да продължите",
    "ru_RU": "Когда закончишь, просто сделай commit",
    "ko": "다음으로 넘어가고 싶으면 bugFix를 한번 커밋하면 됩니다.",
    "uk": "Просто зробіть один коміт в bugFix коли Ви будете готові іти далі",
    "vi": "Đơn giản là hãy commit một lẩn ở bugFix là xong rồi",
    "sl_SI": "Commitaj enkrat na bugFix, ko boš pripravljen za nadaljevanje.",
    "it_IT": "Fai un commit da bugFix per procedere",
    "pl": "Scommituj raz na bugFix, żeby przejść dalej",
    "ta_IN": "நீங்கள் தொடர தயாராக இருக்கும்போது bugFix இல் ஒருமுறை commit செய்யவும்.",
    "te_IN": "మీరు కొనసాగించడానికి సిద్ధంగా ఉన్నప్పుడు bugFix లో ఒకసారి commit చేయి.",
    "hi_IN": "आगे बढ़ने के लिए तैयार होते ही bugFix में एक बार commit कर दो।",
    "tr_TR": "Hazır olduğunuzda bugFix üzerine sadece bir commit atmanız yeterlidir.",
    "hu_HU": "Ha készen állsz, csak commitolj egyszer a bugFix ágon",
    "az": "Davam etməyə hazır olduğunda, sadəcə bugFix üzərində bir dəfə commit et",
    "bn_BD": "এগিয়ে যেতে প্রস্তুত হলে শুধু bugFix-এ একবার commit করো",
    "id_ID": "Cukup buat satu commit di bugFix kalau kamu sudah siap lanjut"
  },
  "goalCheckReason": {
    "en_US": "This level does not compare your tree to the goal picture. It only checks that the branch has a long enough history behind it, so the goal tree is just one example of a valid result.",
    "ar": "لا يقارن هذا المستوى شجرتك بصورة الهدف. إنه يفحص فقط أن للفرع تاريخًا طويلًا بما يكفي خلفه، لذلك شجرة الهدف مجرد مثال على نتيجة صحيحة.",
    "bn_BD": "এই লেভেল তোমার ট্রিকে লক্ষ্যের ছবির সাথে তুলনা করে না। এটি শুধু যাচাই করে যে branch-এর পেছনে যথেষ্ট লম্বা ইতিহাস আছে, তাই লক্ষ্যের ট্রি একটি বৈধ ফলাফলের উদাহরণ মাত্র।",
    "hi_IN": "यह level आपके tree की तुलना goal वाली तस्वीर से नहीं करता। यह सिर्फ यह जाँचता है कि branch के पीछे काफ़ी लंबा history है, इसलिए goal tree सिर्फ एक सही नतीजे का उदाहरण है।",
    "bg": "Това ниво не сравнява дървото ти с картинката на целта. Проверява само дали клонът има достатъчно дълга история зад себе си, така че целевото дърво е просто един пример за валиден резултат.",
    "fa": "این مرحله درخت تو رو با تصویر هدف مقایسه نمی‌کنه. فقط بررسی می‌کنه که شاخه تاریخچه‌ی به‌اندازه‌ی کافی طولانی پشت سرش داشته باشه، برای همین درخت هدف فقط یک نمونه از نتیجه‌ی درسته.",
    "fr_FR": "Ce niveau ne compare pas votre arbre à l'image de l'objectif. Il vérifie seulement que la branche a un historique assez long derrière elle ; l'arbre cible n'est donc qu'un exemple de résultat valide.",
    "de_DE": "Dieses Level vergleicht deinen Baum nicht mit dem Zielbild. Es prüft nur, dass der Branch eine ausreichend lange Historie hat, deshalb ist der Zielbaum nur ein Beispiel für ein gültiges Ergebnis.",
    "es_AR": "Este nivel no compara tu árbol con la imagen del objetivo. Sólo chequea que la rama tenga un historial lo bastante largo detrás, así que el árbol objetivo es apenas un ejemplo de resultado válido.",
    "es_MX": "Este nivel no compara tu árbol con la imagen del objetivo. Sólo inspecciona que la rama tenga un historial lo bastante largo detrás, así que el árbol objetivo es apenas un ejemplo de resultado válido.",
    "es_ES": "Este nivel no compara tu árbol con la imagen del objetivo. Sólo comprueba que la rama tenga un historial lo bastante largo detrás, así que el árbol objetivo es apenas un ejemplo de resultado válido.",
    "pt_BR": "Este nível não compara a sua árvore com a imagem do objetivo. Ele apenas verifica se a branch tem um histórico longo o bastante, então a árvore do objetivo é só um exemplo de resultado válido.",
    "pt_PT": "Este nível não compara a tua árvore com a imagem do objetivo. Só verifica se o branch tem um histórico suficientemente longo, por isso a árvore do objetivo é apenas um exemplo de resultado válido.",
    "gl": "Este nivel non compara a túa árbore coa imaxe do obxectivo. Só comproba que a rama teña un historial o bastante longo, así que a árbore do obxectivo é só un exemplo de resultado válido.",
    "zh_CN": "本关不会把你的树与目标图进行比较。它只检查该分支背后是否有足够长的历史，所以目标树只是一个有效结果的示例。",
    "zh_TW": "這個關卡不會把你的樹和目標圖比較。它只檢查該 branch 後面是否有足夠長的歷史，所以目標樹只是一個有效結果的範例。",
    "ja": "このレベルでは、あなたのツリーとゴールの図は比較されません。ブランチの背後に十分な長さの履歴があるかだけをチェックするので、ゴールのツリーは有効な結果の一例にすぎません。",
    "ro": "Acest nivel nu compară arborele tău cu imaginea obiectivului. Verifică doar că ramura are în spate un istoric suficient de lung, așa că arborele obiectiv este doar un exemplu de rezultat valid.",
    "ru_RU": "Этот уровень не сравнивает твоё дерево с картинкой цели. Он лишь проверяет, что у ветки достаточно длинная история, поэтому целевое дерево — просто один из примеров допустимого результата.",
    "uk": "Цей рівень не порівнює твоє дерево із зображенням цілі. Він лише перевіряє, що в гілки достатньо довга історія, тому цільове дерево — лише один із прикладів допустимого результату.",
    "ko": "이 레벨은 여러분의 트리를 목표 그림과 비교하지 않습니다. 브랜치 뒤에 충분히 긴 히스토리가 있는지만 검사하므로, 목표 트리는 올바른 결과의 한 예일 뿐입니다.",
    "vi": "Cấp độ này không so sánh cây của bạn với hình mục tiêu. Nó chỉ kiểm tra nhánh có lịch sử đủ dài phía sau, nên cây mục tiêu chỉ là một ví dụ về kết quả hợp lệ.",
    "sl_SI": "Ta stopnja ne primerja tvojega drevesa s ciljno sliko. Preveri le, ali ima branch dovolj dolgo zgodovino za sabo, zato je ciljno drevo samo primer veljavnega rezultata.",
    "pl": "Ten poziom nie porównuje twojego drzewa z obrazkiem celu. Sprawdza tylko, czy gałąź ma za sobą wystarczająco długą historię, więc drzewo docelowe jest tylko jednym z przykładów poprawnego wyniku.",
    "it_IT": "Questo livello non confronta il tuo albero con l'immagine dell'obiettivo. Controlla solo che il ramo abbia una cronologia abbastanza lunga alle spalle, quindi l'albero obiettivo è solo un esempio di risultato valido.",
    "ta_IN": "இந்த நிலை உங்கள் மரத்தை இலக்குப் படத்துடன் ஒப்பிடுவதில்லை. கிளைக்குப் பின்னால் போதுமான நீளமான வரலாறு இருக்கிறதா என்பதை மட்டுமே சரிபார்க்கிறது, எனவே இலக்கு மரம் சரியான முடிவுக்கான ஒரு எடுத்துக்காட்டு மட்டுமே.",
    "te_IN": "ఈ స్థాయి మీ ట్రీని లక్ష్య చిత్రంతో పోల్చదు. branch వెనుక తగినంత పొడవైన చరిత్ర ఉందా అని మాత్రమే చెక్ చేస్తుంది, కాబట్టి లక్ష్య ట్రీ సరైన ఫలితానికి ఒక ఉదాహరణ మాత్రమే.",
    "tr_TR": "Bu seviye ağacınızı hedef görselle karşılaştırmaz. Yalnızca dalın arkasında yeterince uzun bir geçmiş olup olmadığını kontrol eder, bu yüzden hedef ağaç geçerli bir sonucun yalnızca bir örneğidir.",
    "hu_HU": "Ez a szint nem hasonlítja össze a fádat a cél képével. Csak azt ellenőrzi, hogy az ág mögött elég hosszú előzmény van-e, ezért a cél fa csak egy példa az érvényes eredményre.",
    "az": "Bu bölüm ağacını hədəf şəkli ilə müqayisə etmir. Yalnız branch-ın arxasında kifayət qədər uzun tarixçənin olub-olmadığını yoxlayır, ona görə hədəf ağacı düzgün nəticənin yalnız bir nümunəsidir.",
    "id_ID": "Level ini tidak membandingkan pohonmu dengan gambar tujuan. Level ini hanya memeriksa apakah branch punya riwayat yang cukup panjang di belakangnya, jadi pohon tujuan hanyalah satu contoh hasil yang valid."
  },
  "startDialog": {
    "en_US": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "### Git Describe",
              "",
              "Because tags serve as such great \"anchors\" in the codebase, git has a command to *describe* where you are relative to the closest \"anchor\" (aka tag). And that command is called `git describe`!",
              "",
              "Git describe can help you get your bearings after you've moved many commits backwards or forwards in history; this can happen after you've completed a git bisect (a debugging search) or when sitting down at the computer of a coworker who just got back from vacation."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe takes the form of:",
              "",
              "`git describe <ref>`",
              "",
              "Where `<ref>` is anything git can resolve into a commit. If you don't specify a ref, git just uses where you're checked out right now (`HEAD`).",
              "",
              "The output of the command looks like:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Where `tag` is the closest ancestor tag in history, `numCommits` is how many commits away that tag is, and `<hash>` is the hash of the commit being described."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Let's look at a quick example. For this tree below:"
            ],
            "afterMarkdowns": [
              "The command `git describe main` would output:",
              "",
              "`v1-2-gC2`",
              "",
              "Whereas `git describe side` would output:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "That's pretty much all there is to git describe! Try describing a few of the locations in this level to get a feel for the command.",
              "",
              "Once you're ready, just go ahead and commit once to finish the level. We're giving you a freebie :P"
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
              "### Git Describe",
              "",
              "Tags कोडबेस में बढ़िया \"anchors\" की तरह काम करते हैं, इसलिए git में एक कमांड है जो *describe* करती है कि आप नज़दीकी \"anchor\" (यानी tag) से कहाँ हैं। और उस कमांड का नाम है `git describe`!",
              "",
              "Git describe आपको अपनी जगह पहचानने में मदद करता है, खासकर जब आप history में कई commits पीछे या आगे जा चुके हों; ऐसा तब हो सकता है जब आपने git bisect (एक debugging search) पूरा किया हो, या जब आप किसी ऐसे साथी के कंप्यूटर पर बैठे हों जो छुट्टी से लौटा है।"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe कुछ ऐसे चलता है:",
              "",
              "`git describe <ref>`",
              "",
              "यहाँ `<ref>` कोई भी चीज़ हो सकती है जिसे git एक commit में बदल सके। अगर आप ref नहीं देते, तो git वहीं से चलता है जहाँ आप अभी checkout कर रखे हैं (`HEAD`)।",
              "",
              "कमांड का output कुछ ऐसा दिखता है:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "यहाँ `tag` history में सबसे नज़दीकी ancestor tag है, `numCommits` वे commits की संख्या है जो उस tag से दूर हैं, और `<hash>` उस commit का hash है जिसे describe किया जा रहा है।"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "चलिए एक छोटा example देखते हैं। नीचे दी गई इस tree के लिए:"
            ],
            "afterMarkdowns": [
              "`git describe main` कमांड का output होगा:",
              "",
              "`v1-2-gC2`",
              "",
              "और `git describe side` का output होगा:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "बस, git describe में इतना ही है! कमांड की अच्छी पकड़ के लिए इस level में कुछ जगहों को describe करके देखो।",
              "",
              "जब तैयार हो जाओ, तो बस एक बार commit कर दो और level खत्म कर दो। हम आपको एक freebie दे रहे हैं :P"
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
              "### توصیف گیت (Git Describe)",
              "",
              "از آنجایی که تگ‌ها به عنوان \"لنگر\"های بسیار خوبی در کدبیس عمل می‌کنند، گیت دستوری برای *توصیف* موقعیت شما نسبت به نزدیکترین \"لنگر\" (یا همان تگ) دارد. و نام آن دستور `git describe` است!",
              "",
              "دستور Git describe می‌تواند به شما کمک کند تا پس از جابجایی تعداد زیادی کامیت به عقب یا جلو در تاریخچه، موقعیت خود را پیدا کنید؛ این حالت ممکن است پس از تکمیل git bisect (یک جستجوی اشکال‌زدایی) یا هنگام نشستن پشت سیستم همکاری که تازه از تعطیلات برگشته، پیش بیاید."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "دستور Git describe به این شکل است:",
              "",
              "`git describe <ref>`",
              "",
              "که در آن `<ref>` هر چیزی است که گیت می‌تواند آن را به یک کامیت تبدیل کند. اگر رفرنسی را مشخص نکنید، گیت فقط از جایی که در حال حاضر checkout کرده‌اید (`HEAD`) استفاده می‌کند.",
              "",
              "خروجی دستور به این صورت است:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "که در آن `tag` نزدیکترین تگ جد در تاریخچه است، `numCommits` تعداد کامیت‌های فاصله تا آن تگ است، و `<hash>` هش کامیتی است که توصیف می‌شود."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "بیایید به یک مثال سریع نگاه کنیم. برای درخت زیر:"
            ],
            "afterMarkdowns": [
              "دستور `git describe main` خروجی زیر را خواهد داشت:",
              "",
              "`v1-2-gC2`",
              "",
              "در حالی که `git describe side` خروجی زیر را خواهد داشت:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "این تقریباً همه چیز درباره git describe است! سعی کنید چند مورد از مکان‌های این مرحله را توصیف کنید تا حس کار با دستور را به دست آورید.",
              "",
              "زمانی که آماده شدید، فقط یک بار کامیت کنید تا مرحله به پایان برسد. ما به شما یک ارفاق می‌کنیم :P"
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
              "### Git describe",
              "",
              "Parce ce que les tags sont de très bonnes références dans le code, Git a une commande pour *décrire* (describe) la différence entre le commit et le tag le plus récent. Cette commande s'appelle `git describe` !",
              "",
              "Git describe peut vous aider lorsque vous vous êtes beaucoup déplacé; cela peut arriver après un git bisect (chercher l'apparition d'un bug) ou lorsque vous revenez de vacances après 3 semaines sur l'ordinateur d'un collègue."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe s'écrit comme suit :",
              "",
              "`git describe <ref>`",
              "",
              "où `<ref>` est n'importe quelle chose que Git peut résoudre en un commit. Si vous ne spécifiez pas de ref, `HEAD` est pris par défaut.",
              "",
              "Le résultat de la commande ressemble à :",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "où `tag` est le tag le plus proche dans l'historique, `numCommits` le nombre de commits avec le tag, et `<hash>` le hash/identifiant du commit décrit."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Regardons un petit exemple. Prenons cet arbre :"
            ],
            "afterMarkdowns": [
              "La commande`git describe main` donne le résultat :",
              "",
              "`v1-2-gC2`",
              "",
              "alors que `git describe side` donne :",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ceci résume bien git describe ! Amusez-vous à utiliser cette commande avec d'autres endroits dans ce niveau pour bien comprendre describe.",
              "",
              "Lorsque vous serez prêt, faites simplement un commit pour finir le niveau. Un petit niveau bonus :P"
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
              "### git describe",
              "",
              "因為 tag 在 commit tree 上表示的是一個錨點，git 有一個指令可以用來*顯示*離你最近的錨點（也就是 tag），而且這個指令叫做 `git describe`！",
              "",
              "當你已經完成了一個 `git bisect`（一個找尋有 bug 的 commit 的指令），或者是當你使用的是你跑去度假的同事的電腦時， `git describe` 可以幫助你了解你離最近的 tag 差了多少個 commit。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "`git describe` 的使用方式：",
              "",
              "`git describe <ref>`",
              "",
              "`<ref>` 是任何一個可以被 git 解讀成 commit 的位置，如果你沒有指定的話，git 會以你目前所在的位置為準（`HEAD`）。",
              "",
              "指令的輸出就像這樣：",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "`<tag>` 表示的是離 `<ref>` 最近的 tag， `numCommits` 是表示這個 tag 離 `<ref>` 有多少個 commit， `<hash>` 表示的是你所給定的 `<ref>` 所表示的 commit 的前七個 id。"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "讓我們來看一個例子，對於下面的 tree："
            ],
            "afterMarkdowns": [
              "`git describe main` 會輸出：",
              "",
              "`v1-2-gC2`",
              "",
              "`git describe side` 會輸出：",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "`git describe` 就是這樣了！試著在這個關卡指定幾個位置來感受一下這個指令吧！",
              "",
              "當你完成的時候，只要一個 commit 就可以結束這個關卡，我們會給你一個免費贈品:P"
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
              "### Git Describe",
              "",
              "由于标签在代码库中起着“锚点”的作用，Git 还为此专门设计了一个命令用来**描述**离你最近的锚点（也就是标签），它就是 `git describe`！",
              "",
              "Git Describe 能帮你在提交历史中移动了多次以后找到方向；当你用 `git bisect`（一个查找产生 Bug 的提交记录的指令）找到某个提交记录时，或者是当你坐在你那刚刚度假回来的同事的电脑前时， 可能会用到这个命令。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "`git describe` 的​​语法是：",
              "",
              "`git describe <ref>`",
              "",
              "`<ref>` 可以是任何能被 Git 识别成提交记录的引用，如果你没有指定的话，Git 会使用你目前所在的位置（`HEAD`）。",
              "",
              "它输出的结果是这样的：",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "`tag` 表示的是离 `ref` 最近的标签， `numCommits` 是表示这个 `ref` 与 `tag` 相差有多少个提交记录， `hash` 表示的是你所给定的 `ref` 所表示的提交记录哈希值的前几位。",
              "",
              "当 `ref` 提交记录上有某个标签时，则只输出标签名称"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "让我们来看一个例子，对于下面的提交树："
            ],
            "afterMarkdowns": [
              "`git describe main` 会输出：",
              "",
              "`v1-2-gC2`",
              "",
              "`git describe side` 会输出：",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "`git describe` 就是这样了！试着在这个关卡指定几个位置来感受一下这个命令吧！",
              "",
              "当你准备进行下一关时，只要提交一次就可以通过这个关卡。算是我们送你的一个小礼物吧 :P"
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
              "### Git Describe",
              "",
              "Como los tags sirven tanto para marcar \"hitos\" en el código, git tiene un comando para *describir* (_describe_) dónde estás relativo al \"hito\" más cercano (digamos, \"tag\"). Y ese comamndo se llama ¡`git describe`!",
              "",
              "Git describe puede ayudarte a saber dónde estás después de que te hayas movido varios commits hacia adelante o atrás en la historia. Esto puede pasarte después de que termines un git bisect (una búsqueda que te ayuda a debuggear problemas) o cuando te sentás en la computadora de un compañero de trabajo que recién vuelve de unas vacaciones."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe tiene la siguiente forma:",
              "",
              "`git describe <ref>`",
              "",
              "Donde `<ref>` es cualquier cosa que git puede resolver a un commit. Si no especificás ninguna referencia, git simplemente usa el commit en que estás parado ahora (`HEAD`).",
              "",
              "La salida de ese comando se ve así:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Donde `tag` es el tag más cercano en la historia, `numCommits` dice a cuántos commits de ese tag estás, y `<hash>` es el hash del commit que estás describiendo."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Veamos un ejemplo breve. Para este árbol de commits:"
            ],
            "afterMarkdowns": [
              "El comando `git describe main` mostraría:",
              "",
              "`v1-2-gC2`",
              "",
              "Mientras que `git describe side` debería mostrar:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "¡Eso es prácticamente todo lo que hay sobre git describe! Probá describiendo algunas referencias en este nivel para amigarte con el comando.",
              "",
              "Cuando quieras, hacé un commit para terminar el nivel. Te estamos dando una gratis :P"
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
              "### Git Describe",
              "",
              "Como los tags sirven tanto para marcar \"hitos\" en el código, git tiene un comando para *describir* (_describe_) dónde estás relativo al \"hito\" más cercano (digamos, \"tag\"). Y ese comamndo se llama ¡`git describe`!",
              "",
              "Git describe puede ayudarte a saber dónde estás después de que te hayas movido varios commits hacia adelante o atrás en la historia. Esto puede pasarte después de que termines un git bisect (una búsqueda que te ayuda a debuggear problemas) o cuando te sientas delante de la computadora de un compañero de trabajo que acaba de volver de unas vacaciones."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe tiene la siguiente forma:",
              "",
              "`git describe <ref>`",
              "",
              "Donde `<ref>` es cualquier cosa que git puede resolver a un commit. Si no especificas ninguna referencia, git simplemente usa el commit en el que estás parado ahora (`HEAD`).",
              "",
              "La salida de ese comando se ve así:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Donde `tag` es el tag más cercano en la historia, `numCommits` dice a cuántos commits de ese tag estás, y `<hash>` es el hash del commit que estás describiendo."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Veamos un ejemplo breve. Para este árbol de commits:"
            ],
            "afterMarkdowns": [
              "El comando `git describe main` mostraría:",
              "",
              "`v1-2-gC2`",
              "",
              "Mientras que `git describe side` debería mostrar:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "¡Eso es prácticamente todo lo que hay sobre git describe! Prueba con algunas referencias en este nivel para familiarizarte con el comando.",
              "",
              "Cuando estés listo, crea un commit para terminar el nivel. Te estamos dando una gratis :P"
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
              "### Git Describe",
              "",
              "Como los tags sirven tanto para marcar \"hitos\" en el código, git tiene un comando para *describir* (_describe_) dónde estás relativo al \"hito\" más cercano (digamos, \"tag\"). Y ese comando se llama ¡`git describe`!",
              "",
              "Git describe puede ayudarte a saber dónde estás después de que te hayas movido varios commits hacia adelante o atrás en la historia. Esto puede pasarte después de que termines un git bisect (una búsqueda que te ayuda a debuggear problemas) o cuando te sientes delante de la computadora de un compañero de trabajo que acaba de volver de unas vacaciones."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe tiene la siguiente forma:",
              "",
              "`git describe <ref>`",
              "",
              "Donde `<ref>` es cualquier cosa que git puede resolver a un commit. Si no especificas ninguna referencia, git simplemente usa el commit en el que estás parado ahora (`HEAD`).",
              "",
              "La salida de ese comando se ve así:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Donde `tag` es el tag más cercano en la historia, `numCommits` dice a cuántos commits de ese tag estás, y `<hash>` es el hash del commit que estás describiendo."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Veamos un ejemplo breve. Para este árbol de commits:"
            ],
            "afterMarkdowns": [
              "El comando `git describe main` mostraría:",
              "",
              "`v1-2-gC2`",
              "",
              "Mientras que `git describe side` debería mostrar:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "¡Eso es prácticamente todo lo que hay sobre git describe! Prueba con algunas referencias en este nivel para familiarizarte con el comando.",
              "",
              "Cuando estés listo, crea un commit para terminar el nivel. Te estamos dando una gratis :P"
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
              "### Git Describe",
              "",
              "Devido ao fato de as tags servirem como \"âncoras\" tão boas no código, o Git tem um comando para *descrever* onde você está com relação à \"âncora\" (tag) mais próxima. Esse comando é chamado `git describe`!",
              "",
              "O git describe pode ajudar a recuperar a sua orientação depois de você ter se movido muitos commits para trás ou para frente no histórico; isso pode acontecer depois de você completar um git bisect (uma busca para debug) ou quando se sentar no computador de um colega que acabou de voltar de férias."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "O git describe é chamado da seguinte forma:",
              "",
              "`git describe <ref>`",
              "",
              "Onde `<ref>` é qualquer coisa que o git possa resolver como uma referência a um commit. Se você não especificar o ref, o Git usa simplesmente o commit atual (`HEAD`).",
              "",
              "A saída do comando é mais ou menos assim:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Onde `tag` é a tag ancestral mais próxima no histórico, `numCommits` é o número de commits de distância da tag, e `<hash>` é o hash do commit sendo descrito."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Vejamos um exemplo rápido. Para a árvore abaixo:"
            ],
            "afterMarkdowns": [
              "O comando `git describe main` daria a saída:",
              "",
              "`v1-2-gC2`",
              "",
              "Enquanto `git describe side` daria:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "É basicamente disso que se trata o git describe! Tente descrever alguns locais da árvore para sentir como o comando se comporta.",
              "",
              "Uma vez que você estiver satisfeito, apenas faça um commit que o nível será finalizado. Essa é de graça :P"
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
              "### Git describe",
              "",
              "Como as tags funcionam tão bem como \"âncoras\" no código, o git tem um comando para *descrever* onde estás em relação à \"âncora\" (ou seja, à tag) mais próxima. E esse comando chama-se `git describe`!",
              "",
              "O git describe pode ajudar-te a orientares-te depois de teres andado muitos commits para trás ou para a frente no histórico. Isto pode acontecer depois de fazeres um git bisect (uma pesquisa para depuração) ou quando te sentas ao computador de um colega que acabou de voltar de férias."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "O git describe tem esta forma:",
              "",
              "`git describe <ref>`",
              "",
              "Em que `<ref>` é qualquer coisa que o git consiga resolver para um commit. Se não indicares nenhuma ref, o git usa simplesmente o sítio onde estás neste momento (`HEAD`).",
              "",
              "O resultado do comando tem este aspeto:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Em que `tag` é a tag antecessora mais próxima no histórico, `numCommits` é o número de commits de distância até essa tag e `<hash>` é o hash do commit que está a ser descrito."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Vamos ver um exemplo rápido. Para esta árvore aqui em baixo:"
            ],
            "afterMarkdowns": [
              "O comando `git describe main` daria:",
              "",
              "`v1-2-gC2`",
              "",
              "Já o `git describe side` daria:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "E é praticamente tudo o que há a saber sobre o git describe! Experimenta descrever alguns pontos deste nível para te habituares ao comando.",
              "",
              "Quando quiseres, faz só um commit para terminar o nível. Este fica por conta da casa :P"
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
              "### Git Describe",
              "",
              "Como as tags fan a función de \"áncora\" no repositorio, Git ten un comando para *describir* ónde podes estar ti en relación á \"áncora\" (tag) máis próxima. Ese comando chámase `git describe`!",
              "",
              "Git describe pode axudar a recuperar a túa posición despois de mover moitos commits para atrás ou para adiante na historia; esto pode suceder depois de que fagas un git bisect (unha búsqueda para atopar erros) ou cando te sentas no ordenador dun colega que chegou das vacacións."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe lánzase do seguinte xeito:",
              "",
              "`git describe <ref>`",
              "",
              "Onde `<ref>` é qualquera cousa que git poida resolver como unha referencia a un commit. Se non especificas a ref, git usará o commit actual no que se esté traballando (`HEAD`).",
              "",
              "A resposta do comando é algo semellante a esto:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Onde `tag` é a tag anterior máis próxima na historia, `numCommits` é o número de commits de distancia ó tag, e `<hash>` é o hash do commit no que estamos."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Vexamos un exemplo rápido. Para a árbore de abaixo:"
            ],
            "afterMarkdowns": [
              "O comando `git describe main` daría a saída:",
              "",
              "`v1-2-gC2`",
              "",
              "Mentres que `git describe side` daría:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "¡Básicamente é iso do que trata git describe! Intenta descubrir algúns locais da árbore para sentir como se comporta o comando.",
              "",
              "Cando estés listo, fai un commit para que o nivel remate. Esa é a gracia."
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
              "### Git Describe",
              "",
              "Weil Tags so super als \"Anker\" im Repository dienen können, bietet Git einen Befehl um zu *beschreiben*, wo du dich relativ zum nächsten \"Anker\" (also Tag) befindest. Und der heißt `git describe`.",
              "",
              "Er hilft dir dabei, dir einen Überblick zu verschaffen, nachdem du viele Commits im Log zurück- oder vorgegangen bist; das kann vorkommen, nachdem du ein `git bisect` (eine Fehlersuche) abgeschlossen hast oder wenn du dich an den Rechner eines Kollegen setzt, der gerade aus dem Urlaub gekommen ist."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Der Befehl ist folgendermaßen aufgebaut:",
              "",
              "`git describe <Ref-Name>`",
              "",
              "Dabei ist `<Ref-Name>` jeder beliebige Name, der einem Commit zugeordnet ist (Branch, Tag etc). Wenn du keinen angibst, benutzt Git `HEAD`, also den aktuellen Checkout.",
              "",
              "Die Befehlsausgabe sieht so aus:",
              "",
              "`<Tag-Name>-<Anzahl Commits>-g<Hash>`",
              "",
              "`<Tag-Name>` ist dabei der nächstliegende Tag in den Vorgänger-Commits, `<Anzahl Commits>` zeigt an, wie viele Commits dieses Tag entfernt ist und `<Hash>` ist das SHA des Commits, auf den HEAD zeigt.",
              "",
              "**Achtung**: `<Anzahl Commits>` und `<Hash>` erscheint nur, wenn HEAD nicht auf ein Tag zeigt. `git describe` verarbeitet standardmäßig nur annotierte Tags. Um nicht annotierte Tags zu sehen, verwende bitte `git describe --tags`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Schauen wir uns das schnell an einem Beispiel an. Für den folgenden Baum:"
            ],
            "afterMarkdowns": [
              "Der Befehl `git describe main` würde folgendes ausgeben:",
              "",
              "`v1-2-gC2`",
              "",
              "Wohingegen `git describe side` dies ausgeben würde:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Das ist so ziemlich alles, was es über `git describe` zu wissen gibt. Versuch ein paar Orte in diesem Level damit auszugeben, um ein Gefühl dafür zu bekommen.",
              "",
              "Sobald du fertig bist, mach einfach einen Commit um den Level abzuschließen. Der geht auf's Haus. :P"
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
              "### Git Describe",
              "",
              "タグは、ソースリストの優秀な「アンカー（標識）」として作用するので、Gitには最も近く関係のある「アンカー」（タグの別名）を*記述するため*のコマンドがあります。そして、そのコマンドは`git describe`と呼ばれています！",
              "",
              "Gitの`describe`は、あなたが大量のコミットの中を移動するとき、今どこにいるかを知るのを助けてくれます（このような状況は、例えばあなたがデバッグ検索コマンドの一つ`git bisect`を走らせ終わった後や、同僚が休暇から帰ってきて自分の席に座るときに起こります）。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Gitの`describe`は、以下の形式をとります:",
              "",
              "`git describe <参照>`",
              "",
              "`<参照>`には、Gitが解釈可能なコミットの参照表現（ブランチやタグの指定、コミットハッシュなど）をいれます。もし、何も入力しなかった場合、Gitは現在の位置のコミット（`HEAD`）を使います。",
              "",
              "コマンドの結果は以下のようになります:",
              "",
              "`<タグ>-<コミット数>-g<ハッシュ>`",
              "",
              "`<タグ>`には履歴の一番最新のタグ名が、`<コミット数>`にはそのタグから幾つのコミットがあったか、`<ハッシュ>`はそのコミットのハッシュがそれぞれ入ります。"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "軽い例を見てみましょう。この木においての例は以下のようになります:"
            ],
            "afterMarkdowns": [
              "コマンド`git describe main`の結果は以下のようになります:",
              "",
              "`v1-2-gC2`",
              "",
              "さらに`git describe side`の結果は以下のようになります:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "`describe`によってGitの情報が簡潔に全て記述されます！このレベルでは、このコマンドの感触をつかむため幾つかの場所で`describe`をしてみてください。",
              "",
              "終わったら、最新のコミットに行き一度コミットを行えばこのレベルを終了することができます。この先では、いくつかの挑戦課題を用意しています :P"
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
              "### Git Describe",
              "",
              "Pentru că tag-urile servesc ca niște \"ancore\" excelente în cod, git are o comandă pentru a *descrie* unde te afli în raport cu cea mai apropiată \"ancoră\" (adică tag). Și acea comandă se numește `git describe`!",
              "",
              "Git describe te poate ajuta să-ți recapeți orientarea după ce ai făcut multe commit-uri înainte sau înapoi în istorie; acest lucru se poate întâmpla după ce ai terminat un git bisect (o căutare de depanare) sau când te așezi la calculatorul unui coleg care tocmai s-a întors din vacanță."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe are următoarea formă:",
              "",
              "`git describe <ref>`",
              "",
              "Unde `<ref>` este orice lucru pe care git îl poate rezolva într-un commit. Dacă nu specifici un ref, git folosește pur și simplu unde ești acum (`HEAD`).",
              "",
              "Rezultatul comenzii arată cam așa:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Unde `tag` este cel mai apropiat tag din istorie, `numCommits` este numărul de commit-uri până la acel tag, iar `<hash>` este hash-ul commit-ului pe care îl descrii."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Să vedem un exemplu rapid. Pentru acest arbore de mai jos:"
            ],
            "afterMarkdowns": [
              "Comanda `git describe main` ar afișa:",
              "",
              "`v1-2-gC2`",
              "",
              "În timp ce `git describe side` ar afișa:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Cam asta este tot ce trebuie să știi despre git describe! Încearcă să descrii câteva locații din acest nivel pentru a te obișnui cu comanda.",
              "",
              "Când ești gata, fă un singur commit pentru a termina nivelul. Este un cadou gratis de la noi :P"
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
              "### Git Describe",
              "",
              "Тъй като таговете служат като чудесни \"котви\" в кодовата база, git има команда, която *описва* (describe) къде се намирате спрямо най-близката \"котва\" (т.е. таг). И тази команда се нарича `git describe`!",
              "",
              "Git describe може да ви помогне да се ориентирате, след като сте се преместили много комити назад или напред в историята; това може да се случи, след като сте завършили git bisect (търсене за отстраняване на грешки) или когато седнете на компютъра на колега, който току-що се е върнал от ваканция."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe има следния формат:",
              "",
              "`git describe <ref>`",
              "",
              "Където `<ref>` е всичко, което git може да разпознае като комит. Ако не посочите референция (ref), git използва мястото, където се намирате в момента (`HEAD`).",
              "",
              "Изходът от командата изглежда така:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Където `tag` е най-близкият таг-предшественик в историята, `numCommits` е броят на комитите разстояние от този таг, а `<hash>` е хешът на комита, който бива описван."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Нека разгледаме бърз пример. За това дърво по-долу:"
            ],
            "afterMarkdowns": [
              "Командата `git describe main` ще изведе:",
              "",
              "`v1-2-gC2`",
              "",
              "Докато `git describe side` ще изведе:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Това е общо взето всичко за git describe! Опитайте се да опишете няколко от локациите в това ниво, за да усетите как работи командата.",
              "",
              "Щом сте готови, просто направете един комит, за да завършите нивото. Този път ви пускаме леко :P"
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
              "### Git Describe",
              "",
              "Теги являются прекрасными ориентирами в истории изменений, поэтому в git есть команда, которая показывает, как далеко текущее состояние от ближайшего тега. И эта команда называется `git describe`",
              "",
              "Git describe помогает сориентироваться после отката на много коммитов по истории изменений. Такое может случиться, когда вы сделали `git bisect` или если вы недавно вернулись из отпуска =)"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe выглядит примерно так:",
              "",
              "`git describe <ref>`",
              "",
              "Где `ref` — это что-либо, что указывает на конкретный коммит. Если не указать `ref`, то git будет считать, что указано текущее положение (`HEAD`).",
              "",
              "Вывод команды выглядит примерно так:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Где `tag` – это ближайший тег в истории изменений, `numCommits` – это на сколько далеко мы от этого тега, а `hash` – это хеш коммита, который описывается."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Посмотрим на простой пример. Для дерева, показанного ниже:"
            ],
            "afterMarkdowns": [
              "Команда `git describe main` выведет:",
              "",
              "`v1-2-gC2`",
              "",
              "Тогда как `git describe side` выведет:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Это, в общем-то, всё, что можно сказать про `git describe`. Попробуй выполнить команду на нескольких коммитах.",
              "",
              "Как только наиграешься, просто сделай один коммит, и уровень будет пройден."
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
              "### Git Describe",
              "",
              "커밋 트리에서 태그가 훌륭한 \"닻\"역할을 하기 때문에, git에는 여러분이 가장 가까운 \"닻(태그)\"에 비해 상대적으로 어디에 위치해있는지 *describe(묘사)*해주는 명령어가 있습니다. 이 명령어는 `git describe` 입니다!",
              "",
              "Git describe는 커밋 히스토리에서 앞 뒤로 여러 커밋을 이동하고 나서 커밋 트리에서 방향감각을 다시 찾는데 도움을 줍니다; 이런 상황은 git bisect(문제가 되는 커밋을 찾는 명령어라고 간단히 생각하자)를 하고 나서라든가 휴가를 다녀온 동료의 컴퓨터에 앉는경우가 있습니다."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe 는 다음의 형태를 가지고 있습니다:",
              "",
              "`git describe <ref>`",
              "",
              "`<ref>`에는 commit을 의미하는 그 어떤것이던 쓸 수 있습니다. 만약 ref를 특정 지어주지 않으면, git은 그냥 지금 체크아웃된곳을 사용합니다 (`HEAD`).",
              "",
              "명령어의 출력은 다음과 같은 형태로 나타납니다:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "`tag`는 가장 가까운 부모 태그를 나타냅니다. `numCommits`은 그 태그가 몇 커밋 멀리있는지를 나타냅니다. `<hash>`는 묘사하고있는 커밋의 해시를 나타냅니다."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "간단한 예제를 확인해 봅시다. 아래의 트리에서:"
            ],
            "afterMarkdowns": [
              "`git describe main` 명령은 다음을 출력합니다:",
              "",
              "`v1-2-gC2`",
              "",
              "`git describe side`는 다음을 출력합니다:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "이정도면 git describe를 충분히 활용할 수 있습니다! 이 레벨의 몇 지점을 describe 명령어를 통해 확인해보면서 느낌을 익혀 봅시다.",
              "",
              "준비가 되면 커밋을 한번해서 레벨을 종료하세요. 자유롭게 연습해보세요 :P"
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
              "### Git Describe",
              "",
              "Через те, що таги є такими чудовими \"орієнтирами\" по коду, git також має команду *описати* (describe) де Ви є відносно найближчого \"орієнтира\" (тобто тага). І ця команда називається `git describe`!",
              "",
              "Git describe допоможе Вам знайти себе після того як Ви перестрибнете на кілька комітів по історії вперед чи назад; це може статися після того як Ви закінчили git bisect (пошук-дебаггер) чи коли Вас попросили підійти до колеги, котрий щойно прийшов з відпустки."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe має наступну форму:",
              "",
              "`git describe <посилання>`",
              "",
              "Де `<посилання>` -- це будь-що, що вказує на конкретний коміт. Якщо Ви не вкажеш посилання, git використає поточну локацію (`HEAD`).",
              "",
              "Вивід команди виглядає як:",
              "",
              "`<таг>-<к-ть комітів>-g<хеш>`",
              "",
              "де `таг` -- це найближчий попередній таг з історії; `к-ть комітів` -- це наскільки далеко цей таг в історії, а `<хеш>` -- це хеш коміту, який описується."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Розгляньмо короткий приклад. Для дерева нижче:"
            ],
            "afterMarkdowns": [
              "Команда `git describe main` виведе:",
              "",
              "`v1-2-gC2`",
              "",
              "коли `git describe side` виведе:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ось і все що Ви маєте знати про git describe. Спробуйте виконати describe для різних місць в дереві комітів щоб набити руку.",
              "",
              "Як будете готові, просто закоміть щось щоб закінчити цей рівень. Трохи шари :P"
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
              "### Mô tả của Git",
              "",
              "Bởi gì thẻ đóng vai trò như là \"mỏ neo\" trên cây lịch sử rất tốt rồi, Git cũng có lệnh để *mô tả* tương quan của bạn đến vị trí \"mỏ neo\" (thẻ) gần nhất. Và đó là `git describe`!",
              "",
              "`git describe` có thể giúp bạn định hướng sau khi dịch chuyển qua lại nhiều lần trên cây lịch sử; đặc biệt là sau khi sử dụng `git bisect` (công cụ tìm kiếm lỗi của Git) hoặc khi sử dụng máy của đồng nghiệp mới đi nghỉ mát về."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Cú pháp sử dụng Git describe như sau:",
              "",
              "`git describe <thamchiếu>`",
              "",
              "Trong đó `<thamchiếu>` là bất kỳ thứ gì mà Git có thể dùng để xác định commit. Nếu bạn không chỉ định tham chiếu, Git sẽ dùng vị trí hiện tại của bạn (`HEAD`).",
              "",
              "Đầu ra của câu lệnh sẽ như sau:",
              "",
              "`<thẻ>-<sốLượngCommit>-g<mãBăm>`",
              "",
              "Trong đó `<thẻ>` là thẻ tổ tiên gần nhất, `<sốLượngCommit>` là số lượng commit tính từ tham chiếu đến thẻ, và `<mãBăm>` là mã băm của commit được mô tả."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Cùng xem nhanh một ví dụ trên cây lịch sử phía dưới:"
            ],
            "afterMarkdowns": [
              "Câu lệnh `git describe main` sẽ cho kết quả:",
              "",
              "`v1-2-gC2`",
              "",
              "Trong khi `git describe side` sẽ cho kết quả:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Từng đó thông tin là khá đủ về git describe! Hãy thử dùng `git describe` trên vài vị trí để hiểu về lệnh này.",
              "",
              "Một khi bạn đã sẵn sàng thì chỉ cần commit 1 lần là qua bài này. Bài này dễ chơi rồi nhé :P"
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
              "### Git Describe",
              "",
              "Ker tagi služijo kot tako odlična \"sidra\" v kodi, ima git ukaz za *opis* kje si, relativno glede na najbližje \"sidro\" (aka tag). Temu ukazu se reče `git describe`!",
              "",
              "Git describe se ti lahko pomaga orientirati, če si premikal veliko commitov naprej in nazaj po zgodovini; to se lahko zgodi, če si končal git bisekcijo (iskanje kot debuggiranje) ali če se usedeš za sodelavčev računalnik, ko je ravno prišel z dopusta."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe izgleda takole:",
              "",
              "`git describe <ref>`",
              "",
              "Kjer je `<ref>` karkoli kar lahko git prepozna kot commit. Če ne podaš ref-a, git uporabi mesto, kjer si trenutno checkoutan (`HEAD`).",
              "",
              "Izpis ukaza je sledeč:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Kjer je `tag` najbližji prednik v zgodovini, `numCommits` je število commitov oddaljenosti tag-a in `<hash>` je hash commita, ki ga opisujemo."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Poglejmo hiter primer. Za drevo spodaj:"
            ],
            "afterMarkdowns": [
              "Bi ukaz `git describe main` izpisal:",
              "",
              "`v1-2-gC2`",
              "",
              "Ukaz `git describe side` pa bi vrnil:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "To je približno vse, kar se tiče git describe-a! Poizkusi za občutek opisati nekaj lokacij v tej stopnji.",
              "",
              "Ko si pripravljen, samo enkrat commitaj, da zaključiš stopnjo. Tole ti častimo :P"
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
              "### Git describe",
              "",
              "Ponieważ znaczniki służą jako świetne \"kotwice\" w bazie kodu, git ma polecenie *opisujące*, gdzie jesteś w stosunku do najbliższej \"kotwicy\". I jest to `git describe`!",
              "",
              "Polecenie `git describe` może pomóc ci zorientować się w sytuacji, gdy przesuniesz wiele commitów wstecz lub do przodu w historii; może się to zdarzyć po użyciu `git bisect` (na potrzeby debugowania) lub gdy siedzisz przy komputerze współpracownika, który właśnie wrócił z wakacji."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe przyjmuje postać:",
              "",
              "`git describe <ref>`",
              "",
              "Gdzie `<ref>` jest czymkolwiek, co git może odnieść do commita. Jeśli nie podasz `<ref>`, git użyje aktualnie checkoutowanego miejsca (`HEAD`).",
              "",
              "Wynik polecenia wygląda następująco:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "`tag` jest znacznikiem najbliższego przodka w historii, `numCommits` jest liczbą commitów od tego znacznika, a `<hash>` jest haszem opisywanego commitu."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Przyjrzyjmy się krótkiemu przykładowi. Dla tego drzewa poniżej:"
            ],
            "afterMarkdowns": [
              "polecenie `git describe main` dałoby wynik:",
              "",
              "`v1-2-gC2`",
              "",
              "a `git describe side` dałoby wynik:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "To w zasadzie wszystko, co musisz wiedzieć o `git describe`! Spróbuj opisać kilka miejsc na tym poziomie, aby wyczuć to polecenie.",
              "",
              "Kiedy zechesz przejść dalej, po prostu zrób jeden commit, aby ukończyć poziom. Masz to w gratisie :P"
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
              "### Git Describe",
              "",
              "Visto che i tag fungono da \"ancore\", si può usare il comando `git describe` per capire dove ci si trova in riferimento all'\"ancora\" (tag) più vicina!",
              "",
              "Git describe aiuta ad orientarti dopo che hai creato molti commit su per giù nell'albero; oppure dopo che hai concluso un git bisect (per ricercare bug) o quando utilizzi il computer di un collega che è appena tornato dalle vacanze."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe ha questa forma:",
              "",
              "`git describe <ref>`",
              "",
              "Dove `<ref>` è qualunque cosa che può indicare un commit. Se non specifichi un ref, git farà riferimento alla tua posizione attuale (`HEAD`).",
              "",
              "L'output del comando sarà:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Dove `tag` è il tag antenato più vicino, `numCommits` corrisponde al numero di commit tra ref e il tag, e `<hash>` è l'hash del commit che è descritto."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Vediamo un esempio semplice. In quest'albero:"
            ],
            "afterMarkdowns": [
              "Il comando `git describe main` genera come output:",
              "",
              "`v1-2-gC2`",
              "",
              "Mentre `git describe side` genererà:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Questo è più o meno quanto fa git describe! Prova questo comando in vari punti in questo livello per prendere confidenza.",
              "",
              "Quando hai finito, procedi e crea un commit per concludere il livello. Consideralo un omaggio della casa :P"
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
              "### Git Describe",
              "",
              "குறிச்சொற்கள் (tags) குறியீட்டு தளத்தில் (codebase) சிறந்த \"தொங்கல்\" (anchors) புள்ளிகளாகச் செயல்படுவதால், நீங்கள் மிக அருகிலுள்ள \"தொங்கலுக்கு\" (அka குறிச்சொற்களுக்கு) ஒப்பாக எங்கு உள்ளீர்கள் என்பதை *விவரிக்க* ஒரு கட்டளையை Git வழங்குகிறது. அந்த கட்டளைக்கு பெயர் `git describe`!",
              "",
              "`git describe` கட்டளை நீங்கள் commit வரலாற்றில் முன்னோக்கி அல்லது பின்னோக்கி நகர்ந்த பிறகு உங்கள் நிலையைப் புரிந்துகொள்ள உதவும்; இது ஒரு `git bisect` (பிழைத் தேடல்) செயல்முறையை முடித்த பிறகு அல்லது விடுமுறையில் இருந்து திரும்பிய வேலைப்பார்வையாளர் ஒருவர் கம்ப்யூட்டருக்கு அருகில் அமர்ந்தபோது நடக்கக்கூடும்."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "`git describe` கட்டளையின் வடிவம் இதுவாக இருக்கும்:",
              "",
              "`git describe <ref>`",
              "",
              "`<ref>` என்பது Git ஒரு commit ஆக தீர்வு காணக்கூடிய எந்தப் பொருளும் ஆகும். நீங்கள் ஒரு ref ஐ குறிப்பிடாவிட்டால், Git நீங்கள் தற்போது எங்கு checkout செய்துள்ளீர்களோ (அதாவது `HEAD`) அதைத் தேர்ந்தெடுக்கிறது.",
              "",
              "இந்த கட்டளையின் வெளியீடு இப்படித் தெரியும்:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "`<tag>` என்பது commit வரலாற்றில் மிக அருகிலுள்ள முன்னோடி குறிச்சொல் (tag), `<numCommits>` அது எத்தனை commit களின் தூரத்தில் உள்ளதைக் குறிக்கிறது, மற்றும் `<hash>` விவரிக்கப்பட்ட commit இன் hash ஆகும்."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "விரைவான ஒரு உதாரணத்தைப் பார்ப்போம். கீழே உள்ள மரத்திற்காக:"
            ],
            "afterMarkdowns": [
              "`git describe main` கட்டளை வெளியீடு இதுவாக இருக்கும்:",
              "",
              "`v1-2-gC2`",
              "",
              "இதேபோல், `git describe side` வெளியீடு இதுவாக இருக்கும்:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe பற்றிய அடிப்படை இவைதான்! இந்த கட்டளைக்கு பழக, இந்த நிலையில் சில இடங்களை விவரிக்க முயற்சி செய்யுங்கள்.",
              "",
              "தயார் என்றால், ஒரு முறை commit செய்து நிலையை முடிக்கலாம். உங்களுக்கு இலவசமாக வழங்கிய ஒன்று :P"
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
              "## Git వివరణ",
              "",
              "`git describe` అనేది మీరు ఉన్న ప్రదేశాన్ని వివరించే command.",
              "",
              "ఇది `<tag>_<numCommits>_g<hash>` ఫార్మాట్ లో output ను ఇస్తుంది."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "ఈ command ను ఉపయోగించి ఒక ఉదాహరణ చూద్దాం."
            ],
            "afterMarkdowns": [
              "`git describe` మీ ప్రస్తుత స్థానాన్ని సమీపంలోని tag తో వివరిస్తుంది."
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe గురించి ఇదే basics! ఈ command ను practice చేయడానికి ఈ level లో కొన్ని places ను describe చేయండి."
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
              "### Git Describe",
              "",
              "Etiketler kod tabanında harika \"çapa noktaları\" olarak hizmet ettiğinden, Git sizin en yakın \"çapa\"ya (yani etikete) göre nerede olduğunuzu *tanımlamak* için bir komut sunar. Bu komutun adı `git describe`!",
              "",
              "`git describe` komutu, geçmişte ileriye veya geriye birçok commit aldıktan sonra yerinizi belirlemenize yardımcı olabilir; bu, bir `git bisect` (hata ayıklama arama) işlemini tamamladıktan sonra veya tatilden dönen bir iş arkadaşınızın bilgisayarında oturduğunuzda gerçekleşebilir."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "`git describe` komutu şu formda kullanılır:",
              "",
              "`git describe <ref>`",
              "",
              "`<ref>` git'in bir commit'e çözümleyebileceği herhangi bir şeydir. Eğer bir ref belirtmezseniz, git şu anda checkout yapmış olduğunuz yeri (`HEAD`) kullanır.",
              "",
              "Komutun çıktısı şu şekilde görünür:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Burada `tag`, geçmişteki en yakın ata etikettir, `numCommits`, bu etikete olan commit uzaklığıdır ve `<hash>` tanımlanan commit'in hash değeridir."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Hızlı bir örneğe göz atalım. Aşağıdaki ağaç için:"
            ],
            "afterMarkdowns": [
              "`git describe main` komutu şu çıktıyı verecektir:",
              "",
              "`v1-2-gC2`",
              "",
              "Öte yandan `git describe side` komutu şu çıktıyı verecektir:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe hakkında bilmeniz gerekenler bu kadar! Komuta alışmak için bu seviyedeki birkaç yeri tanımlamayı deneyin.",
              "",
              "Hazır olduğunuzda, bir kez commit yaparak seviyeyi tamamlayabilirsiniz. Küçük bir jest bizden size :P"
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
              "### Git describe",
              "",
              "Mivel a tagek kiváló \"horgonyként\" szolgálnak a kódbázisban, a git rendelkezik egy paranccsal, amely *leírja*, hogy hol tartasz a legközelebbi \"horgonyhoz\" (vagyis taghez) képest. Ez a parancs neve: `git describe`!",
              "",
              "A `git describe` segítséget nyújt a tájékozódásban, ha sok committal visszafele vagy előre haladtál a történelemben; ez például egy `git bisect` (hibakereső keresés) befejezése után, vagy amikor egy szabadságról épp visszatért kolléga gépénél ülsz le, fordulhat elő."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "A git describe így néz ki:",
              "",
              "`git describe <ref>`",
              "",
              "A `<ref>` bármi lehet, amit a git fel tud oldani egy commitra. Ha nem adsz meg ref-et, a git az aktuális checkout helyzetét (`HEAD`) használja.",
              "",
              "A parancs kimenete így néz ki:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Ahol a `tag` a legközelebbi ős-tag a történelemben, a `numCommits` az a távolság (commitban mérve) a tagtől, és a `<hash>` a leírt commit hash-e."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Nézzünk egy gyors példát. Az alábbi fa esetén:"
            ],
            "afterMarkdowns": [
              "A `git describe main` parancs kimenete:",
              "",
              "`v1-2-gC2`",
              "",
              "Míg a `git describe side` kimenete:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ennyi az egész a git describe-ról! Próbáld ki a parancsot a szint néhány pontján, hogy megszokd a használatát.",
              "",
              "Ha készen állsz, csak commitolj egyszer a szint befejezéséhez. Ingyen adjuk :P"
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
              "### Git Describe",
              "",
              "Tag-lər kod bazasında çox yaxşı \"lövbər\" rolunu oynadığı üçün, git-in ən yaxın \"lövbərə\" (yəni tag-a) nisbətən harada olduğunu *təsvir edən* bir komandası var. Və bu komanda `git describe` adlanır!",
              "",
              "Git describe, tarixçədə çoxlu commit irəli və ya geri hərəkət etdikdən sonra özünü oriyentasiya etməyə kömək edir; bu, bir git bisect (debaq axtarışı) başa çatdıqdan sonra və ya təzəcə məzuniyyətdən qayıdan həmkarının kompüterinin arxasında oturanda baş verə bilər."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe aşağıdakı formadadır:",
              "",
              "`git describe <ref>`",
              "",
              "Burada `<ref>` git-in commit-ə çevirə biləcəyi istənilən şeydir. Əgər ref göstərməsən, git sadəcə hazırda checkout etdiyin yeri (`HEAD`) istifadə edir.",
              "",
              "Komandanın nəticəsi belə görünür:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Burada `tag` tarixçədəki ən yaxın əcdad tag-dır, `numCommits` həmin tag-dan neçə commit uzaqda olduğunu göstərir, `<hash>` isə təsvir olunan commit-in hash-idir."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Gəl tez bir nümunəyə baxaq. Aşağıdakı ağac üçün:"
            ],
            "afterMarkdowns": [
              "`git describe main` komandası bunu çıxaracaq:",
              "",
              "`v1-2-gC2`",
              "",
              "`git describe side` isə bunu çıxaracaq:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe haqqında bilməli olduğun demək olar ki, hər şey budur! Bu bölümdəki bir neçə yerini təsvir etməyə çalış ki, komandanı hiss edəsən.",
              "",
              "Hazır olanda isə, bölümü bitirmək üçün sadəcə bir dəfə commit et. Bunu sənə hədiyyə edirik :P"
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
              "### Git Describe",
              "",
              "tag-গুলো codebase-এ দারুণ \"নোঙর\"-এর কাজ করে বলে, git-এর একটি কমান্ড আছে যা সবচেয়ে কাছের \"নোঙর\" (অর্থাৎ tag)-এর সাপেক্ষে তুমি কোথায় আছ তা *বর্ণনা* করে। আর সেই কমান্ডের নাম `git describe`!",
              "",
              "ইতিহাসে অনেক commit পেছনে বা সামনে সরে যাওয়ার পর নিজের অবস্থান বুঝে নিতে git describe সাহায্য করতে পারে; git bisect (ডিবাগিং অনুসন্ধান) শেষ করার পর, কিংবা ছুটি থেকে সদ্য ফেরা কোনো সহকর্মীর কম্পিউটারের সামনে বসলে এমনটা হতে পারে।"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Git describe-এর গঠন এরকম:",
              "",
              "`git describe <ref>`",
              "",
              "এখানে `<ref>` হলো git যা-কিছুকে একটি commit-এ রূপান্তর করতে পারে। তুমি কোনো ref না দিলে git শুধু তোমার বর্তমান checkout করা জায়গা (`HEAD`) ব্যবহার করে।",
              "",
              "কমান্ডের আউটপুট দেখতে এরকম:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "এখানে `tag` হলো ইতিহাসে সবচেয়ে কাছের পূর্বসূরি tag, `numCommits` হলো সেই tag কত commit দূরে, আর `<hash>` হলো যে commit-কে বর্ণনা করা হচ্ছে তার hash।"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "চলো একটি ছোট উদাহরণ দেখি। নিচের tree-র জন্য:"
            ],
            "afterMarkdowns": [
              "`git describe main` কমান্ডটি আউটপুট দেবে:",
              "",
              "`v1-2-gC2`",
              "",
              "আর `git describe side` আউটপুট দেবে:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "git describe সম্পর্কে মোটামুটি এটুকুই জানার আছে! কমান্ডটির অনুভূতি পেতে এই level-এর কয়েকটি জায়গা describe করে দেখো।",
              "",
              "প্রস্তুত হলে, level শেষ করতে শুধু একবার commit করো। এটা আমরা তোমাকে উপহার দিচ্ছি :P"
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
              "### Git Describe",
              "",
              "Karena tag berfungsi sebagai \"jangkar\" yang luar biasa di codebase, git punya perintah untuk *mendeskripsikan* posisimu relatif terhadap \"jangkar\" (tag) terdekat. Perintah itu bernama `git describe`!",
              "",
              "`git describe` membantumu mengenali posisi setelah berpindah banyak commit ke belakang atau ke depan dalam riwayat; misalnya setelah melakukan `git bisect` (pencarian bug) atau saat duduk di depan komputer rekan kerja yang baru pulang liburan."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bentuk penggunaan `git describe` adalah:",
              "",
              "`git describe <ref>`",
              "",
              "Di mana `<ref>` adalah apa saja yang bisa diterjemahkan git menjadi sebuah commit. Jika kamu tidak menulis `<ref>`, git memakai posisimu sekarang (`HEAD`).",
              "",
              "Keluaran perintah ini berbentuk seperti:",
              "",
              "`<tag>-<numCommits>-g<hash>`",
              "",
              "Dengan `tag` adalah tag leluhur terdekat di riwayat, `numCommits` adalah seberapa jauh jarak commit dari tag tersebut, dan `<hash>` adalah hash dari commit yang sedang dideskripsikan."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Mari lihat contoh singkatnya. Untuk pohon di bawah ini:"
            ],
            "afterMarkdowns": [
              "Perintah `git describe main` akan menghasilkan:",
              "",
              "`v1-2-gC2`",
              "",
              "Sedangkan `git describe side` akan menghasilkan:",
              "",
              "`v2-1-gC4`"
            ],
            "command": "git tag v2 C3",
            "beforeCommand": "git commit; go -b side HEAD~1; gc; gc; git tag v1 C0"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Kira-kira begitulah cara kerja `git describe`! Coba deskripsikan beberapa lokasi di level ini untuk merasakan kegunaan perintahnya.",
              "",
              "Kalau sudah puas bereksperimen, cukup buat satu commit untuk menyelesaikan level ini. Anggap saja ini bonus gratis dari kami :P"
            ]
          }
        }
      ]
    }
  }
};
