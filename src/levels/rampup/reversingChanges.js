exports.level = {
  "goalTreeString": "%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C1%22%2C%22id%22%3A%22main%22%7D%2C%22pushed%22%3A%7B%22target%22%3A%22C2%27%22%2C%22id%22%3A%22pushed%22%7D%2C%22local%22%3A%7B%22target%22%3A%22C1%22%2C%22id%22%3A%22local%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C2%27%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C2%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22pushed%22%2C%22id%22%3A%22HEAD%22%7D%7D",
  "solutionCommand": "git reset HEAD~1;git switch pushed;git revert HEAD",
  "compareOnlyBranches": true,
  "startTree": "{\"branches\":{\"main\":{\"target\":\"C1\",\"id\":\"main\"},\"pushed\":{\"target\":\"C2\",\"id\":\"pushed\"},\"local\":{\"target\":\"C3\",\"id\":\"local\"}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"},\"C2\":{\"parents\":[\"C1\"],\"id\":\"C2\"},\"C3\":{\"parents\":[\"C1\"],\"id\":\"C3\"}},\"HEAD\":{\"target\":\"local\",\"id\":\"HEAD\"}}",
  "name": {
    "en_US": "Reversing Changes in Git",
    "ar": "التراجع عن التغييرات في Git",
    "fa": "بازگرداندن تغییرات در Git",
    "de_DE": "Änderungen in Git rückgängig machen",
    "ja": "変更を元に戻す",
    "fr_FR": "Annuler des changements avec Git",
    "es_AR": "Revirtiendo cambios en git",
    "es_ES": "Revirtiendo cambios en git",
    "es_MX": "Revirtiendo cambios en Git",
    "pt_BR": "Revertendo mudanças no Git",
    "pt_PT": "Reverter alterações no Git",
    "gl": "Revertindo cambios en git",
    "ko": "Git에서 작업 되돌리기",
    "zh_CN": "撤销变更",
    "zh_TW": "在 git 中取消修改 ",
    "ro": "Anularea modificărilor în Git",
    "ru_RU": "Отмена изменений в Git",
    "bg": "Отмяна на промени в Git",
    "uk": "Відміна змін в Git",
    "vi": "Hoàn tác thay đổi trong Git",
    "sl_SI": "Revertanje Sprememb v Gitu",
    "it_IT": "Annullare i cambiamenti in Git",
    "pl": "Odwracanie zmian w Gicie",
    "tr_TR": "Değişiklikleri Git'te Geri Almak",
    "hu_HU": "Változtatások visszavonása Gitben",
    "az": "Git-də Dəyişikliklərin Geri Qaytarılması",
    "te_IN": "Git లో మార్పులను రివర్ట్ చేయడం",
    "hi_IN": "Git में Changes वापस लेना",
    "bn_BD": "Git-এ পরিবর্তন ফিরিয়ে নেওয়া",
    "id_ID": "Membalikkan Perubahan di Git",
  },
  "hint": {
    "en_US": "Notice that revert and reset take different arguments.",
    "fa": "توجه کنید که revert و reset آرگومان‌های متفاوتی می‌گیرند.",
    "de_DE": "Beachte, dass revert und reset unterschiedliche Argumente benötigen",
    "fr_FR": "Notez que `revert` et `reset` n'ont pas les mêmes arguments.",
    "es_AR": "Notá que revert y reset toman parámetros distintos",
    "es_MX": "Observa que revert y reset utilizan parámetros distintos",
    "es_ES": "Observa que revert y reset utilizan parámetros distintos",
    "pt_BR": "Lembre que revert e reset recebem parâmetros diferentes",
    "pt_PT": "Repara que o revert e o reset recebem argumentos diferentes.",
    "gl": "Lembra que revert e reset usan parámetros distintos",
    "zh_CN": "注意 revert 和 reset 使用的参数不同。",
    "zh_TW": "注意 revert 和 reset 使用不同的參數。",
    "ko": "revert와 reset이 받는 인자가 다름을 기억하세요",
    "ja": "revertとresetとで引数が異なることに注意。",
    "ro": "Observă că revert și reset primesc argumente diferite.",
    "ru_RU": "Обрати внимание, что revert и reset принимают разные параметры.",
   "bg": "Забележи, че revert и reset приемат различни аргументи.",
    "uk": "Зверніть увагу на те що revert та reset приймають різні параметри",
    "vi": "Lưu ý rằng hoàn tác (revert) và đặt lại (reset) có những đối số khác nhau.",
    "sl_SI": "Revert in reset sprejmeta različne argumente.",
    "it_IT": "Revert e reset hanno parametri diversi.",
    "pl": "Zauważ, że revert i reset przyjmują różne argumenty",
    "tr_TR": "revert ve reset'in farklı parametreler aldığını unutma.",
    "hu_HU": "Figyeld meg, hogy a revert és a reset különböző argumentumokat fogad.",
    "az": "Qeyd et ki, revert və reset fərqli parametrlər qəbul edir.",
    "te_IN": "revert మరియు reset వేర్వేరు ఆర్గ్యుమెంట్లు తీసుకుంటాయని గమనించు.",
    "hi_IN": "ध्यान दें कि revert और reset अलग-अलग arguments लेती हैं।",
    "bn_BD": "লক্ষ্য করো, revert ও reset ভিন্ন ভিন্ন argument নেয়।",
    "id_ID": "Perhatikan bahwa revert dan reset menerima argumen yang berbeda.",
  },
  "goalCheckReason": {
    "en_US": "Every branch is checked here, but not which branch is checked out. Depending on the commands you use you can finish on either branch, so HEAD is not part of the check.",
    "ar": "تُفحص هنا كل الفروع، لكن لا يُفحص أي فرع هو المفعَّل حاليًا. بحسب الأوامر التي تستخدمها يمكنك أن تنتهي على أي من الفرعين، لذلك HEAD ليس جزءًا من الفحص.",
    "bn_BD": "এখানে প্রতিটি branch যাচাই করা হয়, কিন্তু কোন branch checkout করা আছে তা নয়। তুমি যে কমান্ড ব্যবহার করো তার উপর নির্ভর করে যেকোনো একটি branch-এ শেষ করতে পারো, তাই HEAD যাচাইয়ের অংশ নয়।",
    "hi_IN": "यहाँ हर branch check होती है, लेकिन यह नहीं कि कौन-सी branch checkout है। आप जो commands इस्तेमाल करते हैं, उनके हिसाब से आप किसी भी branch पर खत्म कर सकते हैं, इसलिए HEAD check का हिस्सा नहीं है।",
    "bg": "Тук се проверява всеки клон, но не и кой клон е активен. В зависимост от командите, които използваш, можеш да завършиш на който и да е клон, затова HEAD не е част от проверката.",
    "fa": "اینجا همه شاخه‌ها بررسی می‌شن ولی این‌که کدوم شاخه checkout شده بررسی نمی‌شه. بسته به دستورهایی که استفاده می‌کنی می‌تونی روی هر کدوم از شاخه‌ها تموم کنی، برای همین HEAD جزو بررسی نیست.",
    "fr_FR": "Toutes les branches sont vérifiées ici, mais pas la branche sur laquelle vous êtes. Selon les commandes utilisées, vous pouvez terminer sur l'une ou l'autre branche ; HEAD ne fait donc pas partie de la vérification.",
    "de_DE": "Hier wird jeder Branch geprüft, aber nicht, welcher Branch ausgecheckt ist. Je nach verwendeten Befehlen kannst du auf einem der beiden Branches landen, deshalb gehört HEAD nicht zur Prüfung.",
    "es_AR": "Acá se chequea cada rama, pero no cuál rama está activa. Según los comandos que uses, podés terminar en cualquiera de las dos ramas, así que HEAD no es parte del chequeo.",
    "es_MX": "Aquí se inspecciona cada rama, pero no cuál rama está activa. Según los comandos que uses, puedes terminar en cualquiera de las dos ramas, así que HEAD no es parte de la inspección.",
    "es_ES": "Aquí se comprueba cada rama, pero no cuál es la rama activa. Según los comandos que uses, puedes terminar en cualquiera de las dos ramas, así que HEAD no forma parte de la comprobación.",
    "pt_BR": "Aqui todas as branches são verificadas, mas não qual branch está com checkout. Dependendo dos comandos que você usar, você pode terminar em qualquer uma das branches, então o HEAD não faz parte da verificação.",
    "pt_PT": "Aqui todos os branches são verificados, mas não qual é o branch em checkout. Dependendo dos comandos que usares, podes acabar em qualquer um dos branches, por isso o HEAD não faz parte da verificação.",
    "gl": "Aquí verifícanse todas as ramas, pero non cal delas ten o checkout. Dependendo dos comandos que uses podes acabar en calquera das ramas, así que HEAD non forma parte da verificación.",
    "zh_CN": "这里会检查每个分支，但不检查当前签出的是哪个分支。根据你使用的命令不同，你可能停在任意一个分支上，所以 HEAD 不属于检查范围。",
    "zh_TW": "這裡會檢查每一個 branch，但不檢查目前 checkout 的是哪個 branch。依照你使用的指令不同，你可能會停在任何一個 branch 上，所以 HEAD 不屬於檢查範圍。",
    "ja": "ここではすべてのブランチがチェックされますが、どのブランチがチェックアウトされているかは対象外です。使うコマンドによってはどちらのブランチで終わることもあるため、HEADはチェックの対象外です。",
    "ro": "Aici sunt verificate toate ramurile, dar nu și ramura pe care ești cu checkout. În funcție de comenzile folosite, poți termina pe oricare dintre ramuri, așa că HEAD nu face parte din verificare.",
    "ru_RU": "Здесь проверяется каждая ветка, но не то, какая ветка выбрана через checkout. В зависимости от используемых команд можно закончить на любой из веток, поэтому HEAD в проверку не входит.",
    "uk": "Тут перевіряється кожна гілка, але не те, яка гілка вибрана через checkout. Залежно від використаних команд можна закінчити на будь-якій із гілок, тому HEAD до перевірки не входить.",
    "ko": "여기서는 모든 브랜치를 검사하지만, 어느 브랜치가 체크아웃되어 있는지는 검사하지 않습니다. 사용하는 명령어에 따라 어느 브랜치에서 끝나도 되므로, HEAD는 검사 대상이 아닙니다.",
    "vi": "Ở đây mọi nhánh đều được kiểm tra, nhưng không kiểm tra nhánh nào đang được checkout. Tùy các lệnh bạn dùng, bạn có thể kết thúc ở một trong hai nhánh, nên HEAD không nằm trong phần kiểm tra.",
    "sl_SI": "Tukaj se preverjajo vsi branchi, ne pa tudi, kateri branch je checkoutan. Glede na ukaze, ki jih uporabiš, lahko končaš na katerem koli branchu, zato HEAD ni del preverjanja.",
    "pl": "Tutaj sprawdzana jest każda gałąź, ale nie to, która gałąź jest wybrana. W zależności od użytych poleceń możesz skończyć na dowolnej z nich, więc HEAD nie jest częścią sprawdzenia.",
    "it_IT": "Qui viene controllato ogni ramo, ma non quale ramo è in checkout. A seconda dei comandi che usi puoi finire su uno qualsiasi dei rami, quindi HEAD non fa parte del controllo.",
    "ta_IN": "இங்கே ஒவ்வொரு கிளையும் சரிபார்க்கப்படுகிறது, ஆனால் எந்தக் கிளை checkout செய்யப்பட்டுள்ளது என்பது சரிபார்க்கப்படுவதில்லை. நீங்கள் பயன்படுத்தும் கட்டளைகளைப் பொறுத்து எந்தக் கிளையிலும் முடிக்கலாம், எனவே HEAD சரிபார்ப்பின் பகுதி அல்ல.",
    "te_IN": "ఇక్కడ ప్రతి branch చెక్ చేయబడుతుంది, కానీ ఏ branch చెక్అవుట్ చేయబడిందో కాదు. మీరు ఉపయోగించే కమాండ్‌లను బట్టి ఏ branch పైనైనా ముగించవచ్చు, కాబట్టి HEAD చెక్‌లో భాగం కాదు.",
    "tr_TR": "Burada her dal kontrol edilir ancak hangi dalın checkout edildiği kontrol edilmez. Kullandığınız komutlara göre iki daldan herhangi birinde bitirebilirsiniz, bu yüzden HEAD kontrolün parçası değildir.",
    "hu_HU": "Itt minden ág ellenőrizve van, de az nem, hogy melyik ág van kiválasztva. A használt parancsoktól függően bármelyik ágon végezhetsz, ezért a HEAD nem része az ellenőrzésnek.",
    "az": "Burada hər branch yoxlanılır, amma hansı branch-ın checkout edildiyi yoxlanılmır. İstifadə etdiyin əmrlərdən asılı olaraq istənilən branch-da bitirə bilərsən, ona görə HEAD yoxlamanın bir hissəsi deyil.",
    "id_ID": "Di sini setiap branch diperiksa, tetapi bukan branch mana yang sedang di-checkout. Tergantung perintah yang kamu pakai, kamu bisa berakhir di branch mana pun, jadi HEAD bukan bagian dari pemeriksaan."
  },
  "startDialog": {
    "en_US": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Reversing Changes in Git",
              "",
              "There are many ways to reverse changes in Git. And just like committing, reversing changes in Git has both a low-level component (staging individual files or chunks) and a high-level component (how the changes are actually reversed). Our application will focus on the latter.",
              "",
              "There are two primary ways to undo changes in Git -- one is using `git reset` and the other is using `git revert`. We will look at each of these in the next dialog",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` reverses changes by moving a branch reference backwards in time to an older commit. In this sense you can think of it as \"rewriting history;\" `git reset` will move a branch backwards as if the commit had never been made in the first place.",
              "",
              "Let's see what that looks like:"
            ],
            "afterMarkdowns": [
              "Nice! Git moved the main branch reference back to `C1`; now our local repository is in a state as if `C2` had never happened."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "While resetting works great for local branches on your own machine, its method of \"rewriting history\" doesn't work for remote branches that others are using.",
              "",
              "In order to reverse changes and *share* those reversed changes with others, we need to use `git revert`. Let's see it in action."
            ],
            "afterMarkdowns": [
              "Weird, a new commit was added at the tip of the branch. That's because this new commit `C2'` introduces changes that exactly reverse the changes introduced by `C2`.",
              "",
              "With reverting, you can push out your changes to share with others."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "To complete this level, reverse the most recent commit on both `local` and `pushed`. You will revert two commits total (one per branch).",
              "",
              "Keep in mind that `pushed` is a remote branch and `local` is a local branch -- that should help you choose your methods."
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
              "## Git में Changes वापस लेना",
              "",
              "Git में changes वापस लेने के बहुत सारे तरीके हैं। और commit करने की तरह ही, Git में changes वापस लेने में भी एक low-level हिस्सा होता है (अलग-अलग files या chunks को stage करना) और एक high-level हिस्सा (changes असल में कैसे वापस लिए जाते हैं)। हमारी app दूसरे हिस्से पर ध्यान देगी।",
              "",
              "Git में changes वापस लेने के दो मुख्य तरीके हैं -- एक है `git reset` और दूसरा है `git revert`। हम अगले dialog में इन दोनों को देखेंगे"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` एक branch की reference को समय में पीछे, एक पुराने commit तक खिसकाकर changes वापस लेता है। इस मायने में आप इसे \"history फिर से लिखना\" समझ सकते हैं; `git reset` branch को इतना पीछे ले जाता है कि जैसे वह commit कभी हुआ ही नहीं था।",
              "",
              "चलिए देखते हैं कि वह कैसा दिखता है:"
            ],
            "afterMarkdowns": [
              "बढ़िया! Git ने main branch की reference को `C1` तक वापस खिसका दिया; अब हमारा local repository ऐसी हालत में है जैसे `C2` कभी हुआ ही नहीं।"
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Reset आपके अपने machine की local branches के लिए बहुत अच्छा काम करता है, लेकिन उसका \"history फिर से लिखने\" वाला तरीका उन remote branches के लिए काम नहीं करता जिनका इस्तेमाल और लोग कर रहे हैं।",
              "",
              "Changes वापस लेने और उन वापस लिए हुए changes को *दूसरों के साथ शेयर* करने के लिए हमें `git revert` इस्तेमाल करना होगा। चलिए इसे असल में देखते हैं।"
            ],
            "afterMarkdowns": [
              "अजीब है, branch के आखिर में एक नया commit जुड़ गया। ऐसा इसलिए क्योंकि यह नया commit `C2'` ऐसे changes लाता है जो `C2` वाले changes को ठीक-ठाक उलट देते हैं।",
              "",
              "Revert करने से आप अपने changes को दूसरों के साथ शेयर करने के लिए push कर सकते हैं।"
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "यह लेवल पूरा करने के लिए, `local` और `pushed` दोनों पर सबसे नए commit को वापस लें। आपको कुल दो commits वापस लेने हैं (हर branch पर एक)।",
              "",
              "ध्यान में रखें कि `pushed` एक remote branch है और `local` एक local branch -- इससे आपको अपने तरीके चुनने में मदद मिलेगी।"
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
              "## بازگرداندن تغییرات در Git",
              "",
              "راه‌های زیادی برای بازگرداندن تغییرات در Git وجود دارد. و درست مانند کامیت کردن، بازگرداندن تغییرات در Git هم دارای یک بخش سطح پایین (stage کردن فایل‌ها یا تکه‌های جداگانه) و هم یک بخش سطح بالا (چگونگی بازگرداندن واقعی تغییرات) است. برنامه ما بر روی دومی تمرکز خواهد کرد.",
              "",
              "دو راه اصلی برای خنثی کردن تغییرات در Git وجود دارد -- یکی استفاده از `git reset` و دیگری استفاده از `git revert` است. ما در کادر گفتگوی بعدی به هر یک از این‌ها نگاه خواهیم کرد."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## دستور Git Reset",
              "",
              "دستور `git reset` تغییرات را با حرکت دادن مرجع شاخه به عقب در زمان به یک کامیت قدیمی‌تر باز می‌گرداند. از این نظر می‌توانید آن را به عنوان \"بازنویسی تاریخچه\" در نظر بگیرید؛ `git reset` شاخه را به عقب می‌برد انگار که آن کامیت اصلا از اول انجام نشده است.",
              "",
              "بیایید ببینیم چه شکلی است:"
            ],
            "afterMarkdowns": [
              "عالی! Git مرجع شاخه main را به `C1` برگرداند؛ حالا مخزن محلی ما در وضعیتی است که انگار `C2` هرگز اتفاق نیفتاده است."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## دستور Git Revert",
              "",
              "در حالی که reset برای شاخه‌های محلی روی ماشین خودتان عالی کار می‌کند، روش \"بازنویسی تاریخچه\" آن برای شاخه‌های راه دور (remote) که دیگران از آن استفاده می‌کنند، کار نمی‌کند.",
              "",
              "برای بازگرداندن تغییرات و *به اشتراک گذاری* آن تغییرات بازگردانده شده با دیگران، باید از `git revert` استفاده کنیم. بیایید آن را در عمل ببینیم."
            ],
            "afterMarkdowns": [
              "عجیب است، یک کامیت جدید در نوک شاخه اضافه شد. دلیلش این است که این کامیت جدید `'C2` تغییراتی را معرفی می‌کند که دقیقاً تغییرات معرفی‌شده توسط `C2` را خنثی می‌کنند.",
              "",
              "با revert کردن، می‌توانید تغییرات خود را push کنید تا با دیگران به اشتراک بگذارید."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "برای تکمیل این مرحله، آخرین کامیت را در هر دو شاخه `local` و `pushed` بازگردانید. شما در مجموع دو کامیت را برمی‌گردانید (یکی برای هر شاخه).",
              "",
              "به یاد داشته باشید که `pushed` یک شاخه راه دور و `local` یک شاخه محلی است -- این باید به شما در انتخاب روش‌هایتان کمک کند."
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
              "## Revirtiendo cambios en git",
              "",
              "Hay varias maneras de revertir cambios en git. Y, tal como al commitear, revertir cambios en git tiene tanto un componente de bajo nivel (indexar archivos o fragmentos individualmente) como un componente de alto nivel (cómo son efectivamente revertidos los cambios). Nuestra aplicación se va a concentrar en esto último.",
              "",
              "Hay dos formas principales de deshacer cambios en git -- uno es usando `git reset` y el otro es usando `git revert`. Vamos a ver cada uno de esos a continuación",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` revierte los cambios moviendo la referencia de una rama hacia atrás en el tiempo a un commit anterior. En este sentido podés pensarlo como \"reescribir la historia\". `git reset` va a mover la rama hacia atrás, como si el commit nunca se hubiera hecho.",
              "",
              "Veamos cómo es eso:"
            ],
            "afterMarkdowns": [
              "¡Genial! git simplemente movió la referencia de la rama main atrás hacia `C1`. Ahora tu repositorio local está en un estado como si `C2` nunca hubiera ocurrido."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Mientras que resetear los cambios funciona genial para ramas locales en tu máquina, su método de \"reescribir la historia\" no funciona para ramas remotas que utilizan otras personas.",
              "",
              "Para revertir cambios y *compartir* esa _revertida_ con el resto, necesitamos usar `git revert`. Veámoslo en acción"
            ],
            "afterMarkdowns": [
              "Extraño. Se agregó un nuevo commit en la punta de la rama. Eso es porque este nuevo commit `C2'` introduce cambios que revierten exactamente los cambios introducidos por `C2`.",
              "",
              "Cuando usás revert, podés pushear ese cambio para compartirlo con otros."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nivel, revertí el commit más reciente, tanto en `local` como en `pushed`.",
              "",
              "Tené en cuenta que `pushed` es una rama remota y `local` es una rama local -- eso debería ayudarte a elegir qué métodos usar."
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
              "## Revirtiendo cambios en git",
              "",
              "Hay varias maneras de revertir cambios en git. Y, tal como al commitear, revertir cambios en git tiene tanto un componente de bajo nivel (indexar archivos o fragmentos individualmente) como un componente de alto nivel (cómo son efectivamente revertidos los cambios). Nuestra aplicación se va a concentrar en esto último.",
              "",
              "Hay dos formas principales de deshacer cambios en git -- uno es usando `git reset` y el otro es usando `git revert`. Vamos a ver cada uno de ellos a continuación",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` deshace los cambios moviendo la referencia de una rama hacia atrás en el tiempo a un commit anterior. En este sentido puedes imaginarlo como \"reescribir la historia\". `git reset` va a mover la rama hacia atrás, como si el commit nunca se hubiera hecho.",
              "",
              "Veamos cómo es eso:"
            ],
            "afterMarkdowns": [
              "¡Genial! git simplemente movió la referencia de la rama main atrás hacia `C1`. Ahora tu repositorio local está en un estado como si `C2` nunca hubiera ocurrido."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Mientras que resetear los cambios funciona estupendamente para ramas locales en tu máquina, su método de \"reescribir la historia\" no funciona para ramas remotas que otros están usando.",
              "",
              "Para revertir cambios y *compartir* esa _revertida_ con otros, necesitamos usar `git revert`. Veámoslo en acción"
            ],
            "afterMarkdowns": [
              "Extraño. Se agregó un nuevo commit en la punta de la rama. Eso es porque este nuevo commit `C2'` introduce cambios que revierten exactamente los cambios introducidos por `C2`.",
              "",
              "Cuando utilices revert, puedes hacer push sobre ese cambio para compartirlo con otros."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nivel, revierte el commit más reciente, tanto en `local` como en `pushed`.",
              "",
              "Ten en cuenta que `pushed` es una rama remota y `local` es una rama local -- eso debería ayudarte a elegir qué métodos usar."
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
              "## Revirtiendo cambios en Git",
              "",
              "Hay varias maneras de revertir cambios en Git. Y tal como al confirmar, revertir cambios en Git tiene tanto un componente de bajo nivel (indexar archivos o fragmentos individualmente) como un componente de alto nivel (cómo son efectivamente revertidos los cambios). Nuestra aplicación se va a concentrar en esto último.",
              "",
              "Hay dos formas principales de deshacer cambios en Git -- uno es usando `git reset` y el otro es usando `git revert`. Vamos a ver cada uno de ellos a continuación",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` deshace los cambios moviendo la referencia de una rama hacia atrás en el tiempo a un commit anterior. En este sentido puedes imaginarlo como \"reescribir la historia\". `git reset` va a mover la rama hacia atrás, como si el commit nunca se hubiera hecho.",
              "",
              "Veamos cómo se ve eso:"
            ],
            "afterMarkdowns": [
              "¡Genial! git simplemente movió la referencia de la rama main atrás hacia `C1`. Ahora tu repositorio local está en un estado como si `C2` nunca hubiera ocurrido."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Mientras que reiniciar (reset) los cambios funciona estupendamente para ramas locales en tu máquina, su método de \"reescribir la historia\" no funciona para ramas remotas que otros están usando.",
              "",
              "Para revertir cambios y *compartir* esa _revertida_ con otros, necesitamos usar `git revert`. Veámoslo en acción"
            ],
            "afterMarkdowns": [
              "Extraño. Se agregó un nuevo commit en la punta de la rama. Eso es porque este nuevo commit `C2'` introduce cambios que revierten exactamente los cambios introducidos por `C2`.",
              "",
              "Cuando utilices revert, puedes hacer push sobre ese cambio para compartirlo con otros."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nivel, revierte el commit más reciente, tanto en `local` como en `pushed`.",
              "",
              "Ten en cuenta que `pushed` es una rama remota y `local` es una rama local -- eso debería ayudarte a elegir qué métodos usar."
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
              "## Revertendo Mudanças no Git",
              "",
              "Existem várias maneiras de reverter mudanças no Git. E assim como o ato de commitar, reverter mudanças no Git também tem um componente de baixo nível (a preparação, ou staging, de arquivos ou trechos de arquivos individuais) e um componente de alto nível (como as mudanças são, de fato, revertidas). Aqui vamos focar neste último ponto.",
              "",
              "Há duas maneiras principais de desfazer mudanças no Git -- uma delas é usando `git reset`, e a outra é usando `git revert`. Vamos olhar cada uma delas na próxima janela",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "O comando `git reset` reverte mudanças movendo para trás no tempo (para um commit mais antigo) a referência da branch. Desta forma, você pode pensar nessa operação como uma \"reescrita do histórico\"; o `git reset` vai mover a branch para trás como se o commit nunca tivesse existido.",
              "",
              "Vejamos como funciona:"
            ],
            "afterMarkdowns": [
              "Legal! O Git simplesmente moveu a referência da branch main de volta para `C1`; agora o nosso repositório local está em um estado como se o `C2` nunca tivesse acontecido."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Embora o reset funcione muito bem em branches locais no seu próprio computador, o método utilizado de \"reescrever o histórico\" não funciona com branches remotas que outras pessoas estejam usando.",
              "",
              "Para reverter mudanças e conseguir *compartilhar* essas mudanças com os outros, precisamos usar o `git revert`. Vejamo-lo em ação"
            ],
            "afterMarkdowns": [
              "Estranho, um novo commit foi adicionado na ponta do branch. Isso é porque o novo commit `C2'` introduz mudanças que revertem exatamente as mudanças introduzidas por `C2`.",
              "",
              "Com o `revert`, você pode fazer `push` das suas mudanças para compartilhá-las com os outros."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nível, reverta o commit mais recente tanto em `local` como em `pushed`.",
              "",
              "Tenha em mente que `pushed` é uma branch remota, e `local` é uma branch local -- isso deve ajudá-lo a escolher o método apropriado."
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
              "## Reverter alterações no Git",
              "",
              "Há muitas formas de reverter alterações no Git. E, tal como no commit, reverter alterações no Git tem uma componente de baixo nível (adicionar ao staging ficheiros ou partes individuais) e uma componente de alto nível (como as alterações são realmente revertidas). A nossa aplicação vai concentrar-se na segunda.",
              "",
              "Há duas formas principais de desfazer alterações no Git -- uma é usar o `git reset` e a outra é usar o `git revert`. Vamos ver cada uma delas no próximo diálogo",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "O `git reset` reverte alterações movendo a referência de um branch para trás no tempo, para um commit mais antigo. Neste sentido, podes pensar nele como \"reescrever a história\"; o `git reset` move um branch para trás como se o commit nunca tivesse sido feito.",
              "",
              "Vamos ver como fica:"
            ],
            "afterMarkdowns": [
              "Boa! O Git moveu a referência do branch main para trás, para o `C1`; agora o nosso repositório local está num estado como se o `C2` nunca tivesse existido."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "O reset funciona muito bem em branches locais na tua própria máquina, mas o seu método de \"reescrever a história\" não funciona em branches remotos que outras pessoas estão a usar.",
              "",
              "Para reverter alterações e *partilhar* essas reversões com os outros, precisamos de usar o `git revert`. Vamos vê-lo em ação."
            ],
            "afterMarkdowns": [
              "Estranho, apareceu um commit novo na ponta do branch. Isso acontece porque este novo commit `C2'` introduz alterações que revertem exatamente as alterações introduzidas pelo `C2`.",
              "",
              "Com o revert, podes fazer push das tuas alterações para as partilhares com os outros."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nível, reverte o commit mais recente tanto no `local` como no `pushed`. Vais reverter dois commits no total (um por branch).",
              "",
              "Lembra-te de que o `pushed` é um branch remoto e o `local` é um branch local -- isso deve ajudar-te a escolher os métodos."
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
              "## Revertindo cambios en Git",
              "",
              "Existen varias formas de revertir os cambios en git. E, como cando se fai commit, desfacer cambios supon unha operación de baixo nivel (a indexación de arquivos ou trozos de eles) e unha operación de alto nivel (desfacer os cambios xa aplicados). Aquí ímonos enfocar neste último punto.",
              "",
              "Hai dúas formas de desfacer os cambios en git -- unha delas é `git reset`, e a outra é usando `git revert`. Imos comparalas na próxima ventá.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "O comando `git reset` desfai os cambios movendo a referencia dunha rama cara un commit máis antigo na rama. Desta forma, podes pensar nesta operación como \"reescritura do histórico\"; o `git reset` vai movela rama cara atrás, como se ós commits nunca antes se fixeran.",
              "",
              "Vexamos o seu funcionamento:"
            ],
            "afterMarkdowns": [
              "¡Bye bye! Git moveu a referencia da rama main cara atrás, ata o commit `C1`; agora o teu repositorio local está coma se o commit `C2` nunca acontecera."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Mentres que resetear os cambios funciona xenial para as ramas locales na túa máquina, o método utilizado de \"reescribir o histórico\" non funciona con ramas remotas que outra xente usa.",
              "",
              "Para revervir os cambios e *compartir* eses cambios ca outra xente, precisamos usar `git revert`. Atende a cómo funciona."
            ],
            "afterMarkdowns": [
              "Estrano, engadiuse un novo commit na punta da rama. Iso é porque o novo commit `C2'` introduce cambios que reverten exactamente os cambios introducidos por `C2`.",
              "",
              "Con `revert`, ti podes facer `push` dos teus cambios para compartilos cos outros."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Para completar este nivel, reverte o commit máis recente tanto en `local` como en `pushed`.",
              "",
              "Ten en mente que `pushed` é unha rama remota, e `local` é unha rama local -- Iso poida que te axude a aplicar o método apropriado."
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
              "## Änderungen in Git rückgängig machen",
              "",
              "Es gibt viele Möglichkeiten, Änderungen in Git zurückzunehmen. Und ebenso wie das Committen hat auch das Rückgängigmachen eine Basis-Komponente (Dateien und Inhalte vormerken) und einen übergeordneten Aspekt (wie die Änderungen tatsächlich zurückgenommen werden). Dieses Level beschäftigt sich mit den übergeordneten Vorgängen.",
              "",
              "Es gibt grundsätzlich zwei Arten in Git etwas rückgängig zu machen -- einerseits `git reset` und andererseits `git revert`. Wir schauen uns beide mal an.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` nimmt Änderungen zurück, indem es eine Branch-Referenz auf einen anderen Commit setzt. Es ist ein bisschen (aber nicht wirklich) wie \"Geschichte umschreiben\"; `git reset` bewegt einen Branch auf einen anderen Commit, als hätte er nie anders ausgesehen.",
              "",
              "Schauen wir, wie das aussieht:"
            ],
            "afterMarkdowns": [
              "Schick! Git hat den `main` einfach auf `C1` gesetzt; unser lokales Repository sieht nun so aus, als hätte `C2` nie stattgefunden."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Obwohl `git reset` super im lokalen Kontext funktioniert, ist der Ansatz vom \"Umschreiben\" der Commit-Geschichte nicht geeignet für Branches, die auf einem Server liegen und auch von anderen benutzt werden.",
              "",
              "Um Änderungen rückgängig zu machen und das mit anderen zu *teilen* müssen wir `git revert` benutzen. Schauen wir uns das in Aktion an."
            ],
            "afterMarkdowns": [
              "Komisch, ein neuer Commit wurde an der Spitze des Branches hinzugefügt. Das liegt daran, dass dieser neue Commit `C2'` Änderungen enthält, die genau die von `C2` eingeführten Änderungen aufheben.",
              "",
              "Durch Reverten kannst du das Zurücknehmen von Änderungen mit anderen teilen."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Um diesen Level abzuschließen musst du sowohl auf `local` als auch auf `pushed` jeweils den letzten Commit zurücknehmen.",
              "",
              "Vergiss nicht, dass `pushed` auch auf einem Server liegt und `local` ein rein lokaler Branch ist -- das sollte dir helfen, die richtige Methode zu wählen."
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
              "## 変更を元に戻す",
              "",
              "Gitでは変更を元に戻す方法がたくさんあります。コミットと同じように、低レベルな動作（ファイル別だったりファイルの中の一部だったり）も高レベルな動作（変更のまとまりのキャンセル）もできます。このアプリケーションでは後者の方法について紹介します。",
              "",
              "基本的な巻き戻しの方法は2つあります -- 一つは`git reset`を使う方法で、もう1つは`git revert`を使う方法です。次のダイアログで一つ一つを見ていきます。",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset`はブランチのポインタを後方に移動することで変更のキャンセルを実現します。履歴を上書きするような動作だと思うと良いでしょうか。`git reset`はそもそも前のコミットなんかなかったかのように、ブランチのポインタを元に戻してくれます。",
              "",
              "どういう感じか見てみましょう。"
            ],
            "afterMarkdowns": [
              "いいですね！Gitは単純にmainブランチへのポインタを`C1`へ戻しました。これでこのローカルリポジトリにはまるで`C2`なんて無かったかのように変更をキャンセルできました。"
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "自分のマシン上のブランチではさっきの`git reset`でうまくいきましたが、この「履歴を上書きする」手段は、他の人も使っているリモートにあるリポジトリに対しては使うことができません。",
              "",
              "変更を巻き戻して他の人とそれを共有するためには、`git revert`を使う必要があります。今度はこれを見てみましょう。"
            ],
            "afterMarkdowns": [
              "あれ、おかしいな。ブランチの先端に新しいコミットが追加されました。これは、新しい`C2'`コミットが`C2`コミットによる変更をちょうど打ち消す変更を導入しているためです。",
              "",
              "こんな風にして、巻き戻した内容を他人と共有するためにはrevertを使います。"
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "この章の仕上げに、`local`と`pushed`の両方の直近のコミットを巻き戻してみましょう。",
              "",
              "`pushed`はリモートのブランチで、`local`はローカルであることに注意。正しくコマンドを使い分けましょう。"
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
              "## Annuler des changements avec Git",
              "",
              "Il y a de nombreuses façons d'annuler des changements avec Git. De même que pour les commits, annuler des changements avec Git est à la fois un aspect bas niveau (gestion des fichiers et morceaux de fichiers) et un aspect de plus haut niveau (comment les changements sont effectivement annulés). Nous allons nous intéresser à ce dernier point.",
              "",
              "Il y a principalement deux façons d'annuler des changements avec Git : l'une est `git reset` et l'autre est `git revert`. Nous allons maintenant voir chacune d'entre elles.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` annule des changements en déplaçant la référence en arrière dans le temps sur un commit plus ancien. En ce sens, on peut considérer cela comme une façon de \"réécrire l'histoire\"; `git reset` fait remonter une branche en arrière comme si le(s) commit(s) n'avai(en)t jamais eu lieu.",
              "",
              "Regardons à quoi cela ressemble :"
            ],
            "afterMarkdowns": [
              "Bravo ! Git a simplement déplacé la référence de la branche main en la faisant revenir sur `C1`; désormais notre dépôt est dans le même état que si `C2` n'avait jamais eu lieu."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Bien que le reset marche parfaitement pour les branches locales sur notre propre machine, cette façon de \"réécrire l'histoire\" ne marche pas avec les banches distantes (remote) que d'autres personnes utilisent.",
              "",
              "Pour pouvoir annuler des changements et *partager* ces annulations avec d'autres, nous devons utiliser `git revert`. Regardons comment cela fonctionne."
            ],
            "afterMarkdowns": [
              "Étrangement, un nouveau commit a été ajouté à l'extrémité de la branche. C'est parce que ce nouveau commit `C2'` introduit des modifications qui annulent exactement les modifications introduites par `C2`.",
              "",
              "Avec revert, vous pouvez diffuser (push) vos modifications et les partager avec tout le monde."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Pour accomplir ce niveau, annulez les derniers commits à la fois sur `local` et sur `pushed`. Vous devez annuler en tout 2 commits (un pour chaque branche).",
              "",
              "Ayez à l'esprit que `pushed` est une branche distante et `local` est une branche locale ; cela devrait vous guider dans le choix de la méthode à employer."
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
              "## 撤销变更",
              "",
              "在 Git 里撤销变更的方法很多。和提交一样，撤销变更也由底层部分（暂存单个文件或代码块）和上层部分（变更实际如何被撤销）组成。我们的应用将聚焦于后者。",
              "",
              "主要有两种方法用来撤销变更 —— 一是 `git reset`，还有就是 `git revert`。接下来咱们逐个进行讲解。",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` 通过将分支引用向后移动至一个更早的提交来撤销变更。从这个意义上说，你可以把它理解为“改写历史”。`git reset` 会把分支向上移动，就好像之前指向的提交从未发生过一样。",
              "",
              "让我们来看看演示："
            ],
            "command": "git reset HEAD~1",
            "afterMarkdowns": [
              "漂亮! Git 把 main 分支移回到了 `C1`；现在我们的本地仓库处于一种仿佛 `C2` 从未发生过的状态。",
              "",
              "（译者注：在reset后， `C2` 所做的变更还在，但是处于未加入暂存区状态。）"
            ],
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "虽然在你的本地分支中使用 `git reset` 很方便，但是这种“改写历史”的方法对大家一起使用的远程分支是无效的哦！",
              "",
              "为了撤销更改并**分享**给别人，我们需要使用 `git revert`。来看演示："
            ],
            "command": "git revert HEAD^",
            "afterMarkdowns": [
              "奇怪！分支的顶端居然多了一个新提交！这是因为新提交记录 `C2'` 引入的更改恰好撤销了 `C2` 引入的更改。",
              "",
              "通过 revert，你可以推送你的更改并与他人分享。"
            ],
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "要完成此关，请分别撤销 `local` 分支和 `pushed` 分支上的最近一次提交。你总共需要撤销两个提交（每个分支一个）。",
              "",
              "请记住，`pushed` 是远程分支，`local` 是本地分支 —— 这应该能帮助你选择合适的方法。"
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
              "## 取消 git 的修改",
              "",
              "在 git 裡面取消修改的方法很多。和 commit 一樣，在 git 裡面取消修改同時具有底層的部份（暫存一些獨立的文件或者片段）和高層的部份（修改是如何被取消）。我們主要講的重點是後者。",
              "",
              "在 git 裡主要用兩種方法來取消修改，一種是 `git reset`，另外一種是 `git revert`。讓我們在下一個對話視窗中逐一瞭解它們。",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` 把分支的參考點退回到上一個 commit 來取消修改。你可以認為這是在\"重寫歷史\"。`git reset` 往回移動 branch，原來的 branch 所指向的 commit 好像從來沒有存在過一樣。",
              "",
              "讓我們來看看要怎麼操作："
            ],
            "command": "git reset HEAD~1",
            "afterMarkdowns": [
              "太好了! Git 把 main branch 簡單地移回到 `C1`；現在在我們的 local 已經退回到沒有 commit 過 `C2` 的狀態了。"
            ],
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "雖然在你的 local branch 中使用 `git reset` 很方便，但是這種「改寫歷史」的方法對別人的 remote branch 是無效的哦！",
              "",
              "為了取消修改並且把這個狀態*分享*給別人，我們需要使用 `git revert`。舉個例子"
            ],
            "command": "git revert HEAD^",
            "afterMarkdowns": [
              "很奇怪吧！分支的頂端居然多了一個新的 commit！這是因為新的 commit `C2'` 引入的修改恰好抵消了 `C2` 引入的修改。",
              "",
              "多虧了 revert，現在可以把你的修改分享給別人啦。"
            ],
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "要完成這一關，分別取消 `local` branch 和 `pushed` branch 上的最近的一次 commit。",
              "",
              "記住 `pushed` 是一個 remote branch，`local` 是一個 local branch，有了這麼明顯的提示應該知道要用哪種方法了吧？"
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
              "## Git에서 작업 되돌리기",
              "",
              "Git에는 작업한 것을 되돌리는 여러가지 방법이 있습니다. 변경내역을 되돌리는 것도 커밋과 마찬가지로 낮은 수준의 일(개별 파일이나 묶음을 스테이징 하는 것)과 높은 수준의 일(실제 변경이 복구되는 방법)이 있는데요, 여기서는 후자에 집중해 알려드릴게요.",
              "",
              "Git에서 변경한 내용을 되돌리는 방법은 크게 두가지가 있습니다 -- 하나는 `git reset`을 쓰는거고, 다른 하나는 `git revert`를 사용하는 것입니다. 다음 화면에서 하나씩 알아보겠습니다.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git 리셋(reset)",
              "",
              "`git reset`은 브랜치로 하여금 예전의 커밋을 가리키도록 이동시키는 방식으로 변경 내용을 되돌립니다. 이런 관점에서 \"히스토리를 고쳐쓴다\"라고 말할 수 있습니다. 즉, `git reset`은 마치 애초에 커밋하지 않은 것처럼 예전 커밋으로 브랜치를 옮기는 것입니다.",
              "",
              "어떤 그림인지 한번 보죠:"
            ],
            "afterMarkdowns": [
              "그림에서처럼 main 브랜치가 가리키던 커밋을 `C1`로 다시 옮겼습니다; 이러면 로컬 저장소에는 마치 `C2`커밋이 아예 없었던 것과 마찬가지 상태가 됩니다."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git 리버트(revert)",
              "",
              "각자의 컴퓨터에서 작업하는 로컬 브랜치의 경우 리셋(reset)을 잘 쓸 수 있습니다만, \"히스토리를 고쳐쓴다\"는 점 때문에 다른 사람이 작업하는 리모트 브랜치에는 쓸 수 없습니다.",
              "",
              "변경분을 되돌리고, 이 되돌린 내용을 다른 사람들과 *공유하기* 위해서는, `git revert`를 써야합니다. 예제로 살펴볼게요."
            ],
            "afterMarkdowns": [
              "이상하게도, 브랜치의 끝에 새로운 커밋이 추가되었습니다. 이 새로운 `C2'` 커밋은 `C2`가 도입한 변경 내용을 정확히 되돌리는 변경 내용을 도입하기 때문입니다.",
              "",
              "리버트를 하면 다른 사람들에게도 변경 내역을 밀어(push) 보낼 수 있습니다."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "이 레벨을 통과하려면, `local` 브랜치와 `pushed` 브랜치에 있는 최근 두 번의 커밋을 되돌려 보세요.",
              "",
              "`pushed`는 리모트 브랜치이고, `local`은 로컬 브랜치임을 신경쓰셔서 작업하세요 -- 어떤 방법을 선택하실지 떠오르시죠?"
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
              "## Anularea modificărilor în Git",
              "",
              "Există multe moduri de a anula modificările în Git. Și la fel ca la comitere, anularea modificărilor în Git are atât o componentă de nivel scăzut (staging-ul fișierelor sau al fragmentelor individuale) cât și o componentă de nivel înalt (modul în care modificările sunt efectiv anulate). Aplicația noastră se va concentra pe aceasta din urmă.",
              "",
              "Există două moduri principale de a anula modificările în Git -- unul este folosind `git reset` și celălalt este folosind `git revert`. Vom analiza fiecare dintre acestea în dialogul următor.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` anulează modificările mutând referința unei ramuri înapoi în timp la un commit mai vechi. În acest sens, poți să te gândești la el ca la o \"rescriere a istoriei\"; `git reset` va muta o ramură înapoi ca și cum commit-ul nu ar fi fost niciodată făcut.",
              "",
              "Să vedem cum arată asta:"
            ],
            "afterMarkdowns": [
              "Frumos! Git a mutat pur și simplu referința ramurii main înapoi la `C1`; acum repozitoriul nostru local este într-o stare ca și cum `C2` nu ar fi existat niciodată."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Deși resetarea funcționează foarte bine pentru ramurile locale de pe propriul tău calculator, metoda de \"rescriere a istoriei\" nu funcționează pentru ramurile remote pe care le folosesc și alții.",
              "",
              "Pentru a anula modificările și a le *partaja* cu alții, trebuie să folosim `git revert`. Să vedem cum funcționează."
            ],
            "afterMarkdowns": [
              "Ciudat, un nou commit a fost adăugat la vârful ramurii. Asta pentru că noul commit `C2'` introduce modificări care inversează exact modificările introduse de `C2`.",
              "",
              "Cu `revert`, poți să partajezi modificările tale pentru a le împărtăși cu ceilalți."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Pentru a finaliza acest nivel, anulează ultimul commit atât pe ramura `local` cât și pe ramura `pushed`. Vei anula în total două commit-uri (câte unul pentru fiecare ramură).",
              "",
              "Ține minte că `pushed` este o ramură remote și `local` este o ramură locală -- acest lucru ar trebui să te ajute să alegi metoda potrivită."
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
              "## Отмяна на промени в Git",
              "",
              "Има много начини да отменяш промени в Git. Подобно на комитването, отмяната на промени също има ниско ниво (stage-ване на отделни файлове или части от тях) и високо ниво (как реално се отменят промените). В това ниво ще се фокусираме върху второто.",
              "",
              "Има два основни начина за отмяна на промени в Git — чрез `git reset` и чрез `git revert`. В следващите примери ще разгледаме и двата.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` отменя промени, като премества референцията на клона назад във времето към по-стар комит. В този смисъл можеш да го разглеждаш като \"пренаписване на историята\" — `git reset` връща клона така, сякаш даденият комит никога не е съществувал.",
              "",
              "Нека видим как изглежда това:"
            ],
            "afterMarkdowns": [
              "Чудесно! Git премести референцията на клона main обратно към `C1`; сега локалното ни хранилище е в състояние, сякаш `C2` никога не се е случвал."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Докато reset работи отлично за локални клонове на твоята машина, подходът с \"пренаписване на историята\" не е подходящ за отдалечени (remote) клонове, които се използват и от други хора.",
              "",
              "За да отменим промени и да *споделим* тази отмяна с останалите, трябва да използваме `git revert`. Нека го видим в действие."
            ],
            "afterMarkdowns": [
              "Странно — нов комит беше добавен в края на клона. Това е така, защото новият комит `C2'` въвежда промени, които точно неутрализират промените, въведени от `C2`.",
              "",
              "При revert можеш спокойно да push-неш промените и да ги споделиш с други."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "За да завършиш това ниво, отмени най-новия комит както на `local`, така и на `pushed`. Общо ще отмениш два комита (по един за всеки клон).",
              "",
              "Имай предвид, че `pushed` е отдалечен клон, а `local` е локален — това трябва да ти помогне да избереш правилния подход."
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
              "## Отмена изменений в Git",
              "",
              "Есть много путей для отмены изменений в Git. Так же как и коммит, отмена изменений в Git возможна и на низком уровне (добавление в коммит отдельных файлов и наборов строк), и на высоком (как изменения реально отменяются). Сейчас сфокусируемся на высокоуровневой части.",
              "",
              "Есть два основных способа отмены изменений в Git: первый - это `git reset`, а второй - `git revert`. Попробуем оба на следующем шаге.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` отменяет изменения, перенося ссылку на ветку назад, на более старый коммит. Это своего рода \"переписывание истории\"; `git reset` перенесёт ветку назад, как будто некоторых коммитов вовсе и не было.",
              "",
              "Посмотрим, как это работает:"
            ],
            "afterMarkdowns": [
              "Неплохо! Git просто перенёс ссылку на `main` обратно на коммит `C1`. Теперь наш локальный репозиторий в состоянии, как будто `C2` никогда не существовал."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Reset отлично работает на локальных ветках, в локальных репозиториях. Но этот метод переписывания истории не сработает на удалённых ветках, которые используют другие пользователи.",
              "",
              "Чтобы отменить изменения и поделиться отменёнными изменениями с остальными, надо использовать `git revert`. Посмотрим, как это работает"
            ],
            "afterMarkdowns": [
              "Забавно, в конце ветки появился новый коммит. Дело в том, что новый коммит `C2'` содержит изменения, полностью отменяющие изменения, внесённые `C2`.",
              "",
              "После `revert` можно сделать `push` и поделиться изменениями с остальными."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Чтобы пройти этот уровень, отмени самый последний коммит на ветках `local` и `pushed`.",
              "Всего будет отменено два коммита (по одному на ветку)",
              "",
              "Помни, что `pushed` - это remote ветка, а `local` - это локальная ветка. Это поможет выбрать способ отмены изменений."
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
              "## Відміна змін в Git",
              "",
              "Є декілька шляхів відмини змін в Git. І так само як і коміти, зміни в гіт можна відміняти використовуючи або низькорівневі методи (додавання в коміт окремих файлів) так і високорівневі. Ми зосередемось на останніх.",
              "",
              "Є два основні шляхи відміни змін в Git -- перший це використовувати `git reset` й інший це `git revert`. В наступному слайді ми подивимося на кожний з них",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` відміняє зміни переміщуючи вказівник гілки назад в історії на старіший коміт. В принципі, можна вважати що це певне \"переписування історії;\" Коли `git reset` перемістить гілку назад буде здаватися, що відмінений коміт взагалі ніколи не створювався.",
              "",
              "Давайте подивимося, як це виглядає:"
            ],
            "afterMarkdowns": [
              "Чудово! Git перемістив посилання гілки main назад до `C1`; тепер наш локальний репозиторій в такому стані, наче коміту `C2` ніколи не було."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Команда reset чудово працює для локальних гілок на власному комп’ютері, але оскільки вона спричиняє \"переписування історії\", її не можна використовувати в ситуації коли кілька користувачів працюють з цим бранчем",
              "",
              "Для того щоб відкотити зміни й потім *поділитися* цими відкоченими змінами з друзями, потрібно використовувати `git revert`. Подивімось на прикладі"
            ],
            "afterMarkdowns": [
              "Дивно, у кінці гілки було створено новий коміт. Це сталося тому, що новий коміт `C2'` містить зміни, які повністю скасовують зміни, внесені `C2`.",
              "",
              "Після revert, Ви зможете зробити push щоб поділитися гілкою з іншими."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Щоб пройти цей рівень відміни два останні коміти на гілках `local` та `pushed`.",
              "",
              "Зауважте, що `pushed` це віддалена гілка, а `local` це локальна гілка -- це має допомогти з вибором методу."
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
              "## Hoàn tác trong Git",
              "",
              "Có rất nhiều cách để hoàn tác thay đổi trong Git. Và cũng tương tự như commit, hủy thay đổi trong Git có cả thành phần bậc thấp (tạm thời lưu trữ một số tệp hoặc đoạn độc lập) và thành phần bậc cao (cách mà các thay đổi thực sự bị hủy). Ứng dụng của chúng tôi tập trung vào cái sau.",
              "",
              "Có 2 cách cơ bản để hủy thay đổi trong Git -- một là dùng `git reset`, hai là dùng `git revert`. Chúng ta sẽ xem xét từng cái trong hộp thoại sau",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` hoàn tác bằng cách chuyển tham chiếu của nhánh ngược lên commit cũ hơn. Bạn có thể hiểu nó như kiểu \"viết lại lịch sử;\" `git reset` sẽ dịch chuyển nhánh lên trên như thể commit chưa bao giờ được tạo ra vậy.",
              "",
              "Cùng xem thử nó trông thế nào nào:"
            ],
            "afterMarkdowns": [
              "Hay! Git chuyển tham chiếu của main trở lại `C1`; bây giờ kho lưu trữ trông như thể commit `C2` chưa bao giờ xảy ra vậy."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Trong khi git reset hoạt động rất tốt tại nhánh cục bộ trên máy cá nhân, cách thức \"viết lại lịch sử\" chẳng hề có tác dụng lên nhánh ở từ xa mà người khác sử dụng.",
              "",
              "Để có thể hoàn tác và *chia sẻ* hoàn tác đó với người khác, thì ta cần sử dụng `git revert`. Xem thử cách thức nó hoạt động nào"
            ],
            "afterMarkdowns": [
              "Lạ nhỉ, một commit mới đã được thêm vào đầu nhánh. Đó là bởi vì commit mới `C2'` này có những thay đổi đảo ngược chính xác những thay đổi được `C2` đưa vào.",
              "",
              "Dùng revert thì bạn có thể đẩy thay đổi mình lên và chia sẻ với người khác."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Để hoàn thành cấp độ này, hoàn tác commit gần nhất trên cả `local` và `pushed`. Bạn sẽ hoàn tác tổng cộng 2 commit (một trên mỗi nhánh).",
              "",
              "Nhớ rằng `pushed` là nhánh từ xa và `local` là nhánh cục bộ -- như thế thì bạn sẽ chọn được phương án phù hợp."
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
              "## Revertanje Sprememb v Gitu",
              "",
              "Veliko načinov je, kako revertati (razveljaviti) spremembe v Gitu. In tako kot commitanje ima tudi revertanje sprememb v Gitu low-level komponente (stageanje posameznih datotek ali kosov) in high-level komponente (kako so spremembe dejansko povrnjene). Naša aplikacija se bo osredotočila na slednje.",
              "",
              "Obstajata dva glavna načina kako razveljaviti spremembe v Gitu -- prvi je uporaba `git reset` in drugi je uporaba `git revert`. V naslednjem dialogu si bomo pogledali oba pristopa.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` povrne spremembe tako, da prestavi referenco brancha na starejši commit. Lahko si predstavljaš kot \"pisanje zgodovine na novo\"; `git reset` bo prestavil branch nazaj, kot da se commiti sploh niso zgodili.",
              "",
              "Poglejmo kako to izgleda:"
            ],
            "afterMarkdowns": [
              "Lepo! Git je premaknil main branch referenco nazaj na `C1`; sedaj je naš lokalen repozitorij v stanju, kot da se `C2` sploh ni nikoli zgodil."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Medtem ko ponastavljanje z reset deluje super na lokalnih brancih na tvoji mašini, njegova metoda \"prepisovanja zgodovina\" ne deluje na remote brancih, ki jih uporabljajo drugi.",
              "",
              "Če želimo ponastaviti spremembe in *deliti* te ponastavitve z drugimi, moramo uporabiti `git revert`. Poglejmo si to v praksi."
            ],
            "afterMarkdowns": [
              "Čudno, nov commit je bil dodan na vrh veje. To je zato, ker ta nov commit `C2'` uvede spremembe, ki natančno obrnejo spremembe, ki jih je uvedel `C2`.",
              "",
              "Z revertanjem lahko pushas in deliš svoje spremembe tudi z drugimi."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Za dokončanje te stopnje, povrni oba zadnja commita, tako na `local` kot na `pushed` brancih. Skupno boš revertal dva commita (enega na branch).",
              "",
              "Upoštevaj, da je `pushed` oddaljen branch in `local` lokalen branch -- to bi ti moralo pomagati izbrati metodo."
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
              "## Odwracanie zmian w Gicie",
              "",
              "Istnieje wiele sposobów na odwrócenie zmian w Gicie. Podobnie jak w przypadku commitowania, odwracanie zmian w Gicie ma zarówno komponent niskopoziomowy (zapisywanie stanów plików lub ich fragmentów), jak i wysokopoziomowy (sposób, w jaki zmiany są faktycznie odwracane). Nasza aplikacja skupi się na tym ostatnim.",
              "",
              "Istnieją dwa podstawowe sposoby na cofnięcie zmian w Gicie - jeden z nich to `git reset`, a drugi `git revert`. W następnym oknie przyjrzymy się każdemu z nich.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` odwraca zmiany poprzez przesunięcie referencji gałęzi wstecz w czasie do starszego commita. Można myśleć o tym jako \"przepisywaniu historii\"; \"resetowanie\" spowoduje cofnięcie gałęzi, tak jakby commit nigdy nie został dodany.",
              "",
              "Sprawdźmy, jak to działa:"
            ],
            "afterMarkdowns": [
              "Nieźle! Git przeniósł referencję gałęzi `main` do `C1`; teraz nasze lokalne repozytorium jest w takim stanie, jakby commita `C2` nigdy nie było."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Mimo że resetowanie działa świetnie w przypadku lokalnych gałęzi na twoim komputerze, jego metoda \"przepisywania historii\" nie działa dla gałęzi zdalnych, które są używane przez innych.",
              "",
              "W celu odwrócenia zmian i *podzielenia się* nimi z innymi, musimy użyć `git revert`. Zobaczmy, jak to działa."
            ],
            "afterMarkdowns": [
              "Dziwne, nowy commit został dodany na końcu gałęzi. To dlatego, że ten nowy commit `C2'` wprowadza zmiany, które dokładnie odwracają zmiany wprowadzone przez `C2`.",
              "",
              "Dzięki `git revert` możesz wypchnąć swoje zmiany, by podzielić się nimi z innymi."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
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
              "## Annullare i cambiamenti in Git",
              "",
              "Esistono molti modi per annullare i cambiamenti in Git. Come la creazione di commit, anche l'annullamento in Git ha sia una componente di basso livello (tracciatura dei singoli file o blocchi) e uno di alto livello (come l'annullamento viene realmente eseguito). La nostra applicazione si concentrerà su quest'ultima.",
              "",
              "Ci sono due modi principali per annullare con Git -- uno è usare `git reset` e l'altro è `git revert`. Entreremo nel dettaglio per entrambi.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` annulla le modifiche spostando il puntatore al ramo indietro nel tempo a un commit precedente. Puoi vederla come se stessi \"riscrivendo la storia;\" `git reset` torna al commit precedente come se il nuovo commit non fosse mai esistito.",
              "",
              "Vediamone una rappresentazione:"
            ],
            "afterMarkdowns": [
              "Grande! Git ha spostato il puntatore del ramo main the main sul commit `C1`; ora il nostro repository locale è come se non avesse mai avuto un commit  `C2`."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Git reset funziona perfettamente in locale sul proprio computer, ma la funzione di  \"riscrivere la storia\" non va d'accordo con i rami salvati in remoto utilizzati da altri colleghi.",
              "",
              "Per fare in modo di annullare e *condividere* con gli altri le modifiche annullate, dobbiamo usare `git revert`. Vediamolo in azione."
            ],
            "afterMarkdowns": [
              "Strano, un nuovo commit è stato aggiunto alla punta del branch. Questo perché il nuovo commit `C2'` introduce cambiamenti che annullano esattamente i cambiamenti introdotti da `C2`.",
              "",
              "Con git revert, aggiungi i cambiamenti che possono essere poi condivisi con altri."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Per completare questo livello, annulla i commit più recenti sia in `local` che in `pushed`. Alla fine annullerai due commit in totale (uno per ramo).",
              "",
              "Tieni presente che `pushed` è un ramo remoto e `local` è un ramo locale -- questo dovrebbe aiutarti a scegliere quale metodo usare."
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
              "## Git'te Değişiklikleri Geri Alma",
              "",
              "Git'te değişiklikleri geri almanın birçok yolu vardır. Ve tıpkı commit yapmada olduğu gibi, değişiklikleri geri almak da hem düşük seviyeli bir bileşene (tek tek dosyaları veya parçaları stage'leme) hem de yüksek seviyeli bir bileşene (değişikliklerin nasıl geri alındığı) sahiptir. Uygulamamız, ikincisine odaklanacaktır.",
              "",
              "Git'te değişiklikleri geri almanın iki temel yolu vardır: birincisi `git reset` kullanmak, diğeri ise `git revert` kullanmaktır. Bunların her birine bir sonraki diyalogda göz atacağız.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset`, bir dal referansını geçmişteki eski bir commit'e geri hareket ettirerek değişiklikleri geri alır. Bu anlamda, onu \"tarihi yeniden yazmak\" olarak düşünebilirsiniz; `git reset`, bir dalı, sanki commit hiç yapılmamış gibi geriye doğru hareket ettirir.",
              "",
              "Bunun nasıl göründüğüne bakalım:"
            ],
            "afterMarkdowns": [
              "Güzel! Git, main dalını `C1`'e geri taşıdı; şimdi yerel depomuz, `C2`'nin hiç olmamış gibi bir durumda."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Resetleme, kendi makinenizdeki yerel dallar için mükemmel çalışırken, \"tarihi yeniden yazma\" yöntemi, başkalarının kullandığı uzak dallar için işe yaramaz.",
              "",
              "Değişiklikleri geri almak ve *geri alınan değişiklikleri başkalarıyla paylaşmak* için `git revert` kullanmamız gerekir. Bunun nasıl çalıştığına bakalım."
            ],
            "afterMarkdowns": [
              "Tuhaf, dalın ucuna yeni bir commit eklendi. Çünkü bu yeni `C2'` commit'i, `C2` tarafından getirilen değişiklikleri tam olarak geri alan değişiklikler getiriyor.",
              "",
              "Revert ile değişikliklerinizi başkalarıyla paylaşmak üzere push edebilirsiniz."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu seviyeyi tamamlamak için, hem `local` hem de `pushed` üzerindeki en son commit'i geri alın. Toplamda iki commit'i geri almış olacaksınız (birini her dal için).",
              "",
              "`pushed` uzak bir dal ve `local` yerel bir dal olduğuna dikkat edin -- bu, yöntemlerinizi seçmenize yardımcı olacaktır."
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
              "## Változtatások visszavonása Gitben",
              "",
              "Sok módja van a változtatások visszavonásának a Gitben. És akárcsak a commitolásnál, a változtatások visszavonásának is van alacsony szintű (egyes fájlok vagy részek stageolása) és magas szintű (hogyan vonódnak vissza a változtatások) komponense. Az alkalmazásunk az utóbbira összpontosít.",
              "",
              "Két fő módja van a változtatások visszavonásának a Gitben -- az egyik a `git reset` használata, a másik a `git revert` használata. Mindkettőt megnézzük a következő párbeszédben.",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "A `git reset` visszavonja a változtatásokat úgy, hogy visszaviszi a branch referenciát az időben egy régebbi commitra. Ebben az értelemben \"az előzmények átírásának\" tekintheted; a `git reset` visszaviszi a branchet, mintha a commit sohasem történt volna meg.",
              "",
              "Nézzük meg, hogyan néz ez ki:"
            ],
            "afterMarkdowns": [
              "Szép! A Git visszavitte a main branch referenciát a `C1`-re; most a helyi tárolónk olyan állapotban van, mintha a `C2` sosem történt volna meg."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Bár a reset remekül működik a helyi gépeden lévő helyi branchek esetén, az \"előzmények átírása\" módszer nem működik más személyek által használt távoli branchek esetén.",
              "",
              "A változtatások visszavonásához és a visszavont változtatások *megosztásához* másokkal, a `git revert` parancsot kell használnunk. Nézzük meg működés közben."
            ],
            "afterMarkdowns": [
              "Furcsa, egy új commit került a branch végére. Ez azért van, mert ez az új `C2'` commit olyan változtatásokat vezet be, amelyek pontosan visszavonják a `C2` által bevezetett változtatásokat.",
              "",
              "A revert segítségével megoszthatod a változtatásokat másokkal."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "A szint teljesítéséhez vonja vissza a legutóbbi commitot mind a `local`, mind a `pushed` brancheken. Összesen két commitot fogsz visszavonni (branchenként egyet).",
              "",
              "Tartsd észben, hogy a `pushed` egy távoli branch, a `local` pedig egy helyi branch -- ez segíteni fog a módszerek megválasztásában."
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
              "## Git-də Dəyişikliklərin Geri Qaytarılması",
              "",
              "Git-də dəyişiklikləri geri qaytarmağın bir çox yolu var. Məhz commit etmək kimi, Git-də dəyişikliklərin geri qaytarılmasının da aşağı səviyyəli tərəfi (ayrı-ayrı faylların və ya hissələrin stage edilməsi) və yuxarı səviyyəli tərəfi (dəyişikliklərin faktiki olaraq necə geri qaytarıldığı) var. Tətbiqimiz sonuncuya fokuslanacaq.",
              "",
              "Git-də dəyişiklikləri ləğv etməyin iki əsas yolu var -- biri `git reset`, digəri isə `git revert`-dən istifadə etməkdir. Növbəti dialoqda hər ikisinə baxacağıq",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` branch istinadını zamanda geriyə, daha köhnə bir commit-ə köçürməklə dəyişiklikləri geri qaytarır. Bu mənada onu \"tarixi yenidən yazmaq\" kimi düşünə bilərsən; `git reset` branch-ı elə geri aparacaq ki, sanki həmin commit heç vaxt edilməyib.",
              "",
              "Gəl görək bu necə görünür:"
            ],
            "afterMarkdowns": [
              "Əla! Git `main` branch istinadını geri, `C1`-ə köçürdü; indi lokal repozitoriyamız sanki `C2` heç vaxt baş verməyib kimi bir vəziyyətdədir."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Reset öz komputerindəki lokal branch-lar üçün əla işləsə də, onun \"tarixi yenidən yazmaq\" metodu başqalarının istifadə etdiyi remote branch-lar üçün işləmir.",
              "",
              "Dəyişiklikləri geri qaytarmaq və bu geri qaytarılmış dəyişiklikləri başqaları ilə *paylaşmaq* üçün `git revert`-dən istifadə etməliyik. Gəl bunu əməldə görək."
            ],
            "afterMarkdowns": [
              "Qəribədir, branch-in ucuna yeni bir commit əlavə edildi. Bunun səbəbi odur ki, bu yeni `C2'` commit-i `C2` tərəfindən təqdim olunan dəyişiklikləri dəqiq geri qaytaran dəyişikliklər təqdim edir.",
              "",
              "Revert etməklə, dəyişikliklərini başqaları ilə paylaşmaq üçün push edə bilərsən."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu bölümü tamamlamaq üçün, həm `local`, həm də `pushed` üzərindəki ən son commit-i geri qaytar. Ümumilikdə iki commit-i revert edəcəksən (hər branch üçün bir dənə).",
              "",
              "Yadında saxla ki, `pushed` remote branch, `local` isə lokal branch-dır -- bu, hansı metodları seçəcəyini müəyyən etməyə kömək edəcək."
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
              "## Git లో మార్పులను రివర్ట్ చేయడం",
              "",
              "Git లో మార్పులను రివర్ట్ చేయడానికి చాలా మార్గాలు ఉన్నాయి. commit చేసినట్లే, Git లో మార్పులను రివర్ట్ చేయడంలో కూడా లో-లెవెల్ భాగం (ఫైల్లను లేదా చంక్స్ ను stage చేయడం) మరియు హై-లెవెల్ భాగం (మార్పులు నిజంగా ఎలా రివర్ట్ అవుతాయి) ఉన్నాయి. మన యాప్ రెండో దానిపై ఫోకస్ చేస్తుంది.",
              "",
              "Git లో మార్పులను అన్‌డూ చేయడానికి రెండు ప్రధాన మార్గాలు ఉన్నాయి -- ఒకటి `git reset` యూజ్ చేయడం, మరొకటి `git revert` యూజ్ చేయడం. తదుపరి డైలాగ్ లో ప్రతి దాన్ని చూద్దాం",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` branch రిఫరెన్స్ ను టైమ్ లో వెనక్కి, పాత commit కు move చేసి మార్పులను రివర్ట్ చేస్తుంది. ఈ విధంగా దీన్ని \"హిస్టరీ రీరైట్ చేయడం\" అని అనుకోవచ్చు; `git reset` branch ను ఆ commit ఎప్పుడూ జరగనట్లుగా వెనక్కి తీసుకెళ్తుంది.",
              "",
              "అది ఎలా ఉంటుందో చూద్దాం:"
            ],
            "afterMarkdowns": [
              "బాగుంది! Git main branch రిఫరెన్స్ ను `C1` కు వెనక్కి తీసుకెళ్లింది; ఇప్పుడు మన లోకల్ రిపోజిటరీ `C2` ఎప్పుడూ జరగనట్లుగా ఉంది."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Reset మీ కంప్యూటర్ లోని లోకల్ branches కు బాగా పనిచేసినప్పటికీ, దాని \"హిస్టరీ రీరైట్\" మెథడ్ ఇతరులు యూజ్ చేసే remote branches కు పనిచేయదు.",
              "",
              "మార్పులను రివర్ట్ చేసి, ఆ రివర్టెడ్ మార్పులను ఇతరులతో *షేర్* చేయడానికి, `git revert` యూజ్ చేయాలి. అది ఎలా పనిచేస్తుందో చూద్దాం."
            ],
            "afterMarkdowns": [
              "వింతగా ఉంది, branch చివరిలో కొత్త commit యాడ్ అయింది. అలా జరగడానికి కారణం, ఈ కొత్త `C2'` commit `C2` పరిచయం చేసిన మార్పులను ఖచ్చితంగా రివర్ట్ చేసే మార్పులను పరిచయం చేస్తుంది.",
              "",
              "రివర్ట్ చేయడం ద్వారా, మీ మార్పులను ఇతరులతో షేర్ చేయడానికి push చేయవచ్చు."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "ఈ level పూర్తి చేయడానికి, `local` మరియు `pushed` రెండింటిపై ఉన్న లేటెస్ట్ commit ను రివర్ట్ చేయి. మొత్తం రెండు commits ను రివర్ట్ చేస్తావు (ఒక్కో branch కు ఒకటి).",
              "",
              "`pushed` అనేది remote branch మరియు `local` అనేది లోకల్ branch అని గుర్తుపెట్టుకో -- ఏ మెథడ్లు యూజ్ చేయాలో అనేది దీని ద్వారా తెలుస్తుంది."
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
              "## Git-এ পরিবর্তন ফিরিয়ে নেওয়া",
              "",
              "Git-এ পরিবর্তন ফিরিয়ে নেওয়ার অনেক উপায় আছে। commit করার মতোই, Git-এ পরিবর্তন ফিরিয়ে নেওয়ারও একটি নিম্ন-স্তরের অংশ (আলাদা আলাদা ফাইল বা chunk stage করা) এবং একটি উচ্চ-স্তরের অংশ (পরিবর্তনগুলো আসলে কীভাবে ফিরিয়ে নেওয়া হয়) আছে। আমাদের অ্যাপ্লিকেশন দ্বিতীয়টির ওপর মনোযোগ দেবে।",
              "",
              "Git-এ পরিবর্তন undo করার দুটি প্রধান উপায় আছে -- একটি `git reset` ব্যবহার করা, অন্যটি `git revert` ব্যবহার করা। পরবর্তী dialog-এ আমরা প্রতিটি দেখব",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` একটি branch reference-কে সময়ের পেছনে, কোনো পুরোনো commit-এ সরিয়ে নিয়ে পরিবর্তন ফিরিয়ে নেয়। এই অর্থে একে \"ইতিহাস নতুন করে লেখা\" বলে ভাবতে পারো; `git reset` branch-কে এমনভাবে পেছনে নিয়ে যায় যেন ওই commit কখনো করাই হয়নি।",
              "",
              "চলো দেখি এটি কেমন দেখায়:"
            ],
            "afterMarkdowns": [
              "চমৎকার! Git main branch reference-কে `C1`-এ ফিরিয়ে নিয়েছে; এখন আমাদের local repository এমন অবস্থায় আছে যেন `C2` কখনো ঘটেইনি।"
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "reset তোমার নিজের মেশিনের local branch-এর জন্য দারুণ কাজ করলেও, এর \"ইতিহাস নতুন করে লেখা\" পদ্ধতি অন্যরা ব্যবহার করছে এমন remote branch-এর জন্য কাজ করে না।",
              "",
              "পরিবর্তন ফিরিয়ে নিয়ে সেই ফিরিয়ে নেওয়া পরিবর্তনগুলো অন্যদের সাথে *শেয়ার* করতে হলে আমাদের `git revert` ব্যবহার করতে হবে। চলো কাজে দেখি।"
            ],
            "afterMarkdowns": [
              "অদ্ভুত, branch-এর মাথায় একটি নতুন commit যোগ হয়েছে। এর কারণ, এই নতুন `C2'` commit এমন পরিবর্তন আনে যা `C2`-এর আনা পরিবর্তনগুলোকে হুবহু উল্টে দেয়।",
              "",
              "revert করলে তুমি তোমার পরিবর্তন অন্যদের সাথে শেয়ার করার জন্য push করতে পারো।"
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "এই level সম্পূর্ণ করতে, `local` ও `pushed` উভয়ের সবচেয়ে সাম্প্রতিক commit ফিরিয়ে নাও। মোট দুটি commit তুমি revert করবে (প্রতি branch-এ একটি)।",
              "",
              "মনে রেখো, `pushed` একটি remote branch আর `local` একটি local branch -- এটি তোমাকে পদ্ধতি বেছে নিতে সাহায্য করবে।"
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
              "## Membalikkan Perubahan di Git",
              "",
              "Ada banyak cara membalikkan perubahan di Git. Sama seperti commit, membalikkan perubahan punya sisi tingkat rendah (staging per file atau bagian kode) dan tingkat tinggi (bagaimana perubahan dibatalkan di riwayat). Aplikasi kita berfokus pada cara kedua.",
              "",
              "Ada dua cara utama membatalkan perubahan di Git -- satu memakai `git reset` dan satunya lagi memakai `git revert`. Kita akan melihat masing-masing pada dialog berikutnya",
              ""
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Reset",
              "",
              "`git reset` membatalkan perubahan dengan memindahkan referensi branch mundur ke commit yang lebih lama. Dalam arti ini, kamu bisa membayangkannya seperti \"menulis ulang sejarah\"; `git reset` memundurkan branch seolah-olah commit itu tidak pernah dibuat.",
              "",
              "Mari kita lihat tampilannya:"
            ],
            "afterMarkdowns": [
              "Keren! Git memindahkan referensi branch `main` mundur ke `C1`; sekarang repository lokal kita seolah-olah `C2` tidak pernah ada."
            ],
            "command": "git reset HEAD~1",
            "beforeCommand": "git commit"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "## Git Revert",
              "",
              "Meskipun `reset` sangat bagus untuk branch lokal di komputermu sendiri, metode \"menulis ulang sejarah\" ini tidak cocok untuk remote branch yang dipakai bersama orang lain.",
              "",
              "Untuk membatalkan perubahan sekaligus *membagikan* pembatalan itu ke orang lain, kita perlu memakai `git revert`. Mari lihat aksinya."
            ],
            "afterMarkdowns": [
              "Aneh ya, malah ada commit baru di ujung branch? Itu karena commit baru `C2'` ini berisi perubahan yang persis membalikkan perubahan yang diperkenalkan oleh `C2`.",
              "",
              "Dengan revert, kamu bisa men-push perubahanmu untuk dibagikan ke rekan setim."
            ],
            "command": "git revert HEAD^",
            "beforeCommand": "git commit; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Untuk menyelesaikan level ini, balikkan commit terbaru pada branch `local` maupun `pushed`. Total kamu akan membatalkan dua commit (satu di tiap branch).",
              "",
              "Ingat bahwa `pushed` adalah remote branch sedangkan `local` adalah branch lokal -- itu membantumu memilih metode yang tepat."
            ]
          }
        }
      ]
    }
  }
};
