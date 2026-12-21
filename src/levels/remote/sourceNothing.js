exports.level = {
  "compareAllBranchesAndEnforceBranchCleanup": true,
  "disabledMap": {
    "git branch": true,
    "git checkout": true,
    "git switch": true
  },
  "goalTreeString": "{\"branches\":{\"main\":{\"target\":\"C1\",\"id\":\"main\",\"remoteTrackingBranchID\":\"o/main\"},\"o/main\":{\"target\":\"C1\",\"id\":\"o/main\",\"remoteTrackingBranchID\":null},\"bar\":{\"target\":\"C1\",\"id\":\"bar\",\"remoteTrackingBranchID\":null}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"}},\"HEAD\":{\"target\":\"main\",\"id\":\"HEAD\"},\"originTree\":{\"branches\":{\"main\":{\"target\":\"C1\",\"id\":\"main\",\"remoteTrackingBranchID\":null}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"}},\"HEAD\":{\"target\":\"main\",\"id\":\"HEAD\"}}}",
  "solutionCommand": "git push origin :foo;git fetch origin :bar",
  "startTree": "{\"branches\":{\"main\":{\"target\":\"C1\",\"id\":\"main\",\"remoteTrackingBranchID\":\"o/main\"},\"o/main\":{\"target\":\"C1\",\"id\":\"o/main\",\"remoteTrackingBranchID\":null},\"o/foo\":{\"target\":\"C1\",\"id\":\"o/foo\",\"remoteTrackingBranchID\":null}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"}},\"HEAD\":{\"target\":\"main\",\"id\":\"HEAD\"},\"originTree\":{\"branches\":{\"main\":{\"target\":\"C1\",\"id\":\"main\",\"remoteTrackingBranchID\":null},\"foo\":{\"target\":\"C1\",\"id\":\"foo\",\"remoteTrackingBranchID\":null}},\"commits\":{\"C0\":{\"parents\":[],\"id\":\"C0\",\"rootCommit\":true},\"C1\":{\"parents\":[\"C0\"],\"id\":\"C1\"}},\"HEAD\":{\"target\":\"main\",\"id\":\"HEAD\"}}}",
  "name": {
    "en_US": "Source of nothing",
    "fa": "منبع پوچ",
    "zh_CN": "没有 source 的 source",
    "zh_TW": "沒有 source",
    "es_AR": "Origen de nada",
    "es_ES": "Origen de nada",
    "pt_BR": "Origem vazia",
    "pt_PT": "Fonte vazia",
    "gl": "Orixen de nada",
    "de_DE": "Die Quelle des Nichts",
    "ja": "無のsource",
    "fr_FR": "Source de rien du tout",
    "ro": "Sursă goală",
    "bg": "Източник на нищо",
    "ru_RU": "Пустой источник",
    "ko": "Source가 없다",
    "uk": "Нема джерела",
    "vi": "Không có nguồn",
    "sl_SI": "Izvor Ničesar",
    "pl": "Źródło nicości",
    "it_IT": "Fonte del nulla",
    "tr_TR": "Hiçliğin kaynağı",
    "hu_HU": "Semmi forrása",
    "az": "Heçliyin mənbəsi",
    "te_IN": "శూన్యం యొక్క సోర్స్",
    "hi_IN": "शून्य का सोर्स",
    "bn_BD": "শূন্যের source",
    "id_ID": "Sumber Kosong (Source of Nothing)"
  },
  "hint": {
    "en_US": "The branch command is disabled for this level so you'll have to use fetch!",
    "fa": "دستور branch برای این مرحله غیرفعال است بنابراین باید از fetch استفاده کنید!",
    "zh_CN": "本关的 branch 命令被禁用了，你只能用 fetch！",
    "zh_TW": "在本關卡中，不允許使用 branch 指令，因此你只能使用 fetch！",
    "es_AR": "El comando branch está deshabilitado para este nivel, así que ¡vas a tener que usar fetch!",
    "es_MX": "El comando branch está deshabilitado para este nivel, así que ¡vas a tener que usar fetch!",
    "es_ES": "El comando branch está deshabilitado para este nivel, así que ¡vas a tener que usar fetch!",
    "pt_BR": "O comando branch está desabilitado para este nível, então você terá de usar o fetch!",
    "pt_PT": "O comando branch está desativado neste nível, por isso vais ter de usar o fetch!",
    "gl": "O comando branch está deshabilitado para este nivel, entón terás que empregar o comando fetch!",
    "de_DE": "Der branch Befehl ist für diesen Level inaktiv, du musst also fetch benutzen",
    "ja": "このレベルではbranchコマンドが無効になっているのでfetchを使うしかない！",
    "fr_FR": "La commande branch est désactivée pour ce niveau, vous devrez donc utiliser fetch !",
    "ro": "Comanda branch este dezactivată pentru acest nivel, așa că va trebui să folosești fetch!",
    "bg": "Командата branch е деактивирана за това ниво, така че ще трябва да използваш fetch!",
    "ru_RU": "Команда branch недоступна на этом упражнении, пользуйтесь командой fetch!",
    "ko": "branch 명령이 비활성화 되어있습니다. fetch를 사용해야 돼요!",
    "uk": "Команда branch недоступна на цьому уроці, користуйся командою fetch!",
    "vi": "Lệnh branch đã bị vô hiệu hóa ở cấp độ này nên bạn sẽ phải dùng fetch!",
    "sl_SI": "Ukaz za branchanje je v tej stopnji onemogočen, zato boš moral uporabiti fetch!",
    "pl": "Polecenie branch jest zablokowane na tym poziomie, musisz skorzystać z fetch!",
    "it_IT": "Il comando branch è disabilitato per questo livello quindi dovrai usare fetch!",
    "tr_TR": "Bu seviyede branch komutu devre dışı bırakıldı, bu yüzden fetch kullanman gerekecek!",
    "hu_HU": "A branch parancs le van tiltva ennél a szintnél, tehát a fetch-et kell használnod!",
    "az": "Bu bölüm üçün branch əmri deaktiv edilib, ona görə də fetch işlətməli olacaqsan!",
    "te_IN": "ఈ level కోసం branch command disabled, కాబట్టి fetch యూజ్ చేయాలి!",
    "hi_IN": "इस level में branch command disabled है, इसलिए आपको fetch इस्तेमाल करना पड़ेगा!",
    "bn_BD": "এই level-এ branch কমান্ড নিষ্ক্রিয় করা আছে, তাই তোমাকে fetch ব্যবহার করতে হবে!",
    "id_ID": "Perintah branch dinonaktifkan pada level ini, jadi kamu harus memakai fetch!"
  },
  "goalCheckReason": {
    "en_US": "Extra branches count as mistakes in this level. Besides matching the goal, you must not have any branch that the goal tree lacks, because removing a branch is part of the solution.",
    "ar": "تُعد الفروع الزائدة أخطاء في هذا المستوى. إضافةً إلى مطابقة الهدف، يجب ألا يكون لديك أي فرع غير موجود في شجرة الهدف، لأن حذف فرع جزء من الحل.",
    "bn_BD": "এই লেভেলে বাড়তি branch ভুল হিসেবে গণ্য হয়। লক্ষ্যের সাথে মেলানোর পাশাপাশি, লক্ষ্যের ট্রিতে নেই এমন কোনো branch তোমার থাকা চলবে না, কারণ branch মুছে ফেলা সমাধানের অংশ।",
    "hi_IN": "इस level में अतिरिक्त branches गलती मानी जाती हैं। goal से मेल खाने के साथ-साथ, आपके पास ऐसी कोई branch नहीं होनी चाहिए जो goal tree में नहीं है, क्योंकि branch हटाना हल का हिस्सा है।",
    "bg": "Излишните клонове се броят за грешки в това ниво. Освен да съвпада с целта, не трябва да имаш клон, който липсва в целевото дърво, защото изтриването на клон е част от решението.",
    "fa": "در این مرحله شاخه‌های اضافی اشتباه حساب می‌شن. علاوه بر مطابقت با هدف، نباید شاخه‌ای داشته باشی که تو درخت هدف نیست، چون حذف یک شاخه بخشی از راه‌حله.",
    "fr_FR": "Les branches en trop comptent comme des erreurs dans ce niveau. En plus de correspondre à l'objectif, vous ne devez avoir aucune branche absente de l'arbre cible, car supprimer une branche fait partie de la solution.",
    "de_DE": "Überzählige Branches zählen in diesem Level als Fehler. Neben der Übereinstimmung mit dem Ziel darf es keinen Branch geben, der im Zielbaum fehlt, denn das Löschen eines Branches gehört zur Lösung.",
    "es_AR": "Las ramas de más cuentan como errores en este nivel. Además de coincidir con el objetivo, no podés tener ninguna rama que el árbol objetivo no tenga, porque borrar una rama es parte de la solución.",
    "es_MX": "Las ramas de más cuentan como errores en este nivel. Además de coincidir con el objetivo, no debes tener ninguna rama que el árbol objetivo no tenga, porque borrar una rama es parte de la solución.",
    "es_ES": "Las ramas de más cuentan como errores en este nivel. Además de coincidir con el objetivo, no debes tener ninguna rama que el árbol objetivo no tenga, porque borrar una rama forma parte de la solución.",
    "pt_BR": "Branches extras contam como erros neste nível. Além de corresponder ao objetivo, você não pode ter nenhuma branch que a árvore do objetivo não tenha, pois remover uma branch faz parte da solução.",
    "pt_PT": "Branches a mais contam como erros neste nível. Além de corresponder ao objetivo, não podes ter nenhum branch que a árvore do objetivo não tenha, porque remover um branch faz parte da solução.",
    "gl": "As ramas sobrantes contan como erros neste nivel. Ademais de coincidir co obxectivo, non podes ter ningunha rama que non estea na árbore do obxectivo, porque eliminar unha rama forma parte da solución.",
    "zh_CN": "在本关中，多余的分支会被算作错误。除了与目标一致之外，你不能保留目标树中没有的任何分支，因为删除分支是解法的一部分。",
    "zh_TW": "在這個關卡中，多餘的 branch 會被視為錯誤。除了符合目標之外，你不能留下目標樹中沒有的任何 branch，因為刪除 branch 是解法的一部分。",
    "ja": "このレベルでは余分なブランチはミスとして扱われます。ゴールと一致させるだけでなく、ゴールのツリーにないブランチが残っていてはいけません。ブランチを削除することも解答の一部だからです。",
    "ro": "Ramurile în plus sunt considerate greșeli în acest nivel. Pe lângă potrivirea cu obiectivul, nu trebuie să ai nicio ramură care lipsește din arborele obiectiv, deoarece ștergerea unei ramuri face parte din soluție.",
    "ru_RU": "Лишние ветки в этом уровне считаются ошибкой. Кроме совпадения с целью, у тебя не должно быть ни одной ветки, которой нет в целевом дереве, ведь удаление ветки — часть решения.",
    "uk": "Зайві гілки в цьому рівні вважаються помилкою. Окрім збігу з ціллю, у тебе не має бути жодної гілки, якої немає в цільовому дереві, адже видалення гілки — частина розв'язку.",
    "ko": "이 레벨에서는 불필요한 브랜치가 실수로 간주됩니다. 목표와 일치하는 것뿐만 아니라, 목표 트리에 없는 브랜치가 있어서는 안 됩니다. 브랜치를 삭제하는 것도 해법의 일부이기 때문입니다.",
    "vi": "Ở cấp độ này, nhánh thừa bị tính là lỗi. Ngoài việc khớp với mục tiêu, bạn không được có nhánh nào mà cây mục tiêu không có, vì xóa nhánh là một phần của lời giải.",
    "sl_SI": "Odvečni branchi se v tej stopnji štejejo kot napake. Poleg ujemanja s ciljem ne smeš imeti nobenega brancha, ki ga ciljno drevo nima, ker je brisanje brancha del rešitve.",
    "pl": "Dodatkowe gałęzie są na tym poziomie błędem. Oprócz zgodności z celem nie możesz mieć żadnej gałęzi, której nie ma w drzewie docelowym, ponieważ usunięcie gałęzi jest częścią rozwiązania.",
    "it_IT": "In questo livello i rami in più contano come errori. Oltre a corrispondere all'obiettivo, non devi avere nessun ramo che l'albero obiettivo non ha, perché eliminare un ramo fa parte della soluzione.",
    "ta_IN": "இந்த நிலையில் கூடுதல் கிளைகள் தவறுகளாகக் கருதப்படும். இலக்குடன் பொருந்துவதுடன், இலக்கு மரத்தில் இல்லாத எந்தக் கிளையும் உங்களிடம் இருக்கக்கூடாது, ஏனெனில் கிளையை நீக்குவது தீர்வின் ஒரு பகுதி.",
    "te_IN": "ఈ స్థాయిలో అదనపు branches తప్పులుగా లెక్కించబడతాయి. లక్ష్యానికి సరిపోవడంతో పాటు, లక్ష్య ట్రీలో లేని ఏ branch మీ వద్ద ఉండకూడదు, ఎందుకంటే branch ను తొలగించడం పరిష్కారంలో భాగం.",
    "tr_TR": "Bu seviyede fazladan dallar hata sayılır. Hedefle eşleşmenin yanı sıra hedef ağaçta bulunmayan hiçbir dalınız olmamalıdır, çünkü bir dalı silmek çözümün parçasıdır.",
    "hu_HU": "Ezen a szinten a felesleges ágak hibának számítanak. A cél egyezésén túl nem lehet olyan ágad, amely a céli fában nincs meg, mert egy ág törlése a megoldás része.",
    "az": "Bu bölümdə artıq branch-lar səhv sayılır. Hədəfə uyğun olmaqdan əlavə, hədəf ağacında olmayan heç bir branch-ın olmamalıdır, çünki branch-ı silmək həllin bir hissəsidir.",
    "id_ID": "Branch tambahan dihitung sebagai kesalahan di level ini. Selain cocok dengan tujuan, kamu tidak boleh punya branch yang tidak ada di pohon tujuan, karena menghapus branch adalah bagian dari solusi."
  },
  "startDialog": {
    "en_US": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "### Oddities of `<source>`",
              "",
              "Git abuses the `<source>` parameter in two weird ways. These two abuses come from the fact that you can technically specify \"nothing\" as a valid `source` for both git push and git fetch. The way you specify nothing is via an empty argument:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Let's see what these do..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "What does pushing \"nothing\" to a remote branch do? It deletes it!"
            ],
            "afterMarkdowns": [
              "There, we successfully deleted the `foo` branch on remote by pushing the concept of \"nothing\" to it. That kinda makes sense..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Finally, fetching \"nothing\" to a place locally actually makes a new branch."
            ],
            "afterMarkdowns": [
              "Very odd / bizarre, but whatever. That's git for you!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "This is a quick level -- just delete one remote branch and create a new branch with `git fetch` to finish!"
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
              "### `<source>` की अजीब बातें",
              "",
              "Git `<source>` parameter का दो अजीब तरीक़ों से इस्तेमाल करता है। ये दोनों ख़्याल इस बात से आते हैं कि technically आप git push और git fetch दोनों के लिए \"कुछ नहीं\" भी एक valid `source` की तरह specify कर सकते हैं। कुछ नहीं specify करने का तरीक़ा है एक ख़ाली argument:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "चलो देखें ये क्या करते हैं..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "किसी remote branch पर \"कुछ नहीं\" push करने से क्या होता है? वो delete हो जाती है!"
            ],
            "afterMarkdowns": [
              "अच्छा, हमने \"कुछ नहीं\" का concept उस पर push करके remote की `foo` branch को successfully delete कर दिया। किसी तरह सही भी लगता है..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "आख़िर में, किसी local place पर \"कुछ नहीं\" fetch करने से असल में एक नई branch बन जाती है।"
            ],
            "afterMarkdowns": [
              "बहुत अजीब / विचित्र है, पर चलो। Git ऐसा ही है!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "ये एक छोटा level है -- बस एक remote branch delete करो और `git fetch` से एक नई branch बनाकर पूरा करो!"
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
              "### `<source>`-এর অদ্ভুত আচরণ",
              "",
              "Git `<source>` প্যারামিটারটাকে দুটো অদ্ভুত উপায়ে অপব্যবহার করে। এই দুটো অপব্যবহারের কারণ হলো, git push আর git fetch দুটোতেই প্রযুক্তিগতভাবে \"কিছুই না\"-কে বৈধ `source` হিসেবে দেওয়া যায়। \"কিছুই না\" নির্দিষ্ট করার উপায় হলো একটা ফাঁকা আর্গুমেন্ট:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "চলো দেখি এগুলো কী করে..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "একটা remote branch-এ \"কিছুই না\" push করলে কী হয়? সেটা মুছে যায়!"
            ],
            "afterMarkdowns": [
              "এই তো, \"কিছুই না\"-এর ধারণা push করে আমরা remote-এর `foo` branch সফলভাবে মুছে ফেললাম। বিষয়টা কিছুটা যুক্তিসংগতই লাগে..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "সবশেষে, লোকালি কোনো জায়গায় \"কিছুই না\" fetch করলে আসলে একটা নতুন branch তৈরি হয়ে যায়।"
            ],
            "afterMarkdowns": [
              "খুবই অদ্ভুত / উদ্ভট, কিন্তু যাই হোক। git এমনই!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "এটা একটা ছোট level -- শেষ করতে শুধু একটা remote branch মুছে ফেলো আর `git fetch` দিয়ে একটা নতুন branch তৈরি করো!"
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
              "### عجایب `<source>`",
              "",
              "گیت از پارامتر `<source>` به دو روش عجیب سوء استفاده می‌کند. این دو سوء استفاده از این واقعیت ناشی می‌شود که شما می‌توانید از نظر فنی \"هیچ چیز\" را به عنوان یک `source` معتبر هم برای git push و هم برای git fetch تعریف کنید. راه مشخص کردن هیچ چیز از طریق یک آرگومان خالی است:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "بیایید ببینیم این ها چه کار می کنند..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "push کردن \"هیچ چیز\" به یک شاخه ریموت چه کاری انجام می‌دهد؟ آن را حذف می‌کند!"
            ],
            "afterMarkdowns": [
              "اینجا، ما با موفقیت شاخه `foo` را در ریموت با push کردن مفهوم \"هیچ چیز\" به آن حذف کردیم. این تا حدودی منطقی به نظر می‌رسد..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "نهایتاً، fetch کردن \"هیچ چیز\" به یک مکان محلی در واقع یک شاخه جدید می‌سازد."
            ],
            "afterMarkdowns": [
              "بسیار عجیب / غریب، اما به هر حال. این گیت است دیگر!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "این یک مرحله سریع است -- فقط یک شاخه ریموت را حذف کنید و یک شاخه جدید با `git fetch` بسازید تا تمام شود!"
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
              "### Les bizarreries de `<source>`",
              "",
              "Git permet de faire deux choses contre-intuitives avec le paramètre `<source>`. Ces deux astuces viennent du fait que vous pouvez techniquement ne *rien* spécifier comme `source` valide pour git push et git fetch. Autrement dit laisser vide la partie gauche de la refspec (avant le deux-points) :",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Voyons ce que cela fait..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Qu'est-ce que produit l'envoi de \"rien\" sur une branche distante ? Cela la détruit !"
            ],
            "afterMarkdowns": [
              "Ici, nous avons brillamment supprimé  la branche `foo` du dépôt distant en lui envoyant le concept de \"rien\". Cela paraît à peu près logique..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ensuite, un fetch de \"rien\" dans un emplacement local crée une nouvelle branche."
            ],
            "afterMarkdowns": [
              "Très étrange, mais peu importe. C'est Git !"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "L'exercice pour ce niveau est simple : supprimez d'abord une branche distante puis terminez en en créant une nouvelle (locale) avec `git fetch` !"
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
              "### Rarezas de `<origen>`",
              "",
              "Git abusa del parámetro `<origen>` de dos extrañas maneras. Estos dos abusos vienen del hecho de que técnicamente podés especificar \"la nada\" como un `origen` válido tanto para git push como para git fetch. El modo de especificar la nada es a través de un parámetro vacío:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Veamos qué hacen estos..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "¿Qué hace el pushear \"nada\" a una rama remota? ¡La elimina!"
            ],
            "afterMarkdowns": [
              "Ahí está, borramos la rama `foo` exitosamente del remoto pusheándole el concepto de \"nada\". Tiene algo de sentido..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Finalmente, fetchear \"nada\" a un lugar local en realidad crea una nueva rama."
            ],
            "afterMarkdowns": [
              "Bastante bizarro, pero, meh, da igual. Así es git."
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este es un nivel rápido: simplemente borrá una rama remota y creá una nueva usando `git fetch` para completarlo."
            ]
          }
        }
      ]
    },
    "es_MX": "El comando branch está deshabilitado para este nivel, así que ¡vas a tener que usar fetch!",
    "es_ES": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "### Rarezas de `<origen>`",
              "",
              "Git abusa del parámetro `<origen>` de dos extrañas maneras. Estos dos abusos vienen del hecho de que técnicamente puedes especificar \"la nada\" como un `origen` válido tanto para git push como para git fetch. El modo de especificar la nada es a través de un parámetro vacío:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Veamos qué hacen estos..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "¿Qué hace el hacer push de \"nada\" a una rama remota? ¡La elimina!"
            ],
            "afterMarkdowns": [
              "Ahí está, eliminamos la rama `foo` exitosamente del remoto haciendo push con \"nada\". Tiene algo de sentido..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Finalmente, hacer fetch de \"nada\" a un lugar local en realidad crea una nueva rama."
            ],
            "afterMarkdowns": [
              "Bastante extraño, pero bueno, da igual. Así es git."
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este es un nivel breve: simplemente elimina una rama remota y crea una nueva usando `git fetch` para completarlo."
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
              "### Rarezas de `<origen>`",
              "",
              "Git abusa del parámetro `<origen>` de dos extrañas maneras. Estos dos abusos vienen del hecho de que técnicamente puedes especificar \"la nada\" como un `origen` válido tanto para git push como para git fetch. El modo de especificar la nada es a través de un parámetro vacío:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Veamos qué hacen estos..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "¿Qué hace el hacer push de \"nada\" a una rama remota? ¡La elimina!"
            ],
            "afterMarkdowns": [
              "Ahí está, eliminamos la rama `foo` exitosamente del remoto haciendo push con \"nada\". Tiene algo de sentido..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Finalmente, hacer fetch de \"nada\" a un lugar local en realidad crea una nueva rama."
            ],
            "afterMarkdowns": [
              "Bastante extraño, pero bueno, da igual. Así es git."
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este es un nivel breve: simplemente elimina una rama remota y crea una nueva usando `git fetch` para completarlo."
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
              "### Coisas estranhas do `<origem>`",
              "",
              "O Git abusa do parâmetro `<origem>` de duas formas estranhas. Esses dois abusos vem do fato de que tecnicamente você pode especificar \"nada\" como uma `origem` válida tanto para o git push como para o git fetch. A forma como você especifica \"nada\" é por meio de um argumento vazio:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Vejamos o que esses comandos fazem..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "O que fazer push de \"coisa nenhuma\" para uma branch remota significa? Deletar o branch!"
            ],
            "afterMarkdowns": [
              "Aqui, excluímos com sucesso a branch `foo` do repositório remoto por meio de um push de \"coisa nenhuma\" direcionado a ela. Até que faz sentido..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Finalmente, fazer um fetch de \"coisa nenhuma\" para uma referência local cria um nova branch."
            ],
            "afterMarkdowns": [
              "Bastante estranho / bizarro, mas de qualquer forma. É assim que o Git é!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este é um nível rápido de resolver -- basta remover uma branch remota com `git push` e criar uma nova branch local com `git fetch` para terminar!"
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
              "### Esquisitices do `<source>`",
              "",
              "O git abusa do parâmetro `<source>` de duas formas estranhas. Estes dois abusos vêm do facto de, tecnicamente, podermos indicar \"nada\" como `source` válido tanto no git push como no git fetch. Para indicar nada, usa-se um argumento vazio:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Vamos ver o que fazem..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "O que acontece quando fazes push de \"nada\" para um branch remoto? Apaga-o!"
            ],
            "afterMarkdowns": [
              "Pronto, apagámos com sucesso o branch `foo` no repositório remoto ao fazer push do conceito de \"nada\" para ele. Até faz algum sentido..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Por fim, fazer fetch de \"nada\" para um sítio local cria um branch novo."
            ],
            "afterMarkdowns": [
              "Muito estranho / bizarro, mas pronto. Coisas do git!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este nível é rápido -- basta apagares um branch remoto e criares um branch novo com `git fetch` para terminar!"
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
              "### Rarezas do `<orixe>`",
              "",
              "Git abusa do parámetro `<orixe>` de dúas maneiras extranas. Estos dous abusos veñen do feito de que técnicamente podes especificar \"á nada\" como un `orixe` válido tanto para git push como para git fetch. O modo de especificar a nada é a través dun parámetro vacío:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Vexamos qué fan..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "¿Qué fai cando se empurra a \"nada\" a unha rama remota? ¡Eliminaa!"
            ],
            "afterMarkdowns": [
              "Ahí está, borramos a rama `foo` exitosamente do remoto empurrando o concepto da \"nada\". Ten algo de sentido..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Finalmente, descargar a \"nada\" a un lugar local na realidade crea unha nova rama."
            ],
            "afterMarkdowns": [
              "Bastante bizarro, pero, meh, da igual. Así é git."
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Este é un nivel rápido: simplemente borra unha rama remota e crea unha nova empregando `git fetch` para completalo."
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
              "###`<source>` 奇怪的地方",
              "",
              "在兩個奇怪的情況下，git 不使用 `<source>` 參數，事實上，在`git push`以及`git fetch`的情況下，可以允許你\"不用\"指定` source`，你可以藉由把參數留空，來表示你不想指定 source：",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "讓我們來看看這些在做什麼..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "當*沒有*指定 source 的時候，`push` 對於 remote branch 做了什麼？`push`把它刪除掉了！"
            ],
            "afterMarkdowns": [
              "看吧，我們藉由把 source \"留空\"，成功用 `push` 刪除了 `foo` branch，這合理吧..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "最後，對於 `fetch` 來說，source \"留空\" 表示我們要在 local 上建立一個新的 branch。"
            ],
            "afterMarkdowns": [
              "很奇怪吧！但那正是 git 為你做的事情！"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "這是一個很簡單的關卡，只需要利用 `git push` 刪除一個 remote 的 branch，並且利用 `git fetch` 建立一個新的 local 的 branch！"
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
              "### 古怪的 `<source>`",
              "",
              "Git 有两种关于 `<source>` 的用法是比较诡异的，即你可以在 git push 或 git fetch 时不指定任何 `source`，方法就是仅保留冒号和 destination 部分，source 部分留空。",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "我们分别来看一下这两条命令的作用……"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "如果 push 空 <source> 到远程仓库会如何呢？它会删除远程仓库中的分支！"
            ],
            "afterMarkdowns": [
              "就是这样子, 我们通过给 push 传空值 source，成功删除了远程仓库中的 `foo` 分支, 这真有意思..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "如果 fetch 空 <source> 到本地，会在本地创建一个新分支。"
            ],
            "afterMarkdowns": [
              "很神奇吧！但无论怎么说, 这就是 Git！"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "这个关卡很容易 —— 只要删除一个远程的分支, 再用 `git fetch` 在本地创建一个新分支就可以了！"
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
              "### Die Eigentümlichkeiten von `<Quelle>`",
              "",
              "Git \"missbraucht\" den `<Quelle>`-Parameter in zwei Fällen. Dies rührt daher, dass man technisch gesehen \"nichts\" als gültige `<Quelle>` sowohl für `git push` als auch für `git fetch` angeben kann. Das macht man so:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Schauen wir, was das bewirkt ..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Was passiert, wenn man \"nichts\" auf einen entfernten Branch pusht? Er wird gelöscht!"
            ],
            "afterMarkdowns": [
              "Und schon haben wir `foo` erfolgreich auf dem Remote gelöscht, weil wir \"Leere\" darauf geschoben haben. Ist auf seine Weise irgendwie logisch ..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Und weiter: indem man \"nichts\" von einem Remote in sein lokales Repository zieht, erstellt man tatsächlich einen neuen Branch."
            ],
            "afterMarkdowns": [
              "Ziemlich abgefahren / bizarr, aber was soll's. Das ist halt Git."
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Das ist ein kurzer Level -- lösch einfach den Remote Branch und erstelle einen neuen Branch mit `git fetch`, um ihn zu lösen."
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
              "### `<source>`の変わり種",
              "",
              "Gitは`git push`や`git fetch`の引数としてsourceに何も指定しないことで悪用することができます。",
              "",
              "何も指定しない方法は次のようにsourceに空の引数を渡すことです。",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "こうするとどうなるでしょうか..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "リモートブランチに「無」をpushするとどうなるでしょうか？",
              "",
              "結果はそのブランチが削除されてしまいます！"
            ],
            "afterMarkdowns": [
              "「無」という概念をブランチに押し付けることで、リモートの`foo`ブランチを削除することに成功しました。"
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "最後に「無」をローカル上に`fetch`すると、実際に新しいブランチが作られます。"
            ],
            "afterMarkdowns": [
              "非常に奇妙ですが、気にする程のことでもありません。"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "このレベルは難しくありません！リモートのブランチを削除して`git fetch`で新しいブランチを作成するだけで完了します。"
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
              "### Ciudățenii ale `<sursă>`",
              "",
              "Git abuzează parametrul `<sursă>` în două moduri ciudate. Aceste abuzuri vin din faptul că poți specifica tehnic \"nimic\" ca o `sursă` validă atât pentru git push cât și pentru git fetch. Modul în care specifici nimic este printr-un argument gol:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Să vedem ce fac acestea..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Ce face git push cu \"nimic\" către o ramură remote? O șterge!"
            ],
            "afterMarkdowns": [
              "Aici, am șters cu succes ramura `foo` de pe remote prin împingerea conceptului de \"nimic\" către ea. Asta are oarecum sens..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "În cele din urmă, făcând fetch \"nimicului\" într-un loc local creează de fapt o ramură nouă."
            ],
            "afterMarkdowns": [
              "Foarte ciudat / bizar, dar nu contează. Așa este git-ul!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Aceasta este un nivel mic -- pur și simplu șterge o ramură remote și creează o nouă ramură locală folosind `git fetch` pentru a termina!"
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
              "### Странностите на `<source>`",
              "",
              "Git злоупотребява с параметъра `<source>` по два странни начина. Тези две злоупотреби идват от факта, че технически можеш да посочиш \"нищо\" (nothing) като валиден `source` както за git push, така и за git fetch. Начинът да посочиш нищо е чрез празен аргумент:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Нека видим какво правят те..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Какво прави push-ването на \"нищо\" към отдалечен клон? Изтрива го!"
            ],
            "afterMarkdowns": [
              "Ето, успешно изтрихме клона `foo` в отдалеченото хранилище, като push-нахме концепцията за \"нищо\" към него. Това донякъде има смисъл..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "И накрая, fetch-ването на \"нищо\" към локално място всъщност създава нов клон."
            ],
            "afterMarkdowns": [
              "Много странно / причудливо, но както и да е. Това е git за теб!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Това е бързо ниво -- просто изтрий един отдалечен клон и създай нов клон с `git fetch`, за да приключиш!"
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
              "### Странный `<источник>`",
              "",
              "Git использует параметр `<источник>` странным образом. Странность заключается в том, что Вы можете оставить пустым параметр `<источник>` для команд git push и git fetch:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Посмотрим, что же из этого выйдет..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Что же будет с веткой, на которую мы делаем git push с пустым аргументом `<источник>`? Она будет удалена!"
            ],
            "afterMarkdowns": [
              "Как видите, мы удалили ветку `foo` в удаленном репозитории, попытавшить протолкнуть(git push) в неё \"ничего\"."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Наконец, если мы попытаемся притянуть изменения(git fetch) из \"ничего\" к нам в локальный репозиторий, то это создаст у нас новую ветку"
            ],
            "afterMarkdowns": [
              "Вот такой вот чудной git!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Это легкое упражнение - нужно всего лишь удалить одну ветку в удаленном репозитории и создать новую ветку в локальном, с помощью команд `git push` и `git fetch` соответственно!"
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
              "###`<source>`의 이상함",
              "",
              "Git은 `<source>` 인자를 두가지 방법으로 이상하게 사용합니다. 이 두가지 오용은 여러분이 git push와 git fetch에 `source`에 \"없음\"을 지정할 수 있기 때문에 나타납니다. \"없음\"을 지정하는 방법은 인자로 아무것도 안쓰면 됩니다:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "위에 처럼 말이죠, 뭘 할 수 있는지 확인해봅시다..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "\"없음\"을 원격 브랜치로 push하면 무엇을 할까요? 원격저장소의 그 브랜치를 삭제합니다!"
            ],
            "afterMarkdowns": [
              "됐습니다, 원격 저장소의 `foo`브랜치를 성공적으로 삭제했습니다. \"없음\"을 push한다는것이 이것을 이뤘습니다. 흠 말이 되는것 같네요 null을 push했어요..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "마지막으로, \"nothing\"을 fetch하면 로컬에 새 브랜치를 만듭니다"
            ],
            "afterMarkdowns": [
              "기괴합니다... 뭐어때요. git이 이런데요 뭐!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "이번 레벨은 금방 넘어가는 레벨입니다 -- 원격저장소의 브랜치하나를 삭제하고 `git fetch`를 이용해서 새 브랜치를 만들어보세요!"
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
              "### Неочевидні способи використання `<source>`",
              "",
              "Git має два хитрі способи використання `<source>`. Обидва випливають з факту, що формально (і цілком легально) Ви можете не вказувати джерело (`source`) як для git push так і для git fetch. Ось, як саме Ви можете це зробити:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Погляньмо, що в результаті вийде..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Що буде, якщо спробувати запушити \"ніщо\" у гілку віддаленого репозиторію? Git її видалить!"
            ],
            "afterMarkdowns": [
              "Ось, ми успішно видалили гілку `foo` на віддаленому сервері, запушивши в неї \"ніщо\". Ну, ніби все правильно..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "І останнє, завантаження \"нічого\" в локальний репозиторій створює нову гілку"
            ],
            "afterMarkdowns": [
              "Дуже дивно, але такий він, git!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Це швидкий рівень -- просто видаліть одну віддалену гілку і створіть нову локальну гілку, використовуючи `git fetch`!"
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
              "### Sự kỳ quặc của `<nguồn>`",
              "",
              "Git lợi dụng tham số `<nguồn>` theo 2 cách khá dị. Hai cách lợi dụng này bắt nguồn từ thực tế là bạn có thể \"không chỉ định\" `nguồn` cho cả git push và git fetch. Bạn có thể làm điều này bằng cách để trống tham số như sau:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Hãy xem thử 2 câu lệnh này làm việc gì..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Nếu ta đẩy \"không gì cả\" lên một nhánh từ xa thì nó sẽ làm gì? Nó xóa nhánh đó!"
            ],
            "afterMarkdowns": [
              "Đó, ta đã xóa thành công nhánh `foo` trên kho chứa từ xa bằng cách đẩy \"không gì cả\" lên nó. Khá là hợp lý..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Cuối cùng, nạp \"không gì cả\" vào một kho chứa cục bộ thực tế sẽ tạo ra một nhánh mới"
            ],
            "afterMarkdowns": [
              "Khá là quái và dị. Nhưng mà đó là những gì Git làm!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ở cấp độ đơn giản này -- bạn chỉ cần xóa một nhánh từ xa và tạo ra một nhánh mới với `git fetch` để hoàn thành!"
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
              "### Čudnosti `<izvora>`",
              "",
              "Git zlorablja `<izvor>` parameter na dva čudna načina. Te dve zlorabi nastaneta iz dejstva, da lahko tehnično določiš \"nič\" kot veljaven `izvor` za git push in git fetch. Način, da določiš nič je z uporabo praznega argumenta:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Poglejmo, kaj to naredi ..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Kaj naredi pushanje \"ničesar\" na oddaljen branch? Izbriše ga!"
            ],
            "afterMarkdowns": [
              "Tako, uspešno smo izbrisali `foo` branch na oddaljenem repotu s konceptom pushanja \"ničesar\" nanj. To ima nekako smisel ..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "In končno, fetchanje \"ničesar\" lokalno dejansko naredi nov branch."
            ],
            "afterMarkdowns": [
              "Zelo čudno / bizarno, ampak kakorkoli. Tak je git!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "To je hitra stopnja -- samo izbriši en oddaljen branch in naredi novega z `git fetch`, da zaključiš!"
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
              "### Osobliwości `<source>`",
              "",
              "Git pozwala wykorzystać parametr `<source>` (źródło) na dwa osobliwe sposoby. Oba są dziwaczne dlatego, że - technicznie rzecz biorąc - możesz określić \"nic\" jako poprawne `źródło` zarówno dla `git push`, jak i `git fetch`. Tę \"nicość\" określasz za pomocą pustego argumentu:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Zobaczmy, co z tego wyniknie..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Co daje wypchnięcie \"nicości\" na zdalną gałąź? Usuwa ją!"
            ],
            "afterMarkdowns": [
              "Oto właśnie usunęliśmy skutecznie gałąź `foo` na zdalnym repozytorium, wypychając do niej ideę \"nicości\". To nawet ma jakiś sens..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Natomiast ściągnięcie \"nicości\" za pomocą fetch do lokalnego miejsca tworzy nową gałąź."
            ],
            "afterMarkdowns": [
              "Osobliwe i dziwaczne, ale nic nie poradzisz... Git tak ma!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "To jest krótki poziom -- żeby go ukończyć, po prostu usuń jedną zdalną gałąź i stwórz jedną nową, używając `git fetch`!"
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
              "### Stranezze di `<source>`",
              "",
              "Git abusa del parametro `<source>` in due strani modi. Questi due abusi derivano dal fatto che tu puoi tecnicamente specificare \"nulla\" come una fonte valida sia per git push che per git fetch. Si può fare ciò lasciando il parametro vuoto:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Vediamo cosa fanno questi..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "In cosa consiste il caricare \"nulla\" ad un ramo remoto? Lo elimina!"
            ],
            "afterMarkdowns": [
              "Ecco, abbiamo eliminato con successo il ramo `foo` avendovi caricato il concetto di \"nulla\". Ha senso effettivamente..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Infine, scaricare il \"nulla\" in una posizione locale va a creare un nuovo ramo."
            ],
            "afterMarkdowns": [
              "Molto strano, ma vabbé. Questo e altro da git!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Questo è un livello rapido -- elimina un ramo remoto e creane uno localmente tramite `git fetch` per terminare il livello!"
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
              "### `<source>` Tuhaflıkları",
              "",
              "Git, `<source>` parametresini iki tuhaf şekilde kullanır. Bu iki tuhaf kullanım, teknik olarak git push ve git fetch için \"hiçbir şey\"i geçerli bir `source` olarak belirleyebilmenizi sağlayan bir durumdan kaynaklanır. Hiçbir şey belirlemenin yolu, boş bir argüman kullanmaktır:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Hadi bunların ne yaptığını görelim..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "\"Hiçbir şeyi\" uzak bir dala push yapmak ne yapar? Onu siler!"
            ],
            "afterMarkdowns": [
              "İşte, \"hiçbir şeyi\" uzak bir dala push yaparak `foo` dalını başarıyla sildik. Bu bir anlam taşıyor gibi... "
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Son olarak, \"hiçbir şey\"i bir yere fetch yapmak, aslında yeni bir dal oluşturur."
            ],
            "afterMarkdowns": [
              "Çok garip / tuhaf, ama neyse. Git işte böyle!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu hızlı bir seviye -- sadece bir uzak dalı sil ve `git fetch` ile yeni bir dal oluşturmayı bitir!"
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
              "### A `<source>` különlegességei",
              "",
              "A git a `<source>` paramétert kétféle furcsa módon \"abúzolja\". Ez a két eset abból adódik, hogy technikailag megadhatsz \"semmit\" érvényes `source`-ként mind a git push, mind a git fetch esetén. A semmit egy üres argumentummal adod meg:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Nézzük meg, mit csinálnak..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Mit csinál a \"semmi\" pusholása egy távoli ágra? Törli azt!"
            ],
            "afterMarkdowns": [
              "Nos, sikeresen töröltük a `foo` ágat a távoliban azzal, hogy \"semmit\" pusholtunk rá. Ez valamelyest logikus..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Végül a \"semmi\" fetchelése egy helyi helyre valójában egy új ágat hoz létre."
            ],
            "afterMarkdowns": [
              "Nagyon furcsa/különös, de mindegy. Ez a git!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ez egy gyors szint -- csak törölj egy távoli ágat, és hozz létre egy új ágat a `git fetch`-csel a befejezéshez!"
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
              "### `<mənbə>`-nin qəribəlikləri",
              "",
              "Git `<mənbə>` parametrindən iki qəribə üsulla sui-istifadə edir. Bu iki sui-istifadə ondan qaynaqlanır ki, sən texniki olaraq həm git push, həm də git fetch üçün etibarlı `mənbə` kimi \"heçlik\" göstərə bilərsən. Heçliyi boş bir arqumentlə göstərirsən:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Gəl bunların nə etdiyinə baxaq..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Remote branch-a \"heçlik\" push etmək nə edir? Onu silir!"
            ],
            "afterMarkdowns": [
              "Budur, ona \"heçlik\" anlayışını push etməklə remote-dakı `foo` branch-ını uğurla sildik. Bu, bir növ məntiqlidir..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git fakeTeamwork foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Nəhayət, lokal olaraq bir yerə \"heçlik\" fetch etmək əslində yeni bir branch yaradır."
            ],
            "afterMarkdowns": [
              "Çox qəribə / əcaib, amma nə olacaq ki. Bax, git belə şeydir!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Bu, qısa bir bölümdür -- bitirmək üçün sadəcə bir remote branch-ı sil və `git fetch` ilə yeni bir branch yarat!"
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
              "## Source of Nothing!",
              "",
              "ఇప్పటివరకు, push arguments తో specific commits ను specific branches కు push చేశాం. కానీ source ని ఖాళీగా వదిలివేస్తే ఏమవుతుందో చూద్దాం!"
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "ముందుగా, source ఖాళీగా ఉంచి remote branch ను delete చేయడం ఎలాగో చూద్దాం:"
            ],
            "afterMarkdowns": [
              "చూశావా! `foo` branch remote నుండి delete అయింది."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git fakeTeamwork foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "చివరగా, లోకల్ గా ఎక్కడికీ \"శూన్యం\" fetch చేయడం నిజానికి కొత్త branch సృష్టిస్తుంది."
            ],
            "afterMarkdowns": [
              "చాలా weird / strange గా ఉంది, కానీ git అలానే పనిచేస్తుంది!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "ఇది short level — పూర్తి చేయడానికి కేవలం remote branch ను delete చేసి, `git fetch` తో కొత్త branch సృష్టించు!"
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
              "### Keunikan `<source>`",
              "",
              "Git memanfaatkan parameter `<source>` dengan dua cara yang cukup unik. Kedua trik ini berasal dari fakta bahwa secara teknis kamu bisa menyebut \"kosong\" (nothing) sebagai `source` yang valid pada `git push` maupun `git fetch`. Caranya dengan mengosongkan bagian sebelum titik dua:",
              "",
              "* `git push origin :side`",
              "* `git fetch origin :bugFix`",
              "",
              "Mari lihat apa fungsi keduanya..."
            ]
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Apa yang terjadi kalau kita men-push \"kosong\" ke sebuah branch di remote? Ia menghapusnya!"
            ],
            "afterMarkdowns": [
              "Beres, kita berhasil menghapus branch `foo` di remote dengan men-push konsep \"kosong\" ke sana. Cukup masuk akal juga ya..."
            ],
            "command": "git push origin :foo",
            "beforeCommand": "git fakeCreateRemote; git push origin main:foo"
          }
        },
        {
          "type": "GitDemonstrationView",
          "options": {
            "beforeMarkdowns": [
              "Terakhir, men-fetch \"kosong\" ke sebuah lokasi di lokal justru membuat branch baru."
            ],
            "afterMarkdowns": [
              "Agak aneh dan nyeleneh memang, tapi begitulah git!"
            ],
            "command": "git fetch origin :bar",
            "beforeCommand": "git fakeCreateRemote"
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ini level cepat -- cukup hapus satu branch di remote dan buat satu branch baru dengan `git fetch` untuk menyelesaikannya!"
            ]
          }
        }
      ]
    }
  }
};
