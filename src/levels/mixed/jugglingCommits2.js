exports.level = {
  "goalTreeString": "%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C3%27%22%2C%22id%22%3A%22main%22%7D%2C%22newImage%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22newImage%22%7D%2C%22caption%22%3A%7B%22target%22%3A%22C3%22%2C%22id%22%3A%22caption%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C2%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%27%22%7D%2C%22C2%27%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%27%27%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C2%27%27%22%5D%2C%22id%22%3A%22C3%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22main%22%2C%22id%22%3A%22HEAD%22%7D%7D",
  "solutionCommand": "git switch main;git cherry-pick C2;git commit --amend;git cherry-pick C3",
  "disabledMap": {
    "git revert": true
  },
  "startTree": "{\"branches\":{\"main\":{\"target\":\"C1\",\"id\":\"main\"},\"newImage\":{\"target\":\"C2\",\"id\":\"newImage\"},\"caption\":{\"target\":\"C3\",\"id\":\"caption\"}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"},\"C2\":{\"parents\":[\"C1\"],\"id\":\"C2\"},\"C3\":{\"parents\":[\"C2\"],\"id\":\"C3\"}},\"HEAD\":{\"target\":\"caption\",\"id\":\"HEAD\"}}",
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
  "name": {
    "ko": "커밋 갖고 놀기 #2",
    "en_US": "Juggling Commits #2",
    "ar": "التلاعب بالالتزامات #2",
    "fa": "شعبده‌بازی با کامیت‌ها شماره ۲",
    "fr_FR": "Jongler avec les commits #2",
    "es_AR": "Haciendo malabares con los commits #2",
    "es_ES": "Haciendo malabares con los commits #2",
    "es_MX": "Malabareando con las confirmaciones #2",
    "pt_BR": "Malabarismo com commits #2",
    "pt_PT": "Malabarismo com commits #2",
    "gl": "Argallando cos commits #2",
    "de_DE": "Jonglieren mit Commits Teil 2",
    "ja": "コミットをやりくりする その2",
    "zh_CN": "提交的技巧 #2",
    "zh_TW": "commit 的戲法 #2",
    "ro": "Jonglarea cu commit-uri #2",
    "bg": "Жонглиране с комити #2",
    "ru_RU": "Жонглируем коммитами №2",
    "uk": "Жонглюємо комітами #2",
    "vi": "Tung hứng commit #2",
    "sl_SI": "Žongliranje s Commiti #2",
    "it_IT": "Giocoliere di commit #2",
    "pl": "Żonglowanie commitami #2",
    "ta_IN": "Commitகளுடன் வித்தைகள் #2",
    "te_IN": "Commits తో విద్యలు #2",
    "hi_IN": "Commits के साथ जुगलबंदी #2",
    "tr_TR": "Commit Hokkabazlığı #2",
    "hu_HU": "Commitok átrendezése #2",
    "az": "Commit Hoqqabazlığı #2",
    "bn_BD": "Commit নিয়ে জাগলিং #২",
    "id_ID": "Menukar Posisi Commit #2"
  },
  "hint": {
    "en_US": "Don't forget to forward main to the updated changes!",
    "ar": "لا تنسَ تقديم main إلى التغييرات المحدَّثة!",
    "fa": "فراموش نکنید که main را به تغییرات به‌روزرسانی شده جلو ببرید!",
    "fr_FR": "N'oubliez pas d'appliquer les changements depuis la branche main",
    "es_AR": "¡No te olvides de avanzar main a los cambios actualizados!",
    "es_ES": "¡No te olvides de avanzar main a los cambios actualizados!",
    "es_MX": "¡No te olvides de avanzar main a los cambios actualizados!",
    "pt_BR": "Não se esqueça de avançar a referência do main para as mudanças efetuadas!",
    "pt_PT": "Não te esqueças de avançar o main para as alterações atualizadas!",
    "gl": "¡Non te esquezas de avanzar main ós cambios actualizados!",
    "de_DE": "Vergiss nicht den main auf die aktuelle Version vorzuspulen",
    "ja": "mainのポインタを先に進めることを忘れずに！",
    "ko": "main을 변경 완료한 커밋으로 이동(forward)시키는 것을 잊지 마세요!",
    "zh_CN": "别忘记了将 main 快进到最新的更新上！",
    "zh_TW": "別忘記了將 main 推到最新的 commit 上面！",
    "ro": "Nu uita să avansezi main la ultimele modificări!",
    "bg": "Не забравяйте да преместите main към обновените промени!",
    "ru_RU": "Не забудь переместить main на последние изменения.",
    "uk": "Не забудьте перемістити main на останні зміни!",
    "vi": "Đừng quên đẩy nhánh main lên cập nhật mới nhất!",
    "sl_SI": "Ne pozabi prestaviti main naprej na posodobljene spremembe.",
    "it_IT": "Non dimenticare di avanzare il main verso le ultime modifiche aggiornate!",
    "pl": "Nie zapomnij sforwardować maina do najnowszych zmian!",
    "ta_IN": "Main ஐ புதுப்பிக்கப்பட்ட மாற்றங்களுக்கு முன்னேற்றமிடுவதை மறக்க வேண்டாம்!",
    "te_IN": "నవీకరించబడిన మార్పులతో Main ను update చేయడం మరచిపోకండి!",
    "hi_IN": "main को updated changes तक ले जाना ना भूलें!",
    "tr_TR": "Main'i yaptığınız değişikliklere ilerletmeyi unutmayın!",
    "hu_HU": "Ne feledd a main-t a frissített változásokra előregörgetni!",
    "az": "main-i yenilənmiş dəyişikliklərə irəli aparmağı unutma!",
    "bn_BD": "main-কে হালনাগাদ করা পরিবর্তনগুলোর দিকে এগিয়ে নিতে ভুলো না!",
    "id_ID": "Jangan lupa memajukan main ke perubahan yang sudah diperbarui!"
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
              "## Juggling Commits #2",
              "",
              "*If you haven't completed Juggling Commits #1 (the previous level), please do so before continuing*",
              "",
              "As you saw in the last level, we used `rebase -i` to reorder the commits. Once the commit we wanted to change was on top, we could easily --amend it and re-order back to our preferred order.",
              "",
              "The only issue here is that there is a lot of reordering going on, which can introduce rebase conflicts. Let's look at another method with `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Remember that git cherry-pick will plop down a commit from anywhere in the tree onto HEAD (as long as that commit isn't an ancestor of HEAD).",
              "",
              "Here's a small refresher demo:"
            ],
            "afterMarkdowns": [
              "Nice! Let's move on."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "So in this level, let's accomplish the same objective of amending `C2` once but avoid using `rebase -i`. I'll leave it up to you to figure it out! :D",
              "",
              "Remember, the exact number of apostrophe's (') on the commit are not important, only the relative differences. For example, I will give credit to a tree that matches the goal tree but has one extra apostrophe everywhere."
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
              "## Commits के साथ जुगलबंदी #2",
              "",
              "*अगर आपने Commits के साथ जुगलबंदी #1 (पिछला level) पूरा नहीं किया है, तो कृपया आगे बढ़ने से पहले उसे कर लें*",
              "",
              "जैसा आपने पिछले level में देखा, हमने `rebase -i` से commits का order बदला था। जब जिस commit को बदलना था वो सबसे ऊपर आ गया, हम आसानी से --amend करके उसे वापस अपने मनपसंद order में ले गए।",
              "",
              "यहाँ बस एक दिक्कत है कि बहुत ज्यादा reordering होती है, जिससे rebase conflicts आ सकते हैं। चलिए `git cherry-pick` से एक और तरीका देखते हैं।"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "याद रखें कि git cherry-pick tree में कहीं से भी एक commit उठाकर HEAD पर रख देता है (जब तक वो commit HEAD का ancestor नहीं है)।",
              "",
              "यह एक छोटा refresher demo है:"
            ],
            "afterMarkdowns": [
              "बढ़िया! चलते हैं आगे।"
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "तो इस level में, चलिए वही goal पूरा करते हैं -- `C2` को एक बार amend करना -- लेकिन `rebase -i` के बिना। यह आपको खुद सोचने के लिए छोड़ रहा हूँ! :D",
              "",
              "याद रखें, commit पर apostrophes (') की सही संख्या जरूरी नहीं है, सिर्फ relative फर्क जरूरी है। जैसे, मैं उस tree को भी पूरे marks दूंगा जो goal tree से मिलता है लेकिन हर जगह एक extra apostrophe हो।"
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
              "## شعبده‌بازی با کامیت‌ها شماره ۲",
              "",
              "*اگر شعبده‌بازی با کامیت‌ها شماره ۱ (مرحله قبلی) را کامل نکرده‌اید، لطفاً قبل از ادامه آن را انجام دهید*",
              "",
              "همانطور که در مرحله قبل دیدید، ما از `rebase -i` برای تغییر ترتیب کامیت‌ها استفاده کردیم. وقتی کامیتی که می‌خواستیم تغییر دهیم در بالا قرار گرفت، توانستیم به راحتی آن را amend-- کنیم و دوباره به ترتیب دلخواه خود برگردانیم.",
              "",
              "تنها مشکل اینجاست که تغییر ترتیب زیادی انجام می‌شود، که می‌تواند تداخل‌های rebase را ایجاد کند. بیایید با استفاده از `git cherry-pick` به روش دیگری نگاه کنیم."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "به یاد داشته باشید که git cherry-pick یک کامیت را از هر جای درخت بر روی HEAD قرار می‌دهد (تا زمانی که آن کامیت جد HEAD نباشد).",
              "",
              "اینجا یک دموی کوچک برای یادآوری است:"
            ],
            "afterMarkdowns": [
              "عالی! بیایید ادامه دهیم."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "بنابراین در این مرحله، بیایید همان هدف اصلاح `C2` را یک بار دیگر انجام دهیم اما از `rebase -i` اجتناب کنیم. من تشخیص نحوه انجام آن را به شما واگذار می‌کنم! :D",
              "",
              "به یاد داشته باشید، تعداد دقیق آپاستروف‌ها (') روی کامیت مهم نیست، فقط تفاوت‌های نسبی مهم است. به عنوان مثال، من به درختی که با درخت هدف مطابقت داشته باشد اما در همه جا یک آپاستروف اضافی داشته باشد، امتیاز خواهم داد."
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
              "## Jongler avec les commits #2",
              "",
              "*Si vous n'avez pas fait le défi Jongler avec les commits #1 (le niveau précédent), vous devriez le faire avant de continuer*",
              "",
              "Comme vu dans le niveau précédent, nous utilisons `rebase -i` pour réordonner les commits. Une fois que le commit à modifier est celui à la tête, nous pouvons facilement faire un --amend et réordonner dans l'ordre voulu.",
              "",
              "La difficulté ici est qu'il y a beaucoup de changements, ce qui peut introduire des conflits de rebase. Essayons avec l'autre méthode `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "N'oubliez pas que git cherry-pick va prendre un commit de n'importe où dans l'arbre de Git et le mettre devant HEAD (sauf s'il est un ancêtre de HEAD).",
              "",
              "Un petit rappel :"
            ],
            "afterMarkdowns": [
              "Bien ! Continuons."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Dans ce niveau, nous voulons modifier `C2` sans utiliser `rebase -i`. À vous maintenant de trouver comment ! :D",
              "",
              "Petit rappel, le nombre exact d'apostrophes (') sur le commit n'est pas important. Par exemple, nous donnerons les points à une structure qui colle au résultat mais qui a une apostrophe en trop partout."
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
              "## Haciendo malabares con los commits #2",
              "",
              "*Si no completaste Haciendo malabares con los commits #1 (el nivel anterior), hacelo antes de continuar*",
              "",
              "Como viste en el último nivel, usamos `rebase -i` para reordenar los commits. Una vez que el commit que queríamos cambiar estaba arriba de todo, pudimos `--amend`earlo fácilmente y reordenarlo a como queríamos.",
              "",
              "El único problema con esto es que hay mucho reordenamiento, que puede generar conflictos al rebasear. Veamos otro método usando `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Acordate de que git cherry-pick va a traer un commit de cualquier parte del árbol sobre HEAD (siempre que ese otro commit no sea un ancestro de HEAD).",
              "",
              "Una pequeña demo para refrescar la idea:"
            ],
            "afterMarkdowns": [
              "¡Bien! Sigamos..."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Entonces, en este nivel vamos a lograr el mismo objetivo de corregir `C2`, pero sin usar `rebase -i`. Te dejo a vos el darte cuenta cómo :D",
              "",
              "Acordate, la cantidad exacta de apóstrofes (') en el commit no es importante, sólo la diferencia relativa. Por ejemplo, le voy a dar puntaje a un árbol que matchee el objetivo pero cuyos commits tengan todos un apóstrofe extra."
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
              "## Haciendo malabares con los commits #2",
              "",
              "*Si no completaste Haciendo malabares con los commits #1 (el nivel anterior), hazlo antes de continuar*",
              "",
              "Como viste en el último nivel, usamos `rebase -i` para reordenar los commits. Una vez que el commit que queríamos cambiar se encontraba arriba de todo, pudimos `--amend`earlo fácilmente y reordenarlo a como queríamos.",
              "",
              "El único problema con esto es que hay mucho reordenamiento, que puede generar conflictos al rebasear. Veamos otro método usando `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Recuerda que git cherry-pick va a traer un commit de cualquier parte del árbol sobre HEAD (siempre que ese otro commit no sea un ancestro de HEAD).",
              "",
              "Una pequeña demo para refrescar la idea:"
            ],
            "afterMarkdowns": [
              "¡Bien! Sigamos..."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Entonces, en este nivel vamos a lograr el mismo objetivo de corregir `C2`, pero sin usar `rebase -i`. Te dejo a ti el darte cuenta cómo :D",
              "",
              "Recuerda, la cantidad exacta de apóstrofes (') en el commit no es importante, sólo la diferencia relativa. Por ejemplo, le voy a dar una puntuación a un árbol que coincida con el objetivo pero cuyos commits tengan todos un apóstrofe extra."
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
              "## Malabareando con las confirmaciones #2",
              "",
              "*Si no completaste Malabareando con las confirmaciones #1 (el nivel anterior), hazlo antes de continuar*",
              "",
              "Como viste en el último nivel, usamos `rebase -i` para reordenar las confirmaciones. Una vez que la confirmación que queríamos cambiar se encontraba arriba de todo, pudimos `--amend` (enmendarlo) fácilmente y reordenarlo a como queríamos.",
              "",
              "El único problema con esto es que hay mucho reordenamiento, que puede generar conflictos al rebasear. Veamos otro método usando `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Recuerda que git cherry-pick va a traer un commit de cualquier parte del árbol sobre HEAD (siempre que ese otro commit no sea un ancestro de HEAD).",
              "",
              "Una pequeña demostración para refrescar la idea:"
            ],
            "afterMarkdowns": [
              "¡Bien! Sigamos..."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Entonces, en este nivel vamos a lograr el mismo objetivo de corregir `C2`, pero sin usar `rebase -i`. Te dejo a ti el darte cuenta cómo :D",
              "",
              "Recuerda, la cantidad exacta de apóstrofes (') en el commit no es importante, sólo la diferencia relativa. Por ejemplo, le voy a dar puntos a un árbol que coincida con el objetivo pero cuyos commits tengan todos un apóstrofe extra."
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
              "## Malabarismo com commits #2",
              "",
              "*Caso você não tenha completado o nível anterior (Malabarismo com commits #1), por favor faça-o antes de continuar*",
              "",
              "Como você viu no nível anterior, usamos `rebase -i` para reordenar os commits. Uma vez que o commit que queríamos mudar estava no topo, pudemos facilmente usar o `--amend` e depois reordená-lo de volta para obter nossa ordem preferida.",
              "",
              "O único problema aqui é que há muita reordenação ocorrendo, o que pode introduzir conflitos de rebase. Vamos dar uma olhada em outro método, usando o `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Lembre-se que o git cherry-pick copiará um commit de qualquer lugar na árvore sob o HEAD (desde que esse commit não seja um ancestral do HEAD).",
              "",
              "Aqui está uma demonstração para refrescar sua memória:"
            ],
            "afterMarkdowns": [
              "Ótimo! Vamos em frente."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Então, neste nível, vamos alcançar o mesmo objetivo de fazer \"amend\" no `C2`, mas evitaremos usar o `rebase -i`. Agora vou deixar com você a tarefa de descobrir como fazer! :D",
              "",
              "Lembre-se, o número exato de apóstrofos (') nos commits não é importante, apenas as diferenças relativas. Por exemplo, darei todos os pontos nesta tarefa se você obtiver o mesmo resultado da árvore da visualização de objetivo com um apóstrofo extra em todos os commits."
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
              "## Malabarismo com commits #2",
              "",
              "*Se ainda não completaste o Malabarismo com commits #1 (o nível anterior), fá-lo antes de continuares*",
              "",
              "Como viste no último nível, usámos `rebase -i` para reordenar os commits. Assim que o commit que queríamos alterar ficou no topo, foi fácil fazer --amend e voltar a pô-los pela ordem que queríamos.",
              "",
              "O único problema é que há muita reordenação pelo meio, o que pode provocar conflitos de rebase. Vamos ver outro método, com `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Lembra-te de que o git cherry-pick pega num commit de qualquer ponto da árvore e larga-o em cima da HEAD (desde que esse commit não seja antecessor da HEAD).",
              "",
              "Aqui fica uma pequena demonstração para relembrar:"
            ],
            "afterMarkdowns": [
              "Boa! Vamos continuar."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Neste nível, vamos então alcançar o mesmo objetivo de alterar o `C2` uma vez com amend, mas sem usar `rebase -i`. Deixo-te descobrir como! :D",
              "",
              "Lembra-te: o número exato de apóstrofos (') nos commits não é importante, só as diferenças relativas. Por exemplo, também dou como certa uma árvore igual à do objetivo, mas com um apóstrofo a mais em todo o lado."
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
              "## Argallando cos commits #2",
              "",
              "*No caso de non ter rematado o tema anterior (Argallando cos commits #1), por favor faino antes de continuar*.",
              "",
              "Como puideches ver no anterior tema, usamos `rebase -i` para reordear os commits. Unha vez que atopamos o commit que queriamos modificar, puidemos empregar sinxelamente o `--amend`, e depois reordenalo de volta para obter a nosa orde preferida.",
              "",
              "O único problema aquí é que hai moita reordenación ocorrendo, o que pode introducir conflitos no rebase. Imos votar unha ollada a outro método, o uso de `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Lembra que `git cherry-pick` copiará un commit de qualquera lugar na árbore enriba do HEAD (sempre e cando non sexa ancestro do HEAD).",
              "",
              "Aquí está unha demostración para que refresques a memoria:"
            ],
            "afterMarkdowns": [
              "¡A tope! Seguimos."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Entón, neste nivel, imos completar o mesmo obxectivo que facendo \"amend\" no `C2`, pero evitando facer o `rebase -i`. Agora deixámoste que lle des os miolos para sacar o exercicio! :D",
              "",
              "Recorda, o número exacto de apóstrofos (') nos commits non é importante, só as diferencias relativas. Por exemplo, levarás todos os puntos desta tarefa se obtés o mesmo resultado da árbore que se mostra na visualización do exercicio con un apóstrofo extra en tódolos commits."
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
              "## Jonglieren mit Commits Teil 2",
              "",
              "Du solltest \"Jonglieren mit Commits\" (den vorherigen Level) bestanden haben, bevor du dich an diesem hier versuchst.",
              "",
              "Wie du im letzten Level gesehen hast, haben wir `git rebase -i` genutzt, um die Commits neu anzuordnen. Sobald der Commit, den wir ändern wollten, ganz oben war, konnten wir ihn einfach mit `git commit --amend` anpassen. Danach haben wir die alte Reihenfolge wiederhergestellt.",
              "",
              "Das einzige Problem ist hier, dass da eine Menge Umsortieren stattfindet, was zu Rebase-Konflikten führen kann. Schauen wir uns also eine Methode mit `git cherry-pick` an."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Wie du dich erinnerst, macht `git cherry-pick` eine Kopie des angegebenen Commits und fügt sie an `HEAD` an (es sei denn der Commit ist ein Vorgänger von `HEAD`).",
              "",
              "Hier eine kleine Demo zur Erinnerung:"
            ],
            "afterMarkdowns": [
              "Schick! Und weiter geht's."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "In diesem Level ist das Ziel wieder, den Commit `C2` zu modifizieren, diesmal aber ohne `git rebase -i` zu benutzen. Ich überlass es dir herauszufinden, wie das gehen soll. :D",
              "",
              "Nicht vergessen, die genaue Anzahl von Kopien (d.h. Apostrophen) ist nicht ausschlaggebend, nur die Differenz. Der Level ist zum Beispiel auch gelöst, wenn dein fertiger Baum dieselbe Struktur wie der Ziel-Baum hat, aber *überall* ein Apostroph mehr aufweist."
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
              "## コミットをやりくりする その2",
              "",
              "*注：この一つ前のレベル「コミットをやりくりする」をクリアしていない人は、まずそちらの問題をクリアしてきてください！*",
              "",
              "前回見てきたように、コミット順序の変更のために、私たちは`rebase -i`コマンドを利用しました。ツリーの先頭に変更対象のコミットがあれば、--amendオプションを使うことで容易に変更を書きかえて、元の順序に戻すことができます。",
              "",
              "この場合に心配なことが一つだけあって、それは複数回の順序の変更が行われるので、rebaseのコンフリクト（衝突）が起こりうることです。こういうケースへの対策として、`git cherry-pick`を使った別の解決法について考えてみましょう。"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "git cherry-pickを使うと、ツリーの中から複数のコミットを選んで、HEADの下に新しく作ることができましたね。",
              "",
              "簡単なデモを見てみましょう："
            ],
            "afterMarkdowns": [
              "できました！次へ進みましょう"
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "このレベルでは、`C2`をamendすることで前回と同じ目的を達成しましょう。但し`rebase -i`は使わずにクリアしてください。どんな方法で進めるかはあなたにおまかせします！:D"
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
              "## 提交的技巧 #2",
              "",
              "*如果你还没有完成“提交的技巧 #1”（前一关）的话，请先通过以后再来！*",
              "",
              "正如你在上一关所见到的，我们可以使用 `rebase -i` 对提交记录进行重新排序。只要把我们想要的提交记录挪到最前端，我们就可以很轻松的用 `--amend` 修改它，然后把它们重新排成我们想要的顺序。",
              "",
              "但这样做就唯一的问题就是要进行两次排序，而这有可能造成由 rebase 而导致的冲突。下面还是看看 `git cherry-pick` 是怎么做的吧。"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "要在心里牢记 cherry-pick 可以将提交树上任何地方的提交记录取过来追加到 HEAD 上（只要不是 HEAD 上游的提交就没问题）。",
              "",
              "来看看这个例子："
            ],
            "command": "git cherry-pick C2",
            "afterMarkdowns": [
              "看到了吧？我们继续"
            ],
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "这一关的目标和上一关一样，通过 `--amend` 改变提交记录 `C2`，但你不能用 `rebase -i`。自己想想要怎么解决吧！ :D",
              "",
              "对了，提交记录上面的`'`的数量并不重要，只是引用的不同而已。也就是说如果你的最终结果在某个提交记录上多了个`'`，我也会算你通过的。"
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
              "## commit 的戲法 #2",
              "",
              "*假如你還沒有完成 commit 的戲法 #1（前面那一個關卡），請先完成之後再來這一關！*",
              "",
              "如你在上一個關卡所看到的，我們使用 `rebase -i` 來重新排列那些 commit。只要把我們想要修改的 commit 移到最前面，我們就可以很容易地重新修改它，然後再把它們重新排成我們想要的順序。",
              "",
              "但唯一的問題就是這樣做就要排很多次，有可能造成 rebase conflict。下面就看看用另外一種方法 `git cherry-pick` 是怎麼做的吧！"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "要記住喔！ cherry-pick 可以從 commit tree 的任何地方拿一個 commit 來放在 HEAD 上（只要那個 commit 不是 HEAD 的 parent）。",
              "",
              "下面是一個簡單清楚的 demo："
            ],
            "command": "git cherry-pick C2",
            "afterMarkdowns": [
              "太棒了，我們繼續吧！"
            ],
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "在這一關和上一關一樣要去修改一個 commit 叫做`C2`，但你要避免使用 `rebase -i`。自己想想看要怎麼解決吧！"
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
              "## 커밋 갖고 놀기 #2",
              "",
              "*만약 이전 레벨의 커밋 갖고 놀기 #1을 풀지 않으셨다면, 계속하기에 앞서서 꼭 풀어보세요*",
              "",
              "이전 레벨에서 보셨듯이 `rebase -i` 명령으로 커밋의 순서를 바꿀 수 있습니다. 정정할 커밋이 바로 직전(top)에 있으면 간단히 --amend로 수정할 수 있고, 그리고 나서 다시 원하는 순서로 되돌려 놓으면 됩니다.",
              "",
              "이번에 한가지 문제는 순서를 꽤 많이 바꿔야한다는 점인데요, 그러다가 리베이스중에 충돌이 날 수 있습니다. 이번에는 다른 방법인 `git cherry-pick`으로 해결해 봅시다."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "git cherry-pick으로 HEAD에다 어떤 커밋이든 떨어 뜨려 놓을 수 있다고 알려드린것 기억나세요? (단, 그 커밋이 현재 가리키고 있는 커밋이 아니어야합니다)",
              "",
              "간단한 데모로 다시 알려드리겠습니다:"
            ],
            "afterMarkdowns": [
              "좋아요! 계속할게요"
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "그럼 이번 레벨에서는 아까와 마찬가지로 `C2` 커밋의 내용을 정정하되, `rebase -i`를 쓰지 말고 해보세요. ^.~"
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
              "## Jonglarea cu commit-uri #2",
              "",
              "*Dacă nu ai terminat Jonglarea cu commit-uri #1 (nivelul anterior), te rog să o faci înainte de a continua*",
              "",
              "După cum ai văzut în ultimul nivel, am folosit `rebase -i` pentru a reordona commit-urile. Odată ce commit-ul pe care voiam să-l schimbam era în vârf, am putut să-l modificăm ușor cu --amend și apoi să-l reordonăm înapoi la ordinea noastră dorită.",
              "",
              "Singura problemă aici este că există o mulțime de reordonări, ceea ce poate introduce conflicte de rebase. Să ne uităm la o altă metodă folosind `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Amintește-ți că git cherry-pick va adăuga un commit din orice parte a arborelui la HEAD (atâta timp cât acel commit nu este un strămoș al HEAD).",
              "",
              "Iată o mică demonstrație pentru a-ți reaminti:"
            ],
            "afterMarkdowns": [
              "Super! Să continuăm."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Deci, în acest nivel, trebuie să atingem același obiectiv de a modifica `C2`, dar să evităm utilizarea `rebase -i`. Îți las ție să descoperi cum! :D",
              "",
              "Ține minte, numărul exact de apostrofe (') din commit nu este important, ci doar diferențele relative. De exemplu, voi acorda puncte unui arbore care se potrivește cu arborele țintă, dar are un apostrof în plus peste tot."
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
              "## Жонглиране с комити #2",
              "",
              "*Ако не сте завършили Жонглиране с комити #1 (предишното ниво), моля, направете го, преди да продължите*",
              "",
              "Както видяхте в последното ниво, използвахме `rebase -i`, за да пренаредим комитите. След като комитът, който искахме да променим, беше най-отгоре, можехме лесно да го променим с --amend и да го пренаредим обратно в предпочитания от нас ред.",
              "",
              "Единственият проблем тук е, че има много пренареждане, което може да доведе до конфликти при rebase. Нека разгледаме друг метод с `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Помнете, че git cherry-pick ще постави комит от всяко място в дървото върху HEAD (стига този комит да не е предшественик на HEAD).",
              "",
              "",
              "",
              "Ето малко демо за опресняване:"
            ],
            "afterMarkdowns": [
              "Чудесно! Нека продължим."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "И така, в това ниво нека постигнем същата цел да променим `C2` веднъж, но избягвайки използването на `rebase -i`. Оставям на вас да разберете как! :D",
              "",
              "Помнете, точният брой на апострофите (') върху комита не е важен, само относителните разлики. Например, ще зачета дърво, което съвпада с целевото дърво, но има един допълнителен апостроф навсякъде."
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
              "## Жонглируем коммитами №2",
              "",
              "*Перед прохождением этого уровня обязательно надо пройти предыдущий уровень – 'Жонглируем коммитами №1'*",
              "",
              "В прошлом уровне мы использовали `rebase -i`, чтобы переставлять коммиты. Как только нужный нам коммит оказывался в конце, мы могли спокойно изменить его при помощи `--amend` и переставить обратно.",
              "",
              "Единственная проблема тут - это множество перестановок, которые могут спровоцировать конфликты. Посмотрим, как с этой же задачей справится cherry-pick."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Важно помнить, что cherry-pick поместит любой коммит сразу после HEAD (только если этот коммит не является предком HEAD)",
              "",
              "Вот небольшое демо для напоминания:"
            ],
            "afterMarkdowns": [
              "Ок! Едем дальше!"
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Итак, в этом уровне нужно достичь того же эффекта, но без использования `rebase -i`. Остальное – по усмотрению.",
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
              "## Жонглюємо комітами #2",
              "",
              "*Якщо Ви ще не пройшли Жонглюємо комітами #1 (попередній рівень), будь ласка, зробіть це перед тим як продовжити*",
              "",
              "Як Ви бачили в попередньому рівні, ми використали `rebase -i` щоб впорядкувати набір комітів. Як тільки потрібний коміт опиняється вгорі, його досить легко змінити за допомогою --amend й потім відсортувати коміти в попередньому порядку.",
              "",
              "Єдина проблема з таким підходом полягає в тому, що виконується досить багато перестановок комітів, що може призвести до конфліктів при виконанні rebase. Спробуймо інший підхід який використовує `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Пам’ятайте, що git cherry-pick вставить коміт з будь-якого місця в HEAD (якщо це не коміт-предок HEAD).",
              "",
              "Ось невелике демо, щоб пригадати:"
            ],
            "afterMarkdowns": [
              "Добре! Продовжуємо"
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Отже, в цьому рівні досягнімо тієї ж мети -- модифікації `C2` -- але без використання `rebase -i`. Я думаю, Ви розберешся як це зробити! :D",
              "",
              "Зверніть увагу, що точне число апострофів (') в коміті не важливе, важлива тільки відносна різниця. Наприклад, якщо кожен коміт буде містити додатковий апостроф, я все одно зарахую такий розв’язок."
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
              "## Tung hứng Commit #2",
              "",
              "*Nếu bạn vẫn chưa hoàn thành Tung hứng Commit #1 (cấp độ trước), hãy làm nó trước khi tiếp tục*",
              "",
              "Như bạn đã thấy ở cấp độ trước, ta dùng `rebase -i` để sắp xếp lại các commit. Một khi commit mà ta muốn sửa đã ở trên cùng, ta có thể dễ dàng --chỉnh sửa (amend) nó và sau đó sắp xếp lại trật tự lúc trước.",
              "",
              "Nhưng mà vẫn tồn tại vấn đề khi mà ta sắp xếp quá nhiều, điều này có thể dẫn đến xung đột khi rebase. Thử dùng cách khác với `git cherry-pick` nào."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Hãy nhớ rằng cherry-pick sẽ thả commit ở bất cứ đâu xuống dưới HEAD (miễn là nó không phải cha ông hay tổ tiên gì của HEAD).",
              "",
              "Hãy xem thử minh họa nhỏ sau:"
            ],
            "afterMarkdowns": [
              "Hay! Tiếp tục nào"
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Vậy thì ở cấp độ này, hãy làm hoàn thành mục tiêu tương tự là chỉnh sửa `C2` một lần nhưng hãy tránh dùng `rebase -i`. Tự tìm cách đi nhé! :D",
              "",
              "Nhớ rằng, số lượng dấu nháy đơn (') trên commit không quan trọng, quan trọng là sự khác biệt tương đối. Nói cách khác, kể cả bất cứ commit nào của bạn có thêm một đấu(') tôi vẫn công nhận đáp án của bạn"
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
              "## Žongliranje s Commiti #2",
              "",
              "Če še nisi končal Žongliranje s Commiti #1 (prejšnjo stopnjo), jo končaj pred nadaljevanjem",
              "",
              "Kot si videl v prejšnji stopnji, smo uporabili `rebase -i` za preureditev commitov. Ko je bil commit, ki smo ga želeli spremeniti, na vrhu, smo preprosto uporabili --amend in preuredili nazaj v naše željeno stanje.",
              "",
              "Edini problem tu je, da je veliko prerazporejanja, kar lahko povzroči rebase konflikte. Poglejmo si še eno drugo tehniko imenovano `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Git cherry-pick bo skopiral commit iz bilokaterega mesta na drevesu na HEAD (seveda dokler ni ta commit že prednik HEAD).",
              "",
              "Tu je mali osvežitveni primer:"
            ],
            "afterMarkdowns": [
              "Odlično! Nadaljujmo ..."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Torej v tej stopnji bi radi enako spremenili `C2`, ampak tokrat brez uporabe `rebase -i`. Kako to narediti, prepustim tebi! :D",
              "",
              "Točno število opuščajev (') na commitu ni pomembno, pomembna je samo relativna sprememba. Naprimer, vse točko bom dal tudi za drevo, ki ustreza ciljenmu drevesu, a ima povsod dodaten opuščaj."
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
              "## Żonglowanie commitami #2",
              "",
              "*Ukończ poprzedni poziom Żonglowania commitami przed przejściem dalej*",
              "",
              "Na poprzednim poziomie użyliśmy `rebase -i`, aby zmienić kolejność commitów. Kiedy commit, który chcieliśmy zmienić, był już na górze, mogliśmy łatwo to zrobić (`--amend`), a następnie przywrócić do odpowiedniej kolejności.",
              "",
              "Jedynym problemem jest to, że dokonuje się wiele zmian w kolejności, co może powodować konflikty podczas rebase'u. Przyjrzyjmy się innej metodzie korzystającej z `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Pamiętaj, że `git cherry-pick` zrzuci commit z dowolnego miejsca drzewa na HEAD (o ile ten commit nie jest przodkiem HEAD).",
              "",
              "Oto małe demo na odświeżenie pamięci:"
            ],
            "afterMarkdowns": [
              "Ładnie! Ruszajmy dalej."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Więc na tym poziomie osiągnijmy ten sam cel zmiany `C2`, ale unikając użycia `rebase -i`. Zostawię ci to do rozgryzienia! :D",
              "",
              "Pamiętaj, że dokładna liczba apostrofów (') nie jest ważna, tylko względne różnice. Na przykład, uznam drzewo, które pasuje do drzewa celu, ale ma wszędzie jeden dodatkowy apostrof."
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
              "## Giocoliere di commit #2",
              "",
              "*Se non hai completato Giocoliere di commit #1 (il livello precedente), sei pregato di farlo prima di proseguire*",
              "",
              "Come hai visto nell'ultimo livello, abbiamo usato `rebase -i` per riordinare i commit. Una volta che il commit che volevamo modificare era in cima, abbiamo potuto facilmente fare --amend per poi ritornare nell'ordine di partenza.",
              "",
              "L'unico problema qui è che ci sono tanti riordini da fare, che può portare a conflitti nel rebase. Vediamo di farlo attraverso il metodo `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ricorda che git cherry-pick creerà un qualsiasi commit del repository su HEAD (a condizione che il commit non sia un antenato di HEAD).",
              "",
              "Qui un breve demo per rinfrescare la memoria:"
            ],
            "afterMarkdowns": [
              "Grande! Andiamo avanti."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "In questo livello, dobbiamo fare amend di `C2` una volta, evitando di usare `rebase -i`. Lascerò a te il compito di scoprire come farlo! :D",
              "",
              "Ricorda, il numero esatto di apostrofi sul commit non sono importanti, solo le differenze tra essi. Per esempio, considererò l'albero che corrisponde a quello della soluzione ma che ha un apostrofo extra dappertutto."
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
              "## Commit-ஐ யோசித்து நடத்தியல் #2",
              "",
              "*இறுதியில் Commit-ஐ யோசித்து நடத்தியல் #1 (முந்தைய நிலை) முடிக்கவில்லை என்றால், அதை முடித்துக்கொண்டு தொடரவும்*",
              "",
              "கடந்த நிலைகளில், commit-ஐ மறுசீரமைக்க `rebase -i` ஐ பயன்படுத்தினோம். நாம் மாற்ற விரும்பிய commit மேல் வந்தபோது, அதை எளிதாக --amend செய்து, விரும்பிய வரிசையில் மறுபடியும் சீரமைத்தோம்.",
              "",
              "இந்த நிலைத் திடீர் சிக்கல்களை உருவாக்கும் பல மறுசீரமைப்புகளை கொண்டுள்ளது. அதனால் `git cherry-pick` என்ற மற்றொரு முறையை பார்க்கலாம்."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "நீங்கள் நினைவில் வைக்க வேண்டும், `git cherry-pick` எந்த commit-ஐயும் HEAD இல் வைக்க முடியும் (அந்த commit HEAD இன் முன்னோடியல்லாமல் இருக்க வேண்டும்).",
              "",
              "இங்கே ஒரு சிறிய திரும்பப் பார்வை:"
            ],
            "afterMarkdowns": [
              "சிறந்தது! 이제 계속 진행합시다."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "இந்த நிலை-ல், நாம் `C2` ஐ ஒரே தடவையோ மாற்ற வேண்டும் ஆனால் `rebase -i` ஐ பயன்படுத்தாமல் அதை செய்ய வேண்டும். நான் உங்களுக்கு அதை கண்டுபிடிக்க விடுகிறேன்! :D",
              "",
              "நினைவில் வைக்கவும், commit-இல் உள்ள குறிப்பிட்ட எண்ணிக்கையான apostrophe-கள் (') முக்கியம் இல்லை, ஆனால் அந்த commit-இன் சமிக்ஞைகளில் உள்ள வித்தியாசங்கள் தான் முக்கியம். உதாரணமாக, நான் ஒரு மரத்தில், இலக்கு மரத்திற்கு பொருந்தும்போது, ஒரு கூடுதல் apostrophe உள்ளதையும் அளிப்பேன்."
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
              "## Commits తో విద్యలు #2",
              "",
              "మీరు interactive rebase ను ఉపయోగించి commits ను పునర్వ్యవస్థీకరించవచ్చు.",
              "",
              "మీరు `git commit --amend` అని టైప్ చేసి చివరి commit సందేశాన్ని సవరించవచ్చు."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "మీరు గుర్తుంచుకోవాలి, `git cherry-pick` ఏదైనా commit ను HEAD లో ఉంచగలదు (ఆ commit HEAD యొక్క ancestor కాకపోతే)."
            ],
            "afterMarkdowns": [
              "అద్భుతం! ముందుకు సాగిద్దాం."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "ఈ స్థాయిలో, `C2` ను `rebase -i` ఉపయోగించకుండా సవరించండి. మీకు దొరకనివ్వండి! :D",
              "",
              "గుర్తుంచుకోండి, commit లోని apostrophe ల సంఖ్య ముఖ్యం కాదు, కేవలం relative differences మాత్రమే ముఖ్యం."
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
              "## Commit Hokkabazlığı #2",
              "",
              "*Eğer Commit Hokkabazlığı #1'i (bir önceki seviye) bitirmediyseniz, devam etmeden önce lütfen onu bitirin*",
              "",
              "Bir önceki seviyede gördüğünüz gibi, commit'leri yeniden sıralamak için `rebase -i` kullandık. Değiştirmek istediğimiz commit en üste geldiğinde, onu kolayca `--amend` ile düzeltip tercih ettiğimiz sıraya geri döndürebiliyorduk.",
              "",
              "Tek sorun şu ki burada çok fazla yeniden sıralama var ve bu da rebase çakışmalarına yol açabilir. Hadi `git cherry-pick` ile başka bir yönteme bakalım."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Unutmayın ki `git cherry-pick`, ağacın herhangi bir yerindeki bir commit'i (bu commit `HEAD`'in atası olmadığı sürece) `HEAD` üzerine bırakır.",
              "",
              "İşte küçük bir hatırlatma demosu:"
            ],
            "afterMarkdowns": [
              "Harika! Devam Edelim."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu seviyede, `C2` commit'ini düzeltmek için `rebase -i` kullanmadan aynı sonuca ulaşmaya çalışın. Nasıl ulaşabileceğimizi size bırakıyorum! :D",
              "",
              "Unutmayın, commit'lerdeki kesme işaretlerinin (') tam sayısı önemli değil, yalnızca göreli farklar önemlidir. Örneğin, hedef ağaçla eşleşen ama her yerinde bir fazla kesme işareti bulunan bir ağaca da puan veririm."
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
              "## Commitok átrendezése #2",
              "",
              "*Ha még nem teljesítetted a Commitok átrendezése #1 szintet (az előző szintet), kérlek tedd meg, mielőtt folytatod*",
              "",
              "Ahogy az előző szinten láttad, a `rebase -i` segítségével átrendeztük a commitokat. Amint a módosítani kívánt commit kerül a tetejére, könnyen elvégezhettük a --amend módosítást, és visszarendeztük a kívánt sorrendbe.",
              "",
              "Az egyetlen probléma az, hogy sok átrendezés történik, ami rebase-konfliktusokat hozhat létre. Nézzünk meg egy másik módszert a `git cherry-pick` segítségével."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ne feledd, a `git cherry-pick` lehelyez egy commitot a fa bármely pontjáról a HEAD-re (feltéve, hogy az a commit nem ős-e a HEAD-nek).",
              "",
              "Íme egy kis felelevenítő demo:"
            ],
            "afterMarkdowns": [
              "Remek! Haladjunk tovább."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Tehát ezen a szinten érjük el ugyanazt a célt -- módosítsuk a `C2`-t --, de kerüljük el a `rebase -i` használatát. Rád bízom, hogy kitaláld! :D",
              "",
              "Ne feledd, a commitokon lévő aposztrófok (') pontos száma nem fontos, csak a relatív különbségek számítanak. Például, teljes pontot adok egy olyan fára, amely megfelel a célnak, de mindenhol egy extra aposztróffal rendelkezik."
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
              "## Commit Hoqqabazlığı #2",
              "",
              "*Əgər Commit Hoqqabazlığı #1-i (əvvəlki bölümü) bitirməmisənsə, davam etməzdən əvvəl xahiş edirəm onu bitir*",
              "",
              "Əvvəlki bölümdə gördüyün kimi, commit-ləri yenidən sıralamaq üçün `rebase -i`-dan istifadə etdik. Dəyişdirmək istədiyimiz commit yuxarıya çıxan kimi, onu asanlıqla --amend edə və istədiyimiz sıraya geri qaytara bildik.",
              "",
              "Buradakı yeganə problem odur ki, çoxlu yenidən sıralama gedir, bu da rebase konfliktlərinə səbəb ola bilər. Gəl `git cherry-pick` ilə başqa bir metoda baxaq."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Yadında saxla ki, git cherry-pick ağacın istənilən yerindən bir commit-i götürüb HEAD-in üzərinə qoyacaq (bir şərtlə ki, həmin commit HEAD-in əcdadı olmasın).",
              "",
              "Budur kiçik bir xatırlatma demo:"
            ],
            "afterMarkdowns": [
              "Əla! Davam edək."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Beləliklə, bu bölümdə eyni məqsədə çatmağa çalışaq — `C2`-ni bir dəfə amend et — amma `rebase -i`-dan istifadə etməkdən çəkin. Bunu necə edəcəyini sənə buraxıram! :D",
              "",
              "Yadında saxla, commit üzərindəki apostrofların (') dəqiq sayı vacib deyil, yalnız nisbi fərqlər önəmlidir. Məsələn, hədəf ağacla üst-üstə düşən, amma hər yerdə bir artıq apostrofu olan ağacı da düzgün sayacağam."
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
              "## Commit নিয়ে জাগলিং #২",
              "",
              "*তুমি যদি Commit নিয়ে জাগলিং #১ (আগের level) সম্পূর্ণ না করে থাকো, তাহলে এগোনোর আগে সেটি করে নাও*",
              "",
              "আগের level-এ যেমন দেখেছ, commit-গুলোর ক্রম বদলাতে আমরা `rebase -i` ব্যবহার করেছিলাম। যে commit বদলাতে চেয়েছিলাম সেটি ওপরে চলে আসার পর আমরা সহজেই --amend করতে পেরেছি এবং তারপর পছন্দের ক্রমে আবার সাজিয়ে নিয়েছি।",
              "",
              "এখানে একমাত্র সমস্যা হলো অনেকবার ক্রম বদলাতে হয়, যা rebase conflict ডেকে আনতে পারে। চলো `git cherry-pick` দিয়ে আরেকটি পদ্ধতি দেখি।"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "মনে রেখো, git cherry-pick tree-র যেকোনো জায়গা থেকে একটি commit এনে HEAD-এর ওপর বসিয়ে দেয় (যতক্ষণ না সেই commit HEAD-এর পূর্বপুরুষ)।",
              "",
              "এই যে ঝালিয়ে নেওয়ার একটি ছোট demo:"
            ],
            "afterMarkdowns": [
              "চমৎকার! চলো এগোই।"
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "তাহলে এই level-এ চলো `C2`-কে একবার amend করার একই লক্ষ্য অর্জন করি, কিন্তু `rebase -i` ব্যবহার না করে। কীভাবে করবে তা তোমার ওপরই ছেড়ে দিলাম! :D",
              "",
              "মনে রেখো, commit-এর ওপর apostrophe (') ঠিক কয়টি আছে তা গুরুত্বপূর্ণ নয়, শুধু আপেক্ষিক পার্থক্য গুরুত্বপূর্ণ। উদাহরণস্বরূপ, যে tree লক্ষ্য tree-র সাথে মেলে কিন্তু সব জায়গায় একটি বাড়তি apostrophe আছে, সেটিকেও আমি নম্বর দেব।"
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
              "## Menukar Posisi Commit #2",
              "",
              "*Kalau kamu belum menyelesaikan Juggling Commits #1 (level sebelumnya), selesaikan dulu sebelum lanjut ya*",
              "",
              "Seperti yang kamu lihat di level terakhir, kita memakai `rebase -i` untuk menyusun ulang commit. Begitu commit yang ingin diubah sudah di posisi teratas, kita bisa mudah meng-amend-nya lalu menyusun ulang kembali ke urutan yang kita mau.",
              "",
              "Satu-satunya masalah di sini adalah terlalu banyak penyusunan ulang bisa memicu konflik rebase. Mari lihat metode lain dengan `git cherry-pick`."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ingat bahwa `git cherry-pick` akan menyalin commit dari bagian mana saja di pohon ke bawah `HEAD` (selama commit itu bukan leluhur `HEAD`).",
              "",
              "Ini demo penyegaran singkat:"
            ],
            "afterMarkdowns": [
              "Mantap! Mari lanjut."
            ],
            "command": "git cherry-pick C2",
            "beforeCommand": "git switch -c bugFix; git commit; git switch main; git commit"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Jadi di level ini, mari capai tujuan yang sama yaitu meng-amend `C2` sekali, tetapi tanpa memakai `rebase -i`. Kubiarkan kamu memecahkannya sendiri! :D",
              "",
              "Ingat, jumlah persis tanda petik (') pada commit tidaklah penting, yang penting hanya selisih relatifnya. Misalnya, aku tetap memberi skor penuh untuk pohon yang cocok strukturnya walau punya satu tanda petik ekstra di mana-mana."
            ]
          }
        }
      ]
    }
  }
};
