exports.level = {
  "compareAllBranchesHashAgnostic": true,
  "disabledMap": {
    "git revert": true
  },
  "goalTreeString": "%7B%22branches%22%3A%7B%22main%22%3A%7B%22target%22%3A%22C5%22%2C%22id%22%3A%22main%22%7D%2C%22one%22%3A%7B%22target%22%3A%22C2%27%22%2C%22id%22%3A%22one%22%7D%2C%22two%22%3A%7B%22target%22%3A%22C2%27%27%22%2C%22id%22%3A%22two%22%7D%2C%22three%22%3A%7B%22target%22%3A%22C2%22%2C%22id%22%3A%22three%22%7D%7D%2C%22commits%22%3A%7B%22C0%22%3A%7B%22parents%22%3A%5B%5D%2C%22id%22%3A%22C0%22%2C%22rootCommit%22%3Atrue%7D%2C%22C1%22%3A%7B%22parents%22%3A%5B%22C0%22%5D%2C%22id%22%3A%22C1%22%7D%2C%22C2%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C2%22%7D%2C%22C3%22%3A%7B%22parents%22%3A%5B%22C2%22%5D%2C%22id%22%3A%22C3%22%7D%2C%22C4%22%3A%7B%22parents%22%3A%5B%22C3%22%5D%2C%22id%22%3A%22C4%22%7D%2C%22C5%22%3A%7B%22parents%22%3A%5B%22C4%22%5D%2C%22id%22%3A%22C5%22%7D%2C%22C4%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C4%27%22%7D%2C%22C3%27%22%3A%7B%22parents%22%3A%5B%22C4%27%22%5D%2C%22id%22%3A%22C3%27%22%7D%2C%22C2%27%22%3A%7B%22parents%22%3A%5B%22C3%27%22%5D%2C%22id%22%3A%22C2%27%22%7D%2C%22C5%27%22%3A%7B%22parents%22%3A%5B%22C1%22%5D%2C%22id%22%3A%22C5%27%22%7D%2C%22C4%27%27%22%3A%7B%22parents%22%3A%5B%22C5%27%22%5D%2C%22id%22%3A%22C4%27%27%22%7D%2C%22C3%27%27%22%3A%7B%22parents%22%3A%5B%22C4%27%27%22%5D%2C%22id%22%3A%22C3%27%27%22%7D%2C%22C2%27%27%22%3A%7B%22parents%22%3A%5B%22C3%27%27%22%5D%2C%22id%22%3A%22C2%27%27%22%7D%7D%2C%22HEAD%22%3A%7B%22target%22%3A%22two%22%2C%22id%22%3A%22HEAD%22%7D%7D",
  "solutionCommand": "git switch one; git cherry-pick C4 C3 C2; git switch two; git cherry-pick C5 C4 C3 C2; git branch -f three C2",
  "startTree": "{\"branches\":{\"main\":{\"target\":\"C5\",\"id\":\"main\"},\"one\":{\"target\":\"C1\",\"id\":\"one\"},\"two\":{\"target\":\"C1\",\"id\":\"two\"},\"three\":{\"target\":\"C1\",\"id\":\"three\"}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"},\"C2\":{\"parents\":[\"C1\"],\"id\":\"C2\"},\"C3\":{\"parents\":[\"C2\"],\"id\":\"C3\"},\"C4\":{\"parents\":[\"C3\"],\"id\":\"C4\"},\"C5\":{\"parents\":[\"C4\"],\"id\":\"C5\"}},\"HEAD\":{\"target\":\"main\",\"id\":\"HEAD\"}}",
  "name": {
    "ko": "브랜치 스파게티",
    "en_US": "Branch Spaghetti",
    "ar": "تشابك الفروع",
    "fa": "اسپاگتی شاخه‌ها (Branch Spaghetti)",
    "fr_FR": "Branche spaghetti",
    "de_DE": "Branch-Spaghetti",
    "es_AR": "Ensalada de branches",
    "es_MX": "Espagueti de ramas",
    "es_ES": "Ensalada de ramas",
    "pt_BR": "Espaguete de branches",
    "pt_PT": "Esparguete de branches",
    "gl": "Espaguete de ramas",
    "ja": "ブランチスパゲッティ",
    "zh_CN": "纠缠不清的分支",
    "zh_TW": "branch 漿糊",
    "ro": "Ramuri Spaghetti",
    "bg": "Бранч спагети",
    "ru_RU": "Спутанные ветки",
    "uk": "Макарони з гілок",
    "vi": "Nhánh rối như canh hẹ",
    "sl_SI": "Špageti iz Branchev",
    "it_IT": "Rami spaghettificati",
    "pl": "Spaghetti gałęzi",
    "tr_TR": "Branch Spagettisi",
    "hu_HU": "Ág-spagetti",
    "az": "Branch Spagetti",
    "te_IN": "Branch స్పాగెట్టి",
    "hi_IN": "Branch स्पेगेटी",
    "bn_BD": "Branch স্প্যাগেটি",
    "id_ID": "Spageti Branch"
  },
  "hint": {
    "en_US": "Make sure to do everything in the proper order! Branch one first, then two, then three",
    "ar": "تأكد من إتمام كل شيء بالترتيب الصحيح! الفرع one أولاً، ثم two، ثم three",
    "fa": "مطمئن شوید که همه کارها را به ترتیب صحیح انجام می‌دهید! ابتدا شاخه one، سپس two، سپس three.",
    "fr_FR": "Faites attention à tout faire dans le bon ordre ! La première branche d'abord, puis la seconde, puis la troisième",
    "de_DE": "Stelle sicher, dass du alles in der richtigen Reihenfolge machst! Branche erst one, dann two, dann three.",
    "es_AR": "¡Asegurate de hacer las cosas en el orden correcto! Brancheá `one` primero, después `two`, y después `three`.",
    "es_MX": "¡Asegúrate de hacer las cosas en el orden correcto! Primero la rama uno, después la dos, y después la tres.",
    "es_ES": "¡Asegúrate de hacer las cosas en el orden correcto! Crea primero la rama `one`, después `two`, y después `three`.",
    "pt_BR": "Certifique-se de fazer tudo na ordem correta! Crie a branch `one` primeiro, depois `two`, depois `three`.",
    "pt_PT": "Garante que fazes tudo pela ordem certa! Primeiro o branch one, depois o two e depois o three",
    "gl": "¡Afiánzate de facer as cousas no orde correcto! Crea ramas `one` de primeiras, e logo `two` e `three`.",
    "ja": "全て正しい順番で処理すること！oneが最初で、次がtwo、最後にthreeを片付ける。",
    "ko": "올바른 순서로 진행하세요! 브랜치 `one`이 처음, 그 다음 `two`, 마지막으로 `three`입니다",
    "zh_CN": "确保你是按照正确的顺序来操作！先操作分支 `one`, 然后 `two`, 最后才是 `three`",
    "zh_TW": "確認你是按照正確的順序來操作！先操作 branch  `one`, 然後 `two`, 最後才是 `three`",
    "ro": "Asigură-te că faci totul în ordinea corectă! Ramura `one` mai întâi, apoi `two`, și apoi `three`",
    "bg": "Внимавай да правиш всичко в правилния ред! Първо бранч `one`, после `two`, накрая `three`.",
    "ru_RU": "Убедись, что у нас всё по порядку! Сначала ветка `one`, потом `two` и только потом `three`",
    "uk": "Переконайтеся, що все йде за порядком! Спершу гілка `one`, потім `two`, і тільки потім `three`",
    "vi": "Hãy chắc chắn rằng bạn làm đúng thứ tự! Nhánh `one` trước, rồi `two`, rồi mới đến `three`",
    "sl_SI": "Glej da boš vse opravil v pravilnem vrstnem redu! Najprej branch ena, nato pa dva in tri.",
    "it_IT": "Assicurati di fare tutto nel giusto ordine! Prima il primo ramo, poi il secondo, poi il terzo",
    "pl": "Upewnij się, że robisz wszystko w odpowiedniej kolejności! Gałąź pierwsza, potem druga, potem trzecia.",
    "tr_TR": "Her şeyi doğru sırada yaptığından emin ol! Önce ilk branch (one), ardından ikinci branch (two), ardından üçüncü branch (three)",
    "hu_HU": "Ügyelj arra, hogy mindent a megfelelő sorrendben végezz el! Először a `one` ág, majd a `two`, aztán a `three`",
    "az": "Hər şeyi düzgün ardıcıllıqla etdiyinə əmin ol! Əvvəl `one` branch, sonra `two`, sonra `three`",
    "te_IN": "అన్నీ సరైన క్రమంలో చేశావని నిర్ధారించుకో! మొదట `one` branch, తర్వాత `two`, తర్వాత `three`",
    "hi_IN": "सुनिश्चित करो कि सब कुछ सही order में करो! पहले `one` branch, फिर `two`, फिर `three`",
    "bn_BD": "নিশ্চিত করো সবকিছু সঠিক ক্রমে করছ! আগে `one` branch, তারপর `two`, তারপর `three`",
    "id_ID": "Pastikan semua dilakukan dalam urutan yang tepat! Branch one dulu, lalu two, lalu three"
  },
  "goalCheckReason": {
    "en_US": "Every branch is checked here, but commit names are compared loosely. The copies you make can end up with a different number of apostrophes depending on the order of your commands, so we compare the shape of each branch instead of exact names.",
    "ar": "تُفحص هنا كل الفروع، لكن أسماء commits تُقارن بشكل مرن. قد تنتهي النسخ التي تنشئها بعدد مختلف من علامات الفاصلة العليا بحسب ترتيب أوامرك، لذلك نقارن شكل كل فرع بدلًا من الأسماء الدقيقة.",
    "bn_BD": "এখানে প্রতিটি branch যাচাই করা হয়, কিন্তু commit-এর নাম শিথিলভাবে তুলনা করা হয়। তোমার কমান্ডের ক্রম অনুযায়ী তৈরি কপিগুলোতে অ্যাপোস্ট্রফির সংখ্যা আলাদা হতে পারে, তাই আমরা হুবহু নামের বদলে প্রতিটি branch-এর গঠন তুলনা করি।",
    "hi_IN": "यहाँ हर branch check होती है, लेकिन commit के नामों की तुलना ढीले ढंग से की जाती है। आपके commands के क्रम के हिसाब से आपकी बनाई copies पर apostrophes की संख्या अलग हो सकती है, इसलिए हम सटीक नामों की जगह हर branch के आकार की तुलना करते हैं।",
    "bg": "Тук се проверява всеки клон, но имената на комитите се сравняват свободно. Копията, които създаваш, може да получат различен брой апострофи в зависимост от реда на командите ти, затова сравняваме формата на всеки клон вместо точните имена.",
    "fa": "اینجا همه شاخه‌ها بررسی می‌شن ولی اسم commitها به‌صورت منعطف مقایسه می‌شه. کپی‌هایی که می‌سازی بسته به ترتیب دستورهات ممکنه تعداد آپاستروف متفاوتی داشته باشن، برای همین به‌جای اسم‌های دقیق، شکل هر شاخه رو مقایسه می‌کنیم.",
    "fr_FR": "Toutes les branches sont vérifiées ici, mais les noms des commits sont comparés de façon souple. Les copies que vous créez peuvent avoir un nombre d'apostrophes différent selon l'ordre de vos commandes ; on compare donc la forme de chaque branche plutôt que les noms exacts.",
    "de_DE": "Hier wird jeder Branch geprüft, aber Commit-Namen werden nur locker verglichen. Die Kopien, die du erstellst, können je nach Reihenfolge deiner Befehle unterschiedlich viele Apostrophe haben, deshalb vergleichen wir die Form jedes Branches statt der genauen Namen.",
    "es_AR": "Acá se chequea cada rama, pero los nombres de los commits se comparan de forma flexible. Las copias que hagas pueden terminar con una cantidad distinta de apóstrofes según el orden de tus comandos, así que comparamos la forma de cada rama en lugar de los nombres exactos.",
    "es_MX": "Aquí se inspecciona cada rama, pero los nombres de los commits se comparan de forma flexible. Las copias que hagas pueden terminar con una cantidad distinta de apóstrofos según el orden de tus comandos, así que comparamos la forma de cada rama en lugar de los nombres exactos.",
    "es_ES": "Aquí se comprueba cada rama, pero los nombres de los commits se comparan de forma flexible. Las copias que hagas pueden acabar con un número distinto de apóstrofos según el orden de tus comandos, así que comparamos la forma de cada rama en lugar de los nombres exactos.",
    "pt_BR": "Aqui todas as branches são verificadas, mas os nomes dos commits são comparados de forma flexível. As cópias que você faz podem ficar com um número diferente de apóstrofos, dependendo da ordem dos seus comandos, então comparamos o formato de cada branch em vez dos nomes exatos.",
    "pt_PT": "Aqui todos os branches são verificados, mas os nomes dos commits são comparados de forma flexível. As cópias que fazes podem ficar com um número diferente de apóstrofos, dependendo da ordem dos teus comandos, por isso comparamos a forma de cada branch em vez dos nomes exatos.",
    "gl": "Aquí verifícanse todas as ramas, pero os nomes dos commits compáranse de forma flexible. As copias que fagas poden acabar cun número distinto de apóstrofos dependendo da orde dos teus comandos, así que comparamos a forma de cada rama en vez dos nomes exactos.",
    "zh_CN": "这里会检查每个分支，但对提交名称进行宽松比较。根据你命令的顺序不同，你所复制出的提交可能带有不同数量的撇号，所以我们比较每个分支的形状，而不是确切的名称。",
    "zh_TW": "這裡會檢查每一個 branch，但 commit 名稱是用寬鬆的方式比較。依照你指令的順序不同，你複製出來的 commit 可能會有不同數量的撇號，所以我們比較每個 branch 的形狀，而不是確切的名稱。",
    "ja": "ここではすべてのブランチがチェックされますが、コミット名は厳密には比較されません。コマンドを実行する順序によって、作成したコピーのアポストロフィの数が変わることがあるため、正確な名前の代わりに各ブランチの形を比較します。",
    "ro": "Aici sunt verificate toate ramurile, dar numele commit-urilor sunt comparate flexibil. Copiile pe care le faci pot ajunge cu un număr diferit de apostrofuri, în funcție de ordinea comenzilor tale, așa că comparăm forma fiecărei ramuri în loc de numele exacte.",
    "ru_RU": "Здесь проверяется каждая ветка, но имена коммитов сравниваются нестрого. В зависимости от порядка команд у созданных копий может получиться разное количество апострофов, поэтому сравнивается форма каждой ветки, а не точные имена.",
    "uk": "Тут перевіряється кожна гілка, але імена комітів порівнюються нестрого. Залежно від порядку команд у створених копій може вийти різна кількість апострофів, тому порівнюється форма кожної гілки, а не точні імена.",
    "ko": "여기서는 모든 브랜치를 검사하지만, 커밋 이름은 느슨하게 비교합니다. 명령어 순서에 따라 만든 복사본의 어포스트로피 개수가 달라질 수 있으므로, 정확한 이름 대신 각 브랜치의 모양을 비교합니다.",
    "vi": "Ở đây mọi nhánh đều được kiểm tra, nhưng tên commit được so sánh một cách lỏng lẻo. Các bản sao bạn tạo ra có thể có số dấu nháy đơn khác nhau tùy thứ tự các lệnh, nên chúng tôi so sánh hình dạng của từng nhánh thay vì tên chính xác.",
    "sl_SI": "Tukaj se preverjajo vsi branchi, imena commitov pa se primerjajo ohlapno. Kopije, ki jih narediš, imajo lahko glede na vrstni red ukazov različno število opuščajev, zato namesto natančnih imen primerjamo obliko vsakega brancha.",
    "pl": "Tutaj sprawdzana jest każda gałąź, ale nazwy commitów są porównywane luźno. Kopie, które tworzysz, mogą mieć różną liczbę apostrofów w zależności od kolejności poleceń, więc zamiast dokładnych nazw porównujemy kształt każdej gałęzi.",
    "it_IT": "Qui viene controllato ogni ramo, ma i nomi dei commit vengono confrontati in modo approssimativo. Le copie che crei possono avere un numero diverso di apostrofi a seconda dell'ordine dei comandi, quindi confrontiamo la forma di ogni ramo invece dei nomi esatti.",
    "ta_IN": "இங்கே ஒவ்வொரு கிளையும் சரிபார்க்கப்படுகிறது, ஆனால் commit பெயர்கள் தளர்வாக ஒப்பிடப்படுகின்றன. நீங்கள் உருவாக்கும் நகல்களில் கட்டளைகளின் வரிசையைப் பொறுத்து அப்போஸ்ட்ரோபிகளின் எண்ணிக்கை வேறுபடலாம், எனவே சரியான பெயர்களுக்குப் பதிலாக ஒவ்வொரு கிளையின் வடிவத்தையும் ஒப்பிடுகிறோம்.",
    "te_IN": "ఇక్కడ ప్రతి branch చెక్ చేయబడుతుంది, కానీ commit పేర్లు సడలింపుగా పోల్చబడతాయి. మీరు చేసే కాపీలలో కమాండ్‌ల క్రమాన్ని బట్టి అపాస్ట్రఫీల సంఖ్య భిన్నంగా ఉండవచ్చు, కాబట్టి ఖచ్చితమైన పేర్లకు బదులుగా ప్రతి branch ఆకారాన్ని పోలుస్తాము.",
    "tr_TR": "Burada her dal kontrol edilir ancak commit isimleri esnek biçimde karşılaştırılır. Oluşturduğunuz kopyalarda komutlarınızın sırasına göre kesme işareti sayısı farklı olabilir, bu yüzden tam isimler yerine her dalın şeklini karşılaştırırız.",
    "hu_HU": "Itt minden ág ellenőrizve van, de a commit nevek összehasonlítása laza. A készített másolatok aposztrófjainak száma a parancsaid sorrendjétől függően eltérhet, ezért a pontos nevek helyett minden ág alakját hasonlítjuk össze.",
    "az": "Burada hər branch yoxlanılır, amma commit adları sərbəst şəkildə müqayisə olunur. Düzəltdiyin nüsxələrdə əmrlərinin ardıcıllığından asılı olaraq apostrofların sayı fərqli ola bilər, ona görə dəqiq adlar əvəzinə hər branch-ın formasını müqayisə edirik.",
    "id_ID": "Di sini setiap branch diperiksa, tetapi nama commit dibandingkan secara longgar. Salinan yang kamu buat bisa memiliki jumlah apostrof yang berbeda tergantung urutan perintahmu, jadi kami membandingkan bentuk setiap branch, bukan nama yang persis sama."
  },
  "startDialog": {
    "en_US": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Branch Spaghetti",
              "",
              "WOAHHHhhh Nelly! We have quite the goal to reach in this level.",
              "",
              "Here we have `main` that is a few commits ahead of branches `one` `two` and `three`. For whatever reason, we need to update these three other branches with modified versions of the last few commits on main.",
              "",
              "Branch `one` needs a re-ordering of those commits and an exclusion/drop of `C5`. Branch `two` just needs a pure reordering of the commits, and `three` only needs one commit transferred!",
              "",
              "We will let you figure out how to solve this one -- make sure to check out our solution afterwards with `show solution`. "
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
              "## Branch स्पेगेटी",
              "",
              "अरे बाप रे! इस level में हमें बड़ा-सा goal पाना है।",
              "",
              "यहाँ हमारे पास `main` है जो branches `one`, `two` और `three` से कुछ commits आगे है। किसी भी वजह से, हमें इन तीनों branches को main के आखिरी कुछ commits के modified versions से update करना है।",
              "",
              "Branch `one` को उन commits का नया order चाहिए और `C5` को हटाना/छोड़ना है। Branch `two` को बस एक नए order की जरूरत है, और `three` को सिर्फ एक commit transfer करना है!",
              "",
              "इसे कैसे solve करना है यह आप पर छोड़ रहे हैं -- बाद में `show solution` से हमारा solution ज़रूर देख लेना। "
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
              "## تشابك الفروع",
              "",
              "واو! هذا المستوى يحمل تحدياً حقيقياً.",
              "",
              "لدينا هنا الفرع `main` الذي يتقدم ببضع عمليات حفظ على الفروع `one` و`two` و`three`. لأي سبب كان، نحتاج إلى تحديث هذه الفروع الثلاثة بنسخ معدّلة من آخر بضع عمليات حفظ في main.",
              "",
              "يحتاج الفرع `one` إلى إعادة ترتيب عمليات الحفظ واستثناء/حذف `C5`. أما الفرع `two` فيحتاج فقط إلى إعادة الترتيب، والفرع `three` يحتاج إلى نقل عملية حفظ واحدة فقط!",
              "",
              "سنتركك تكتشف كيفية حل هذه المهمة -- تأكد من مراجعة الحل لاحقاً بالأمر `show solution`. "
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
              "## اسپاگتی شاخه‌ها",
              "",
              "واااای خدای من! ما هدف بزرگی در این مرحله داریم.",
              "",
              "در اینجا ما `main` را داریم که چند کامیت جلوتر از شاخه‌های `one`، `two` و `three` است. به هر دلیلی، ما باید این سه شاخه دیگر را با نسخه‌های تغییر یافته‌ای از چند کامیت آخر روی main به‌روزرسانی کنیم.",
              "",
              "شاخه `one` نیاز به مرتب‌سازی مجدد آن کامیت‌ها و حذف/نادیده گرفتن `C5` دارد. شاخه `two` فقط به مرتب‌سازی مجدد کامیت‌ها نیاز دارد، و `three` فقط نیاز به انتقال یک کامیت دارد!",
              "",
              "ما به شما اجازه می‌دهیم بفهمید چگونه این یکی را حل کنید -- مطمئن شوید که بعد از آن راه حل ما را با `show solution` بررسی کنید."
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
              "## Branche spaghetti",
              "",
              "WOAHHHhhh ! Nous avons pas mal d'objectifs dans ce niveau.",
              "",
              "Actuellement nous avons `main` qui se situe quelques commits en avance par rapport aux branches `one` `two` et `three`. Pour une raison quelconque, nous avons besoin de mettre ces trois branches à jour avec les modifications des derniers commits sur main.",
              "",
              "La branche `one` a besoin d'une réorganisation et de la suppression de `C5`. `two` doit simplement être réordonnée, et `three` ne nécessite qu'un commit !",
              "",
              "Nous vous laissons imaginer la solution pour ce niveau; comparez avec notre solution après-coup avec la commande `show solution`. "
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
              "## Ensalada de branches",
              "",
              "¡WOAHHHhhh Nelly! Tenemos un _pequeño_ objetivo al que llegar en este nivel.",
              "",
              "Tenemos un `main` que está algunos commits adelante de `one`, `two` y `three`. Por alguna razón, necesitamos actualizar esas tres ramas con versiones modificadas de los últimos commits de main.",
              "",
              "La rama `one` necesita reordenarse, y eliminar `C5`. `two` necesita sólo reordenamiento, y `three` ¡sólo necesita un commit!",
              "",
              "Te vamos a dejar darte cuenta cómo resolver este -- asegurate de mirar la solución, después, usando `show solution`. "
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
              "## Espagueti de ramas",
              "",
              "¡Oh vaya! Tenemos un _pequeño_ objetivo al que llegar en este nivel.",
              "",
              "La rama `main` se encuentra algunos commits por delante de las ramas `one`, `two` y `three`. Por alguna razón, necesitamos actualizar esas tres ramas con versiones modificadas de los últimos commits de main.",
              "",
              "La rama `one` necesita esos commits reordenados, y eliminar/excluir a `C5`. La rama `two` sólo necesita reordenarlos, y `three` ¡sólo necesita avanzar un commit!",
              "",
              "Vamos a dejar que averigues cómo resolver este -- asegúrate de revisar nuestra solución después, usando `show solution`. "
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
              "## Ensalada de ramas",
              "",
              "¡Vaya, vaya! Tenemos un _pequeño_ objetivo al que llegar en este nivel.",
              "",
              "La rama `main` se encuentra algunos commits por delante de `one`, `two` y `three`. Por alguna razón, necesitamos actualizar esas tres ramas con versiones modificadas de los últimos commits de main.",
              "",
              "La rama `one` necesita reordenarse, y eliminar `C5`. `two` necesita sólo reordenamiento, y `three` ¡sólo necesita un commit!",
              "",
              "Vamos a dejar que intentes resolver este -- asegúrate de mirar la solución, después, usando `show solution`. "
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
              "## Espaguete de branches",
              "",
              "Uhuuuuu Nelly! Temos um belo de um objetivo para alcançar neste nível.",
              "",
              "Temos aqui uma `main` que está alguns commits atrás das branches `one`, `two` e `three`. Seja lá por qual razão, precisamos atualizar essas três outras branches com versões modificadas dos últimos commits do main.",
              "",
              "A branch `one` precisa de uma reordenação e da exclusão do `C5`. A `two` precisa apenas de reordenação. A `three` precisa de um único commit!",
              "",
              "Vamos deixar você descobrir como resolver esta tarefa -- mas não deixe de ver a nossa solução depois com o comando `show solution`. "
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
              "## Esparguete de branches",
              "",
              "Eh lááá, calma aí! Este nível tem um objetivo e peras.",
              "",
              "Aqui temos o `main`, que está alguns commits à frente dos branches `one` `two` e `three`. Por algum motivo, precisamos de atualizar estes três branches com versões modificadas dos últimos commits do main.",
              "",
              "O branch `one` precisa de uma reordenação desses commits e de excluir/descartar o `C5`. O branch `two` só precisa de uma reordenação simples dos commits, e o `three` só precisa que lhe seja transferido um commit!",
              "",
              "Vamos deixar-te descobrir como resolver este -- não te esqueças de ver depois a nossa solução com `show solution`. "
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
              "## Espaguete de ramas",
              "",
              "¡Íscalle lura! Temos un _pequeno_ obxectivo que acadar neste nivel.",
              "",
              "Temos aquí un `main` que está algúns commits por detrás das ramas `one`, `two` e `three`. Por algunha razón, precisamos atualizar esas tres ramas con versións modificadas dos últimos commits de main.",
              "",
              "A rama `one` precisa de unha reordenación, e votar fora a `C5`. O `two` precisa apenas de reordenacións. O `three` precisa dun único commit!",
              "",
              "Ímoste deixar resolver o problema por ti mesmo -- pero non deixes de ver a nosa solución, para eso escrebe `show solution`. "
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
              "## Branch-Spaghetti",
              "",
              "Puh! Wir haben ein ganz schön schweres Ziel für dieses Level.",
              "",
              "Wir haben hier einen `main`, der ein paar Commits weiter ist als die Branche `one`, `two` und `three`. Aus welchem Grund auch immer müssen wir diese drei anderen Branches mit modifizierten Versionen der paar letzten Commits von `main` aktualisieren.",
              "",
              "Branch `one` benötigt eine Umsortierung und `C5` muss gelöscht werden. `two` muss nur umsortiert werden und `three` braucht nur einen Commit!",
              "",
              "Ich lass dich diese Aufgabe selbst lösen -- schau dir hinterher auf jeden Fall die Lösung mit `show solution` an."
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
              "## ブランチスパゲッティ",
              "",
              "なんということでしょう。今回のレベルクリアのために、やることがたくさんあります。",
              "",
              "いま`main`が指しているコミットの数個前のコミットに、ブランチ`one`、`two`それから`three`があります。何か事情があって、これらの3つのブランチをmainが指している最新の状態に更新したいケースを考えます。",
              "",
              "ブランチ`one`に対しては、順序の変更と`C5`の削除が必要です。`two`では順序の変更のみ、`three`に対しては1回だけコミットすればOKです。",
              "",
              "`show solution`コマンドで模範解答を確認できますから、こちらも利用してください。 "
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
              "## 纠缠不清的分支",
              "",
              "哇塞大神！这关我们要来点不同的！",
              "",
              "现在我们的 `main` 分支是比 `one`、`two` 和 `three` 要多几个提交。出于某种原因，我们需要把 `main` 分支上最近的几次提交做不同的调整后，分别添加到各个的分支上。",
              "",
              "`one` 需要重新排序并删除 `C5`，`two` 仅需要重排排序，而 `three` 只需要提交一次。",
              "",
              "慢慢来，你会找到答案的 —— 记得通关之后用 `show solution` 看看我们的答案哦。"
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
              "## Branch Spaghetti",
              "",
              "哇塞大神！這關我們要來點不同的！",
              "",
              "現在我們的 `main` branch 是比 `one` `two` 和 `three` 這三個 branch 多了幾個 commit。由於某種原因，我們需要將 main 所新增的幾個 commit 套用到其它三個 branch 上面。",
              "",
              "`one` branch 需要重新排序和取消 `C5` 這一個 commit， `two` 需要完全重排，而 `three` 只需要再一個 commit。",
              "",
              "我們會讓你知道如何解決這個問題，之後請記得用 `show solution` 看看我們的答案喔。"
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
              "## 브랜치 스파게티",
              "",
              "음, 이번에는 만만치 않습니다!",
              "",
              "여기 `main` 브랜치의 몇 번 이전 커밋에 `one`, `two`,`three` 총 3개의 브랜치가 있습니다. 어떤 이유인지는 몰라도, main의 최근 커밋 몇 개를 나머지 세 개의 브랜치에 반영하려고 합니다.",
              "",
              "`one` 브랜치는 순서를 바꾸고 `C5`커밋을 삭제하고, `two`브랜치는 순서만 바꾸며, `three`브랜치는 하나의 커밋만 가져옵시다!",
              "",
              "자유롭게 이 문제를 풀어보시고 나서 `show solution`명령어로 모범 답안을 확인해보세요."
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
              "## Ramuri Spaghetti",
              "",
              "WOAHHHhhh! Avem un obiectiv destul de mare de atins în acest nivel.",
              "",
              "Aici avem `main` care este cu câteva commit-uri înaintea ramurilor `one`, `two` și `three`. Dintr-un motiv oarecare, trebuie să actualizăm aceste trei ramuri cu versiuni modificate ale ultimelor commit-uri de pe main.",
              "",
              "Ramura `one` are nevoie de o reordonare a acelor commit-uri și de excluderea/ștergerea lui `C5`. Ramura `two` are nevoie doar de o reordonare a commit-urilor, iar `three` are nevoie doar de un singur commit transferat!",
              "",
              "O să te lăsăm să descoperi cum să rezolvi asta -- asigură-te că verifici soluția noastră ulterior cu `show solution`. "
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
              "## Бранч спагети",
              "",
              "Уооу! Тук целта ни е доста амбициозна.",
              "",
              "Имаме `main`, който е с няколко комита напред спрямо бранчовете `one`, `two` и `three`. По някаква причина трябва да обновим тези три бранча с преработени версии на последните няколко комита от main.",
              "",
              "Бранч `one` се нуждае от пренареждане на комитите и изключване на `C5`. Бранч `two` има нужда само от пренареждане, а `three` — само от прехвърляне на един комит!",
              "",
              "Оставяме на теб да измислиш решението — не забравяй след това да го сравниш с нашето чрез `show solution`."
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
              "## Спутанные ветки",
              "",
              "УОУ! В этом уровне придётся попотеть!",
              "",
              "У нас тут по несколько коммитов в ветках `one`, `two` и `three`. Не важно почему, но нам надо видоизменить эти три ветки при помощи более поздних коммитов из ветки `main`.",
              "",
              "Ветка `one` нуждается в изменении порядка и удалении `C5`. `two` требует полного перемешивания, а `three` хочет получить только один коммит",
              "",
              "Как пройти этот уровень – решать тебе, а как найдёшь решение – сравни его с нашим при помощи `show solution`."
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
              "## Макарони з гілок",
              "",
              "Ооо Неля! Ну й завданнячко.",
              "",
              "Ми маємо гілку `main`, яка на кілька комітів попереду гілок `one`, `two` та `three`. З незрозумілих причин, нам потрібно оновити ці гілки більш пізніми змінами з мастеру.",
              "",
              "Гілку `one` потрібно впорядкувати і видалити `C5`. Гілку `two` також потрібно впорядкувати, а в гілку `three` потрібно додати ще один коміт!",
              "",
              "Ми повністю покладаємось на Вас -- порівняй свій розв’зок з нашим, який можна подивитись командою `show solution`. "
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
              "## Nhánh rối như canh hẹ",
              "",
              "Chààà, anh bạn! Thử thách lần này hơi khoai đây.",
              "",
              "Hiện tại thì nhánh `main` đang có trước vài commit so với các nhánh `one`, `two` và `three`. Vì một lý do nào đó, ta cần cập nhật những commit trên nhánh `main` lên các nhánh còn lại kèm với một vài điều chỉnh.",
              "",
              "Nhánh `one` cần sắp xếp lại commit và xóa commit `C5`, nhánh `two` chỉ cần sắp xếp commit, còn `three` thì cần chuyển đi một commit!",
              "",
              "Cố gắng động não tìm ra cách đi nhé -- khi bạn làm xong thì nhớ so sánh với đáp án của chúng tôi bằng lệnh `show solution`. "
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
              "## Špageti iz Branchev",
              "",
              "WOAHHHhhh Miško! Ta stopnja bo pa pravi izziv.",
              "",
              "Tu imamo `main`, ki je nekaj commitov pred branchi `one`, `two` in `three`. Iz neznanega razloga moramo posodobiti te tri druge branche z modificiranimi različicami zadnjih nekaj commitov na masterju.",
              "",
              "Branch `one` potrebuje prerazporeditev in izbris `C5`. `two` rabi samo prerazporeditev, `three` pa potrebuje samo en commit!",
              "",
              "Prepustili ti bomo, da sam ugotoviš, kako tole rešiti -- vseeno lahko na koncu preveriš našo rešitev s `show solution`. "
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
              "## Spaghetti gałęzi",
              "",
              "Łałałiła! Na tym poziomie mamy poważny cel do osiągnięcia.",
              "",
              "Mamy tutaj gałąź `main`, która jest kilka commitów przed gałęziami `one`, `two` i `three`. Z jakiegoś powodu musimy zaktualizować te trzy inne gałęzie zmodyfikowanymi wersjami ostatnich kilku commitów na main.",
              "",
              "Gałąź `one` wymaga zmiany kolejności i usunięcia `C5`. `two` potrzebuje wyłącznie zmiany kolejności, a `three` potrzebuje tylko przeniesienia jednego commitu!",
              "",
              "Samodzielnie zastanów się, jak rozwiązać to zadanie -- po wykonaniu go koniecznie sprawdź nasze rozwiązanie za pomocą `show solution`. "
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
              "## Rami spaghettificati",
              "",
              "Accidenti! C'è tanto da fare per raggiungere l'obiettivo questa volta.",
              "",
              "Qui abbiamo il `main` situato qualche commit più avanti rispetto ai rami `one` `two` e `three`. Per una qualche ragione, dobbiamo aggiungere questi altri tre rami con versioni aggiornate degli ultimi commit sul main.",
              "",
              "Il ramo `one` deve essere riordinato e il commit `C5` è da rimuovere. `two` deve essere riordinato, e `three` deve avere un solo commit!",
              "",
              "Tocca a te capire come farlo -- controlla la soluzione alla fine con il comando `show solution`. "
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
              "## Branch Spagettisi",
              "",
              "Vay canına! Bu seviyede ulaşmamız gereken hedef oldukça büyük.",
              "",
              "Burada `main`, `one` `two` ve `three` dallarından birkaç commit önde. Herhangi bir nedenden ötürü, bu diğer üç dalı main'deki son birkaç commit'in değiştirilmiş versiyonlarıyla güncellememiz gerekiyor.",
              "",
              "`one` branch'i bu commit'lerin yeniden sıralanmasına ve `C5`'in hariç tutulmasına/atılmasına ihtiyaç duyuyor. `two` branch'i sadece commit'lerin yeniden sıralanmasına ihtiyaç duyuyor ve `three` için sadece bir commit transferi gerekiyor!",
              "",
              "Bunu nasıl çözeceğinizi bulmayı size bırakıyoruz -- daha sonrasında bizim çözümümüze `show solution` ile göz atmayı unutmayın."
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
              "## Ág-spagetti",
              "",
              "Hűha! Elég nagy célt kell elérnünk ebben a szintben.",
              "",
              "Van itt a `main` águnk, amely néhány committal megelőzi az `one`, `two` és `three` ágakat. Valamilyen okból frissítenünk kell ezt a három ágat a main utolsó néhány commitjának módosított verzióival.",
              "",
              "Az `one` ágnak át kell rendeznie ezeket a commitokat, és ki kell hagynia a `C5`-öt. A `two` ágnak csak át kell rendeznie a commitokat, a `three` ágnak pedig csak egy commitot kell átvennie!",
              "",
              "Rád bízzuk, hogy rájöjj, hogyan oldod meg -- ezután mindenképpen nézd meg a megoldásunkat a `show solution` paranccsal."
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
              "## Branch Spagetti",
              "",
              "Vaaay! Bu bölümdə çatmalı olduğumuz kifayət qədər böyük bir hədəf var.",
              "",
              "Burda `main` var ki, `one`, `two` və `three` branch-larından bir neçə commit qabaqdadır. Nə səbəbdənsə, bu üç branch-ı main-dəki son bir neçə commit-in dəyişdirilmiş versiyaları ilə yeniləməliyik.",
              "",
              "`one` branch-ı həmin commit-lərin yenidən sıralanmasını və `C5`-in çıxarılmasını/atılmasını tələb edir. `two` branch-ı sadəcə commit-lərin sadə sıralanmasını tələb edir, `three` isə yalnız bir commit-in ötürülməsini tələb edir!",
              "",
              "Bunu necə həll edəcəyini özün tapacaqsan -- sonra mütləq `show solution` ilə həllimizi yoxla."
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
              "## Branch స్పాగెట్టి",
              "",
              "వావ్! ఈ level లో చేరుకోవాల్సిన పెద్ద లక్ష్యం ఉంది.",
              "",
              "ఇక్కడ `main` ఉంది, దాని `one`, `two` మరియు `three` branches కంటే కొన్ని commits ముందు ఉన్నాయి. ఏదో కారణం వల్ల, ఈ మూడు branches ను main లోని లేటెస్ట్ కొన్ని commits యొక్క మార్చిన వెర్షన్లతో అప్‌డేట్ చేయాలి.",
              "",
              "`one` branch ఆ commits ను మళ్ళీ సిరీయలైజ్ చేసి `C5` ను తీసివేయమని అడుగుతుంది. `two` branch కేవలం commits ను సింపుల్ గా సిరీయలైజ్ చేయమని అడుగుతుంది, `three` కేవలం ఒక commit ను మాత్రమే పాస్ చేయమని అడుగుతుంది!",
              "",
              "దీన్ని ఎలా సాల్వ్ చేయాలో నువ్వే కనుగొంతావు -- తర్వాత మా సొల్యూషన్ చూసుకో `show solution` తో."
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
              "## Branch স্প্যাগেটি",
              "",
              "বাপরে বাপ! এই level-এ আমাদের সামনে বেশ বড় একটা লক্ষ্য আছে।",
              "",
              "এখানে `main` আছে, যা `one`, `two` ও `three` branch-এর চেয়ে কয়েকটি commit এগিয়ে। যে কোনো কারণেই হোক, এই তিনটি branch-কে main-এর শেষ কয়েকটি commit-এর পরিবর্তিত সংস্করণ দিয়ে আপডেট করতে হবে।",
              "",
              "`one` branch-এ ওই commit-গুলোর ক্রম পাল্টাতে হবে এবং `C5` বাদ দিতে হবে। `two` branch-এ শুধু commit-গুলোর ক্রম পাল্টাতে হবে, আর `three`-তে মাত্র একটি commit আনতে হবে!",
              "",
              "এটা কীভাবে সমাধান করবে তা তোমার ওপরই ছেড়ে দিলাম -- পরে `show solution` দিয়ে আমাদের solution দেখে নিও।"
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
              "## Spageti Branch",
              "",
              "Waduh, ramai betul!! Target kita di level ini lumayan menantang nih.",
              "",
              "Di sini `main` berada beberapa commit lebih maju dari branch `one`, `two`, dan `three`. Untuk suatu keperluan, kita harus memperbarui ketiga branch lain ini dengan versi modifikasi dari beberapa commit terakhir di `main`.",
              "",
              "Branch `one` butuh penyusunan ulang commit-commit tersebut sekaligus membuang/mengeluarkan `C5`. Branch `two` hanya butuh penyusunan ulang urutan commit, sedangkan `three` cuma butuh memindahkan satu commit saja!",
              "",
              "Kami serahkan cara menyelesaikannya kepadamu -- pastikan untuk mengecek solusi kami setelahnya dengan `show solution`."
            ]
          }
        }
      ]
    }
  }
};
