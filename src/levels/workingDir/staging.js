exports.level = {
  goalTreeString:
    '{"branches":{"main":{"target":"C3","id":"main"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"},"C2":{"parents":["C1"],"id":"C2","changedFiles":["app.js"]},"C3":{"parents":["C2"],"id":"C3","changedFiles":["styles.css"]}},"tags":{},"HEAD":{"target":"main","id":"HEAD"}}',
  compareWorkingChanges: true,
  solutionCommand: "git add app.js;git commit;git add styles.css;git commit",
  startTree:
    '{"branches":{"main":{"target":"C1","id":"main"}},"commits":{"C0":{"parents":[],"id":"C0","rootCommit":true},"C1":{"parents":["C0"],"id":"C1"}},"HEAD":{"target":"main","id":"HEAD"},"workingChanges":{"app.js":"modified","styles.css":"modified"}}',
  name: {
    en_US: "The Staging Area",
    bn_BD: "Staging Area (স্টেজিং এলাকা)",
    de_DE: "Die Staging Area",
    fr_FR: "La zone de staging",
    zh_CN: "暂存区 Staging Area",
    zh_TW: "暫存區 Staging Area",
    pt_BR: "A área de staging",
    pt_PT: "A área de staging",
    ru_RU: "Область подготовленных файлов (Индекс)",
    tr_TR: "Staging Area (Hazırlık Alanı)",
    es_AR: "Área de Staging",
    es_MX: "Area de Staging (preparando)",
    es_ES: "Area de Staging (preparando)",
    vi: "Staging Area",
    uk: "Область підготовлених файлів (Staging Area)",
    te_IN: "Staging ఏరియా",
    hi_IN: "Staging एरिया",
    it_IT: "L'area di staging",
    ko: "스테이징 영역 (Staging Area)",
    ja: "ステージングエリア",
    id_ID: "Staging Area",
    pl: "Indeks (staging area)",
  },
  hint: {
    es_AR:
      "Prepará (Stage) un archivo con `git add <archivo>` y luego guarda un commit con `git commit`. Hacelo dos veces, una vez por cada archivo.",
    es_MX:
      "Prepara o Stage un archivo con `git add <archivo>` y luego guarda un commit con `git commit`. Hazlo dos veces, una vez por cada archivo.",
    es_ES:
      "Prepara o Stage un archivo con `git add <archivo>` y luego guarda un commit con `git commit`. Hazlo dos veces, una vez por cada archivo.",
    en_US:
      "Stage a file with `git add <file>`, then snapshot it with `git commit`. Do that twice, once per file.",
    bn_BD:
      "`git add <file>` দিয়ে একটি ফাইল stage করো, তারপর `git commit` দিয়ে তার snapshot নাও। এটি দুইবার করো, প্রতি ফাইলের জন্য একবার।",
    it_IT:
      "Aggiungi un file allo staging con `git add <file>`, poi fai un commit con `git commit`. Fallo due volte, una per ciascun file.",
    fr_FR:
      "Indexez un fichier avec `git add <file>`, puis enregistrez-le avec `git commit`. Faites cela deux fois, une fois par fichier.",
    de_DE:
      "Füge eine Datei mit `git add <Dateiname>` zur Staging Area hinzu. Dann sichere sie mit `git commit`. Mach das zwei mal.",
    zh_CN:
      "使用 `git add <file>` 暂存一个文件，再用 `git commit` 将其保存为快照。每个文件各执行一次，共执行两次。",
    zh_TW:
      "使用 `git add <file>` 暫存一個檔案，再用 `git commit` 將它儲存為快照。每個檔案各執行一次，共執行兩次。",
    pt_BR:
      "Adicione um arquivo ao staging com `git add <arquivo>` e depois tire uma fotografia (snapshot) dele com `git commit`. Faça isso duas vezes, uma para cada arquivo.",
    pt_PT:
      "Adiciona um ficheiro ao staging com `git add <file>` e depois guarda-o num snapshot com `git commit`. Faz isto duas vezes, uma por ficheiro.",
    ru_RU:
      "Подготовьте файл с помощью 'git add <файл>', затем зафиксируйте его с помощью 'git commit'. Сделайте это дважды — по одному разу для каждого файла.",
    tr_TR:
      "Bir dosyayı `git add <file>` ile stage'leyin, sonra `git commit` ile anlık fotoğrafını çekin. Bunu her dosya için birer kez olmak üzere iki defa yapın.",
    vi: 
      "Đưa một tệp vào staging area bằng lệnh git add <file>, sau đó lưu lại (snapshot) bằng lệnh git commit. Hãy làm điều đó hai lần, mỗi lần cho một tệp.",
    uk: 
      "Підготуйте файл за допомогою `git add <файл>`, потім збережіть його знімок командою `git commit`. Зробіть це двічі — по одному разу для кожного файлу.",
    te_IN: 
      "ఫైల్ ను `git add <file>` తో stage చేసి, `git commit` తో snapshot చేయి. ఇది రెండుసార్లు చేయి, ఒక్కో ఫైల్ కు ఒకసారి.",
    hi_IN: 
      "`git add <file>` से file को stage करो, फिर `git commit` से उसका snapshot सेव करो। यह दो बार करो, हर file के लिए एक बार।",
    ko: 
      "`git add <file>`로 파일을 스테이징한 다음 `git commit`으로 스냅샷을 저장하세요. 파일마다 한 번씩, 총 두 번 수행하세요.",
    ja:
      "`git add <file>`でファイルをステージングし、`git commit`でコミットしてください。これを各ファイルに対して1回ずつ、計2回行ってください。",
    id_ID: "Stage satu file dengan `git add <file>`, lalu simpan snapshot-nya dengan `git commit`. Lakukan dua kali, satu kali untuk tiap file.",
    pl:
      "Dodaj plik do indeksu za pomocą `git add <file>`, a następnie zapisz jego stan poleceniem `git commit`. Zrób to dwa razy, po jednym razie dla każdego pliku.",
  },
  startDialog: {
    en_US: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## The Staging Area",
              "",
              "So far in this learning experience, we have glossed over the idea of what exactly is involved in actually *making* a commit. You might know that they represent changes to a set of files, but there's actually a bit of process in choosing *which* file changes become *which* commits.",
              "",
              "Git doesn't want to just automatically include all changed files in all commits -- that would be bad! It could include a change you don't want to make permanent, or even something secret like an API key that could leak into GitHub as part of your commit history.",
              "",
              "Thus before a change to a file becomes part of a commit, it has to be specifically selected. Git has three zones for this: your **working directory** (where you edit), the **staging area** (a loading dock for what is in the next commit), and the **repository** (your permanent history).",
              "",
              "You pick *exactly* what rides along in each commit with `git add`. That's how commits stay tidy, and you're never forced to commit everything at once.",
              "",
              "*(For these levels, we will now show which files are part of what commits.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Run `git status` any time to see where things stand. Right now it shows two files you've edited but haven't staged:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Stage a single file with `git add app.js`, or grab everything at once with `git add .`. Once a file is staged, `git commit` seals it into a snapshot.",
              "",
              "Got files you never want to commit, like secrets, logs, or build junk? List them in a `.gitignore` file and git will quietly leave them alone.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Your turn! Stage and commit your work **one file at a time**, so each commit stays focused:",
              "",
              "* `git add app.js`, then `git commit`",
              "* `git add styles.css`, then `git commit`",
              "",
              "The filenames beside each goal commit show exactly where each change belongs. Two clean commits and the level is yours.",
            ],
          },
        },
      ],
    },
    bn_BD: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Staging Area",
              "",
              "এই শেখার যাত্রায় এখন পর্যন্ত আমরা একটি commit আসলে *তৈরি* করতে কী কী লাগে, সেই ধারণা এড়িয়ে গেছি। তুমি হয়তো জানো, commit মানে একগুচ্ছ ফাইলের পরিবর্তন, কিন্তু *কোন* ফাইলের পরিবর্তন *কোন* commit-এ যাবে তা বেছে নেওয়ার একটি প্রক্রিয়া আছে।",
              "",
              "Git সব পরিবর্তিত ফাইল স্বয়ংক্রিয়ভাবে সব commit-এ ঢুকিয়ে দিতে চায় না -- তাহলে খুব খারাপ হতো! এতে এমন পরিবর্তন ঢুকে যেতে পারত যা তুমি স্থায়ী করতে চাও না, এমনকি API key-এর মতো গোপন কিছুও commit ইতিহাসের অংশ হয়ে GitHub-এ ফাঁস হয়ে যেতে পারত।",
              "",
              "তাই কোনো ফাইলের পরিবর্তন commit-এর অংশ হওয়ার আগে সেটি আলাদাভাবে বেছে নিতে হয়। এর জন্য Git-এ তিনটি অঞ্চল আছে: তোমার **working directory** (যেখানে তুমি edit করো), **staging area** (পরের commit-এ যা যাবে তার জন্য একটি লোডিং ডক), এবং **repository** (তোমার স্থায়ী ইতিহাস)।",
              "",
              "প্রতিটি commit-এ *ঠিক কী কী* যাবে তা তুমি `git add` দিয়ে বেছে নাও। এভাবেই commit-গুলো গোছালো থাকে, আর সবকিছু একসঙ্গে commit করতে তোমাকে কখনো বাধ্য করা হয় না।",
              "",
              "*(এই লেভেলগুলোতে এখন থেকে আমরা দেখাব কোন ফাইল কোন commit-এর অংশ।)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "যেকোনো সময় `git status` চালিয়ে দেখে নাও বর্তমান অবস্থা কী। এখন এটি এমন দুটি ফাইল দেখাচ্ছে যা তুমি edit করেছ কিন্তু stage করোনি:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "একটি ফাইল stage করতে `git add app.js` ব্যবহার করো, অথবা সবকিছু একসঙ্গে নিতে `git add .`। একটি ফাইল stage হয়ে গেলে `git commit` সেটিকে snapshot-এ সিল করে দেয়।",
              "",
              "এমন ফাইল আছে যা কখনো commit করতে চাও না, যেমন গোপন তথ্য, log বা build-এর জঞ্জাল? সেগুলো একটি `.gitignore` ফাইলে লিখে দাও, git চুপচাপ সেগুলো এড়িয়ে যাবে।",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "এবার তোমার পালা! তোমার কাজ **একটি করে ফাইল** stage ও commit করো, যাতে প্রতিটি commit সুনির্দিষ্ট থাকে:",
              "",
              "* `git add app.js`, তারপর `git commit`",
              "* `git add styles.css`, তারপর `git commit`",
              "",
              "প্রতিটি লক্ষ্য commit-এর পাশের ফাইলের নামগুলো দেখায় কোন পরিবর্তন কোথায় যাবে। দুটি পরিষ্কার commit করলেই লেভেল তোমার।",
            ],
          },
        },
      ],
    },
    "it_IT": {
      "childViews": [
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "## L'area di staging",
              "",
              "Fino ad ora in questo percorso di apprendimento, abbiamo sorvolato sull'idea di cosa comporti esattamente *creare* un commit. Potresti sapere che rappresentano modifiche a un insieme di file, ma c'è in realtà un po' di procedura nello scegliere *quali* file modificati diventeranno *quali* commit.",
              "",
              "Git non vuole includere automaticamente tutti i file modificati in tutti i commit -- sarebbe un guaio! Potrebbe includere una modifica che non vuoi rendere permanente, o persino qualcosa di segreto come una chiave API che potrebbe trapelare su GitHub come parte della cronologia dei tuoi commit.",
              "",
              "Quindi, prima che la modifica a un file diventi parte di un commit, deve essere selezionata specificamente. Git ha tre zone per questo: la tua **working directory** o directory di lavoro (dove modifichi), la **staging area** (una banchina di carico per ciò che finirà nel prossimo commit) e il **repository** (la tua cronologia permanente).",
              "",
              "Scegli *esattamente* cosa far viaggiare in ogni commit con `git add`. È così che i commit rimangono ordinati e non sei mai obbligato a committare tutto in una volta.",
              "",
              "*(Per questi livelli, d'ora in poi mostreremo quali file fanno parte di quali commit.)*"
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Esegui `git status` in qualsiasi momento per vedere a che punto sono le cose. In questo momento mostra due file che hai modificato ma non hai aggiunto allo staging:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Aggiungi allo staging un singolo file con `git add app.js`, o prendi tutto in una volta con `git add .`. Una volta che un file è nello staging, `git commit` lo sigilla in uno snapshot.",
              "",
              "Hai file che non vuoi mai committare, come segreti, log o scarti di compilazione? Elencali in un file `.gitignore` e git li ignorerà silenziosamente."
            ]
          }
        },
        {
          "type": "ModalAlert",
          "options": {
            "markdowns": [
              "Tocca a te! Aggiungi allo staging e fai il commit del tuo lavoro **un file alla volta**, così ogni commit rimane mirato:",
              "",
              "* `git add app.js`, poi `git commit`",
              "* `git add styles.css`, poi `git commit`",
              "",
              "I nomi dei file accanto a ogni commit obiettivo mostrano esattamente a quale appartiene ogni modifica. Due commit puliti e il livello è tuo."
            ]
          }
        }
      ]
    },
    hi_IN: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Staging एरिया",
              "",
              "अब तक हमने यह नहीं देखा कि असल में commit *बनाने* में क्या-क्या होता है। शायद आप जानते हैं कि commits files में changes दिखाते हैं, लेकिन असल में यह चुनने में भी थोड़ी process है कि *कौन से* file changes *कौन से* commit में जाएंगे।",
              "",
              "Git सिर्फ अपने आप सारी बदली हुई files हर commit में डालना नहीं चाहता -- यह बुरा होगा! इसमें कोई ऐसा change भी शामिल हो सकता है जिसे आप permanent नहीं रखना चाहते, या कोई secret भी जैसे API key, जो आपकी commit history का हिस्सा बनकर GitHub पर leak हो सकती है।",
              "",
              "इसलिए किसी file का change commit का हिस्सा बनने से पहले, उसे खास तौर पर चुना जाना जरूरी है। Git के इसके लिए तीन zones हैं: आपकी **working directory** (जहाँ आप edit करते हैं), **staging area** (अगली commit में जाने वाली चीज़ों का loading dock), और **repository** (आपकी permanent history)।",
              "",
              "आप `git add` से *बिल्कुल* चुनते हैं कि हर commit में क्या जाएगा। इसी से commits साफ-सुथरे रहते हैं, और आपको कभी सब कुछ एक साथ commit करने की जरूरत नहीं पड़ती।",
              "",
              "*(इन levels से अब हम दिखाएंगे कि कौन सी files किन commits का हिस्सा हैं।)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "कभी भी `git status` चलाकर देख सकते हैं कि हालत क्या है। अभी यह दो files दिखा रहा है जिन्हें आपने edit किया है पर stage नहीं किया:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "`git add app.js` से एक file stage करो, या `git add .` से सब कुछ एक साथ उठा लो। एक बार file stage हो जाए, तो `git commit` उसे snapshot में सील कर देता है।",
              "",
              "क्या कुछ files हैं जिन्हें आप कभी commit नहीं करना चाहते, जैसे secrets, logs या build का कचरा? उन्हें एक `.gitignore` file में लिख दो, और git चुपचाप उन्हें अकेला छोड़ देगा।",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "अब आपकी बारी! अपने work को **एक-एक file करके** stage और commit करो, ताकि हर commit focused रहे:",
              "",
              "* `git add app.js`, फिर `git commit`",
              "* `git add styles.css`, फिर `git commit`",
              "",
              "हर goal commit के बगल में लिखे filenames बताते हैं कि हर change कहाँ जाता है। दो साफ commits और level आपका।",
            ],
          },
        },
      ],
    },
    de_DE: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Die Staging Area",
              "",
              "Bis hierher hat sich alles darum gedreht wie man einen Commit *macht*. Du weißt mittlerweile, dass Commits Dateiänderungen repräsentieren. Aber es gibt tatsächlich ein gewisses Procedere, das befolgt wird um zu entscheiden welche Änderungen zu welchem Commit gehören sollen.",
              "",
              "Git möchte nicht einfach alle geänderten Dateien allen Commits zuordnen -- das wäre schlecht! Da könnten ja Änderungen dabei sein, die du gar nicht permanent haben willst oder sogar etwas das nicht auf GitHub veröffentlicht werden soll -- wie ein API-Key.",
              "",
              "Deswegen muss eine Änderung von dir ausgewählt werden bevor sie Teil eines Commits wird. Git hat dafür drei Zonen: deinen **Arbeitsbereich** (wo du Änderungen machst), die **Staging Area** (eine Übergabestelle für alles, was im nächsten Commit sein soll), und das **Repository** (Aufbewahrungsort aller permanenten Commits).",
              "",
              "Du bestimmst *genau* was sich in jedem Commit befindet, indem du `git add` verwendest. So bleiben deine Commits sauber und fokusiert, und du musst nie alles auf einmal committen.",
              "",
              "*(Für diese Level zeigen wir dir jetzt welche Dateien zu welchen Commits gehören sollen.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Mit `git status` kannst du dir jederzeit einen Überblick verschaffen. Jetzt gerade zeigt es dir zwei von dir geänderte Dateien, die aber noch nicht gestaged sind:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Füge eine einzelne Datei zur Staging Area hinzu indem du `git add app.js` ausführst, oder alles auf einmal mit `git add .`. Sobald eine Datei gestaged ist, kannst du sie mit `git commit` in einem Snapshot sichern.",
              "",
              "Du hast Dateien die du nie committen willst, wie geheime Keys, logs oder Buildprozess-Überbleibsel? Erzeuge eine `.gitignore`-Datei und liste die Dateien dort auf. Git beachtet diese dann nicht mehr.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Du bist dran! Stage und committe deine Änderungen **eine Datei nach der anderen**, sodass jeder Commit fokusiert und präzise bleibt:",
              "",
              "* `git add app.js`, dann `git commit`",
              "* `git add styles.css`, dann `git commit`",
              "",
              "Die Dateinamen neben jedem Ziel-Commit zeigen genau wozu welche Änderung gehört. Zwei saubere Commits und das Level gehört dir.",
            ],
          },
        },
      ],
    },
    fr_FR: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## La zone de staging",
              "",
              "Jusqu'ici, nous avons passé assez vite sur ce qui se passe vraiment quand on *crée* un commit. Vous savez peut-être qu'un commit représente des modifications sur un ensemble de fichiers, mais il y a en fait un petit processus pour choisir *quelles* modifications de fichiers vont dans *quels* commits.",
              "",
              "Git ne veut pas inclure automatiquement tous les fichiers modifiés dans tous les commits -- ce serait une mauvaise idée ! Cela pourrait figer une modification que vous ne voulez pas rendre permanente, ou même quelque chose de secret comme une clé d'API qui finirait sur GitHub dans l'historique.",
              "",
              "Ainsi, avant qu'une modification de fichier fasse partie d'un commit, elle doit être sélectionnée explicitement. Git a trois zones pour cela : votre **répertoire de travail** (où vous éditez), la **zone de staging** (un quai de chargement pour ce qui ira dans le prochain commit), et le **dépôt** (votre historique permanent).",
              "",
              "Vous choisissez *exactement* ce qui voyage dans chaque commit avec `git add`. C'est ainsi que les commits restent propres, et vous n'êtes jamais forcé de tout commiter d'un coup.",
              "",
              "*(Pour ces niveaux, nous montrerons désormais quels fichiers font partie de quels commits.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Lancez `git status` à tout moment pour voir où vous en êtes. Pour l'instant, il montre deux fichiers que vous avez édités mais pas encore indexés :",
              "",
              "```",
              "Modifications qui ne seront pas validées :",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Indexez un seul fichier avec `git add app.js`, ou prenez tout d'un coup avec `git add .`. Une fois un fichier indexé, `git commit` le scelle dans un snapshot.",
              "",
              "Vous avez des fichiers que vous ne voulez jamais commiter, comme des secrets, des logs, ou des déchets de compilation ? Listez-les dans un fichier `.gitignore` et Git les laissera tranquillement de côté.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "À vous ! Indexez et commitez votre travail **un fichier à la fois**, pour que chaque commit reste ciblé :",
              "",
              "* `git add app.js`, puis `git commit`",
              "* `git add styles.css`, puis `git commit`",
              "",
              "Les noms de fichiers à côté de chaque commit de l'objectif montrent exactement où chaque modification doit aller. Deux commits propres et le niveau est à vous.",
            ],
          },
        },
      ],
    },
    zh_CN: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## 暂存区 Staging Area",
              "",
              "到目前为止，我们一直没有深入讲解实际创建一个提交记录时究竟发生了什么。你可能知道，提交记录代表一组文件的修改，但要决定哪些文件的修改应该放进哪个提交记录，还需要经过一个选择过程。",
              "",
              "Git 不会自动把所有已修改的文件都放进每个提交记录——那样不好！它可能会包含你不想永久保留的修改，甚至可能把 API 密钥之类的敏感内容随提交历史泄露到 GitHub。",
              "",
              "因此，文件修改在成为提交记录的一部分之前，必须经过明确选择。为此，Git 划分了三个区域：**工作区**（本地文件系统中的项目目录，也就是实际编辑文件的位置）、**暂存区**（记录下一个提交记录将包含哪些修改的区域），以及 **Git 仓库**（保存提交历史和项目元数据的地方）。",
              "",
              "使用 `git add`，你可以精确选择每个提交记录要包含的内容。这样既能让提交记录保持整洁，也不必一次提交所有修改。",
              "",
              "（在接下来的关卡中，我们会显示每个提交记录包含了哪些文件。）",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "随时运行 `git status` 都可以查看当前状态。现在，它会显示两个已经修改、但尚未暂存的文件：",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "使用 `git add app.js` 可以暂存单个文件，使用 `git add .` 则可以一次暂存所有文件。文件进入暂存区后，`git commit` 会将它封存为一份快照。",
              "",
              "如果有些文件永远不想提交，例如敏感文件、日志或构建产物，可以把它们列入 `.gitignore` 文件，Git 就会安静地忽略它们。",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "轮到你了！请**一次只暂存并提交一个文件**，让每次提交都保持专注：",
              "",
              "* 执行 `git add app.js`，然后执行 `git commit`",
              "* 执行 `git add styles.css`，然后执行 `git commit`",
              "",
              "目标提交记录旁的文件名清楚地标出了每项修改应该放在哪里。完成两个干净的提交记录，就能通过本关。",
            ],
          },
        },
      ],
    },
    zh_TW: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## 暫存區 Staging Area",
              "",
              "到目前為止，我們一直沒有深入說明實際建立一個 commit 時究竟發生了什麼。你可能知道，commit 代表一組檔案的變更，但要決定哪些檔案的變更應該放進哪一個 commit，還需要經過一個選擇的過程。",
              "",
              "Git 不會自動把所有已修改的檔案都放進每個 commit——那樣不好！它可能會包含你不想永久保留的變更，甚至可能把 API 金鑰之類的敏感內容隨 commit 歷史洩漏到 GitHub。",
              "",
              "因此，檔案變更在成為 commit 的一部分之前，必須經過明確選擇。為此，Git 劃分了三個區域：**工作目錄**（本機檔案系統中的專案目錄，也就是實際編輯檔案的位置）、**暫存區**（記錄下一個 commit 將包含哪些變更的區域），以及**版本庫**（保存 commit 歷史與專案後設資料的地方）。",
              "",
              "使用 `git add`，你可以精確選擇每個 commit 要包含的內容。這樣既能讓 commit 保持整潔，也不必一次提交所有變更。",
              "",
              "（在接下來的關卡中，我們會顯示每個 commit 包含了哪些檔案。）",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "隨時執行 `git status` 都可以查看目前狀態。現在，它會顯示兩個已經修改、但尚未暫存的檔案：",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "使用 `git add app.js` 可以暫存單一檔案，使用 `git add .` 則可以一次暫存所有檔案。檔案進入暫存區後，`git commit` 會將它封存為一份快照。",
              "",
              "如果有些檔案永遠不想提交，例如敏感檔案、日誌或建置產物，可以把它們列入 `.gitignore` 檔案，Git 就會安靜地忽略它們。",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "輪到你了！請**一次只暫存並提交一個檔案**，讓每次提交都保持專注：",
              "",
              "* 執行 `git add app.js`，然後執行 `git commit`",
              "* 執行 `git add styles.css`，然後執行 `git commit`",
              "",
              "目標 commit 旁的檔案名稱清楚地標出了每項變更應該放在哪裡。完成兩個乾淨的 commit，就能通過本關。",
            ],
          },
        },
      ],
    },
    pt_BR: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## A área de staging",
              "",
              "Até agora nesta jornada de aprendizado, passamos por cima da ideia do que exatamente está envolvido em de fato *fazer* um commit. Você já deve saber que eles representam mudanças em um conjunto de arquivos, mas na verdade existe todo um processo para escolher *quais* mudanças de arquivos viram *quais* commits.",
              "",
              "O Git não quer simplesmente incluir de forma automática todos os arquivos modificados em todos os commits -- isso seria péssimo! Ele poderia incluir uma mudança que você não quer tornar permanente, ou até algo secreto como uma chave de API, que acabaria vazando no GitHub como parte do seu histórico de commits.",
              "",
              "Por isso, antes que a mudança em um arquivo faça parte de um commit, ela precisa ser selecionada especificamente. O Git tem três zonas para isso: o seu **diretório de trabalho** (onde você edita), a **área de staging** (uma área de embarque para o que vai no próximo commit) e o **repositório** (o seu histórico permanente).",
              "",
              "Você escolhe *exatamente* o que embarca em cada commit usando o `git add`. É assim que os commits se mantêm organizados, e você nunca é obrigado a commitar tudo de uma vez.",
              "",
              "*(A partir destes níveis, vamos mostrar quais arquivos fazem parte de quais commits.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Rode `git status` a qualquer momento para ver como as coisas estão. Agora ele mostra dois arquivos que você editou, mas ainda não adicionou ao staging:",
              "",
              "```",
              "Mudanças não adicionadas ao staging:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Adicione um único arquivo ao staging com `git add app.js`, ou pegue tudo de uma vez com `git add .`. Assim que um arquivo está no staging, o `git commit` o sela em uma fotografia (snapshot).",
              "",
              "Tem arquivos que você nunca quer commitar, como segredos, logs ou lixo de build? Liste-os em um arquivo `.gitignore` e o Git vai deixá-los quietinhos de lado.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Sua vez! Adicione ao staging e commite o seu trabalho **um arquivo por vez**, para que cada commit fique focado:",
              "",
              "* `git add app.js` e depois `git commit`",
              "* `git add styles.css` e depois `git commit`",
              "",
              "Os nomes dos arquivos ao lado de cada commit do objetivo mostram exatamente onde cada mudança deve ficar. Dois commits limpos e o nível é seu.",
            ],
          },
        },
      ],
    },
    pt_PT: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## A área de staging",
              "",
              "Até agora, neste percurso de aprendizagem, passámos por cima do que implica exatamente *fazer* um commit. Talvez saibas que os commits representam alterações a um conjunto de ficheiros, mas, na verdade, há um pequeno processo para escolher *que* alterações de ficheiros vão para *que* commits.",
              "",
              "O Git não quer limitar-se a incluir automaticamente todos os ficheiros alterados em todos os commits -- isso seria mau! Podia incluir uma alteração que não queres tornar permanente, ou até algo secreto, como uma chave de API, que podia ficar exposto no GitHub como parte do teu histórico de commits.",
              "",
              "Por isso, antes de uma alteração a um ficheiro fazer parte de um commit, tem de ser selecionada explicitamente. O Git tem três zonas para isto: a tua **pasta de trabalho** (onde editas), a **área de staging** (uma espécie de cais de carga para o que vai no próximo commit) e o **repositório** (o teu histórico permanente).",
              "",
              "Com o `git add` escolhes *exatamente* o que vai em cada commit. É assim que os commits se mantêm arrumados, e nunca tens de fazer commit de tudo de uma vez.",
              "",
              "*(Nestes níveis, vamos passar a mostrar que ficheiros fazem parte de que commits.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Executa `git status` sempre que quiseres para ver em que ponto estão as coisas. Neste momento mostra dois ficheiros que editaste mas ainda não adicionaste ao staging:",
              "",
              "```",
              "Alterações que ainda não estão no staging:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Adiciona um único ficheiro ao staging com `git add app.js`, ou apanha tudo de uma vez com `git add .`. Quando um ficheiro está no staging, o `git commit` guarda-o num snapshot.",
              "",
              "Tens ficheiros que nunca queres incluir em commits, como segredos, logs ou lixo da compilação? Põe-nos num ficheiro `.gitignore` e o git deixa-os em paz, sem dizer nada.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "É a tua vez! Adiciona ao staging e faz commit do teu trabalho **um ficheiro de cada vez**, para cada commit ficar focado:",
              "",
              "* `git add app.js` e depois `git commit`",
              "* `git add styles.css` e depois `git commit`",
              "",
              "Os nomes dos ficheiros ao lado de cada commit do objetivo mostram exatamente onde pertence cada alteração. Dois commits limpos e o nível é teu.",
            ],
          },
        },
      ],
    },
    vi: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Staging Area",
              "",
              "Cho đến thời điểm này trong quá trình học, chúng ta đã lướt qua khái niệm về những gì thực sự liên quan đến việc *tạo* một commit. Bạn có thể biết rằng chúng đại diện cho các thay đổi đối với một tập hợp tệp, nhưng thực tế có một quy trình nhỏ trong việc lựa chọn thay đổi của tệp *nào* sẽ trở thành commit *nào*.",
              "",
              "Git không muốn tự động bao gồm tất cả các tệp đã thay đổi trong mọi commit -- điều đó sẽ không tốt chút nào! Nó có thể bao gồm một thay đổi mà bạn không muốn lưu vĩnh viễn, hoặc thậm chí là thứ gì đó bí mật như khóa API có thể bị rò rỉ lên GitHub như một phần trong lịch sử commit của bạn.",
              "",
              "Do đó, trước khi một thay đổi đối với tệp trở thành một phần của commit, nó phải được chọn lọc cụ thể. Git có ba vùng cho việc này: **thư mục làm việc** (working directory - nơi bạn chỉnh sửa), **khu vực staging** (staging area - bến tập kết cho những gì sẽ có trong commit tiếp theo), và **kho chứa** (repository - lịch sử vĩnh viễn của bạn).",
              "",
              "Bạn chọn *chính xác* những gì đi kèm trong mỗi commit bằng lệnh `git add`. Đó là cách các commit luôn gọn gàng và bạn không bao giờ bị bắt buộc phải commit mọi thứ cùng một lúc.",
              "",
              "*(Đối với các màn chơi này, từ giờ chúng tôi sẽ hiển thị tệp nào thuộc về commit nào.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Chạy lệnh `git status` bất cứ lúc nào để xem tình trạng hiện tại. Ngay lúc này, nó hiển thị hai tệp bạn đã chỉnh sửa nhưng chưa đưa vào staging:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Đưa một tệp duy nhất vào staging bằng lệnh `git add app.js`, hoặc lấy tất cả cùng lúc bằng lệnh `git add .`. Khi một tệp đã được đưa vào staging, lệnh `git commit` sẽ đóng gói nó thành một bản chụp (snapshot).",
              "",
              "Bạn có các tệp không bao giờ muốn commit, như thông tin mật, tệp nhật ký (logs), hoặc rác bản dựng (build junk)? Hãy liệt kê chúng vào tệp `.gitignore` và git sẽ lặng lẽ bỏ qua chúng.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Đến lượt bạn! Đưa vào staging và commit công việc của bạn **từng tệp một**, để mỗi commit luôn tập trung:",
              "",
              "* `git add app.js`, sau đó `git commit`",
              "* `git add styles.css`, sau đó `git commit`",
              "",
              "Tên tệp bên cạnh mỗi mục tiêu commit cho biết chính xác mỗi thay đổi thuộc về đâu. Hai commit sạch sẽ và màn chơi này là của bạn.",
            ],
          },
        },
      ],
    },
    ru_RU: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Область подготовленных файлов (Индекс)",
              "",
              "Пока что в этом обучении мы обходили стороной вопрос о том, что именно происходит при *создании* коммита. Вы, возможно, знаете, что коммиты представляют собой изменения в наборе файлов, но на самом деле есть определённый процесс выбора того, изменения *каких* файлов попадут в *какой* коммит.",
              "",
              "Git не хочет просто автоматически включать все изменённые файлы во все коммиты — это было бы плохо! Так можно случайно зафиксировать изменение, которое вы не хотите делать постоянным, или даже что-то секретное, например, API-ключ, который мог бы попасть на GitHub как часть истории коммитов.",
              "",
              "Поэтому, прежде чем изменение файла станет частью коммита, его нужно специально выбрать. В Git для этого есть три зоны: ваша **рабочая директория** (где вы редактируете), **область подготовленных файлов** (staging area, что-то вроде погрузочной площадки для того, что попадёт в следующий коммит) и **репозиторий** (ваша постоянная история).",
              "",
              "Вы выбираете, что *именно* попадёт в каждый коммит, с помощью команды 'git add'. Именно так коммиты остаются аккуратными, и вас никогда не заставляют коммитить всё сразу.",
              "",
              "*(В этих уровнях мы теперь будем показывать, какие файлы входят в какие коммиты.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "В любой момент используйте 'git status', чтобы увидеть текущее состояние. Сейчас он показывает два файла, которые вы изменили, но ещё не подготовили:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Подготовьте один файл командой 'git add app.js' или добавьте всё сразу через 'git add'. Как только файл подготовлен (staged), команда 'git commit' сохраняет его в виде снимка (snapshot).",
              "",
              "Есть файлы, которые вы никогда не хотите коммитить, например, секреты, логи или временные файлы сборки? Перечислите их в файле '.gitignore' — и Git будет тихо их игнорировать.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Ваша очередь! Подготовьте и зафиксируйте свою работу по одному файлу за раз, чтобы каждый коммит оставался целенаправленным:",
              "",
              "* `git add app.js`, затем `git commit`",
              "* `git add styles.css`, затем `git commit`",
              "",
              "Имена файлов рядом с каждым целевым коммитом показывают, куда именно относится каждое изменение. Два аккуратных коммита — и уровень ваш.",
            ],
          },
        },
      ],
    },
    tr_TR: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Staging Area (Hazırlık Alanı)",
              "",
              "Bu öğrenme sürecinde şimdiye kadar, bir commit *yapmanın* aslında neleri kapsadığı konusunun üzerinden hızlıca geçtik. Commit'lerin bir dosya kümesindeki değişiklikleri temsil ettiğini biliyor olabilirsiniz; ama aslında *hangi* dosya değişikliklerinin *hangi* commit'e gireceğini seçmek başlı başına bir süreçtir.",
              "",
              "Git, değişen bütün dosyaları otomatik olarak her commit'e dahil etmek istemez -- bu kötü olurdu! Kalıcı hale getirmek istemediğiniz bir değişikliği, hatta commit geçmişinizin bir parçası olarak GitHub'a sızabilecek bir API anahtarı gibi gizli bir şeyi içine alabilirdi.",
              "",
              "Bu yüzden bir dosyadaki değişiklik bir commit'in parçası olmadan önce, özellikle seçilmesi gerekir. Git'in bunun için üç bölgesi vardır: **working directory** (çalışma dizini, düzenleme yaptığınız yer), **staging area** (bir sonraki commit'e neyin gireceğini bekleten yükleme rampası) ve **repository** (kalıcı geçmişiniz).",
              "",
              "Her commit'e neyin dahil olacağını `git add` ile *tam olarak* siz seçersiniz. Commit'ler işte böyle derli toplu kalır ve hiçbir zaman her şeyi tek seferde commit'lemek zorunda kalmazsınız.",
              "",
              "*(Bu seviyelerden itibaren, hangi dosyaların hangi commit'lerin parçası olduğunu göstereceğiz.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Durumun ne olduğunu görmek için istediğiniz zaman `git status` çalıştırabilirsiniz. Şu anda, düzenlediğiniz ama henüz stage'lemediğiniz iki dosyayı gösteriyor:",
              "",
              "```",
              "Commit için stage'lenmemiş değişiklikler:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Tek bir dosyayı `git add app.js` ile stage'leyin, ya da hepsini birden `git add .` ile alın. Bir dosya stage'lendikten sonra, `git commit` onu bir anlık fotoğrafın içine mühürler.",
              "",
              "Gizli bilgiler, log'lar veya build çöpleri gibi asla commit'lemek istemediğiniz dosyalar mı var? Onları bir `.gitignore` dosyasına yazın, git de sessizce onlara dokunmasın.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Sıra sizde! Çalışmanızı **her seferinde tek dosya** olacak şekilde stage'leyip commit'leyin; böylece her commit tek bir işe odaklanmış olur:",
              "",
              "* `git add app.js`, sonra `git commit`",
              "* `git add styles.css`, sonra `git commit`",
              "",
              "Hedefteki her commit'in yanındaki dosya adları, her değişikliğin tam olarak nereye ait olduğunu gösteriyor. İki temiz commit ve seviye sizin olur.",
            ],
          },
        },
      ],
    },
    uk: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Область підготовлених файлів (Staging Area)",
              "",
              "Досі під час навчання ми лише поверхово торкалися того, що саме відбувається при *створенні* коміту. Ви можете знати, що вони показують зміни в наборі файлів, але насправді існує певний процес вибору того, зміни *яких* файлів потраплять у *який* коміт.",
              "",
              "Git не прагне просто автоматично включати всі змінені файли до кожного коміту — це було б погано! Це могло б включити зміну, яку ви не хочете робити постійною, або навіть щось секретне, наприклад API-ключ, який міг би потрапити на GitHub у складі вашої історії комітів.",
              "",
              "Тому, перш ніж зміна у файлі стане частиною коміту, її потрібно чітко вибрати. Для цього Git має три зони: ваш **робочий каталог** (де ви редагуєте), **область підготовлених файлів (staging area)** (майданчик для завантаження того, що потрапить у наступний коміт) та **репозиторій** (ваша постійна історія).",
              "",
              "Ви вибираєте *саме те*, що потрапляє в кожен коміт, за допомогою `git add`. Завдяки цьому коміти залишаються охайними, і вас ніколи не змушують комітити все одразу.",
              "",
              "*(Для цих рівнів ми тепер показуватимемо, які файли входять до яких комітів.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Виконайте `git status` у будь-який час, щоб побачити поточний стан. Зараз він показує два файли, які ви відредагували, але ще не підготували:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Підготуйте один файл за допомогою `git add app.js` або додайте все одразу через `git add .`. Як тільки файл підготовлено, `git commit` зберігає його у вигляді знімка.",
              "",
              "Маєте файли, які ніколи не хочете комітити, наприклад секрети, логи чи сміття збірки? Перелічіть їх у файлі `.gitignore`, і Git спокійно дасть їм спокій.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Ваша черга! Підготуйте та закомітьте вашу роботу **по одному файлу за раз**, щоб кожен коміт залишався сфокусованим:",
              "",
              "* `git add app.js`, потім `git commit`",
              "* `git add styles.css`, потім `git commit`",
              "",
              "Назви файлів поруч із кожним цільовим комітом чітко показують, куди саме належить кожна зміна. Два чистих коміти — і рівень ваш.",
            ],
          },
        },
      ],
    },
    es_AR: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Área de Staging",
              "",
              "Hasta el momento en esta experiencia de aprendizaje, no nos pusimos a pensar en que es exactamente y que implica *hacer* un commit. Quizás sabés que estos representan cambios a un conjunto de archivos, sin embargo hay una maña a la hora de elegir *cuáles* archivos modificados se convierten en *cuáles* commits.",
              "",
              "Git no quiere que automáticamente se incluyan todos los archivos modificados en todos los commits -- sería horrendo eso! Podría llegar a incluir un cambio que vos no querés de forma permanente, o quizás incluir alguna cosa secreta como una API key la cuál se puede filtrar en GitHub como parte del historial de commits.",
              "",
              "Por eso, antes de que algún cambio en un archivo se vuela parte de un commit, este tiene que ser seleccionado minuciosamente. Git tiene tres zonas para esto: el **área de trabajo** (donde editás), el **área de staging** (un contenedor con lo que va a ir en el siguiente commit), y el **repositorio** (tu historial permanente).",
              "",
              "Vos seleccionás *exactamente* que es lo que va a ir en cada commit con `git add`. De esa forma los commits se quedan ordenados, y no estás forzado a commitear todo de una.",
              "",
              "*(Para estos niveles, vamos a mostrar cuáles archivos son parte de cuáles commits.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Ejecuta `git status` en cualquier momento para ver que onda con los cambios. Ahora mismo muestra dos archivos que editaste pero que no preparaste/enviaste al área de staging:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Prepará un solo archivo con `git add app.js`, o agarrá todo de una con `git add .`. Una vez que los archivos estén preparados, `git commit` los empaqueta en una snapshot.",
              "",
              "Tenés archivos que nunca vas querer commitear, como secretos, logs, o cosas de builds? Listalas en un archivo `.gitignore` y git directamente las va a ignorar.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Tu turno! Prepará y commiteá tu trabajo **un archivo a la vez**, así cada commit se mantiene simple:",
              "",
              "* `git add app.js`, luego `git commit`",
              "* `git add styles.css`, luego `git commit`",
              "",
              "Lo nombres de archivo al lado de cada commit objetivo, muestran exactamente dónde pertenece cada cambio. Dos commits limpios y el nivel es tuyo.",
            ],
          },
        },
      ],
    },
    es_ES: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Área de Staging",
              "",
              "Hasta ahora en esta experiencia de aprendizaje, hemos pasado por alto la cuestión de qué implica exactamente hacer un commit. Puede que sepas que los commits representan cambios en un conjunto de archivos, pero en realidad hay todo un proceso para elegir qué cambios realizados en los archivos se convierten commits.",
              "",
              "Git no quiere incluir automáticamente todos los archivos modificados en todos los commits — ¡eso sería terrible! Podría incluir un cambio que no quieras hacer permanente, o incluso algo secreto como una clave de API que podría filtrarse en GitHub como parte de tu historial de commits.",
              "",
              "Por eso, antes de que un cambio en un archivo forme parte de un commit, tiene que ser seleccionado de forma explícita. Git tiene tres zonas para esto: tu **working directory** (donde editas),  ** the staging area** (una zona de carga para lo que irá en el siguiente commit) y el **repositorio** (tu historial permanente).",
              "",
              "Tú eliges exactamente qué va en cada commit con `git add`. Así es como los commits se mantienen ordenados, y nunca estás obligado a commitear todo de una vez.",
              "",
              "*(Para estos niveles, mostraremos qué archivos forman parte de qué commits.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Ejecuta `git status` en cualquier momento para ver cómo están las cosas. Ahora mismo muestra dos archivos que has editado pero que aún no has añadido al staging:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Añade un único archivo con `git add app.js`, o selecciona todo de una vez con `git add .`. Una vez que un archivo está en staging, ejecuta `git commit` lo sellara en un snapshot.",
              "",
              "¿Tienes archivos que nunca quieres commitear, como secretos, logs o archivos de build? Inclúyelos en un archivo `.gitignore` y git los ignorará silenciosamente.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "¡Tu turno! Prepara y commitea tu trabajo **un archivo a la vez**, para que cada commit se mantenga enfocado:",
              "",
              "* `git add app.js`, luego `git commit`",
              "* `git add styles.css`, luego `git commit`",
              "",
              "Los nombres de archivo junto a cada commit objetivo muestran exactamente a dónde pertenece cada cambio. Dos commits limpios y el nivel es tuyo.",
            ],
          },
        },
      ],
    },
    te_IN: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Staging ఏరియా",
              "",
              "ఈ learning experience లో ఇప్పటివరకు, commit చేయడంలో నిజంగా ఏమి జరుగుతుందో మనం స్కిప్ చేశాం. అవి ఫైల్ల సెట్ కు మార్పులను సూచిస్తాయని నీకు తెలిసి ఉండవచ్చు, కానీ ఏ ఫైల్ మార్పులు ఏ commit లో ఉండాలో ఎంచుకోవడంలో కొంత process ఉంటుంది.",
              "",
              "Git అన్ని మార్చిన ఫైల్లను అన్ని commits లో ఆటోమేటిక్ గా చేర్చాలనుకోదు -- అది చెడు! నువ్వు శాశ్వతంగా చేయాలనుకోని మార్పును, లేదా API key వంటి రహస్యాన్ని కూడా commit history లో GitHub కు లీక్ అయ్యేలా చేర్చవచ్చు.",
              "",
              "కాబట్టి ఫైల్ మార్పు commit లో భాగం కావాలంటే, దాన్ని ప్రత్యేకంగా సెలెక్ట్ చేయాలి. Git దీనికి మూడు జోన్లు ఉన్నాయి: మీ **వర్కింగ్ డైరెక్టరీ** (ఎడిట్ చేసే చోట), **staging ఏరియా** (తదుపరి commit లో ఉండేదానికి loading dock), మరియు **రిపోజిటరీ** (మీ శాశ్వత హిస్టరీ).",
              "",
              "`git add` తో ప్రతి commit లో ఏమి ఉండాలో *ఖచ్చితంగా* ఎంచుకుంటావు. అలా commits clean గా ఉంటాయి, మరియు నిన్ను ఒకేసారి అన్నీ commit చేయమని ఎప్పుడూ ఫోర్స్ చేయరు.",
              "",
              "*(ఈ levels కోసం, ఏ ఫైల్లు ఏ commits లో ఉన్నాయో ఇప్పుడు చూపిస్తాం.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "ఎప్పుడైనా `git status` రన్ చేసి పరిస్థితి చూడు. ఇప్పుడు రెండు ఫైల్లు ఎడిట్ చేసినట్లు కనిపిస్తాయి కానీ stage చేయలేదు:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "మీ టర్న్! మీ పనిని **ఒక్కో ఫైల్** చొప్పున stage చేసి commit చేయి, తద్వారా ప్రతి commit focused గా ఉంటుంది:",
              "",
              "* `git add app.js`, తర్వాత `git commit`",
              "* `git add styles.css`, తర్వాత `git commit`",
              "",
              "ప్రతి commit లక్ష్యం పక్కన ఉన్న ఫైల్ పేర్లు ప్రతి మార్పు ఎక్కడ ఉందో చూపిస్తాయి. రెండు clean commits మరియు level నీదే.",
            ],
          },
        },
      ],
    },
    ko: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## 스테이징 영역",
              "",
              "지금까지는 커밋을 실제로 *만드는* 과정에서, 정확히 무슨 일이 일어나는지에 대해서는 얼버무렸습니다. 커밋이 여러 파일의 변경 사항을 나타냄은 알고 있을 수 있지만, 사실 *어떤* 파일의 변경 사항을 *어떤* 커밋에 넣을지 선택하는 과정도 있습니다.",
              "",
              "Git은 변경된 모든 파일을 모든 커밋에 자동으로 포함하려 하지 않아요 -- 그럼 큰일나요! 그렇게 하면 영구적으로 남기고 싶지 않은 변경 사항이나, 심지어는 API 키 같은 비밀 정보까지 커밋 이력에 들어가 GitHub에 노출될 수 있습니다.",
              "",
              "따라서 파일의 변경 사항이 커밋의 일부가 되려면 먼저 명시적으로 선택해야 합니다. Git에는 이를 위한 세 영역이 있습니다. 파일을 편집하는 **작업 디렉터리**, 다음 커밋에 들어갈 내용을 모아 두는 **스테이징 영역**, 영구적인 이력이 보관되는 **저장소**입니다.",
              "",
              "`git add`를 사용하면 각 커밋에 포함할 내용을 *정확히* 선택할 수 있습니다. 덕분에 커밋을 깔끔하게 유지할 수 있고, 모든 변경 사항을 한꺼번에 커밋할 필요도 없습니다.",
              "",
              "*(이제부터 이 레벨들에서는 각 커밋에 어떤 파일이 포함되는지 표시합니다.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "현재 상태를 확인하고 싶을 때는 언제든 `git status`를 실행하세요. 지금은 수정했지만 아직 스테이징하지 않은 파일 두 개가 표시됩니다:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "`git add app.js`로 파일 하나를 스테이징하거나, `git add .`으로 모든 파일을 한꺼번에 스테이징할 수 있습니다. 파일을 스테이징한 뒤 `git commit`을 실행하면 그 내용이 스냅샷으로 저장됩니다.",
              "",
              "비밀 정보, 로그, 빌드 찌꺼기처럼 커밋하고 싶지 않은 파일이 있나요? `.gitignore` 파일에 적어 두면 Git이 해당 파일을 무시합니다.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "이제 직접 해 보세요! 각 커밋이 한 가지 변경에 집중하도록 당신의 작업을 **한 번에 한 파일씩** 스테이징하고 커밋하세요.",
              "",
              "* `git add app.js`를 실행한 다음 `git commit`",
              "* `git add styles.css`를 실행한 다음 `git commit`",
              "",
              "목표 커밋 옆의 파일명은 각 변경 사항이 어느 커밋에 들어가야 하는지 보여 줍니다. 깔끔한 커밋 두 개를 만들면 레벨을 완료할 수 있습니다.",
            ],
          },
        },
      ],
    },
    ja: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## ステージングエリア",
              "",
              "ここまでの学習では、実際にコミットを*作成する*際に何が行われているのか、詳しくは触れてきませんでした。コミットがファイルの変更を記録するものだということは知っているかもしれません。しかし実際には、*どの*ファイルの変更を*どの*コミットに含めるかを選ぶ手順があります。",
              "",
              "Gitは、変更されたすべてのファイルを自動的にすべてのコミットへ含めるわけではありません -- そんなことをしたら困りますよね！まだ確定させたくない変更が含まれてしまったり、APIキーのような秘密情報がコミット履歴に記録され、GitHub上に漏れてしまったりする可能性があるからです。",
              "",
              "そのため、ファイルの変更をコミットに含めるには、事前に明示的に選択する必要があります。Gitには、**ワーキングディレクトリ**（ファイルを編集する場所）、**ステージングエリア**（次のコミットに含める変更を一時的に置く場所）、**リポジトリ**（変更履歴が永続的に保存される場所）という3つの領域があります。",
              "",
              "`git add`を使えば、各コミットに含める変更を*正確に*選択できます。これにより、コミットを整理された状態に保つことができ、すべての変更を一度にコミットする必要もなくなります。",
              "",
              "*（これ以降のレベルでは、どのファイルがどのコミットに含まれているかも表示します。）*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "`git status`を実行すれば、いつでも現在の状態を確認できます。現在、編集したものの、まだステージングしていないファイルが2つ表示されています。",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "`git add app.js`でファイルを1つだけステージングすることも、`git add .`ですべての変更をまとめてステージングすることもできます。ステージングしたファイルは、`git commit`でスナップショットとして記録されます。",
              "",
              "秘密情報やログ、ビルド時に生成される不要なファイルなど、コミットしたくないファイルはありませんか？それらを`.gitignore`に指定しておけば、Gitが自動的に無視してくれます。",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "さあ、実際にやってみましょう！それぞれのコミットに必要な変更だけが含まれるように、**ファイルを1つずつ**ステージングしてコミットしてください。",
              "",
              "*`git add app.js`を実行してから`git commit`",
              "*`git add styles.css`を実行してから`git commit`",
              "",
              "目標となる各コミットの横に表示されたファイル名は、どの変更をどのコミットに含めるべきかを示しています。2つのコミットを正しく作成すれば、このレベルはクリアです！",
            ],
          },
        },
      ],
    },
    id_ID: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Staging Area",
              "",
              "Sejauh ini kita baru membahas sekilas apa sebenarnya yang terjadi saat *membuat* commit. Kamu mungkin sudah tahu bahwa commit mewakili perubahan pada sekumpulan file, tapi sebenarnya ada proses memilih perubahan file *mana* yang masuk ke commit *yang mana*.",
              "",
              "Git tidak mau otomatis memasukkan semua file yang berubah ke setiap commit -- itu bisa berbahaya! Bisa saja perubahan yang belum siap malah ikut permanen, atau bahkan data rahasia seperti API key bocor ke GitHub lewat riwayat commit-mu.",
              "",
              "Jadi sebelum perubahan pada sebuah file menjadi bagian dari commit, perubahan itu harus dipilih secara spesifik. Git punya tiga zona untuk ini: **working directory** (tempat kamu mengedit), **staging area** (ruang tunggu untuk isi commit berikutnya), dan **repository** (riwayat permanenmu).",
              "",
              "Kamu menentukan *persis* apa saja yang ikut dalam tiap commit dengan `git add`. Begitulah cara menjaga commit tetap rapi, tanpa pernah dipaksa meng-commit semuanya sekaligus.",
              "",
              "*(Pada level-level ini, kita sekarang akan menampilkan file mana saja yang menjadi bagian dari tiap commit.)*"
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Jalankan `git status` kapan saja untuk melihat kondisi terkini. Saat ini ia menampilkan dua file yang sudah kamu edit tetapi belum di-stage:",
              "",
              "```",
              "Changes not staged for commit:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Stage satu file dengan `git add app.js`, atau ambil semuanya sekaligus dengan `git add .`. Setelah sebuah file berada di staging area, `git commit` menguncinya menjadi snapshot.",
              "",
              "Punya file yang tidak ingin pernah di-commit, seperti file rahasia, log, atau hasil build? Daftarkan saja di file `.gitignore` agar git diam-diam mengabaikannya."
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Giliranmu! Stage dan commit pekerjaanmu **satu file demi satu file**, supaya tiap commit tetap fokus:",
              "",
              "* `git add app.js`, lalu `git commit`",
              "* `git add styles.css`, lalu `git commit`",
              "",
              "Nama file di samping tiap commit target menunjukkan persis ke mana tiap perubahan harus masuk. Dua commit yang rapi dan level ini beres!"
            ],
          },
        },
      ],
    },
    pl: {
      childViews: [
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "## Indeks (staging area)",
              "",
              "Do tej pory pomijaliśmy szczegóły tego, co tak naprawdę oznacza *utworzenie* commitu. Być może wiesz już, że commity reprezentują zmiany w zbiorze plików, ale trzeba jeszcze wybrać, *które* zmiany trafią do *którego* commitu.",
              "",
              "Git nie dodaje automatycznie wszystkich zmienionych plików do każdego commitu — to mogłoby się źle skończyć! W historii mogłaby znaleźć się zmiana, której nie chcesz utrwalać, albo nawet poufna informacja, na przykład klucz API, który mógłby trafić na GitHub razem z historią commitów.",
              "",
              "Dlatego zanim zmiana w pliku stanie się częścią commitu, trzeba ją wybrać. Git ma do tego trzy obszary: **katalog roboczy** (w którym edytujesz pliki), **indeks, czyli staging area** (miejsce na zmiany przygotowane do następnego commitu) oraz **repozytorium** (w którym przechowywana jest historia zmian).",
              "",
              "Za pomocą `git add` wybierasz *dokładnie to*, co ma trafić do danego commitu. Dzięki temu commity pozostają uporządkowane i nie musisz zapisywać wszystkich zmian naraz.",
              "",
              "*(Na tych poziomach będziemy pokazywać, które pliki należą do poszczególnych commitów.)*",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "W każdej chwili możesz użyć `git status`, aby sprawdzić aktualny stan. Teraz pokazuje on dwa pliki, które zmodyfikowałeś, ale nie dodałeś jeszcze do indeksu:",
              "",
              "```",
              "Zmiany nieprzygotowane do commitu:",
              "```",
              "```",
              "  modified:   app.js",
              "```",
              "```",
              "  modified:   styles.css",
              "```",
              "",
              "Dodaj pojedynczy plik do indeksu za pomocą `git add app.js` albo wszystkie zmiany naraz za pomocą `git add .`. Gdy plik znajdzie się w indeksie, polecenie `git commit` zapisze jego przygotowany stan w historii.",
              "",
              "Masz pliki, których nie chcesz umieszczać w commitach, na przykład poufne dane, logi lub pliki powstające podczas budowania aplikacji? Wpisz je do pliku `.gitignore`, a Git będzie je pomijał, o ile nie są już śledzone.",
            ],
          },
        },
        {
          type: "ModalAlert",
          options: {
            markdowns: [
              "Twoja kolej! Dodawaj zmiany do indeksu i zapisuj je w commitach **po jednym pliku naraz**, aby każdy commit obejmował tylko wybraną zmianę:",
              "",
              "* `git add app.js`, a następnie `git commit`",
              "* `git add styles.css`, a następnie `git commit`",
              "",
              "Nazwy plików obok commitów w drzewie celu pokazują dokładnie, gdzie powinna trafić każda zmiana. Dwa uporządkowane commity i poziom ukończony!",
            ],
          },
        },
      ],
    },
  },
};
