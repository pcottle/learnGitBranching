exports.level = {
  "goalTreeString": '{"branches":{"main":{"target":"C2","id":"main"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2","changedFiles":["app.js"]}},"tags":{},"HEAD":{"target":"main","id":"HEAD"},"workingChanges":{"secret.env":"modified"}}',
  "compareWorkingChanges": true,
  "solutionCommand": "git restore --staged secret.env;git restore experiment.js;git commit",
  "startTree": '{"branches":{"main":{"target":"C1","id":"main"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"},"workingChanges":{"app.js":"staged","secret.env":"staged","experiment.js":"modified"}}',
  "name": {
    "en_US": "Undoing with git restore",
    "bn_BD": "git restore দিয়ে পরিবর্তন ফিরিয়ে নেওয়া",
    "de_DE": "Rückgängig machen mit git restore",
    "fr_FR": "Annuler avec git restore",
    "zh_CN": "使用 git restore 撤销修改",
    "zh_TW": "使用 git restore 復原變更",
    "pt_BR": "Desfazendo com git restore",
    "pt_PT": "Desfazer com git restore",
    "ru_RU": "Отмена изменений с помощью git restore",
    "tr_TR": "git restore ile Geri Alma",
    "vi": "Hoàn tác bằng git restore",
    "uk": "Скасування змін за допомогою git restore",
    "te_IN": "git restore తో అన్‌డూ చేయడం",
    "hi_IN": "git restore से अनडू करना",
    "ko": "git restore로 되돌리기",
    "it_IT": "Annullare le modifiche con git restore",
    "es_ES": "Deshacer con git restore",
    "es_AR": "Deshacer con git restore",
    "ja": "git restoreで変更を元に戻す",
    "id_ID": "Membatalkan dengan git restore",
    "pl": "Cofanie zmian za pomocą git restore"
  },
  "hint": {
    "en_US": "Unstage with `git restore --staged secret.env`, throw away the experiment with `git restore experiment.js`, then `git commit`.",
    "bn_BD": "`git restore --staged secret.env` দিয়ে unstage করো, `git restore experiment.js` দিয়ে experiment ফেলে দাও, তারপর `git commit` করো।",
    "de_DE": "Entferne `secret.env` aus der Staging Area mit `git restore --staged secret.env`, verwerfe die Änderungen an experiment mit `git restore experiment.js`, dann mach einen Commit mit `git commit`.",
    "fr_FR": "Retirez de l'index avec `git restore --staged secret.env`, jetez l'expérience avec `git restore experiment.js`, puis `git commit`.",
    "zh_CN": "使用 `git restore --staged secret.env` 取消暂存，使用 `git restore experiment.js` 丢弃实验性修改，然后执行 `git commit`。",
    "zh_TW": "使用 `git restore --staged secret.env` 取消暫存，使用 `git restore experiment.js` 捨棄實驗性變更，然後執行 `git commit`。",
    "pt_BR": "Tire do staging com `git restore --staged secret.env`, jogue fora o experimento com `git restore experiment.js` e depois faça `git commit`.",
    "pt_PT": "Tira do staging com `git restore --staged secret.env`, deita fora a experiência com `git restore experiment.js` e depois faz `git commit`.",
    "ru_RU": "Уберите из подготовленной области с помощью `git restore --staged secret.env`, отбросьте эксперимент командой `git restore experiment.js`, а затем выполните `git commit`.",
    "tr_TR": "`git restore --staged secret.env` ile stage'den çıkarın, `git restore experiment.js` ile denemeyi çöpe atın, sonra `git commit` yapın.",
    "vi": "Loại bỏ khỏi staging với `git restore --staged secret.env`, vứt bỏ thử nghiệm với `git restore experiment.js`, sau đó `git commit`.",
    "uk": "Приберіть файл з індексу за допомогою `git restore --staged secret.env`, відкиньте експеримент командою `git restore experiment.js`, а потім виконайте `git commit`.",
    "te_IN": "`git restore --staged secret.env` తో stage నుండి తీసివేయి, `git restore experiment.js` తో experiment ను పారేయి, తర్వాత `git commit` చేయి.",
    "hi_IN": "`git restore --staged secret.env` से stage से हटाओ, `git restore experiment.js` से experiment फेंक दो, फिर `git commit` करो।",
    "it_IT": "Rimuovi dallo staging con `git restore --staged secret.env`, scarta l'esperimento con `git restore experiment.js`, quindi esegui `git commit`.",
    "ko": "`git restore --staged secret.env`로 스테이징을 해제하고, `git restore experiment.js`로 실험의 변경 사항을 버린 다음 `git commit`하세요.",
    "es_ES": "Quita `secret.env` de staging con `git restore --staged secret.env`, descarta el experimento con `git restore experiment.js`, y luego haz `git commit`.",
    "es_AR": "Quitá `secret.env` de staging con `git restore --staged secret.env`, descartá el experimento con `git restore experiment.js`, y luego hacé `git commit`.",
    "ja": "`git restore --staged secret.env`でステージングを解除し、`git restore experiment.js`で試しに行った変更を破棄してから、`git commit`を実行してください。",
    "id_ID": "Unstage dengan `git restore --staged secret.env`, buang eksperimen dengan `git restore experiment.js`, lalu `git commit`.",
    "pl": "Wycofaj zmiany z indeksu za pomocą `git restore --staged secret.env`, odrzuć eksperyment poleceniem `git restore experiment.js`, a następnie wykonaj `git commit`."
  },
  "startDialog": {
    "en_US": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## Undoing with `git restore`",
              "",
              "Everybody makes a little mess sometimes. You stage a file you didn't mean to, or start an experiment you'd rather throw away. `git restore` is the modern, purpose-built undo button for your working directory and staging area.",
              "",
              "It comes in two flavors:",
              "",
              "* `git restore --staged <file>`: **unstage** a file (move it back out of the staging area, keeping your edits)",
              "* `git restore <file>`: **discard** your edits to a file entirely (careful, this throws the changes away!)",
              "",
              "*(These replace the older `git reset HEAD <file>` and `git checkout -- <file>` tricks. Same idea, much clearer names.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Here's the mess on your desk right now:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "You want to commit `app.js`, but `secret.env` got staged early by accident (it should be a commit on top), so lets save that for later. Also the `experiment.js` changes did not work so lets throw that out entirely."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Tidy up, then commit:",
              "",
              "* Unstage the secret: `git restore --staged secret.env`",
              "* Discard the experiment: `git restore experiment.js`",
              "* Commit what's left: `git commit`",
              "",
              "That lands one clean commit, with only the work you meant to keep."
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
              "## `git restore` দিয়ে পরিবর্তন ফিরিয়ে নেওয়া",
              "",
              "মাঝেমধ্যে সবাই একটু গোলমাল করে ফেলে। হয়তো ভুল করে একটি ফাইল stage করে ফেলেছ, কিংবা এমন একটি experiment শুরু করেছ যা ফেলে দিতে চাও। `git restore` হলো তোমার working directory ও staging area-র জন্য আধুনিক, বিশেষভাবে তৈরি undo বোতাম।",
              "",
              "এটি দুই রকমে আসে:",
              "",
              "* `git restore --staged <file>`: একটি ফাইল **unstage** করে (ফাইলটি staging area থেকে বের করে আনে, তোমার edit-গুলো থেকে যায়)",
              "* `git restore <file>`: একটি ফাইলের সব edit পুরোপুরি **discard** করে (সাবধান, এতে পরিবর্তনগুলো মুছে যায়!)",
              "",
              "*(এগুলো পুরনো `git reset HEAD <file>` ও `git checkout -- <file>` কৌশলের জায়গা নেয়। ধারণা একই, নামগুলো অনেক পরিষ্কার।)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "তোমার ডেস্কে এখন যে অগোছালো অবস্থা:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "তুমি `app.js` commit করতে চাও, কিন্তু `secret.env` ভুল করে আগেই stage হয়ে গেছে (এটি আলাদা একটি commit-এ আসা উচিত), তাই সেটি পরের জন্য রেখে দিই। আর `experiment.js`-এর পরিবর্তনগুলো কাজ করেনি, তাই ওটা পুরোপুরি ফেলে দিই।"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "গুছিয়ে নাও, তারপর commit করো:",
              "",
              "* গোপন ফাইলটি unstage করো: `git restore --staged secret.env`",
              "* experiment বাতিল করো: `git restore experiment.js`",
              "* যা বাকি আছে তা commit করো: `git commit`",
              "",
              "এতে একটি পরিষ্কার commit তৈরি হয়, যেখানে শুধু সেই কাজই থাকে যা তুমি রাখতে চেয়েছিলে।"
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
              "## `git restore` से अनडू करना",
              "",
              "कभी-कभी सब थोड़ा-बहुत गड़बड़ कर देते हैं। कभी गलती से कोई file stage कर देते हैं, या कोई experiment शुरू कर देते हैं जिसे फेंकना है। `git restore` आपके working directory और staging area के लिए बना, आधुनिक undo button है।",
              "",
              "यह दो तरीकों से आता है:",
              "",
              "* `git restore --staged <file>`: किसी file को **unstage** करो (उसे staging area से बाहर निकालो, आपके edits सुरक्षित रहते हैं)",
              "* `git restore <file>`: किसी file के आपके सारे edits पूरी तरह **discard** करो (सावधान, इससे changes हमेशा के लिए चले जाते हैं!)",
              "",
              "*(ये पुराने `git reset HEAD <file>` और `git checkout -- <file>` tricks की जगह लेते हैं। वही idea, पर नाम कहीं साफ हैं।)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "अभी आपकी मेज़ पर यह गड़बड़ पड़ी है:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "आप `app.js` को commit करना चाहते हैं, लेकिन `secret.env` गलती से पहले ही stage हो गया (उसे ऊपर एक अलग commit में आना चाहिए), तो उसे बाद के लिए रोक लेते हैं। और `experiment.js` के changes काम नहीं आए, तो उसे पूरी तरह फेंक देते हैं।"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "पहले सफाई करो, फिर commit करो:",
              "",
              "* Secret को unstage करो: `git restore --staged secret.env`",
              "* Experiment को discard करो: `git restore experiment.js`",
              "* जो बचा है उसे commit करो: `git commit`",
              "",
              "इससे एक साफ commit बनती है, जिसमें सिर्फ वही work है जो आप रखना चाहते थे।"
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
              "## Annullare le modifiche con `git restore`",
              "",
              "A tutti capita di fare un po' di confusione a volte. Aggiungi allo staging un file che non volevi, o inizi un esperimento che preferiresti scartare. `git restore` è il pulsante \"annulla\" moderno e appositamente progettato per la tua working directory e la staging area.",
              "",
              "Puoi usarlo in due modi:",
              "",
              "* `git restore --staged <file>`: **rimuove dallo staging** un file (lo sposta fuori dalla staging area, mantenendo le tue modifiche)",
              "* `git restore <file>`: **scarta** completamente le modifiche apportate a un file (attenzione, questo butta via i cambiamenti!)",
              "",
              "*(Questi comandi sostituiscono i vecchi trucchi `git reset HEAD <file>` e `git checkout -- <file>`. Stessa idea, ma con nomi molto più chiari.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ecco la situazione sulla tua scrivania in questo momento:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "Vuoi eseguire il commit di `app.js`, ma `secret.env` è stato aggiunto allo staging in anticipo per errore (dovrebbe essere un commit a parte), quindi teniamolo da parte per dopo. Inoltre, le modifiche in `experiment.js` non hanno funzionato, quindi scartiamole del tutto."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Metti in ordine e poi fai il commit:",
              "",
              "* Rimuovi il segreto dallo staging: `git restore --staged secret.env`",
              "* Scarta l'esperimento: `git restore experiment.js`",
              "* Fai il commit di ciò che resta: `git commit`",
              "",
              "Questo produrrà un unico commit pulito, contenente solo il lavoro che intendevi mantenere."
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
              "## Rückgängig machen mit `git restore`",
              "",
              "Jeder ist mal unachtsam und verursacht etwas Chaos. Man fügt versehentlich eine Datei zur Staging Area hinzu oder macht ein kleines Experiment, das man lieber wieder verwirft. `git restore` ist der moderne, genau dafür gemachte Weg solche Sachen rückgängig zu machen. Er ist nutzbar im Arbeitsbereich und in der Staging Area.",
              "",
              "Du kannst es auf zwei Arten nutzen:",
              "",
              "* `git restore --staged <Datei>`: **entferne** eine Datei aus der Staging Area, wobei die Änderung an der Datei aber erhalten bleibt.",
              "* `git restore <Datei>`: **verwerfe** deine Änderungen komplett (sei vorsichtig, alle deine Änderungen sind dann wirklich weg!)",
              "",
              "*(Diese zwei Befehle ersetzen die älteren `git reset HEAD <Datei>` und `git checkout -- <Datei>` Tricks. Gleiche Funktion, aber klarere Namen.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Wir haben hier so ein kleines Durcheinander:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "Du möchtest `app.js` committen, aber hast `secret.env` auch versehentlich in die Staging Area geschoben (es müsste eigentlich zum Commit davor gehören), aber lass uns das später machen. Außerdem hast du ein kleines Experiment in `experiment.js` probiert. Aber das hat nicht so geklappt, wie du es dir vorgestellt hast, also lass uns das komplett verwerfen."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Kümmere dich um das kleine Chaos, dann committe:",
              "",
              "* Entferne das secret aus der Staging Area: `git restore --staged secret.env`",
              "* Verwerfe das kleine Experiment: `git restore experiment.js`",
              "* Committe den Rest: `git commit`",
              "",
              "Das resultiert in einem sauberen Commit, der nur das enthält, was du wirklich drin haben wolltest."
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
              "## Annuler avec `git restore`",
              "",
              "Tout le monde fait un peu de bazar de temps en temps. Vous indexez un fichier par erreur, ou vous commencez une expérience que vous préférez jeter. `git restore` est le bouton d'annulation moderne, conçu pour le répertoire de travail et la zone de staging.",
              "",
              "Il existe en deux versions :",
              "",
              "* `git restore --staged <file>` : **retirer de l'index** un fichier (le sortir de la zone de staging, en gardant vos modifications)",
              "* `git restore <file>` : **abandonner** entièrement vos modifications sur un fichier (attention, cela jette les changements !)",
              "",
              "*(Ces commandes remplacent les anciens tours `git reset HEAD <file>` et `git checkout -- <file>`. Même idée, des noms bien plus clairs.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Voici le bazar sur votre bureau en ce moment :",
              "",
              "```",
              "Modifications qui seront validées :",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Modifications qui ne seront pas validées :",
              "  modified:   experiment.js",
              "```",
              "",
              "Vous voulez commiter `app.js`, mais `secret.env` a été indexé trop tôt par accident (il devrait être un commit au-dessus), alors gardons-le pour plus tard. De plus, les modifications de `experiment.js` n'ont pas fonctionné, donc jetons-les entièrement."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Rangez, puis commitez :",
              "",
              "* Retirez le secret de l'index : `git restore --staged secret.env`",
              "* Jetez l'expérience : `git restore experiment.js`",
              "* Commitez ce qui reste : `git commit`",
              "",
              "Cela donne un commit propre, avec seulement le travail que vous vouliez garder."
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
              "## Hoàn tác với `git restore`",
              "",
              "Ai cũng có lúc tạo ra vài mớ hỗn độn. Bạn đưa nhầm một tệp vào staging hoặc bắt đầu một thử nghiệm mà bạn muốn vứt bỏ. `git restore` là nút hoàn tác hiện đại, được thiết kế chuyên dụng cho thư mục làm việc và khu vực staging của bạn.",
              "",
              "Nó có hai biến thể chính:",
              "",
              "* `git restore --staged <file>`: **đưa tệp ra khỏi staging** (chuyển nó ra khỏi khu vực staging, nhưng vẫn giữ nguyên các chỉnh sửa của bạn)",
              "* `git restore <file>`: **hủy bỏ hoàn toàn** các chỉnh sửa của bạn đối với một tệp (cẩn thận, thao tác này sẽ xóa sạch các thay đổi!)",
              "",
              "*(Các lệnh này thay thế cho các mẹo cũ `git reset HEAD <file>` và `git checkout -- <file>`. Cùng một ý tưởng nhưng tên gọi rõ ràng hơn nhiều.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Đây là mớ hỗn độn trên bàn làm việc của bạn lúc này:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "Bạn muốn commit `app.js`, nhưng `secret.env` bị đưa vào staging sớm do sơ ý (nó nên là một commit phía trên), vì vậy hãy để dành nó cho sau. Ngoài ra, các thay đổi trong `experiment.js` không hoạt động nên hãy vứt bỏ hoàn toàn nó đi."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Dọn dẹp lại, sau đó commit:",
              "",
              "* Đưa tệp bí mật ra khỏi staging: `git restore --staged secret.env`",
              "* Hủy bỏ bản thử nghiệm: `git restore experiment.js`",
              "* Commit phần còn lại: `git commit`",
              "",
              "Thao tác đó tạo ra một commit sạch sẽ, chỉ chứa công việc mà bạn thực sự muốn giữ lại."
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
              "## 使用 `git restore` 撤销修改",
              "",
              "每个人偶尔都会把工作区弄乱一点：可能暂存了不该暂存的文件，也可能开始了一项后来想要丢弃的实验。`git restore` 是专门为工作区和暂存区设计的现代撤销工具。",
              "",
              "它有两种用法：",
              "",
              "* `git restore --staged <file>`：**取消暂存**文件（将文件移出暂存区，但保留你的修改）",
              "* `git restore <file>`：彻底**丢弃**文件修改（请小心，这会删除这些修改！）",
              "",
              "*(它们取代了旧式的 `git reset HEAD <file>` 和 `git checkout -- <file>` 用法。作用相同，但名称清晰得多。)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "现在，你的工作区有点乱：",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "你只想提交 `app.js`，但 `secret.env` 不小心提前进入了暂存区（它应该留到下一个提交记录），所以先把它留到以后。另外，`experiment.js` 中的修改没有效果，因此把它们全部丢弃。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "整理好工作区，然后提交：",
              "",
              "* 取消暂存敏感文件：`git restore --staged secret.env`",
              "* 丢弃实验性修改：`git restore experiment.js`",
              "* 提交剩余内容：`git commit`",
              "",
              "这样会得到一个干净的提交记录，其中只包含你确实想保留的工作。"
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
              "## 使用 `git restore` 復原變更",
              "",
              "每個人偶爾都會把工作目錄弄亂一點：可能暫存了不該暫存的檔案，也可能開始了一項後來想要捨棄的實驗。`git restore` 是專門為工作目錄和暫存區設計的現代復原工具。",
              "",
              "它有兩種用法：",
              "",
              "* `git restore --staged <file>`：**取消暫存**檔案（將檔案移出暫存區，但保留你的變更）",
              "* `git restore <file>`：徹底**捨棄**檔案變更（請小心，這會刪除這些變更！）",
              "",
              "*(它們取代了舊式的 `git reset HEAD <file>` 和 `git checkout -- <file>` 用法。作用相同，但名稱清楚得多。)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "現在，你的工作目錄有點亂：",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "你只想提交 `app.js`，但 `secret.env` 不小心提前進入了暫存區（它應該留到下一個 commit），所以先把它留到之後。另外，`experiment.js` 中的變更沒有成功，因此把它們全部捨棄。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "整理好工作目錄，然後提交：",
              "",
              "* 取消暫存敏感檔案：`git restore --staged secret.env`",
              "* 捨棄實驗性變更：`git restore experiment.js`",
              "* 提交剩餘內容：`git commit`",
              "",
              "這樣會得到一個乾淨的 commit，其中只包含你確實想保留的工作。"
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
              "## Desfazendo com `git restore`",
              "",
              "Todo mundo faz uma pequena bagunça de vez em quando. Você adiciona ao staging um arquivo sem querer, ou começa um experimento que prefere jogar fora. O `git restore` é o botão de desfazer moderno, feito sob medida para o seu diretório de trabalho e para a área de staging.",
              "",
              "Ele vem em dois sabores:",
              "",
              "* `git restore --staged <arquivo>`: **tira do staging** um arquivo (move ele de volta para fora da área de staging, mantendo as suas edições)",
              "* `git restore <arquivo>`: **descarta** completamente as suas edições em um arquivo (cuidado, isso joga as mudanças fora!)",
              "",
              "*(Esses comandos substituem os truques mais antigos `git reset HEAD <arquivo>` e `git checkout -- <arquivo>`. Mesma ideia, com nomes muito mais claros.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Esta é a bagunça que está na sua mesa agora:",
              "",
              "```",
              "Mudanças a serem commitadas:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Mudanças não adicionadas ao staging:",
              "  modified:   experiment.js",
              "```",
              "",
              "Você quer commitar o `app.js`, mas o `secret.env` foi parar no staging cedo demais por acidente (ele deveria ser um commit em cima desse), então vamos guardá-lo para depois. Além disso, as mudanças do `experiment.js` não funcionaram, então vamos jogá-las fora por completo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Arrume a bagunça e depois commite:",
              "",
              "* Tire o segredo do staging: `git restore --staged secret.env`",
              "* Descarte o experimento: `git restore experiment.js`",
              "* Commite o que sobrou: `git commit`",
              "",
              "Isso resulta em um único commit limpo, apenas com o trabalho que você queria manter."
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
              "## Desfazer com `git restore`",
              "",
              "Toda a gente faz uma pequena confusão de vez em quando. Adicionas ao staging um ficheiro sem querer, ou começas uma experiência que preferias deitar fora. O `git restore` é o botão de desfazer moderno, criado especificamente para a tua pasta de trabalho e para a área de staging.",
              "",
              "Tem duas variantes:",
              "",
              "* `git restore --staged <file>`: **tira do staging** um ficheiro (retira-o da área de staging, mas mantém as tuas edições)",
              "* `git restore <file>`: **descarta** por completo as edições que fizeste a um ficheiro (cuidado, isto deita as alterações fora!)",
              "",
              "*(Estes comandos substituem os truques antigos `git reset HEAD <file>` e `git checkout -- <file>`. A mesma ideia, com nomes muito mais claros.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Esta é a confusão que tens agora em cima da mesa:",
              "",
              "```",
              "Alterações a incluir no commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Alterações que ainda não estão no staging:",
              "  modified:   experiment.js",
              "```",
              "",
              "Queres fazer commit do `app.js`, mas o `secret.env` foi parar ao staging antes do tempo, por engano (devia ficar num commit à parte, por cima deste), por isso vamos deixá-lo para depois. Além disso, as alterações do `experiment.js` não resultaram, portanto vamos deitá-las fora por completo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Arruma tudo e depois faz commit:",
              "",
              "* Tira o segredo do staging: `git restore --staged secret.env`",
              "* Descarta a experiência: `git restore experiment.js`",
              "* Faz commit do que sobrou: `git commit`",
              "",
              "Assim ficas com um único commit limpo, só com o trabalho que querias manter."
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
              "## Отмена изменений с помощью `git restore`",
              "",
              "Каждый иногда немного напортачит. Вы случайно подготовили файл, который не хотели, или начали эксперимент, который лучше выбросить. `git restore` — это современная, специально созданная кнопка «отменить» для вашей рабочей директории и области подготовленных файлов.",
              "",
              "Она бывает в двух вариантах:",
              "",
              "* `git restore --staged <файл>`: **убрать** файл из области подготовленных файлов (вернуть его обратно, сохранив все правки)",
              "* `git restore <файл>`: полностью **отменить** все изменения в файле (осторожно, это безвозвратно удаляет правки!)",
              "",
              "*(Эти команды заменяют старые приёмы `git reset HEAD <файл>` и `git checkout -- <файл>`. Смысл тот же, но имена гораздо понятнее.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Вот какой беспорядок сейчас у вас на столе:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "Вы хотите закоммитить `app.js`, но `secret.env` случайно попал в подготовленную область раньше времени (он должен быть отдельным коммитом сверху), так что давайте отложим его на потом. Также изменения в `experiment.js` не сработали, так что давайте выбросим их совсем."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Приведите всё в порядок, затем закоммитьте:",
              "",
              "* Уберите секретный файл из подготовленной области: `git restore --staged secret.env`",
              "* Отбросьте изменения в эксперименте: `git restore experiment.js`",
              "* Закоммитьте то, что осталось: `git commit`",
              "",
              "В результате получится один аккуратный коммит, содержащий только ту работу, которую вы действительно хотели сохранить."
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
              "## `git restore` ile Geri Alma",
              "",
              "Herkes ara sıra ortalığı biraz dağıtır. İstemediğiniz bir dosyayı stage'lersiniz ya da sonradan çöpe atmak isteyeceğiniz bir denemeye girişirsiniz. `git restore`, working directory ve staging area için özel olarak tasarlanmış modern geri alma düğmesidir.",
              "",
              "İki çeşidi vardır:",
              "",
              "* `git restore --staged <file>`: bir dosyayı **stage'den çıkarır** (düzenlemelerinizi koruyarak staging area'nın dışına geri taşır)",
              "* `git restore <file>`: bir dosyadaki düzenlemelerinizi tamamen **atar** (dikkat, bu değişiklikleri çöpe atar!)",
              "",
              "*(Bunlar eski `git reset HEAD <file>` ve `git checkout -- <file>` numaralarının yerini alıyor. Fikir aynı, isimler çok daha net.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "İşte şu anda masanızdaki dağınıklık:",
              "",
              "```",
              "Commit edilecek değişiklikler:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Commit için stage'lenmemiş değişiklikler:",
              "  modified:   experiment.js",
              "```",
              "",
              "`app.js` dosyasını commit'lemek istiyorsunuz, ama `secret.env` kazara erkenden stage'lendi (onun üstte gelen bir commit olması gerekiyor), o yüzden onu sonraya saklayalım. Ayrıca `experiment.js` değişiklikleri işe yaramadı, o yüzden onları tamamen çöpe atalım."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ortalığı toparlayın, sonra commit'leyin:",
              "",
              "* Gizli dosyayı stage'den çıkarın: `git restore --staged secret.env`",
              "* Denemeyi atın: `git restore experiment.js`",
              "* Kalanı commit'leyin: `git commit`",
              "",
              "Bu, yalnızca saklamak istediğiniz çalışmayı içeren tertemiz tek bir commit bırakır."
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
              "## Скасування змін за допомогою `git restore`",
              "",
              "Кожен іноді створює невеликий безлад. Ви можете випадково підготувати не той файл або розпочати експеримент, який захочете відкинути. `git restore` — це сучасна, спеціально створена кнопка скасування для вашого робочого каталогу та області підготовлених файлів (індексу).",
              "",
              "Вона має два основних застосування:",
              "",
              "* `git restore --staged <файл>`: **прибрати з індексу** файл (перемістити його назад з області підготовлених файлів, зберігши ваші зміни)",
              "* `git restore <файл>`: повністю **відкинути** ваші зміни у файлі (будьте обережні, це видаляє зміни безповоротно!)",
              "",
              "*(Ці команди замінюють старі прийоми `git reset HEAD <файл>` та `git checkout -- <файл>`. Суть та сама, але назви значно зрозуміліші.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ось який безлад зараз на вашому робочому столі:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "Ви хочете закомітити `app.js`, але `secret.env` випадково потрапив до підготовлених файлів зарано (він має бути окремим комітом зверху), тому давайте збережемо його на потім. Також зміни в `experiment.js` не спрацювали, тож давайте повністю відкинемо їх."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Наведіть лад, а потім зробіть коміт:",
              "",
              "* Приберіть секретний файл з індексу: `git restore --staged secret.env`",
              "* Відкиньте експеримент: `git restore experiment.js`",
              "* Закомітьте те, що залишилося: `git commit`",
              "",
              "Це створить один чистий коміт, що містить лише ту роботу, яку ви дійсно хотіли зберегти."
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
              "## `git restore`로 되돌리기",
              "",
              "누구나 가끔 작업을 조금 엉망으로 만들 수 있습니다. 의도하지 않은 파일을 스테이징하거나, 나중에 버리고 싶은 실험을 시작하기도 합니다. `git restore`는 작업 디렉터리와 스테이징 영역의 변경을 되돌리기 위해 특별히 만들어진, 현대적인 명령입니다.",
              "",
              "두 가지 방식으로 사용할 수 있습니다:",
              "",
              "* `git restore --staged <file>`: 파일의 **스테이징을 해제**합니다. (수정 내용은 유지하면서 스테이징 영역에서만 뺍니다)",
              "* `git restore <file>`: 파일의 수정 내용을 완전히 **버립니다**. (변경 사항이 사라지므로 주의하세요!)",
              "",
              "*(이 명령들은 예전의 `git reset HEAD <file>`과 `git checkout -- <file>` 트릭을 대신합니다. 같은 발상, 명확해진 이름.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "책상에 잡동사니가 널브러져 있군요:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "`app.js`만 커밋하려고 했지만 `secret.env`가 실수로 먼저 스테이징되었습니다. (이 파일은 다음 커밋에 들어가야 하므로) 나중을 위해 남겨 두겠습니다. 또한 `experiment.js`의 변경 사항은 제대로 작동하지 않았으므로 완전히 버리겠습니다."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "정리정돈하고, 커밋하세요:",
              "",
              "* 비밀 파일의 스테이징 해제하기: `git restore --staged secret.env`",
              "* 실험의 변경 사항 버리기: `git restore experiment.js`",
              "* 남은 변경 사항 커밋하기: `git commit`",
              "",
              "그러면 유지하려던 작업만 담긴 깔끔한 커밋 하나가 만들어집니다."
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
              "## `git restore` తో అన్‌డూ చేయడం",
              "",
              "ప్రతి ఒక్కరూ కొంచెం గందరగోళం చెందుతారు. ఉద్దేశ్యం లేకుండా ఫైల్ stage చేస్తావు, లేదా పారేయాలనుకునే experiment స్టార్ట్ చేస్తావు. `git restore` మీ వర్కింగ్ డైరెక్టరీ మరియు staging ఏరియా కోసం ఆధునిక, ప్రత్యేకంగా రూపొందించిన అన్‌డూ బటన్.",
              "",
              "ఇది రెండు రకాలుగా పనిచేస్తుంది:",
              "",
              "* `git restore --staged <file>`: ఫైల్ ను **unstage** చేస్తుంది (staging ఏరియా నుండి వెనక్కి తీసుకెళ్తుంది, మీ edits ను keep చేస్తుంది)",
              "* `git restore <file>`: ఫైల్ కు మీ edits ను పూర్తిగా **discard** చేస్తుంది (జాగ్రత్త, ఇది మార్పులను పారేస్తుంది!)",
              "",
              "*(ఇవి పాత `git reset HEAD <file>` మరియు `git checkout -- <file>` trick లను రీప్లేస్ చేస్తాయి. అదే idea, చాలా క్లియర్ పేర్లు.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "మీ టర్న్! మీ పనిని **ఒక్కో ఫైల్** చొప్పున stage చేసి commit చేయి, తద్వారా ప్రతి commit focused గా ఉంటుంది:",
              "",
              "* `git add app.js`, తర్వాత `git commit`",
              "* `git add styles.css`, తర్వాత `git commit`",
              "",
              "ప్రతి commit లక్ష్యం పక్కన ఉన్న ఫైల్ పేర్లు ప్రతి మార్పు ఎక్కడ ఉందో చూపిస్తాయి. రెండు clean commits మరియు level నీదే.",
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
              "## Deshacer con `git restore`",
              "",
              "Todos cometemos errores de vez en cuando. Puedes haber agregado un archivo al staging por accidente, o empezar un experimento que luego quieras descartar. `git restore` es el botón de deshacer moderno, diseñado específicamente para tu directorio de trabajo y área de staging.",
              "",
              "Viene en dos variantes:",
              "",
              "* `git restore --staged <archivo>`: **quitar del staging** un archivo (lo mueve de vuelta fuera del área de staging, manteniendo tus ediciones)",
              "* `git restore <archivo>`: **descartar** completamente tus ediciones en un archivo (¡cuidado, esto elimina los cambios!)",
              "",
              "*(Estos comandos reemplazan los antiguos trucos `git reset HEAD <archivo>` y `git checkout -- <archivo>`. La idea es la misma, pero con nombres mucho más claros.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Aquí está el desorden en tu escritorio ahora mismo:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "Quieres hacer commit de `app.js`, pero `secret.env` se agregó al staging por accidente (debería ir en un commit posterior), así que lo dejaremos para después. Además, los cambios en `experiment.js` no funcionaron, así que los descartaremos por completo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ordena el desorden y luego haz commit:",
              "",
              "* Quita el archivo secreto del staging: `git restore --staged secret.env`",
              "* Descarta el experimento: `git restore experiment.js`",
              "* Haz commit de lo que queda: `git commit`",
              "",
              "Esto dará como resultado un único commit limpio, que solo contiene el trabajo que realmente querías conservar."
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
              "## Deshacer con `git restore`",
              "",
              "Todos cometemos errores de vez en cuando. Puedes haber agregado un archivo al staging por accidente, o empezar un experimento que luego quieras descartar. `git restore` es el botón de deshacer moderno, diseñado específicamente para tu directorio de trabajo y área de staging.",
              "",
              "Viene en dos variantes:",
              "",
              "* `git restore --staged <archivo>`: **quitar del staging** un archivo (lo mueve de vuelta fuera del área de staging, manteniendo tus ediciones)",
              "* `git restore <archivo>`: **descartar** completamente tus ediciones en un archivo (¡cuidado, esto elimina los cambios!)",
              "",
              "*(Estos comandos reemplazan los antiguos trucos `git reset HEAD <archivo>` y `git checkout -- <archivo>`. La idea es la misma, pero con nombres mucho más claros.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Acá está el desorden en tu escritorio ahora mismo:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "Querías hacer commit de `app.js`, pero `secret.env` se agregó al staging por accidente (debería ir en un commit posterior), así que lo dejamos para después. Además, los cambios en `experiment.js` no funcionaron, así que los descartaremos por completo."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Ordená el desorden y luego hacé commit:",
              "",
              "* Quitá el archivo secreto del staging: `git restore --staged secret.env`",
              "* Descartá el experimento: `git restore experiment.js`",
              "* Hacé commit de lo que queda: `git commit`",
              "",
              "Esto dará como resultado un único commit limpio, que solo contiene el trabajo que realmente querías conservar."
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
              "## `git restore`で変更を元に戻す",
              "",
              "誰でも時には間違えることがあります。意図せずファイルをステージングしてしまったり、試しに変更を加えたものの、やっぱり破棄したくなったりすることもあるでしょう。`git restore`は、ワーキングディレクトリとステージングエリアの変更を元に戻すために用意された、現代的なコマンドです。",
              "",
              "使い方は2つあります:",
              "",
              "* `git restore --staged <file>`: ファイルの**ステージングを解除**します（編集内容は保持したまま、ステージングエリアから取り除きます）",
              "* `git restore <file>`: ファイルの編集内容をすべて**破棄**します（注意してください。変更内容は失われます！）",
              "",
              "*（これらのコマンドは、従来の`git reset HEAD <file>`や`git checkout -- <file>`に代わるものです。役割は同じですが、名前がより分かりやすくなっています。）*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "現在の作業状況を見てみましょう:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "`app.js`をコミットしたいのですが、`secret.env`も誤って先にステージングしてしまいました（後のコミットに含めるべきです）。そのため、いったん後回しにしましょう。また、`experiment.js`の変更はうまくいかなかったため、すべて破棄しましょう。"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "変更を整理してからコミットしましょう:",
              "",
              "* secret.envのステージングを解除する: `git restore --staged secret.env`",
              "* experiment.jsの変更を破棄する: `git restore experiment.js`",
              "* 残った変更をコミットする: `git commit`",
              "",
              "これで、残したい変更だけを含む、整理されたコミットが1つ作成されます。"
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
              "## Membatalkan Perubahan dengan `git restore`",
              "",
              "Siapa pun kadang bikin berantakan. Kamu tidak sengaja meng-stage file yang salah, atau memulai eksperimen yang lebih baik dibuang saja. `git restore` adalah tombol undo modern yang dibuat khusus untuk working directory dan staging area kamu.",
              "",
              "Ada dua mode penggunaannya:",
              "",
              "* `git restore --staged <file>`: **unstage** file (mengeluarkannya kembali dari staging area, tetapi editanmu tetap tersimpan)",
              "* `git restore <file>`: **membuang** seluruh editanmu pada file tersebut (hati-hati, perubahan ini langsung hilang!)",
              "",
              "*(Keduanya menggantikan trik lama `git reset HEAD <file>` dan `git checkout -- <file>`. Konsepnya sama, hanya namanya jauh lebih jelas.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Beginilah kondisi berantakan di mejamu sekarang:",
              "",
              "```",
              "Changes to be committed:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Changes not staged for commit:",
              "  modified:   experiment.js",
              "```",
              "",
              "Kamu ingin meng-commit `app.js`, tapi `secret.env` tidak sengaja ikut ter-stage terlalu cepat (seharusnya nanti saja di commit berikutnya), jadi kita simpan dulu untuk nanti. Selain itu, perubahan di `experiment.js` gagal jadi kita buang saja semuanya."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Rapikan dulu, lalu commit:",
              "",
              "* Keluarkan file rahasia dari staging: `git restore --staged secret.env`",
              "* Buang eksperimen yang gagal: `git restore experiment.js`",
              "* Commit sisanya: `git commit`",
              "",
              "Dengan begitu terciptalah satu commit yang bersih, hanya berisi perubahan yang memang ingin kamu simpan."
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
              "## Cofanie zmian za pomocą `git restore`",
              "",
              "Każdemu zdarza się czasem trochę namieszać. Przypadkiem dodasz plik do indeksu albo rozpoczniesz eksperyment, którego zmiany wolisz odrzucić. `git restore` to nowoczesne polecenie stworzone właśnie do cofania zmian w katalogu roboczym i indeksie.",
              "",
              "Możesz go użyć na dwa sposoby:",
              "",
              "* `git restore --staged <file>`: **wycofaj zmiany z indeksu** (nie będą już przygotowane do commitu, ale pozostaną w pliku roboczym)",
              "* `git restore <file>`: **odrzuć zmiany robocze** w pliku, przywracając jego stan z indeksu (uwaga, odrzucone zmiany zostaną utracone!)",
              "",
              "*(Te polecenia zastępują starsze sposoby: `git reset HEAD <file>` i `git checkout -- <file>`. Działanie jest takie samo, ale nazwy znacznie czytelniejsze.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Oto obecny stan Twoich zmian:",
              "",
              "```",
              "Zmiany przygotowane do commitu:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   secret.env",
              "```",
              "",
              "```",
              "Zmiany nieprzygotowane do commitu:",
              "  modified:   experiment.js",
              "```",
              "",
              "Chcesz zapisać w commicie zmiany w `app.js`, ale `secret.env` przypadkiem trafił do indeksu za wcześnie — jego zmiany mają znaleźć się w osobnym, późniejszym commicie. Zostawmy je więc na później. Z kolei zmiany w `experiment.js` nie przyniosły oczekiwanego efektu, więc odrzućmy je w całości."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Uporządkuj zmiany, a następnie utwórz commit:",
              "",
              "* Wycofaj zmiany w poufnym pliku z indeksu: `git restore --staged secret.env`",
              "* Odrzuć eksperyment: `git restore experiment.js`",
              "* Zapisz pozostałe przygotowane zmiany: `git commit`",
              "",
              "W ten sposób powstanie jeden uporządkowany commit, zawierający tylko te zmiany, które chcesz zachować."
            ]
          }
        }
      ]
    }
  },
};
