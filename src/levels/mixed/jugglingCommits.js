exports.level = {
  "disabledMap": {
    "git cherry-pick": true,
    "git revert": true
  },
  "compareOnlyMainHashAgnosticWithAsserts": true,
  "goalAsserts": {
    "main": [
      function (data) {
        return data.C2 > data.C3;
      },
      function (data) {
        return data.C2 > data.C1;
      }
    ]
  },
  "goalTreeString": "%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C3%27%27%22%2C%22id%22%3A%22main%22%7D%2C%22newImage%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22newImage%22%7D%2C%22caption%22%3A%7B%22target%22%3A%22C3%27%27%22%2C%22id%22%3A%22caption%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C3%27%22%7D%2C%22C2%27%22%3A%7B%22parents%22%3A%5B%22C3%27%22%5D%2C%22id%22%3A%22C2%27%22%7D%2C%22C2%27%27%22%3A%7B%22parents%22%3A%5B%22C3%27%22%5D%2C%22id%22%3A%22C2%27%27%22%7D%2C%22C2%27%27%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%27%27%27%22%7D%2C%22C3%27%27%22%3A%7B%22parents%22%3A%5B%22C2%27%27%27%22%5D%2C%22id%22%3A%22C3%27%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D",
  "solutionCommand": "git rebase -i HEAD~2 --solution-ordering C3,C2;git commit --amend;git rebase -i HEAD~2 --solution-ordering C2'',C3';git rebase caption main",
  "startTree": "{\"branches\":{\"main\":{\"target\":\"C1\",\"id\":\"main\"},\"newImage\":{\"target\":\"C2\",\"id\":\"newImage\"},\"caption\":{\"target\":\"C3\",\"id\":\"caption\"}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"},\"C2\":{\"parents\":[\"C1\"],\"id\":\"C2\"},\"C3\":{\"parents\":[\"C2\"],\"id\":\"C3\"}},\"HEAD\":{\"target\":\"caption\",\"id\":\"HEAD\"}}",
  "name": {
    "ko": "커밋들 갖고 놀기",
    "en_US": "Juggling Commits",
    "ar": "التلاعب بالالتزامات",
    "fa": "شعبده‌بازی با کامیت‌ها",
    "de_DE": "Jonglieren mit Commits",
    "fr_FR": "Jongler avec les commits",
    "es_AR": "Haciendo malabares con los commits",
    "es_ES": "Haciendo malabares con los commits",
    "es_MX": "Malabareando con las confirmaciones",
    "pt_BR": "Malabarismo com commits",
    "pt_PT": "Malabarismo com commits",
    "gl": "Argallando cos commits",
    "ja": "コミットをやりくりする",
    "zh_CN": "提交的技巧 #1",
    "zh_TW": "commit 的戲法",
    "ro": "Jonglarea cu commit-uri",
    "bg": "Жонглиране с комити",
    "ru_RU": "Жонглируем коммитами",
    "uk": "Жонглюємо комітами",
    "vi": "Tung hứng commit",
    "sl_SI": "Žongliranje s Commiti",
    "it_IT": "Giocoliere di commit",
    "pl": "Żonglowanie commitami",
    "ta_IN": "Commitகளுடன் வித்தைகள்",
    "te_IN": "Commits తో విద్యలు",
    "hi_IN": "Commits के साथ जुगलबंदी",
    "tr_TR": "Commit Hokkabazlığı",
    "hu_HU": "Commitok átrendezése",
    "az": "Commit-lərin Hoqqabazlığı",
    "bn_BD": "Commit নিয়ে জাগলিং",
    "id_ID": "Menukar Posisi Commit"
  },
  "hint": {
    "en_US": "The first command is git rebase -i HEAD~2",
    "ar": "أول أمر هو git rebase -i HEAD~2",
    "fa": "اولین دستور git rebase -i HEAD~2 است",
    "de_DE": "Der erste Befehl ist git rebase -i HEAD~2",
    "fr_FR": "La première commande est git rebase -i HEAD~2",
    "es_AR": "El primer comando es git rebase -i HEAD~2",
    "es_MX": "El primer comando es git rebase -i HEAD~2",
    "es_ES": "El primer comando es git rebase -i HEAD~2",
    "pt_BR": "O primeiro comando é git rebase -i HEAD~2",
    "pt_PT": "O primeiro comando é git rebase -i HEAD~2",
    "gl": "O primeiro comando é git rebase -i HEAD~2",
    "ja": "最初に打つコマンドはgit rebase -i HEAD~2",
    "ko": "첫번째 명령은 git rebase -i HEAD~2 입니다",
    "zh_CN": "第一个命令是 `git rebase -i HEAD~2`",
    "zh_TW": "第一個命令是 'git rebase -i HEAD~2'",
    "ro": "Prima comandă este git rebase -i HEAD~2",
    "bg": "Първата команда е git rebase -i HEAD~2",
    "ru_RU": "Первой командой должна быть git rebase -i HEAD~2",
    "uk": "Перша команда має бути git rebase -i HEAD~2",
    "vi": "Lệnh đầu tiên là git rebase -i HEAD~2",
    "sl_SI": "Prvi ukaz je git rebase -i HEAD~2.",
    "it_IT": "Il primo comando è git rebase -i HEAD~2",
    "pl": "Pierwsze polecenie to: git rebase -i HEAD~2",
    "ta_IN": "முதலில் கொடுக்கவேண்டிய கட்டளை git rebase -i HEAD~2",
    "te_IN": "మొదట ఇవ్వవలసిన కమాండ్ git rebase -i HEAD~2",
    "hi_IN": "पहली कमांड है git rebase -i HEAD~2",
    "tr_TR": "İlk komutunuz git rebase -i HEAD~2",
    "hu_HU": "Az első parancs: git rebase -i HEAD~2",
    "az": "İlk əmr git rebase -i HEAD~2 olmalıdır",
    "bn_BD": "প্রথম কমান্ডটি হলো git rebase -i HEAD~2",
    "id_ID": "Perintah pertamanya adalah git rebase -i HEAD~2"
  },
  "goalCheckReason": {
    "en_US": "Only main is checked here, and commit names are compared loosely. Depending on the commands you choose, the other branches and the number of apostrophes can differ, so we check the shape of main plus that C2 was amended (its name must have more apostrophes than C1 and C3).",
    "ar": "يُفحص هنا الفرع main فقط، وتُقارن أسماء commits بشكل مرن. بحسب الأوامر التي تختارها، قد تختلف الفروع الأخرى وعدد علامات الفاصلة العليا، لذلك نفحص شكل main وأن C2 قد عُدِّل بـ amend (يجب أن يحتوي اسمه على علامات فاصلة عليا أكثر من C1 وC3).",
    "bn_BD": "এখানে শুধু main যাচাই করা হয়, এবং commit-এর নাম শিথিলভাবে তুলনা করা হয়। তুমি কোন কমান্ড বেছে নিচ্ছ তার উপর নির্ভর করে অন্য branch-গুলো এবং অ্যাপোস্ট্রফির সংখ্যা আলাদা হতে পারে, তাই আমরা main-এর গঠন যাচাই করি এবং দেখি C2 amend করা হয়েছে কি না (এর নামে C1 ও C3-এর চেয়ে বেশি অ্যাপোস্ট্রফি থাকতে হবে)।",
    "hi_IN": "यहाँ सिर्फ main check होती है, और commit के नामों की तुलना ढीले ढंग से की जाती है। आप जो commands चुनते हैं, उनके हिसाब से बाकी branches और apostrophes की संख्या अलग हो सकती है, इसलिए हम main का आकार जाँचते हैं और यह भी कि C2 को amend किया गया है (उसके नाम में C1 और C3 से ज़्यादा apostrophes होने चाहिए)।",
    "bg": "Тук се проверява само main, а имената на комитите се сравняват свободно. В зависимост от командите, които избереш, останалите клонове и броят на апострофите може да се различават, затова проверяваме формата на main и дали C2 е променен с amend (името му трябва да има повече апострофи от C1 и C3).",
    "fa": "اینجا فقط main بررسی می‌شه و اسم commitها به‌صورت منعطف مقایسه می‌شن. بسته به دستوری که انتخاب می‌کنی، شاخه‌های دیگه و تعداد آپاستروف‌ها می‌تونن فرق کنن، برای همین شکل main رو بررسی می‌کنیم و این‌که C2 با amend تغییر کرده باشه (اسمش باید آپاستروف بیشتری از C1 و C3 داشته باشه).",
    "fr_FR": "Seule la branche main est vérifiée ici, et les noms des commits sont comparés de façon souple. Selon les commandes que vous choisissez, les autres branches et le nombre d'apostrophes peuvent différer ; on vérifie donc la forme de main ainsi que le fait que C2 a été modifié avec amend (son nom doit avoir plus d'apostrophes que C1 et C3).",
    "de_DE": "Hier wird nur main geprüft, und Commit-Namen werden nur locker verglichen. Je nach gewählten Befehlen können die anderen Branches und die Anzahl der Apostrophe abweichen, deshalb prüfen wir die Form von main und dass C2 mit amend geändert wurde (sein Name muss mehr Apostrophe haben als C1 und C3).",
    "es_AR": "Acá sólo se chequea main, y los nombres de los commits se comparan de forma flexible. Según los comandos que elijas, las otras ramas y la cantidad de apóstrofes pueden diferir, así que chequeamos la forma de main y que C2 haya sido modificado con amend (su nombre tiene que tener más apóstrofes que C1 y C3).",
    "es_MX": "Aquí sólo se inspecciona main, y los nombres de los commits se comparan de forma flexible. Según los comandos que elijas, las otras ramas y la cantidad de apóstrofos pueden diferir, así que inspeccionamos la forma de main y que C2 haya sido modificado con amend (su nombre debe tener más apóstrofos que C1 y C3).",
    "es_ES": "Aquí sólo se comprueba main, y los nombres de los commits se comparan de forma flexible. Según los comandos que elijas, las otras ramas y el número de apóstrofos pueden diferir, así que comprobamos la forma de main y que C2 haya sido modificado con amend (su nombre debe tener más apóstrofos que C1 y C3).",
    "pt_BR": "Aqui apenas a main é verificada, e os nomes dos commits são comparados de forma flexível. Dependendo dos comandos que você escolher, as outras branches e o número de apóstrofos podem ser diferentes, então verificamos o formato da main e se C2 foi alterado com amend (o nome dele deve ter mais apóstrofos que C1 e C3).",
    "pt_PT": "Aqui só o main é verificado, e os nomes dos commits são comparados de forma flexível. Dependendo dos comandos que escolheres, os outros branches e o número de apóstrofos podem ser diferentes, por isso verificamos a forma do main e se o C2 foi alterado com amend (o nome dele tem de ter mais apóstrofos do que C1 e C3).",
    "gl": "Aquí só se verifica a main, e os nomes dos commits compáranse de forma flexible. Dependendo dos comandos que escollas, as outras ramas e o número de apóstrofos poden ser distintos, así que comprobamos a forma da main e que C2 foi modificado con amend (o seu nome debe ter máis apóstrofos que C1 e C3).",
    "zh_CN": "这里只检查 main 分支，并且对提交名称进行宽松比较。根据你所选择的命令不同，其他分支以及撇号的数量可能会不同，所以我们检查 main 的形状，以及 C2 是否被 amend（它的名称中的撇号必须比 C1 和 C3 多）。",
    "zh_TW": "這裡只會檢查 main，而且 commit 名稱是用寬鬆的方式比較。依照你選擇的指令不同，其他 branch 以及撇號的數量可能會不同，所以我們檢查 main 的形狀，以及 C2 是否被 amend（它的名稱必須比 C1 和 C3 有更多撇號）。",
    "ja": "ここではmainだけがチェックされ、コミット名は厳密には比較されません。選ぶコマンドによって、他のブランチやアポストロフィの数は変わりうるので、mainの形と、C2がamendされたこと（名前のアポストロフィがC1とC3より多いこと）を確認します。",
    "ro": "Aici este verificată doar ramura main, iar numele commit-urilor sunt comparate flexibil. În funcție de comenzile alese, celelalte ramuri și numărul de apostrofuri pot diferi, așa că verificăm forma lui main și faptul că C2 a fost modificat cu amend (numele lui trebuie să aibă mai multe apostrofuri decât C1 și C3).",
    "ru_RU": "Здесь проверяется только ветка main, а имена коммитов сравниваются нестрого. В зависимости от выбранных команд остальные ветки и количество апострофов могут отличаться, поэтому проверяется форма main и то, что C2 был изменён через amend (в его имени должно быть больше апострофов, чем у C1 и C3).",
    "uk": "Тут перевіряється лише гілка main, а імена комітів порівнюються нестрого. Залежно від обраних команд інші гілки та кількість апострофів можуть відрізнятися, тому перевіряється форма main і те, що C2 було змінено через amend (в його імені має бути більше апострофів, ніж у C1 і C3).",
    "ko": "여기서는 main만 검사하며, 커밋 이름은 느슨하게 비교합니다. 선택하는 명령어에 따라 다른 브랜치와 어포스트로피의 개수가 달라질 수 있으므로, main의 모양과 C2가 amend되었는지(이름에 C1과 C3보다 어포스트로피가 더 많아야 함)를 확인합니다.",
    "vi": "Ở đây chỉ kiểm tra main, và tên commit được so sánh một cách lỏng lẻo. Tùy các lệnh bạn chọn, các nhánh khác và số dấu nháy đơn có thể khác nhau, nên chúng tôi kiểm tra hình dạng của main cùng việc C2 đã được amend (tên của nó phải có nhiều dấu nháy đơn hơn C1 và C3).",
    "sl_SI": "Tukaj se preverja samo main, imena commitov pa se primerjajo ohlapno. Glede na ukaze, ki jih izbereš, se lahko drugi branchi in število opuščajev razlikujejo, zato preverimo obliko maina in to, da je bil C2 popravljen z amend (njegovo ime mora imeti več opuščajev kot C1 in C3).",
    "pl": "Tutaj sprawdzana jest tylko gałąź main, a nazwy commitów są porównywane luźno. W zależności od wybranych poleceń pozostałe gałęzie i liczba apostrofów mogą się różnić, więc sprawdzamy kształt main oraz to, że C2 został zmieniony przez amend (jego nazwa musi mieć więcej apostrofów niż C1 i C3).",
    "it_IT": "Qui viene controllato solo main e i nomi dei commit vengono confrontati in modo approssimativo. A seconda dei comandi che scegli, gli altri rami e il numero di apostrofi possono essere diversi, quindi controlliamo la forma di main e che C2 sia stato modificato con amend (il suo nome deve avere più apostrofi di C1 e C3).",
    "ta_IN": "இங்கே main மட்டுமே சரிபார்க்கப்படுகிறது, commit பெயர்கள் தளர்வாக ஒப்பிடப்படுகின்றன. நீங்கள் தேர்ந்தெடுக்கும் கட்டளைகளைப் பொறுத்து, மற்ற கிளைகளும் அப்போஸ்ட்ரோபிகளின் எண்ணிக்கையும் வேறுபடலாம், எனவே main-இன் வடிவத்தையும் C2 amend செய்யப்பட்டதையும் சரிபார்க்கிறோம் (அதன் பெயரில் C1, C3-ஐ விட அதிக அப்போஸ்ட்ரோபிகள் இருக்க வேண்டும்).",
    "te_IN": "ఇక్కడ main మాత్రమే చెక్ చేయబడుతుంది, commit పేర్లు సడలింపుగా పోల్చబడతాయి. మీరు ఎంచుకునే కమాండ్‌లను బట్టి, ఇతర branches మరియు అపాస్ట్రఫీల సంఖ్య మారవచ్చు, కాబట్టి main ఆకారాన్ని మరియు C2 amend చేయబడిందా అని చెక్ చేస్తాము (దాని పేరులో C1 మరియు C3 కంటే ఎక్కువ అపాస్ట్రఫీలు ఉండాలి).",
    "tr_TR": "Burada yalnızca main kontrol edilir ve commit isimleri esnek biçimde karşılaştırılır. Seçtiğiniz komutlara göre diğer dallar ve kesme işareti sayısı farklı olabilir, bu yüzden main'in şeklini ve C2'nin amend edilmiş olduğunu kontrol ederiz (adında C1 ve C3'ten daha fazla kesme işareti olmalıdır).",
    "hu_HU": "Itt csak a main van ellenőrizve, a commit nevek összehasonlítása pedig laza. A választott parancsoktól függően a többi ág és az aposztrófok száma eltérhet, ezért a main alakját ellenőrizzük, valamint azt, hogy a C2 amend-elve lett (a nevében több aposztrófnak kell lennie, mint a C1-ben és a C3-ban).",
    "az": "Burada yalnız main yoxlanılır və commit adları sərbəst şəkildə müqayisə olunur. Seçdiyin əmrlərdən asılı olaraq digər branch-lar və apostrofların sayı fərqli ola bilər, ona görə main-in formasını və C2-nin amend edildiyini yoxlayırıq (adında C1 və C3-dən daha çox apostrof olmalıdır).",
    "id_ID": "Di sini hanya main yang diperiksa, dan nama commit dibandingkan secara longgar. Tergantung perintah yang kamu pilih, branch lain dan jumlah apostrof bisa berbeda, jadi kami memeriksa bentuk main serta apakah C2 sudah di-amend (namanya harus punya lebih banyak apostrof daripada C1 dan C3)."
  },
  "startDialog": {
    "en_US": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Juggling Commits",
              "",
              "Here's another situation that happens quite commonly. You have some changes (`newImage`) and another set of changes (`caption`) that are related, so they are stacked on top of each other in your repository (aka one after another).",
              "",
              "The tricky thing is that sometimes you need to make a small modification to an earlier commit. In this case, design wants us to change the dimensions of `newImage` slightly, even though that commit is way back in our history!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "We will overcome this difficulty by doing the following:",
              "",
              "* We will re-order the commits so the one we want to change is on top with `git rebase -i`",
              "* We will `git commit --amend` to make the slight modification",
              "* Then we will re-order the commits back to how they were previously with `git rebase -i`",
              "* Finally, we will move main to this updated part of the tree to finish the level (via the method of your choosing)",
              "",
              "There are many ways to accomplish this overall goal (I see you eye-ing cherry-pick), and we will see more of them later, but for now let's focus on this technique.",
              "Lastly, pay attention to the goal state here -- since we move the commits twice, they both get an apostrophe appended. One more apostrophe is added for the commit we amend, which gives us the final form of the tree ",
              "",
              "That being said, I can compare levels now based on structure and relative apostrophe differences. As long as your tree's `main` branch has the same structure and relative apostrophe differences, I'll give full credit."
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
              "## Commits के साथ जुगलबंदी",
              "",
              "एक और situation जो काफी आम है। आपके पास कुछ changes हैं (`newImage`) और एक और सेट है (`caption`) जो उनसे जुड़े हैं, इसलिए वो आपकी repository में एक-दूसरे के ऊपर stacked हैं (यानी एक के बाद एक)।",
              "",
              "मुश्किल बात ये है कि कभी-कभी आपको किसी पुराने commit में छोटा-सा बदलाव करना पड़ता है। इस case में, design चाहता है कि हम `newImage` का size थोड़ा बदल दें, जबकि वो commit हमारी history में काफी पीछे है!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "हम इस मुश्किल को इन steps से पार करेंगे:",
              "",
              "* हम `git rebase -i` से commits का order बदलेंगे ताकि जिसे बदलना है वो सबसे ऊपर आ जाए",
              "* हम `git commit --amend` से छोटा बदलाव करेंगे",
              "* फिर हम `git rebase -i` से commits को वापस पहले वाले order में ले आएंगे",
              "* आखिर में, हम main को tree के इस updated हिस्से पर ले जाकर level पूरा करेंगे (किसी भी तरीके से जो आपको पसंद हो)",
              "",
              "इस पूरे goal को पाने के कई तरीके हैं (मैं देख रहा हूँ आप cherry-pick की तरफ देख रहे हैं), और हम उनमें से और भी बाद में देखेंगे, लेकिन अभी इस technique पर ध्यान दें।",
              "आखिर में, यहाँ goal state पर ध्यान दें -- हम commits को दो बार move करते हैं, इसलिए दोनों में एक apostrophe जुड़ जाता है। जिस commit को amend करते हैं उसमें एक और apostrophe जुड़ता है, जिससे tree का final रूप बनता है ",
              "",
              "वैसे, मैं अब levels की तुलना structure और apostrophes के relative फर्क के आधार पर कर सकता हूँ। जब तक आपके tree की `main` branch में वही structure और वही relative apostrophe फर्क हैं, मैं पूरे marks दूंगा।"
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
              "## التلاعب بالالتزامات",
              "",
              "إليك موقف آخر شائع الحدوث. لديك بعض التغييرات (`newImage`) ومجموعة أخرى من التغييرات (`caption`) مرتبطة بها، لذا فهي مكدّسة فوق بعضها في مستودعك (أي واحدة تلو الأخرى).",
              "",
              "الأمر الصعب هو أنك أحيانًا تحتاج إلى إجراء تعديل طفيف على التزام سابق. في هذه الحالة، يريد فريق التصميم تعديل أبعاد `newImage` قليلًا، رغم أن هذا الالتزام بعيد في سجل التاريخ!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "سنتغلب على هذه الصعوبة بالخطوات التالية:",
              "",
              "* سنعيد ترتيب الالتزامات بحيث يكون الذي نريد تعديله في المقدمة باستخدام `git rebase -i`",
              "* سنستخدم `git commit --amend` لإجراء التعديل الطفيف",
              "* ثم سنعيد ترتيب الالتزامات إلى ما كانت عليه باستخدام `git rebase -i`",
              "* أخيرًا، سننقل main إلى هذا الجزء المحدَّث من الشجرة لإنهاء المستوى (باستخدام الطريقة التي تختارها)",
              "",
              "هناك طرق كثيرة لتحقيق هذا الهدف (أرى أنك تتطلع إلى cherry-pick)، وسنرى المزيد منها لاحقًا، لكن الآن لنركز على هذا الأسلوب.",
              "أخيرًا، انتبه إلى الحالة الهدف هنا — بما أننا ننقل الالتزامات مرتين، يُضاف رمز اقتباس (') لكل منهما. ويُضاف رمز اقتباس إضافي للالتزام الذي نعدّله، مما يمنحنا الشكل النهائي للشجرة.",
              "",
              "مع ذلك، يمكنني الآن مقارنة المستويات بناءً على البنية والفوارق النسبية بين رموز الاقتباس. طالما أن فرع `main` في شجرتك يملك نفس البنية ونفس الفوارق النسبية، سأمنحك الدرجة الكاملة."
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
              "## شعبده‌بازی با کامیت‌ها",
              "",
              "اینجا وضعیت دیگری است که کاملاً معمول اتفاق می‌افتد. شما تغییراتی (`newImage`) و یک مجموعه تغییرات دیگر (`caption`) دارید که مرتبط هستند، بنابراین آن‌ها در مخزن شما روی یکدیگر پشته شده‌اند (معروف به یکی پس از دیگری).",
              "",
              "نکته دشوار این است که گاهی اوقات شما نیاز دارید تغییر کوچکی در یک کامیت قبلی ایجاد کنید. در این مورد، طراحی می‌خواهد که ما ابعاد `newImage` را کمی تغییر دهیم، حتی با اینکه آن کامیت در تاریخچه ما خیلی عقب است!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "ما با انجام کارهای زیر بر این مشکل غلبه می‌کنیم:",
              "",
              "* ما با `git rebase -i` ترتیب کامیت‌ها را تغییر می‌دهیم تا کامیتی که می‌خواهیم تغییر دهیم در بالا باشد",
              "* ما برای ایجاد تغییر جزئی از `git commit --amend` استفاده خواهیم کرد",
              "* سپس با `git rebase -i` ترتیب کامیت‌ها را به حالت قبلی برمی‌گردانیم",
              "* در نهایت، ما main را به این بخش به‌روزرسانی شده درخت منتقل می‌کنیم تا مرحله را به پایان برسانیم (از طریق روش انتخابی خودتان)",
              "",
              "راه‌های زیادی برای رسیدن به این هدف کلی وجود دارد (می‌بینم که به cherry-pick چشم دوخته‌اید)، و ما بعداً بیشتر آن‌ها را خواهیم دید، اما فعلاً بیایید روی این تکنیک تمرکز کنیم.",
              "در نهایت، به وضعیت هدف در اینجا توجه کنید -- چون ما کامیت‌ها را دو بار جابجا می‌کنیم، به هر دوی آن‌ها یک آپاستروف اضافه می‌شود. یک آپاستروف دیگر هم برای کامیتی که اصلاح (amend) می‌کنیم اضافه می‌شود، که شکل نهایی درخت را به ما می‌دهد ",
              "",
              "با این گفته، من اکنون می‌توانم مراحل را بر اساس ساختار و تفاوت‌های نسبی آپاستروف مقایسه کنم. تا زمانی که شاخه `main` درخت شما ساختار و تفاوت‌های نسبی آپاستروف یکسانی داشته باشد، من امتیاز کامل را خواهم داد."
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
              "## Jongler avec les commits",
              "",
              "Voici une autre situation fréquente. Vous avez certains changements (`newImage`) et un autre groupe de changements (`caption`) qui sont reliés, ils sont donc empilés l'un sur l'autre dans votre dépôt Git (i.e. l'un après l'autre).",
              "",
              "La situation se complique lorsque vous devez faire une petite modification dans un commit antérieur. Dans ce cas, les configurations de  `newImage` devront changer un peu, même si ce commit est loin dans notre historique !!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Nous allons régler le problème en faisant ceci :",
              "",
              "* Nous allons réordonner les commits pour que celui que nous voulions changer soit sur le dessus `git rebase -i`",
              "* Nous allons utiliser `git commit --amend` pour faire les petites modifications",
              "* Nous allons réordonner les commits dans l'ordre original avec `git rebase -i`",
              "* Pour finir, nous allons déplacer main vers la nouvelle tête de l'arbre (avec la méthode de votre choix)",
              "",
              "Il y a plusieurs façons d'atteindre ce but (cherry-pick semble très tentant), mais nous allons parler de cherry-pick plus tard, pour le moment concentrez-vous sur cette technique.",
              "",
              "Pour terminer, Faites attention à l'objectif -- puisque nous déplaçons les commits 2 fois, ils se retrouvent tous les deux avec une apostrophe. Une deuxième apostrophe est ajoutée sur le commit que nous modifions, ce qui nous donne la forme finale de l'arbre.",
              "",
              "Ceci étant dit, je peux comparer le résultat avec la structure et les différentes apostrophes. Tant que votre arbre `main` a la même structure et les différentes apostrophes le niveau sera considéré comme réussi."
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
              "## Haciendo malabares con los commits",
              "",
              "Esta es otra situación algo común. Tenés algunos cambios (`newImage`) y otro conjunto de cambios (`caption`) que están relacionados, entonces están apilados en tu repositorio uno encima del otro (es decir, uno después del otro).",
              "",
              "El tema es que a veces tenés que hacer una pequeña modificación a un commit previo. En este caso, la gente de diseño requiere que cambiemos ligeramente las dimensiones de `newImage`, ¡incluso aunque ese commit ya esté atrás en nuestra historia!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Superaremos esta dificultad haciendo lo siguiente:",
              "",
              "* Vamos a reordenar los commits para que el que queremos cambiar quede arriba de todo con `git rebase -i`",
              "* Vamos a hacer `git commit --amend` para aplicar la ligera modificación",
              "* Después vamos a reordenar los commits a como estaban con `git rebase -i`",
              "* Finalmente, vamos a mover main a esta parte actualizada de nuestro árbol de commits para terminar el nivel (usando el método que prefieras)",
              "",
              "Hay varias maneras de lograr este objetivo en general (ya te veo haciéndole ojitos al cherry-pick), y veremos algunos más después, pero por ahora concentrémonos en esta técnica.",
              "",
              "Por último, prestá atención al estado final acá -- como movemos los commits dos veces, ambos quedan con un apóstrofe. El commit que corregimos tiene un apóstrofe extra, y así nos queda nuestro árbol final",
              "",
              "Habiendo dicho eso, puedo comparar los niveles basándome ahora en la estructura y las diferencias relativas de apóstrofes. Mientras que tu rama `main` tenga la misma estructura y diferencias relativas de apóstrofes, te voy a dar el puntaje completo."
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
              "## Haciendo malabares con los commits",
              "",
              "Esta es otra situación algo común. Tienes algunos cambios (`newImage`) y otro conjunto de cambios (`caption`) que están relacionados, entonces están apilados en tu repositorio uno encima del otro (es decir, uno después del otro).",
              "",
              "El tema es que a veces tienes que hacer una pequeña modificación a un commit previo. En este caso, la gente de diseño requiere que cambiemos ligeramente las dimensiones de `newImage`, ¡incluso aunque ese commit ya se encuentre atrás en nuestra historia!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Superaremos esta dificultad haciendo lo siguiente:",
              "",
              "* Vamos a reordenar los commits para que el que queremos cambiar quede arriba de los demás con `git rebase -i`",
              "* Vamos a hacer `git commit --amend` para aplicar la ligera modificación",
              "* Después vamos a reordenar los commits a como estaban con `git rebase -i`",
              "* Finalmente, vamos a mover main a esta parte actualizada de nuestro árbol de commits para terminar el nivel (usando el método que prefieras)",
              "",
              "Hay varias maneras de lograr este objetivo en general (ya te veo haciéndole ojitos al cherry-pick), y veremos algunos más después, pero por ahora concentrémonos en esta técnica.",
              "",
              "Por último, presta atención al estado final -- como movemos los commits dos veces, ambos quedan con un apóstrofe. El commit que corregimos tiene un apóstrofe extra, y así nos queda nuestro árbol final",
              "",
              "Habiendo dicho eso, puedo comparar los niveles basándome ahora en la estructura y las diferencias relativas de apóstrofes. Mientras que tu rama `main` tenga la misma estructura y diferencias relativas de apóstrofes, te voy a dar el puntaje completo."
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
              "## Malabareando con las confirmaciones",
              "",
              "Esta es otra situación que sucede comúnmente. Tienes algunos cambios (`newImage`) y otro conjunto de cambios (`caption`) que están relacionados, entonces están apilados en tu repositorio uno encima del otro (es decir, uno después del otro).",
              "",
              "El tema es que a veces tienes que hacer una pequeña modificación a un commit previo. En este caso, la gente de diseño requiere que cambiemos ligeramente las dimensiones de `newImage`, ¡incluso aunque ese commit ya se encuentre atrás en nuestra historia!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Superaremos esta dificultad haciendo lo siguiente:",
              "",
              "* Vamos a reordenar las confirmaciones para que la que queremos cambiar quede arriba de las demás con `git rebase -i`",
              "* Vamos a hacer `git commit --amend` para aplicar la ligera modificación",
              "* Después vamos a reordenar las confirmaciones a como estaban con `git rebase -i`",
              "* Finalmente, vamos a mover main a esta parte actualizada de nuestro árbol de confirmaciones para terminar el nivel (usando el método que prefieras)",
              "",
              "Hay varias maneras de lograr este objetivo en general (ya te veo haciéndole ojitos al cherry-pick), y veremos algunos más después, pero por ahora concentrémonos en esta técnica.",
              "",
              "Por último, presta atención al estado final -- como movemos las confirmaciones dos veces, ambas quedan con un apóstrofe. El commit que corregimos tiene un apóstrofe extra, y así nos queda nuestro árbol final",
              "",
              "Habiendo dicho eso, puedo comparar los niveles basándome ahora en la estructura y las diferencias relativas de apóstrofes. Mientras que tu rama `main` tenga la misma estructura y diferencias relativas de apóstrofes te voy a dar el puntaje completo."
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
              "## Malabarismo com commits",
              "",
              "Aqui está outra situação que acontece com bastante frequência. Você fez algumas mudanças (`newImage`), além de um outro conjunto de mudanças (`caption`) que são relacionadas, de forma que elas estão empilhadas uma após a outra no seu repositório.",
              "",
              "O complicado é que algumas vezes você precisa fazer uma pequena modificação em um commit mais antigo. Neste caso, o pessoal do design quer que modifiquemos um pouco as dimensões da imagem introduzida em `newImage`, apesar de esse commit estar mais para trás no nosso histórico!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Superaremos essa dificuldade fazendo o seguinte:",
              "",
              "* Reordenaremos os commits de forma que aquele que desejamos esteja no topo, com `git rebase -i`",
              "* Usaremos o comando `git commit --amend` para fazer uma pequena modificação",
              "* Vamos, então, reordenar os commits na mesma ordem que estavam anteriormente com `git rebase -i`",
              "* Finalmente, moveremos o main para essa parte atualizada da árvore para finalizar o nível (usando o método de sua escolha)",
              "",
              "Há muitas formas de alcançar o objetivo final (eu vejo o cherry-pick passando pela sua mente), e veremos mais delas depois, mas por enquanto foquemos nesta técnica.",
              "",
              "Por último, preste atenção no estado do \"objetivo\" aqui -- como nós movemos os commits duas vezes, ambos ficam com um apóstrofo. Um apóstrofo adicional é colocado no commit que sofreu o \"amend\", o que nos dá a forma final da árvore ",
              "",
              "Tendo dito isto, posso avaliar a resposta baseado na estrutura e nas diferenças relativas de número de apóstrofos. Desde que a branch `main` da sua árvore tenha a mesma estrutura, e o número de apóstrofos seja igual a menos de uma constante, darei a você todos os pontos para esta tarefa."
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
              "## Malabarismo com commits",
              "",
              "Eis outra situação bastante comum. Tens algumas alterações (`newImage`) e outro conjunto de alterações (`caption`) que estão relacionadas, por isso estão empilhadas umas em cima das outras no teu repositório (ou seja, umas a seguir às outras).",
              "",
              "O problema é que, às vezes, precisas de fazer uma pequena alteração a um commit anterior. Neste caso, a equipa de design quer que mudemos ligeiramente as dimensões de `newImage`, apesar de esse commit estar lá muito para trás no nosso histórico!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Vamos ultrapassar esta dificuldade da seguinte forma:",
              "",
              "* Reordenamos os commits com `git rebase -i`, para que aquele que queremos alterar fique no topo",
              "* Fazemos `git commit --amend` para aplicar a pequena alteração",
              "* Depois voltamos a pôr os commits pela ordem original com `git rebase -i`",
              "* Por fim, movemos o main para esta parte atualizada da árvore para terminar o nível (com o método que preferires)",
              "",
              "Há muitas formas de chegar a este objetivo (já estou a ver-te a piscar o olho ao cherry-pick), e vamos ver mais algumas à frente, mas, por agora, vamos concentrar-nos nesta técnica.",
              "Por último, repara no estado pretendido -- como movemos os commits duas vezes, ambos ganham um apóstrofo. O commit que alterámos com amend ganha ainda mais um apóstrofo, e é isso que dá a forma final da árvore ",
              "",
              "Dito isto, agora consigo comparar os níveis com base na estrutura e nas diferenças relativas de apóstrofos. Desde que o branch `main` da tua árvore tenha a mesma estrutura e as mesmas diferenças relativas de apóstrofos, dou-te a pontuação máxima."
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
              "## Argallando cos commits",
              "",
              "Aquí está outra situación que acontece con bastante frecuencia. Estás facendo algúns cambios (`newImage`), separado do resto de cambios (`caption`) que están relacionados, deste xeito están apilados un enriba do outro no teu repositorio.",
              "",
              "O complicado é que ás veces, poida que precises facer unha pequena nota nun commit máis antigo. Neste caso, a persoa de deseño quere mudar un pouco as dimensións da imaxe introducida en `newImage`, a pesar de que ese commit está máis abaixo no noso histórico!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Superamos este problema facendo o seguinte:",
              "",
              "* Reordenaremos os commits seleccionando aqueles que desexamos que estén no cambio, con `git rebase -i`",
              "* Empregaremos o comando `git commit --amend` para facer unha pequena modificación",
              "* Imos, entón, reordear os commits na mesma orde na que estaban anteriormente con `git rebase -i`",
              "* Finalmente, moveremos o main para esa parte atualizada da árbore e así finalizar o nivel (usando o método que máis che pete)",
              "",
              "Hai moitas formas de obter o obxectivo final (eu vexo o cherry-pick pasando pola túa cachola), e verémolo máis adiante, pero agora ímonos centrar nesta técnica.",
              "",
              "Por último, preste atención no estado do \"objectivo\" aquí -- como movemos os commits dúas veces, ambos teñen o apóstrofo sumado. O apóstrofo engádese polo commit que nos correximos (amend), o cal danos a forma final da árbore.",
              "",
              "Contado todo esto, a resposta valídase baseándose na estructura e nos diferentes apóstrofes. Cando a rama `main` teña a mesma estructura, e o número de apóstrofos sexa igual, obterás todos os puntos da tarefa."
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
              "## Jonglieren mit Commits",
              "",
              "Eine weitere häufig vorkommende Situation: Du hast einige Änderungen in `newImage` und weitere Änderungen in `caption`. Die Änderungen hängen voneinander ab, das heißt in diesem Fall `caption` ist ein Nachfolger von `newImage`.",
              "",
              "Nun kann es vorkommen, dass du einen früheren Commit verändern willst. In unserem Fall will die Design-Abteilung, dass die Abmessungen in `newImage` leicht verändert werden, obwohl das mitten in unserer History liegt!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Um das zu schaffen gehen wir wie folgt vor:",
              "",
              "* Wir sortieren die Commits mit `git rebase -i` so um, dass der Commit, den wir ändern wollen, ganz oben liegt.",
              "* Wir verändern den Commit mit `git commit --amend`.",
              "* Dann sortieren wir die Commits mit einem erneuten `git rebase -i` wieder in die alte Reihenfolge.",
              "* Schließlich aktualisieren wir den `main` auf das Ende unseres fertigen Baums, um diesen Level abzuschließen.",
              "",
              "Es gibt sehr viele Wege um das Endziel dieses Levels zu erreichen (ich sehe, du schielst auf `cherry-pick`) und wir werden uns später noch andere ansehen. Aber für's erste lass uns diese Methode ausprobieren.",
              "",
              "Beachte den geschilderten Zielzustand. Da wir die Commits zweimal umsortieren, bekommen sie jedes Mal ein Apostroph hinzugefügt (weil sie jedes Mal kopiert werden). Ein weiteres Apostroph entsteht durch den `git commit --amend`.",
              "",
              "Zu guter Letzt noch eine Bemerkung: Ich kann Level nur auf Struktur und Apostroph-Differenz prüfen. So lange wie dein `main` am Ende dieselbe Struktur und Apostroph-Differenz aufweist wie der Ziel-`main`, ist der Level bestanden."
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
              "## コミットをやりくりする",
              "",
              "開発中に頻繁に起こるケースをもう1つ考えます。ある変更（`newImage`）とまた別の変更（`caption`）があって、それらに依存関係があるとします。この一連の変更が一列に積み重なっているとします。",
              "",
              "ここでトリッキーなのは、以前のコミットに対して微修正をかけなければならないケースがあるということです。今回の教材でも、過去のコミットであるにも関わらず`newImage`ブランチに僅かな修正を加えるような設計の修正が入ったとしましょう。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "この困難な状況を、以下の手順で克服することを考えます：",
              "",
              "* `git rebase -i`を使って順番を変更する。これで、変更をかけたいコミットを一番先頭に持ってくる。",
              "* `git commit --amend`コマンドで僅かな変更を行う",
              "* `git rebase -i`コマンドを再度使って、先頭に持ってきていたコミットを元に戻す",
              "* 最後に、レベルクリアのためにmainブランチを先頭に持ってくる",
              "",
              "クリアのための方法はいくつもありますが（cherry-pickを使うこともできます）、別の回答はまた後程の章で見ることにして、今回は上記の方法でやってみることにしましょう。",
              "",
              "最後に、ゴール時点での状態に気を付けてください。今回2回ほどコミットを動かしますから、コミットへのポインタにはアポストロフィ（'）が追加されます。commit --amendコマンドの実行でできたコミットには更にもう1つのアポストロフィが追加されます。 "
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
              "## 提交的技巧 #1",
              "",
              "接下来这种情况也是很常见的：你之前在 `newImage` 分支上进行了一次提交，然后又基于它创建了 `caption` 分支，然后又提交了一次。",
              "",
              "此时你想对某个以前的提交记录进行一些小小的调整。比如设计师想修改一下 `newImage` 中图片的分辨率，尽管那个提交记录并不是最新的了。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "我们可以通过下面的方法来克服困难：",
              "",
              "* 先用 `git rebase -i` 将提交重新排序，然后把我们想要修改的提交记录挪到最前",
              "* 然后用 `git commit --amend` 来进行一些小修改",
              "* 接着再用 `git rebase -i` 来将他们调回原来的顺序",
              "* 最后我们把 main 移到修改的最前端（用你自己喜欢的方法），就大功告成啦！",
              "",
              "当然完成这个任务的方法不止上面提到的一种（我知道你在看 cherry-pick 啦），之后我们会多点关注这些技巧啦，但现在暂时只专注上面这种方法。",
              "最后有必要说明一下目标状态中的那几个`'` —— 我们把这个提交移动了两次，每移动一次会产生一个 `'`；而 C2 上多出来的那个是我们在使用了 amend 参数提交时产生的，所以最终结果就是这样了。",
              "",
              "也就是说，我在对比结果的时候只会对比提交树的结构，对于 `'` 的数量上的不同，并不纳入对比范围内。只要你的 `main` 分支结构与目标结构相同，我就算你通过。"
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
              "## commit 的戲法",
              "",
              "下面這種情況也是經常出現的。例如你之前已經在 `newImage` branch 上做了一些 commit，然後又開了一個 branch 叫做 `caption` ，並且在上面做了一些相關的 commit ，因此它們看起來是一個接著一個的。",
              "",
              "有點棘手的就是有時候你又想在之前的 commit 裡面做一些修改。在這個例子裡面，我們要去稍微修改一下 `newImage` 所指向的 commit，儘管已經是之前的 commit 了 。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "為了克服這個困難，我們可以按照下面的方法來做：",
              "",
              "* 先用 `git rebase -i` 將 commit 重新排序，然後把我們想要修改的 commit 移到最前面",
              "* 然後用 `git commit --amend` 來進行一些修改",
              "* 接著再用 `git rebase -i` 來將他們按照最開始的順序重新排好",
              "* 最後我們把 main 移到這個修改的最前端（用你自己喜歡的方法），就大功告成啦！",
              "",
              "當然還有許多方法可以完成這個任務（我知道你在想 cherry-pick 啦），之後我們會多點關注這些技巧啦，但現在暫時只注意上面這種方法。",
              "",
              "啊！最後還要提醒你一下最後所產生的 commit tree，因為我們把 commit 移動了兩次，所以會分別產生一個 apostrophe(單引號） commit。還有一個 apostrophe commit 是因為我們修改 commit 而加進來的。"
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
              "## 커밋들 갖고 놀기",
              "",
              "이번에도 꽤 자주 발생하는 상황입니다. `newImage`와 `caption` 브랜치에 각각의 변경내역이 있고 서로 약간 관련이 있어서, 저장소에 차례로 쌓여있는 상황입니다.",
              "",
              "때로는 이전 커밋의 내용을 살짝 바꿔야하는 골치아픈 상황에 빠지게 됩니다. 이번에는 디자인 쪽에서 우리의 작업이력(history)에서는 이미 한참 전의 커밋 내용에 있는 `newImage`의 크기를 살짝 바꿔 달라는 요청이 들어왔습니다."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "이 문제를 다음과 같이 풀어봅시다:",
              "",
              "* `git rebase -i` 명령으로 우리가 바꿀 커밋을 가장 최근 순서로 바꾸어 놓습니다",
              "* `git commit --amend` 명령으로 커밋 내용을 정정합니다",
              "* 다시 `git rebase -i` 명령으로 이 전의 커밋 순서대로 되돌려 놓습니다",
              "* 마지막으로, main을 지금 트리가 변경된 부분으로 이동합니다. (편하신 방법으로 하세요)",
              "",
              "이 목표를 달성하기 위해서는 많은 방법이 있는데요(체리픽을 고민중이시죠?), 체리픽은 나중에 더 살펴보기로 하고, 우선은 위의 방법으로 해결해보세요.",
              "",
              "최종적으로, 목표 결과를 눈여겨 보세요 -- 우리가 커밋을 두 번 옮겼기 때문에, 두 커밋 모두 따옴표 표시가 붙어있습니다. 정정한(amend) 커밋은 따옴표가 추가로 하나 더 붙어있습니다."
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
              "## Jonglarea cu commit-uri",
              "",
              "Iată o altă situație care apare destul de frecvent. Ai unele modificări (`newImage`) și un alt set de modificări (`caption`) care sunt legate între ele, astfel încât sunt stivuite una peste alta în repozitoriul tău (adică una după alta).",
              "",
              "Partea complicată este că uneori trebuie să faci o mică modificare la un commit mai vechi. În acest caz, echipa de design vrea să schimbăm puțin dimensiunile lui `newImage`, chiar dacă acel commit este deja în istoria noastră!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Vom depăși această dificultate făcând următoarele:",
              "",
              "* Vom reordona commit-urile astfel încât cel pe care vrem să-l modificăm să fie cel mai recent cu `git rebase -i`",
              "* Vom folosi `git commit --amend` pentru a face mica modificare",
              "* Apoi vom reordona commit-urile înapoi cum erau anterior cu `git rebase -i`",
              "* În final, vom muta `main` în această parte actualizată a arborelui pentru a termina nivelul (folosind metoda pe care o preferi)",
              "",
              "Există multe moduri de a atinge acest obiectiv general (știu că te gândești la cherry-pick), și vom vedea mai multe dintre ele mai târziu, dar pentru moment să ne concentrăm pe această tehnică.",
              "În cele din urmă, fii atent la starea finală aici -- deoarece mutăm commit-urile de două ori, ambele primesc o apostrofă în plus. Încă o apostrofă este adăugată pentru commit-ul pe care îl modificăm, ceea ce ne dă forma finală a arborelui ",
              "",
              "Asta fiind spus, pot compara nivelurile acum pe baza structurii și diferențelor relative de apostrofă. Atâta timp cât ramura `main` a arborelui tău are aceeași structură și diferențe relative de apostrofă, îți voi da puncte maxime."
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
              "## Жонглиране с комити",
              "",
              "Ето още една ситуация, която се случва доста често. Имате някои промени (`newImage`) и друг набор от промени (`caption`), които са свързани, така че са подредени една върху друга във вашето хранилище (т.е. една след друга).",
              "",
              "",
              "",
              "Сложното е, че понякога трябва да направите малка промяна в по-ранен комит. В този случай, дизайнерите искат да променим малко размерите на `newImage`, въпреки че този комит е доста назад в историята ни!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ще преодолеем тази трудност, като направим следното:",
              "",
              "* Ще пренаредим комитите, така че този, който искаме да променим, да е най-отгоре с `git rebase -i`",
              "",
              "* Ще използваме `git commit --amend`, за да направим леката корекция",
              "* След това ще пренаредим комитите обратно, както бяха преди, с `git rebase -i`",
              "* Накрая ще преместим main към тази актуализирана част на дървото, за да завършим нивото (чрез метод по ваш избор)",
              "",
              "Има много начини за постигане на тази цел (виждам, че заглеждате cherry-pick) и ще видим повече от тях по-късно, но засега нека се съсредоточим върху тази техника.",
              "Накрая, обърнете внимание на целевото състояние тук -- тъй като местим комитите два пъти, и двата получават по един апостроф. Още един апостроф се добавя за комита, който променяме (amend), което ни дава окончателната форма на дървото.",
              "",
              "Казвайки това, вече мога да сравнявам нивата въз основа на структурата и относителните разлики в апострофите. Докато клонът `main` на вашето дърво има същата структура и относителни разлики в апострофите, ще зачета пълния резултат."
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
              "## Жонглируем коммитами",
              "",
              "Вот ещё одна ситуация, которая часто случается. Есть некоторые изменения (`newImage`) и другие изменения (`caption`), которые связаны так, что находятся друг поверх друга в репозитории.",
              "",
              "Штука в том, что иногда нужно внести небольшие изменения в более ранний коммит. В таком случае надо немного поменять `newImage`, несмотря на то, что коммит уже в прошлом!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Преодолеть эти трудности можно следующим образом:",
              "",
              "* Переставить коммит так, чтобы нужный находился наверху при помощи `git rebase -i`",
              "* Внести изменения при помощи `git commit --amend`",
              "* Переставить всё обратно при помощи `git rebase -i`",
              "* И наконец, переместить main на изменённую часть дерева, чтобы закончить уровень.",
              "",
              "Это задание можно выполнить несколькими способами (и, гляжу, ты посматриваешь на cherry-picking), но сейчас сосредоточься на вышеописанном методе.",
              "",
              "Обрати внимание на итоговое состояние в этом уровне – так как мы дважды перемещаем коммиты, оба они получат по апострофу. Ещё один апостроф добавляется, когда мы делаем `git commit --amend`.",
              "",
              "Важно, чтобы совпадало не только дерево коммитов, но и количество апострофов."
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
              "## Жонглюємо комітами",
              "",
              "Ось інша ситуація, що доволі часто трапляється. В Вас є якісь зміни (`newImage`) та ще якийсь набір комітів (`caption`), які зв’язані між собою, тому вони знаходяться один над одним в Вашому репозиторії (або один за одним).",
              "",
              "Штука в тому що іноді потрібно зробити невелику модифікацію до попереднього коміту. В цьому випадку, дизайнери хочуть щоб ми трохи змінили розміри `newImage`, не зважаючи на те, що цей коміт знаходиться досить глибоко в історії!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ми поборимо цю складність наступним чином:",
              "",
              "* Ми відсортуємо коміти таким чином, щоб той, який ми хочемо змінити, був останнім за допомогою `git rebase -i`",
              "* Ми виконаємо `git commit --amend` щоб внести невелику правку до останнього коміту",
              "* Тоді ми відсортуємо коміти в попередньому порядку, за допомогою `git rebase -i`",
              "* І на останок, ми пересунемо main на змінену частину дерева щоб закінчити цей рівень(Ви можете вибрати метод)",
              "",
              "Насправді є кілька способів як виконати поставлену задачу (Я бачу, Ви поглядаєте на cherry-pick), і ми розберемося з ними всіма трохи пізніше, але зараз скористаймося саме цим методом.",
              "Зверніть увагу на фінальний стан в цьому рівні -- позаяк ми перемістили коміти двічі, кожен з них отримає по апострофу. Ще один апостроф додасться коли ми виконаємо commit --amend.",
              "",
              "Враховуючи сказане вище, я буду порівнювати дерево як за назвою коміта, так і за кількістю апострофів. Щойно дерево цілей та main співпадуть, Ви пройдеш цей рівень."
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
              "## Tung hứng Commit",
              "",
              "Có một tình huống xảy ra khá thường xuyên. Bạn có vài thay đổi trên (`newImage`) và một vài thay đổi khác trên (`caption`) và chúng lại liên quan đến nhau, nên chúng nằm chồng lên nhau trong kho của bạn (một lại nối một).",
              "",
              "Tréo ngoe là bạn lại phải điều chỉnh một chút ở commit trước. Giả sử như tay thiết kế muốn ta đổi chiều của `newImage` một chút, mặc dù commit ấy đã xưa lắm rồi!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Để khắc phục khó khăn này ta có thể làm như sau:",
              "",
              "* Ta sẽ dùng `git rebase -i` sắp xếp lại commit để cái ta cần sửa sẽ nằm trên cùng",
              "* Ta sẽ dùng `git commit --amend` tạo ra một điều chỉnh nhỏ",
              "* Sau đó ta sẽ lại sắp xếp lại commit như trước bằng cách dùng `git rebase -i`",
              "* Cuối cùng, ta sẽ chuyển `main` tới phần đã cập nhật để hoàn thành cấp độ (dùng cách nào tùy bạn)",
              "",
              "Có nhiều cách để hoàn thành mục tiêu (Tôi thấy bạn hấp háy sang cherry-pick rồi đấy), rồi ta sẽ thấy chúng nhiều hơn, nhưng giờ hãy cứ tập trung vào kỹ thuật này đã.",
              "Sau cùng thì, hãy để ý các dấu nháy đơn (') -- Vì ta đã chuyển commit 2 lần, nên chúng có thêm một dấu nháy đơn và một dấu nữa cho commit mà ta đã sửa đổi, thế là ta có trạng thái cuối cùng của cây lịch sử ",
              "",
              "Nói cách khác, khi tôi so sánh kết quả, tôi chỉ so sánh cấu trúc của cây lịch sử. Sự khác biệt về số lượng `'`  không được bao gồm trong so sánh. Miễn là cấu trúc nhánh `main` của bạn giống với cấu trúc đích, tôi sẽ vẫn để bạn qua bài."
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
              "## Žongliranje s Commiti",
              "",
              "Tu je še ena situacija, ki se dogaja kar pogosto. Imaš nekaj sprememb (`newImage`) in še nekaj drugih sprememb (`caption`), ki so povezane in zložene druga na drugo v tvojem repozitoriju.",
              "",
              "Včasih se zgodi, da bi rad naredil manjšo spremembo na zgodnejšem commitu. V tem primeru si naš dizajner želi, da spremenimo dimenzije slike `newImage`, čeprav je commit daleč nazaj v naši zgodovini!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ta izziv bomo rešili takole:",
              "",
              "* Preuredili bomo commite tako, da bo tisti, ki ga želimo spremeniti, na vrhu z `git rebase -i`",
              "* Izvedli bomo `git commit --amend`, da naredimo naš popravek",
              "* Nato bomo preuredili commite nazaj v začetno stanje z `git rebase -i`",
              "* Za konec bomo premaknili main na ta posodobljen del drevesa, da zaključimo stopnjo (z metodo po tvoji izbiri)",
              "",
              "Obstaja več načinov, da dosežemo ta cilj (vidim te kako gledaš cherry-pick) s katerimi se bomo ukvarjali kasneje, ampak za zdaj se osredotočimo na to tehniko.",
              "In nenazadnje, bodi pozoren na ciljno stanje -- ker premaknemo commit dvakrat, oba dobita pripet opuščaj zgoraj. Še eden je dodan za ammendan commit, torej skupno tri.",
              "",
              "Sedaj lahko primerjam stopnje po strukturi in relativni spremembi opuščajev. Dokler ima `main` branch na tvojem drevesu enako strukturo in število opuščajev, dobiš vse točke."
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
              "## Żonglowanie commitami",
              "",
              "Oto inna sytuacja, która zdarza się dość często. Masz pewne zmiany (`newImage`) i inny zestaw zmian (`caption`), które są powiązane, więc są one ułożone jedne na drugim w twoim repozytorium (tzw. jeden po drugim).",
              "",
              "Problem polega na tym, że czasami trzeba dokonać małej modyfikacji wcześniejszego commitu. W tym przypadku projektant chce, abyśmy zmienili nieco wymiary `newImage`, mimo że ten commit jest daleko w tyle w naszej historii!!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Przezwyciężymy tę trudność, wykonując następujące czynności:",
              "",
              "* Zmienimy kolejność commitów tak, aby ten, który chcemy zmienić, był na górze, używając `git rebase -i`.",
              "* Wykonamy `git commit --amend`, aby dokonać niewielkiej modyfikacji",
              "* Następnie zmienimy kolejność commitów z powrotem na taką, jaka była poprzednio za pomocą `git rebase -i`.",
              "* Na koniec przeniesiemy się do tej zaktualizowanej części drzewa, aby ukończyć ten poziom (w wybrany przez ciebie sposób)",
              "",
              "Istnieje wiele sposobów na osiągnięcie tego ogólnego celu (widzę, że masz na oku cherry-pick), i później zobaczymy ich więcej, ale na razie skupmy się na tej technice.",
              "Na koniec zwróć uwagę na stan celu - ponieważ przenosimy commity dwukrotnie, oba otrzymują apostrof. Dodajemy jeszcze jeden apostrof dla commitu, który zmieniamy, co daje nam ostateczną postać drzewa.",
              "",
              "Uwzględniając to, mogę teraz porównać poziomy w oparciu o strukturę i względne różnice apostrofów. Tak długo, jak gałąź `main` twojego drzewa ma taką samą strukturę, rozwiązanie zostanie uznane."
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
              "## Giocoliere di commit",
              "",
              "Ecco una situazione che capita spesso. Hai dei cambiamenti (`newImage`) e un altro insieme di modifiche (`caption`) che sono collegate tra loro, quindi sono posizionate una dopo l'altra nel repository.",
              "",
              "La cosa complicata è che a volte hai bisogno di fare una piccola modifica a un commit precedente. In questo caso, dobbiamo apporre una modifica a `newImage`, anche se questo commit non risulta essere l'ultimo!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Supereremo queste difficoltà facendo i seguenti passaggi:",
              "",
              "* Riordineremo i commit in modo che quello che vogliamo modificare risulti l'ultimo con `git rebase -i`",
              "* Faremo `git commit --amend` per apporre la modifica",
              "* Riordineremo i commit nello stesso ordine in cui erano, sempre con `git rebase -i`",
              "* Alla fine, sposteremo main in questo ramo aggiornato dell'albero per finire il livello (utilizzate il metodo che volete)",
              "",
              "Ci sono vari modi per raggiungere l'obiettivo finale (vedo che strizzi l'occhio verso cherry-pick), e ne vedremo altri più tardi, ma per ora concentriamoci su questa tecnica.",
              "In fine, presta attenzione all'obiettivo -- visto che spostiamo i commit due volte, a entrambi viene messo un apostrofo. Un ulteriore apostrofo è aggiunto per il commit --amend, che completa in fine l'albero.",
              "",
              "Detto questo, posso confrontare i livelli in base alla struttura e i relativi apostrofi. Finchè il tuo ramo `main` avrà la stessa struttura con i giusti apostrofi, ti darò pieni voti."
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
              "## Commit களை மடலாடுவது",
              "",
              "இது மிகவும் பொதுவாக நடந்துகொள்கிற ஒரு நிலை. உங்கள் செருக்குகள் (`newImage`) மற்றும் மற்றொரு செருக்கு தொகுதி (`caption`) தொடர்புடையவை, ஆகையால் அவை உங்கள் ரெப்போஸிடரியில் ஒரே காலாண்டில் (அதாவது ஒன்றுக்குப் பிறகு ஒன்று) இருப்பதால் மேலே சீராக stacked ஆக இருக்கின்றன.",
              "",
              "கஷ்டமான விஷயம் என்னவென்றால், சில சமயங்களில் நீங்கள் ஒரு பத்தினை சின்ன மாற்றம் செய்ய வேண்டியுள்ளது. இந்த நிலைமையில், வடிவமைப்பு அணியால் `newImage` இன் பரிமாணங்களை சிறிது மாற்ற வேண்டும் என்று கூறப்பட்டுள்ளது, ஆனால் அந்த commit எங்கள் வரலாற்றில் முன்பே இருக்கிறது!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "இந்த சிரமத்தை நாம் பின்வரும் முறையில் களமிறக்குவோம்:",
              "",
              "* நாம் commit களை மறுசீரமைத்து மாற்ற வேண்டிய commit உடன் மேலே கொண்டு வருவோம் `git rebase -i`",
              "* நாம் அந்த சிறிய மாற்றத்தைச் செய்ய `git commit --amend` பயன்படுத்துவோம்",
              "* பின்னர் நாம் commit களை முதலில் இருந்தபடி மறுசீரமைக்க `git rebase -i` பயன்படுத்துவோம்",
              "* இறுதியாக, நாம் `main` ஐ இந்த புதுப்பிக்கப்பட்ட பாகத்திற்கு நகர்த்துவோம் (உங்கள் தேர்ந்த முறையைப் பயன்படுத்தி)",
              "",
              "இந்த நிலைமையை அடைவதற்கான பல வழிகள் உள்ளன (நான் உங்களை cherry-pick ஐ பார்க்கின்றேன்), மேலும் நாம் அவற்றை பின் பார்க்கப்போகிறோம், ஆனால் தற்போது நாம் இந்த நுணுக்கத்தில் கவனம் செலுத்துவோம்.",
              "இறுதியாக, இதன் நோக்கம் இந்த நிலையில் கவனிக்கப்பட வேண்டும் -- நாம் commit களை இரண்டு முறை நகர்த்துவதை காரணமாக அவை இரண்டு ஆகவே ஒரு அப்போஸ்ட்ராபி சேர்க்கப்படுகின்றன. நாம் மாற்றிய commit க்கு மேலும் ஒரு அப்போஸ்ட்ராபி சேர்க்கப்படுகிறது, இதனால் முடிவில் மரப்போக்கின் இறுதி வடிவத்தை பெறுகிறோம்.",
              "",
              "இதனுடன், நான் இப்போது நிலைகளைக் ஒப்பிட முடியும் கட்டமைப்பு மற்றும் சாத்தியமான அப்போஸ்ட்ராபி வேறுபாடுகளின் அடிப்படையில். உங்கள் மரத்தில் `main` கிளை ஒரே கட்டமைப்பையும் மற்றும் சம்பந்தப்பட்ட அப்போஸ்ட்ராபி வேறுபாடுகளையும் கொண்டிருப்பதாக இருந்தால், நான் முழு கிரெடிட் அளிக்கிறேன்."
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
              "## Commits తో విద్యలు",
              "",
              "ఇప్పుడు మనకు ఒక కొత్త tool ఉంది: `git rebase -i`. ఇది interactive rebase."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Interactive rebase మీరు commits ను పునర్వ్యవస్థీకరించడానికి, తొలగించడానికి, లేదా సవరించడానికి అనుమతిస్తుంది."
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
              "## Commit Hokkabazlığı",
              "",
              "Şimdiki senaryomuz aslında sık karşılaşılan başka bir durumdur. İlgili olan iki değişiklik kümeniz (`newImage` ve `caption`) vardır, bu nedenle bu iki küme reponuzda  üst üste yığılıdır (veya diğer adıyla birbiri ardına gelmişlerdir).",
              "",
              "Zor olan şey, bazen önceki bir commit üzerinde küçük bir değişiklik yapmanız gerektiğidir. Bu durumda, tasarım ekibi `newImage` 'in boyutlarını biraz değiştirmemizi istiyor, ancak bu commit geçmişimizde çok eski bir tarihte yer alıyor!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu zorluğun üstesinden şu şekilde gelebiliriz:",
              "",
              "* `git rebase -i` komutu ile değiştirmek istediğimiz commit'i en üste getireceğiz.",
              "* Küçük değişikliği yapmak için `git commit --amend` komutunu kullanacağız.",
              "* Ardından, `git rebase -i` komutu ile commit'leri önceki sıralarına geri döndüreceğiz.",
              "* Son olarak, main branch'ini ağacın bu güncellenmiş kısmına taşıyarak seviyeyi bitireceğiz (tabi sizin seçtiğiniz yöntemle).",
              "",
              "Bunu başarmak için birçok yol vardır (cherry-pick komutuna göz diktiğinizi görüyorum) ve ileride daha fazlasını göreceğiz, ancak şimdilik bu tekniğe odaklanalım.",
              "Son olarak, buradaki hedef duruma dikkat edin - commit'leri iki kez taşıdığımızdan, her ikisi de bir kesme işareti alıyor. Değiştirdiğimiz commit için bir kesme işareti daha eklenir, bu da bize ağacın son halini verir. ",
              "",
              "Şunu da belirtmek isteriz ki, artık seviyeleri yapıya ve göreli kesme işareti farklılıklarına göre karşılaştırabiliyoruz. Ağacınızın `main` branch'i aynı yapıya ve aynı göreli kesme işareti farklılıklarına sahip olduğu sürece tam puan alacaksınız."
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
              "## Commitok átrendezése",
              "",
              "Íme egy másik, elég gyakran előforduló helyzet. Van néhány módosításod (`newImage`) és egy másik módosításkészleted (`caption`), amelyek összefüggenek, ezért a repository-ban egymásra halmozva vannak (vagyis egyik a másik után).",
              "",
              "A trükkös dolog az, hogy néha kis módosítást kell végrehajtani egy korábbi commiton. Ebben az esetben a tervező azt szeretné, hogy kissé megváltoztassuk a `newImage` méreteit, annak ellenére, hogy az a commit nagyon régen van a történelemben!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ezt a nehézséget a következőképpen fogjuk leküzdeni:",
              "",
              "* A `git rebase -i` segítségével átrendezzük a commitokat, hogy amelyiket módosítani szeretnénk, az kerüljön felülre",
              "* A `git commit --amend` segítségével elvégezzük a kis módosítást",
              "* Majd a `git rebase -i` segítségével visszarendezzük a commitokat az előző sorrendbe",
              "* Végül a main-t áthelyezzük a fa ezen frissített részére a szint befejezéséhez (a saját választásod módszerével)",
              "",
              "Sok módja van ennek az összesített célnak (látom, hogy a cherry-picket nézegetted), és később többet is megvizsgálunk, de egyelőre fókuszáljunk erre a technikára.",
              "Végül figyelj a célállapotra itt -- mivel a commitokat kétszer mozgatjuk, mindkettőhöz hozzáadódik egy aposztróf. Az általunk módosított commithoz egy további aposztróf adódik, ami megadja a fa végleges formáját.",
              "",
              "Azzal együtt, most már tudom összehasonlítani a szinteket szerkezet és relatív aposztróf-különbségek alapján. Amíg a fád `main` ága azonos szerkezettel és relatív aposztróf-különbségekkel rendelkezik, teljes pontot adok."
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
              "## Commit-lərin Hoqqabazlığı",
              "",
              "Budur, kifayət qədər tez-tez baş verən başqa bir vəziyyət. Bir-biri ilə əlaqəli olan bəzi dəyişikliklərin (`newImage`) və başqa bir dəyişiklik dəstinin (`caption`) var, ona görə də onlar repozitoriyanda üst-üstə yığılıb (yəni bir-birinin ardınca gəlir).",
              "",
              "Çətin məqam odur ki, bəzən daha əvvəlki bir commit-də kiçik bir dəyişiklik etməyə ehtiyacın olur. Bu halda, dizayn komandası bizdən `newImage`-in ölçülərini bir az dəyişməyimizi istəyir, hətta həmin commit tarixçəmizdə çox geridə olsa belə!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu çətinliyi aşağıdakıları edərək aradan qaldıracağıq:",
              "",
              "* `git rebase -i` ilə commit-ləri elə yenidən sıralayacağıq ki, dəyişmək istədiyimiz commit üstdə olsun",
              "* Kiçik dəyişikliyi etmək üçün `git commit --amend` işlədəcəyik",
              "* Sonra `git rebase -i` ilə commit-ləri əvvəlki sırasına qaytaracağıq",
              "* Nəhayət, bölümü bitirmək üçün main-i ağacın bu yenilənmiş hissəsinə köçürəcəyik (özün seçdiyin üsulla)",
              "",
              "Bu ümumi məqsədə çatmağın bir çox yolu var (görürəm, cherry-pick-ə göz qoyursan), və sonra onlardan bir neçəsini də görəcəyik, amma hələlik bu texnikaya fokuslanaq.",
              "Sonda, buradakı hədəf vəziyyətə diqqət et -- commit-ləri iki dəfə köçürdüyümüz üçün, hər ikisinə bir apostrof əlavə olunur. Amend etdiyimiz commit üçün isə daha bir apostrof əlavə olunur ki, bu da bizə ağacın son formasını verir ",
              "",
              "Bunu deməklə, indi bölümləri struktur və nisbi apostrof fərqlərinə əsasən müqayisə edə bilərəm. Ağacındakı `main` branch-ı eyni struktura və nisbi apostrof fərqlərinə malik olduğu müddətcə, sənə tam bal verəcəyəm."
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
              "## Commit নিয়ে জাগলিং",
              "",
              "এখানে আরেকটি পরিস্থিতি, যা বেশ সাধারণ। তোমার কিছু পরিবর্তন (`newImage`) আর আরেক সেট পরিবর্তন (`caption`) আছে যেগুলো পরস্পর সম্পর্কিত, তাই সেগুলো তোমার repository-তে একটির ওপর আরেকটি স্তূপ করা (অর্থাৎ একটির পর আরেকটি)।",
              "",
              "জটিল ব্যাপার হলো, কখনো কখনো আগের কোনো commit-এ ছোট একটি পরিবর্তন করা দরকার হয়। এই ক্ষেত্রে, ডিজাইন টিম চায় আমরা `newImage`-এর মাপ সামান্য বদলাই, যদিও সেই commit আমাদের ইতিহাসে অনেক পেছনে!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "আমরা নিচের কাজগুলো করে এই সমস্যা কাটিয়ে উঠব:",
              "",
              "* `git rebase -i` দিয়ে commit-গুলো এমনভাবে নতুন করে সাজাব যাতে যেটি বদলাতে চাই সেটি ওপরে থাকে",
              "* সামান্য পরিবর্তনটি করতে `git commit --amend` ব্যবহার করব",
              "* তারপর `git rebase -i` দিয়ে commit-গুলোকে আগের ক্রমে ফিরিয়ে আনব",
              "* সবশেষে, level শেষ করতে main-কে tree-র এই হালনাগাদ অংশে সরিয়ে নেব (তোমার পছন্দমতো পদ্ধতিতে)",
              "",
              "এই সামগ্রিক লক্ষ্যে পৌঁছানোর অনেক উপায় আছে (দেখতে পাচ্ছি তুমি cherry-pick-এর দিকে নজর দিচ্ছ), এবং পরে আমরা তার আরও কিছু দেখব, তবে আপাতত এই কৌশলটিতেই মনোযোগ দেওয়া যাক।",
              "সবশেষে, এখানকার লক্ষ্য অবস্থার দিকে খেয়াল করো -- যেহেতু আমরা commit-গুলো দুবার সরাই, দুটিতেই একটি করে apostrophe যোগ হয়। যে commit amend করি তার জন্য আরও একটি apostrophe যোগ হয়, যা আমাদের tree-র চূড়ান্ত রূপ দেয় ",
              "",
              "বলা বাহুল্য, আমি এখন কাঠামো ও আপেক্ষিক apostrophe-র পার্থক্যের ভিত্তিতে level তুলনা করতে পারি। তোমার tree-র `main` branch-এর কাঠামো ও আপেক্ষিক apostrophe-র পার্থক্য একই হলেই আমি পূর্ণ নম্বর দেব।"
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
              "## Menukar Posisi Commit (Juggling Commits)",
              "",
              "Berikut situasi lain yang juga sering terjadi. Kamu punya sekumpulan perubahan (`newImage`) dan sekumpulan perubahan lain (`caption`) yang saling berkaitan, sehingga keduanya bertumpuk berurutan di repository-mu.",
              "",
              "Bagian yang rumit adalah kadang kamu perlu melakukan sedikit modifikasi pada commit yang lebih lama. Dalam kasus ini, tim desain meminta kita mengubah sedikit ukuran `newImage`, padahal commit itu sudah tertimbun di riwayat belakang!!"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Kita akan mengatasi masalah ini dengan langkah berikut:",
              "",
              "* Kita susun ulang commit dengan `git rebase -i` agar commit yang ingin diubah berada paling atas",
              "* Kita jalankan `git commit --amend` untuk melakukan sedikit perubahan tadi",
              "* Lalu kita susun ulang lagi commit-commit tersebut kembali ke urutan semula dengan `git rebase -i`",
              "* Terakhir, kita pindahkan `main` ke bagian pohon yang sudah diperbarui ini untuk menyelesaikan level (dengan metode pilihanmu)",
              "",
              "Ada banyak cara mencapai tujuan akhir ini (aku lihat kamu melirik cherry-pick), dan kita akan bahas cara lainnya nanti, tapi untuk sekarang fokuslah pada teknik ini.",
              "Terakhir, perhatikan kondisi target di sini -- karena kita memindahkan commit dua kali, keduanya mendapat tambahan tanda petik (apostrof). Satu tanda petik lagi ditambahkan pada commit yang kita amend, sehingga menghasilkan bentuk akhir pohonnya.",
              "",
              "Selain itu, sekarang aku membandingkan level berdasarkan struktur dan perbedaan relatif jumlah tanda petik. Selama branch `main` di pohonmu memiliki struktur dan selisih tanda petik relatif yang sama, kamu tetap mendapat nilai penuh."
            ]
          }
        }
      ]
    }
  }
};
