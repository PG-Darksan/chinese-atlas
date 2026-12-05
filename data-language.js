/* ==========================================================================
   華語・中華アトラス — 中国語学習データモジュール（data-language.js）
   四声・ピンイン・実用フレーズ48選・基本文法・日中同形異義語24選・簡体字法則・HSK1-3語彙45選
   ========================================================================== */

window.CHINESE_LANG_DATA = {
  toneProfiles: {
    1: {
      tone: 1,
      name: "第1声（陰平）",
      mark: "ā",
      chao: "55（高く平ら）",
      colorVar: "var(--tone-1)",
      svgPath: "M 58 44 L 272 44",
      freqPoints: [
        [0, 355],
        [0.5, 355],
        [1.0, 352]
      ],
      tip: "自分の普段の声よりやや高めの音程で、音の高さを一切上下させずに「ラーーー」とまっすぐ伸ばします。日本語の「あー」は語尾が下がりやすいので、最後まで高さをキープするのがコツです。"
    },
    2: {
      tone: 2,
      name: "第2声（陽平）",
      mark: "á",
      chao: "35（中から一気に上がる）",
      colorVar: "var(--tone-2)",
      svgPath: "M 58 118 Q 165 112 272 44",
      freqPoints: [
        [0, 240],
        [0.3, 255],
        [0.75, 325],
        [1.0, 365]
      ],
      tip: "日本語で意外なことを聞き返すときの「えっ？」「は？」のように、真ん中の音程から一気に高音へ引き上げます。出だしを低くしすぎないのが自然に聞こえる秘訣です。"
    },
    3: {
      tone: 3,
      name: "第3声（上声）",
      mark: "ǎ",
      chao: "214（低く押さえて上がる）",
      colorVar: "var(--tone-3)",
      svgPath: "M 58 152 Q 130 198 188 188 T 272 86",
      freqPoints: [
        [0, 215],
        [0.42, 162],
        [0.65, 170],
        [1.0, 280]
      ],
      tip: "喉の奥で最も低い音までしっかり沈み込ませるのが本質です。実際の会話では他の音が後ろに続くと後半の上がり（4）を省略し、低いまま止める「半三声（21）」で発音されるのが大半です。"
    },
    4: {
      tone: 4,
      name: "第4声（去声）",
      mark: "à",
      chao: "51（最高音から急降下）",
      colorVar: "var(--tone-4)",
      svgPath: "M 58 42 Q 158 95 272 192",
      freqPoints: [
        [0, 375],
        [0.3, 330],
        [0.7, 225],
        [1.0, 165]
      ],
      tip: "カラスの鳴き声や、日本語の「はいっ！」「あっ！」と短く言い切るように、高い音から一番下へストンと一気に落とします。勢いよく短めに発音するのがポイントです。"
    },
    5: {
      tone: 5,
      name: "軽声（けいせい）",
      mark: "a",
      chao: "短く軽く（記号なし）",
      colorVar: "var(--tone-5)",
      svgPath: "M 135 122 L 195 122",
      freqPoints: [
        [0, 245],
        [1.0, 238]
      ],
      tip: "声調記号がつかない、力を抜いて短く軽く添える音です。疑問の「吗 (ma)」や「妈妈 (māma)」の2文字目などによく現れ、直前の声調に合わせて高さが決まります。"
    }
  },

  toneSets: [
    {
      id: "ma",
      label: "ma（定番）",
      items: [
        { tone: 1, hanzi: "妈", pinyin: "mā", meaning: "お母さん", example: "妈妈 (māma) お母さん" },
        { tone: 2, hanzi: "麻", pinyin: "má", meaning: "麻・しびれる", example: "麻辣 (málà) しびれる辛さ" },
        { tone: 3, hanzi: "马", pinyin: "mǎ", meaning: "馬", example: "马上 (mǎshàng) すぐに" },
        { tone: 4, hanzi: "骂", pinyin: "mà", meaning: "叱る・ののしる", example: "骂人 (màrén) 人を叱る" },
        { tone: 5, hanzi: "吗", pinyin: "ma", meaning: "〜ですか？（疑問）", example: "你好吗？ お元気ですか？" }
      ]
    },
    {
      id: "ba",
      label: "ba（基本）",
      items: [
        { tone: 1, hanzi: "八", pinyin: "bā", meaning: "8（縁起の良い数字）", example: "八点 (bā diǎn) 8時" },
        { tone: 2, hanzi: "拔", pinyin: "bá", meaning: "引き抜く", example: "拔牙 (báyá) 歯を抜く" },
        { tone: 3, hanzi: "把", pinyin: "bǎ", meaning: "握る・〜を", example: "一把伞 (yì bǎ sǎn) 傘1本" },
        { tone: 4, hanzi: "爸", pinyin: "bà", meaning: "お父さん", example: "爸爸 (bàba) お父さん" },
        { tone: 5, hanzi: "吧", pinyin: "ba", meaning: "〜しましょう（提案）", example: "走吧 (zǒu ba) 行こう" }
      ]
    },
    {
      id: "tang",
      label: "tang（食）",
      items: [
        { tone: 1, hanzi: "汤", pinyin: "tāng", meaning: "スープ", example: "喝汤 (hē tāng) スープを飲む" },
        { tone: 2, hanzi: "糖", pinyin: "táng", meaning: "砂糖・あめ", example: "不加糖 (bù jiā táng) 無糖で" },
        { tone: 3, hanzi: "躺", pinyin: "tǎng", meaning: "横になる", example: "躺平 (tǎngpíng) 寝そべり族" },
        { tone: 4, hanzi: "烫", pinyin: "tàng", meaning: "とても熱い", example: "很烫 (hěn tàng) すごく熱い" }
      ]
    },
    {
      id: "wen",
      label: "wen（日常）",
      items: [
        { tone: 1, hanzi: "温", pinyin: "wēn", meaning: "温かい", example: "温水 (wēnshuǐ) ぬるま湯" },
        { tone: 2, hanzi: "文", pinyin: "wén", meaning: "文字・文化", example: "中文 (Zhōngwén) 中国語" },
        { tone: 3, hanzi: "吻", pinyin: "wěn", meaning: "キスする", example: "亲吻 (qīnwěn) 口づけする" },
        { tone: 4, hanzi: "问", pinyin: "wèn", meaning: "尋ねる・質問する", example: "请问 (qǐngwèn) すみません（お尋ねします）" }
      ]
    },
    {
      id: "yi",
      label: "yi（頻出）",
      items: [
        { tone: 1, hanzi: "衣", pinyin: "yī", meaning: "衣服", example: "衣服 (yīfu) 洋服" },
        { tone: 2, hanzi: "移", pinyin: "yí", meaning: "移る・移動する", example: "移动 (yídòng) モバイル・移動" },
        { tone: 3, hanzi: "椅", pinyin: "yǐ", meaning: "椅子", example: "椅子 (yǐzi) イス" },
        { tone: 4, hanzi: "意", pinyin: "yì", meaning: "意味・気持ち", example: "意思 (yìsi) 意味・面白み" }
      ]
    }
  ],

  pinyinTraps: [
    {
      symbol: "b / p",
      category: "aspirated",
      categoryLabel: "無気音・有気音",
      kana: "b＝息を抑えた「パ」 / p＝強く息を吐く「パッ」",
      tip: "中国語の b・d・g は日本語の濁音（バ・ダ・ガ）ではありません。ティッシュを口の前に当て、揺らさないのが b（無気音）、勢いよく吹き飛ばすのが p（有気音）です。",
      exampleZh: "爸爸 / 朋友",
      examplePy: "bàba / péngyou",
      exampleJa: "父 / 友達"
    },
    {
      symbol: "d / t",
      category: "aspirated",
      categoryLabel: "無気音・有気音",
      kana: "d＝息を抑えた「タ」 / t＝強い息の「タッ」",
      tip: "d は喉を震わせず「タ」と「ダ」の中間のように軽く弾きます。t は舌先を上の歯茎につけて強い息と一緒に破裂させます。",
      exampleZh: "大 / 太",
      examplePy: "dà / tài",
      exampleJa: "大きい / あまりに〜"
    },
    {
      symbol: "g / k",
      category: "aspirated",
      categoryLabel: "無気音・有気音",
      kana: "g＝息を抑えた「カ」 / k＝強い息の「カッ」",
      tip: "g は日本語の「ガ」より澄んだ音で、息を出さずに発音します。k は喉の奥から息をしっかり吐き出します。",
      exampleZh: "哥哥 / 咖啡",
      examplePy: "gēge / kāfēi",
      exampleJa: "兄 / コーヒー"
    },
    {
      symbol: "zh / ch",
      category: "retroflex",
      categoryLabel: "そり舌音",
      kana: "舌先を上に反らせて「ヂュ / チュ」",
      tip: "舌先を上の歯茎の少し後ろ（硬口蓋）へ丸めて当てて出します。zh は息を抑え、ch は息を強く吐き出します。「中国 Zhōngguó」の最初がこの音です。",
      exampleZh: "中国 / 吃饭",
      examplePy: "Zhōngguó / chīfàn",
      exampleJa: "中国 / ご飯を食べる"
    },
    {
      symbol: "sh / r",
      category: "retroflex",
      categoryLabel: "そり舌音",
      kana: "sh＝舌を反らせた「シュ」 / r＝舌を反らせた「ジュ」",
      tip: "sh は唇を丸めず舌先を反らせて摩擦音を出します。r は同じ舌の位置のまま声帯を震わせます（英語の r に少し「ジ」が混ざる響き）。",
      exampleZh: "上海 / 日本",
      examplePy: "Shànghǎi / Rìběn",
      exampleJa: "上海 / 日本"
    },
    {
      symbol: "z / c / s",
      category: "retroflex",
      categoryLabel: "舌歯音",
      kana: "舌を平らにして「ツ / ツッ / ス」",
      tip: "そり舌音とは逆に、舌先を上の前歯の裏に軽く当てて平らに発音します。z は無気音の「ツ」、c は強い息の「ツッ」、s は「ス」です。",
      exampleZh: "再见 / 菜 / 三",
      examplePy: "zàijiàn / cài / sān",
      exampleJa: "さようなら / 料理 / 3"
    },
    {
      symbol: "j / q / x",
      category: "palatal",
      categoryLabel: "舌面音",
      kana: "口を横に引いて「ジ / チッ / シ」",
      tip: "舌先を下の歯の裏に固定し、口角を横に「イ」の形へ引いて発音します。j は無気音、q は息を強く出す「チッ」、x は澄んだ「シ」になります。",
      exampleZh: "北京 / 请 / 谢谢",
      examplePy: "Běijīng / qǐng / xièxie",
      exampleJa: "北京 / どうぞ / ありがとう"
    },
    {
      symbol: "h",
      category: "aspirated",
      categoryLabel: "無気音・有気音",
      kana: "喉の奥をこする「ハ」",
      tip: "日本語の「ハ」よりも喉の奥を狭くして、息がこすれる摩擦音を少し強めに出します。「好 hǎo」や「喝 hē」でよく使います。",
      exampleZh: "你好 / 喝茶",
      examplePy: "nǐ hǎo / hē chá",
      exampleJa: "こんにちは / お茶を飲む"
    },
    {
      symbol: "e",
      category: "vowels",
      categoryLabel: "難関母音",
      kana: "口を横に開いたまま喉の奥で「オァ（エに近いオ）」",
      tip: "日本語の「エ」ではありません。口を「イ」のように横に引いたまま、喉の奥から「オ」と「ア」の中間の音を出します（例：饿 è＝お腹が空いた）。",
      exampleZh: "可乐 / 特色",
      examplePy: "kělè / tèsè",
      exampleJa: "コーラ / 特色"
    },
    {
      symbol: "o",
      category: "vowels",
      categoryLabel: "難関母音",
      kana: "唇を丸めて「ウオ」",
      tip: "単母音の o（bo, po, mo, fo に続くとき）は、唇を丸めた「ウ」から小さく「オ」へ移るように発音します。",
      exampleZh: "我 / 菠萝",
      examplePy: "wǒ / bōluó",
      exampleJa: "私 / パイナップル"
    },
    {
      symbol: "ü (yu / ju / qu / xu)",
      category: "vowels",
      categoryLabel: "難関母音",
      kana: "口を「ウ」にすぼめたまま「イ」と言う",
      tip: "唇をストローを吸うように丸く突き出したまま、舌は「イ」の位置にして発音します。j・q・x・y の後ろでは上の点2つが省略されて u と書かれますが、音は ü のままです！",
      exampleZh: "女儿 / 去 / 旅游",
      examplePy: "nǚ'ér / qù / lǚyóu",
      exampleJa: "娘 / 行く / 旅行する"
    },
    {
      symbol: "er",
      category: "vowels",
      categoryLabel: "難関母音",
      kana: "「ア」と言いながら舌先を後ろへ反らせる",
      tip: "「ア」と発音すると同時に舌先をクルッと上後ろに巻き上げます。北京語では語尾に「儿 (r)」をつける「アル化（一点儿 yìdiǎnr）」が多用されます。",
      exampleZh: "二 / 一点儿",
      examplePy: "èr / yìdiǎnr",
      exampleJa: "2 / 少し"
    },
    {
      symbol: "-n vs -ng",
      category: "vowels",
      categoryLabel: "鼻音の区別",
      kana: "-n＝舌先を前歯裏へ / -ng＝口を開けたまま鼻へ響かせる",
      tip: "日本人が最も混同しやすい区別です。-n は発音終わりに舌先が上の歯茎につきます（案内）。-ng は舌の奥を上げて口を少し開けたまま鼻へ抜きます（暗号の「ン」）。",
      exampleZh: "新闻 / 兴奋",
      examplePy: "xīnwén / xīngfèn",
      exampleJa: "ニュース / 興奮する"
    },
    {
      symbol: "i (zi/ci/si/zhi/chi/shi/ri)",
      category: "vowels",
      categoryLabel: "難関母音",
      kana: "「イ」と発音せず、子音の口のまま「ウ」寄りに伸ばす",
      tip: "z/c/s や zh/ch/sh/r の後ろの i は「イ」ではありません！子音を出した舌の位置を動かさず、そのまま低く「ゥ」と声を伸ばします。「四 sì」は「スー」に近く聞こえます。",
      exampleZh: "四 / 吃 / 认识",
      examplePy: "sì / chī / rènshi",
      exampleJa: "4 / 食べる / 知り合う"
    }
  ],

  sandhiRules: [
    {
      title: "1. 三声の変調（3声＋3声）",
      formula: "3声 + 3声 → 2声 + 3声",
      desc: "第3声が2つ連続すると、前の第3声は発音しやすい第2声（上がり調子）に変化します。ピンイン表記は元のままですが、実際の声は2声＋3声になります。",
      examples: [
        "你好：nǐ hǎo → 実際は ní hǎo（こんにちは）",
        "可以：kěyǐ → 実際は kéyǐ（〜してよい）",
        "水果：shuǐguǒ → 実際は shuíguǒ（果物）"
      ]
    },
    {
      title: "2. 「不 (bù)」の変調",
      formula: "不 + 4声 → bú + 4声",
      desc: "「不」は本来第4声（bù）ですが、直後に第4声が来るときだけ第2声（bú）に変わります。1〜3声の前ではそのまま bù です。",
      examples: [
        "不是：bù shì → 実際は bú shì（〜ではない）",
        "不要：bù yào → 実際は bú yào（いらない）",
        "不好：bù hǎo → そのまま bù hǎo（良くない）"
      ]
    },
    {
      title: "3. 「一 (yī)」の変調",
      formula: "4声の前→yí / 1・2・3声の前→yì",
      desc: "単独や数字の数え上げでは第1声（yī）ですが、後ろに4声が来ると第2声（yí）、1・2・3声が来ると第4声（yì）へ変化します。",
      examples: [
        "一个：yī gè → 実際は yí gè（1つ）",
        "一起：yī qǐ → 実際は yì qǐ（一緒に）",
        "第一：dì-yī → 順序のときは変調せず yī"
      ]
    },
    {
      title: "4. 声調記号をつける場所のルール",
      formula: "優先順位：a > o > e > i・u・ü",
      desc: "母音が2つ以上並ぶとき、声調マークは「a → o → e」の優先順位でつけます。例外として「iu」と「ui」が並ぶときは後ろの母音（iū, uī）につけます。",
      examples: [
        "好 hǎo（a が o より優先）",
        "六 liù（iu は後ろの u につく）",
        "贵 guì（ui は後ろの i につく）"
      ]
    }
  ],

  phraseCategories: [
    { id: "all", label: "すべて" },
    { id: "greetings", label: "あいさつ・基本" },
    { id: "travel", label: "旅行・移動" },
    { id: "food", label: "グルメ・注文" },
    { id: "shopping", label: "買物・決済" },
    { id: "business", label: "交流・ビジネス" },
    { id: "emergency", label: "困ったとき" }
  ],

  phrases: [
    // Greetings (8)
    {
      id: "g1",
      cat: "greetings",
      catLabel: "あいさつ・基本",
      zh: "你好！",
      tones: [3, 3, 0],
      pinyin: "Nǐ hǎo!",
      kana: "ニー ハオ",
      ja: "こんにちは！",
      note: "朝昼晩いつでも使える万能あいさつ。3声＋3声なので実際は「ní hǎo」と発音します。目上の人には「您好 (Nín hǎo)」を使います。"
    },
    {
      id: "g2",
      cat: "greetings",
      catLabel: "あいさつ・基本",
      zh: "谢谢你。",
      tones: [4, 5, 3, 0],
      pinyin: "Xièxie nǐ.",
      kana: "シェシェ ニー",
      ja: "ありがとうございます。",
      note: "より丁寧に言うなら「非常感谢 (Fēicháng gǎnxiè)」。返事は「不客气 (Bú kèqi)＝どういたしまして」が定番です。"
    },
    {
      id: "g3",
      cat: "greetings",
      catLabel: "あいさつ・基本",
      zh: "不客气。",
      tones: [4, 4, 5, 0],
      pinyin: "Bú kèqi.",
      kana: "ブー クーチ",
      ja: "どういたしまして。",
      note: "「客气」は「遠慮する」の意味。直訳すると「遠慮しないで」。親しい間柄では「没事儿 (Méishìr)」もよく使います。"
    },
    {
      id: "g4",
      cat: "greetings",
      catLabel: "あいさつ・基本",
      zh: "不好意思。",
      tones: [4, 3, 4, 5, 0],
      pinyin: "Bù hǎoyìsi.",
      kana: "ブー ハオ イース",
      ja: "すみません（ちょっとした謝罪・呼びかけ）。",
      note: "「对不起 (Duìbuqǐ)」は明確な謝罪ですが、「不好意思」は人混みを通るときや店員さんを呼ぶときの軽い「すみません」にぴったり。"
    },
    {
      id: "g5",
      cat: "greetings",
      catLabel: "あいさつ・基本",
      zh: "对不起，没关系。",
      tones: [4, 5, 3, 0, 2, 1, 5, 0],
      pinyin: "Duìbuqǐ, méi guānxi.",
      kana: "ドゥイブチー、メイ グワンシー",
      ja: "ごめんなさい。／大丈夫ですよ。",
      note: "謝るときは「对不起」、許すときは「没关系（関係ないよ＝気にしないで）」をセットで覚えると会話がスムーズです。"
    },
    {
      id: "g6",
      cat: "greetings",
      catLabel: "あいさつ・基本",
      zh: "我是日本人。",
      tones: [3, 4, 4, 3, 2, 0],
      pinyin: "Wǒ shì Rìběnrén.",
      kana: "ウォー シー リーベンレン",
      ja: "私は日本人です。",
      note: "「是 (shì)」は「A＝B」を結ぶ動詞。自己紹介では「我叫〇〇 (Wǒ jiào 〜)＝〇〇と言います」と続けて使います。"
    },
    {
      id: "g7",
      cat: "greetings",
      catLabel: "あいさつ・基本",
      zh: "请多关照。",
      tones: [3, 1, 1, 4, 0],
      pinyin: "Qǐng duō guānzhào.",
      kana: "チン ドゥオ グワンジャオ",
      ja: "よろしくお願いします。",
      note: "初対面や新しい職場で使える丁寧な挨拶。日本語ほど多用はせず、自己紹介の締めに使うのが自然です。"
    },
    {
      id: "g8",
      cat: "greetings",
      catLabel: "あいさつ・基本",
      zh: "再见，下次见！",
      tones: [4, 4, 0, 4, 4, 4, 0],
      pinyin: "Zàijiàn, xiàcì jiàn!",
      kana: "ザイジエン、シアツー ジエン",
      ja: "さようなら、また今度！",
      note: "親しい友人とは「拜拜 (Bàibai)」や「回头见 (Huítóu jiàn＝また後で)」も非常によく使われます。"
    },

    // Travel (8)
    {
      id: "t1",
      cat: "travel",
      catLabel: "旅行・移動",
      zh: "请问，地铁站在哪儿？",
      tones: [3, 4, 0, 4, 3, 4, 4, 3, 5, 0],
      pinyin: "Qǐngwèn, dìtiězhàn zài nǎr?",
      kana: "チンウェン、ディーティエジャン ザイ ナール",
      ja: "すみません、地下鉄の駅はどこですか？",
      note: "「请问 (お尋ねします)」を頭につけると一気に丁寧になります。南方（上海・広州など）では「哪儿」の代わりに「哪里 (nǎlǐ)」がよく使われます。"
    },
    {
      id: "t2",
      cat: "travel",
      catLabel: "旅行・移動",
      zh: "我要去北京南站。",
      tones: [3, 4, 4, 3, 1, 2, 4, 0],
      pinyin: "Wǒ yào qù Běijīng Nánzhàn.",
      kana: "ウォー ヤオ チュー ベイジン ナンジャン",
      ja: "北京南駅に行きたいです。",
      note: "タクシー運転手に目的地を伝えるときの定番構文「我要去＋場所」。住所をスマホ画面で見せるとさらに確実です。"
    },
    {
      id: "t3",
      cat: "travel",
      catLabel: "旅行・移動",
      zh: "请问，洗手间在哪里？",
      tones: [3, 4, 0, 3, 3, 1, 4, 3, 3, 0],
      pinyin: "Qǐngwèn, xǐshǒujiān zài nǎlǐ?",
      kana: "チンウェン、シーショウジエン ザイ ナーリー",
      ja: "すみません、お手洗いはどこですか？",
      note: "「洗手间（お手洗い）」や「卫生间 (wèishēngjiān)」は上品な表現。「厕所 (cèsuǒ)」は少し直接的な言い方です。"
    },
    {
      id: "t4",
      cat: "travel",
      catLabel: "旅行・移動",
      zh: "坐地铁怎么走？",
      tones: [4, 4, 3, 3, 5, 3, 0],
      pinyin: "Zuò dìtiě zěnme zǒu?",
      kana: "ズオ ディーティエ ゼンマ ゾウ",
      ja: "地下鉄で行くにはどう行けばいいですか？",
      note: "乗り物に「乗る」は「坐 (zuò)」。「怎么走 (どうやって行く)」は道を尋ねる最強フレーズです。"
    },
    {
      id: "t5",
      cat: "travel",
      catLabel: "旅行・移動",
      zh: "我想办理入住。",
      tones: [3, 3, 4, 3, 4, 4, 0],
      pinyin: "Wǒ xiǎng bànlǐ rùzhù.",
      kana: "ウォー シアン バンリー ルージュー",
      ja: "チェックインをお願いします。",
      note: "チェックアウトは「退房 (tuìfáng)」。ホテルのフロントでパスポート（护照 hùzhào）を出しながら使います。"
    },
    {
      id: "t6",
      cat: "travel",
      catLabel: "旅行・移動",
      zh: "这里可以寄存行李吗？",
      tones: [4, 3, 3, 3, 4, 2, 2, 3, 5, 0],
      pinyin: "Zhèlǐ kěyǐ jìcún xíngli ma?",
      kana: "ジェリー クーイー ジーツン シンリー マ",
      ja: "ここで荷物を預けられますか？",
      note: "チェックイン前後や駅のロッカー周辺で大活躍。「行李 (xíngli)」は「手荷物・スーツケース」を指します。"
    },
    {
      id: "t7",
      cat: "travel",
      catLabel: "旅行・移動",
      zh: "请在这里停车。",
      tones: [3, 4, 4, 3, 2, 1, 0],
      pinyin: "Qǐng zài zhèlǐ tíngchē.",
      kana: "チン ザイ ジェリー ティンチャー",
      ja: "ここで停めてください。",
      note: "タクシーや配車アプリ（DiDi）で降りる場所を指定するときの必須表現。「前面 (qiánmiàn)＝前方」も覚えておくと便利です。"
    },
    {
      id: "t8",
      cat: "travel",
      catLabel: "旅行・移動",
      zh: "可以帮我拍张照吗？",
      tones: [3, 3, 1, 3, 1, 1, 4, 5, 0],
      pinyin: "Kěyǐ bāng wǒ pāi zhāng zhào ma?",
      kana: "クーイー バン ウォー パイ ジャン ジャオ マ",
      ja: "写真を撮ってもらえますか？",
      note: "観光地で写真をお願いするときの自然な表現。「帮我〜 (私のために〜を手伝って)」はあらゆる場面で応用できます。"
    },

    // Food (8)
    {
      id: "f1",
      cat: "food",
      catLabel: "グルメ・注文",
      zh: "服务员，点菜！",
      tones: [2, 4, 2, 0, 3, 4, 0],
      pinyin: "Fúwùyuán, diǎncài!",
      kana: "フーウーユエン、ディエンツァイ",
      ja: "店員さん、注文お願いします！",
      note: "中国のレストランでは店員さんを「服务员」と呼びます。近年はテーブルのQRコードを WeChat / Alipay でスキャンして注文する店が主流です。"
    },
    {
      id: "f2",
      cat: "food",
      catLabel: "グルメ・注文",
      zh: "有什么推荐的菜吗？",
      tones: [3, 2, 5, 1, 4, 5, 4, 5, 0],
      pinyin: "Yǒu shénme tuījiàn de cài ma?",
      kana: "ヨウ シェンマ トゥイジエン ダ ツァイ マ",
      ja: "おすすめの料理はありますか？",
      note: "「招牌菜 (zhāopáicài)＝看板メニュー」と聞くのも通な注文方法です。"
    },
    {
      id: "f3",
      cat: "food",
      catLabel: "グルメ・注文",
      zh: "不要辣，谢谢。",
      tones: [4, 4, 4, 0, 4, 5, 0],
      pinyin: "Bú yào là, xièxie.",
      kana: "ブー ヤオ ラー、シェシェ",
      ja: "辛くしないでください、ありがとう。",
      note: "辛さの段階：「免辣 (辛さなし)」「微辣 (wēilà＝ピリ辛)」「中辣 (中辛)」「特辣 (激辛)」。四川・重慶では「微辣」でも日本の大辛レベルなことも！"
    },
    {
      id: "f4",
      cat: "food",
      catLabel: "グルメ・注文",
      zh: "不要香菜。",
      tones: [4, 4, 1, 4, 0],
      pinyin: "Bú yào xiāngcài.",
      kana: "ブー ヤオ シアンツァイ",
      ja: "パクチー抜きでお願いします。",
      note: "パクチー（香菜）やネギ（葱 cōng）、ニンニク（蒜 suàn）が苦手な場合に「不要〜」で抜いてもらえます。"
    },
    {
      id: "f5",
      cat: "food",
      catLabel: "グルメ・注文",
      zh: "这个非常好吃！",
      tones: [4, 4, 1, 2, 3, 1, 0],
      pinyin: "Zhège fēicháng hǎochī!",
      kana: "ジェガ フェイチャン ハオチー",
      ja: "これ、すごく美味しいです！",
      note: "食べ物が美味しいは「好吃 (hǎochī)」、飲み物が美味しいは「好喝 (hǎohē)」。お店の人へ伝えるととても喜ばれます。"
    },
    {
      id: "f6",
      cat: "food",
      catLabel: "グルメ・注文",
      zh: "少糖，去冰。",
      tones: [3, 2, 0, 4, 1, 0],
      pinyin: "Shǎo táng, qù bīng.",
      kana: "シャオ タン、チュー ビン",
      ja: "甘さ控えめ、氷なしで。",
      note: "タピオカミルクティーやティースタンド（喜茶・覇王茶姫など）での必須呪文！無糖は「无糖 (wútáng)」、半分は「半糖 (bàntáng)」。"
    },
    {
      id: "f7",
      cat: "food",
      catLabel: "グルメ・注文",
      zh: "买单！",
      tones: [3, 1, 0],
      pinyin: "Mǎidān!",
      kana: "マイダン",
      ja: "お会計お願いします！",
      note: "広東語由来の超定番フレーズ。「结账 (Jiézhàng)」も同様にお会計の意味で使われます。"
    },
    {
      id: "f8",
      cat: "food",
      catLabel: "グルメ・注文",
      zh: "可以打包吗？",
      tones: [3, 3, 3, 1, 5, 0],
      pinyin: "Kěyǐ dǎbāo ma?",
      kana: "クーイー ダーバオ マ",
      ja: "持ち帰り用に包んでもらえますか？",
      note: "中国では食べきれなかった料理を「打包（ドギーバッグ）」で持ち帰るのがごく一般的で、マナー的にも好印象です。"
    },

    // Shopping & Cashless (8)
    {
      id: "s1",
      cat: "shopping",
      catLabel: "買物・決済",
      zh: "这个多少钱？",
      tones: [4, 4, 1, 3, 2, 0],
      pinyin: "Zhège duōshao qián?",
      kana: "ジェガ ドゥオシャオ チエン",
      ja: "これはいくらですか？",
      note: "買い物で一番使う表現。「元 (yuán)」は書き言葉で、会話では「块 (kuài)」を使います（例：50元＝五十块 wǔshí kuài）。"
    },
    {
      id: "s2",
      cat: "shopping",
      catLabel: "買物・決済",
      zh: "可以用支付宝或微信吗？",
      tones: [3, 3, 4, 1, 4, 3, 4, 1, 4, 5, 0],
      pinyin: "Kěyǐ yòng Zhīfùbǎo huò Wēixìn ma?",
      kana: "クーイー ヨン ジーフーバオ フオ ウェイシン マ",
      ja: "Alipay か WeChat Pay は使えますか？",
      note: "現代中国はほぼ完全キャッシュレス。日本のクレジットカードを紐づけた Alipay（支付宝）や WeChat Pay（微信支付）があれば屋台まで決済可能です。"
    },
    {
      id: "s3",
      cat: "shopping",
      catLabel: "買物・決済",
      zh: "我扫你，还是你扫我？",
      tones: [3, 3, 3, 0, 2, 4, 3, 3, 3, 0],
      pinyin: "Wǒ sǎo nǐ, háishi nǐ sǎo wǒ?",
      kana: "ウォー サオ ニー、ハイシー ニー サオ ウォー",
      ja: "私が（店のQRを）スキャンしますか？それとも（私のコードを）スキャンしてもらいますか？",
      note: "中国旅行の超リアルな実用フレーズ！「扫 (sǎo)」はQRコードを読み取る意味。レジで迷ったときに一言聞けると通っぽいです。"
    },
    {
      id: "s4",
      cat: "shopping",
      catLabel: "買物・決済",
      zh: "可以便宜一点儿吗？",
      tones: [3, 3, 2, 5, 4, 3, 5, 5, 0],
      pinyin: "Kěyǐ piányi yìdiǎnr ma?",
      kana: "クーイー ピエンイー イーディエンル マ",
      ja: "もう少し安くしてもらえますか？",
      note: "「便宜 (piányi)」は日本語の「便宜」ではなく「安い」という意味。市場や個人商店での値段交渉に使えます（百貨店・チェーン店は定価）。"
    },
    {
      id: "s5",
      cat: "shopping",
      catLabel: "買物・決済",
      zh: "我可以试一下吗？",
      tones: [3, 3, 3, 4, 2, 4, 5, 0],
      pinyin: "Wǒ kěyǐ shì yíxià ma?",
      kana: "ウォー クーイー シー イーシア マ",
      ja: "試着（お試し）してもいいですか？",
      note: "動詞の後ろに「一下 (yíxià)」をつけると「ちょっと〜してみる」という柔らかいニュアンスになります。"
    },
    {
      id: "s6",
      cat: "shopping",
      catLabel: "買物・決済",
      zh: "我先看看。",
      tones: [3, 1, 4, 5, 0],
      pinyin: "Wǒ xiān kànkan.",
      kana: "ウォー シエン カンカン",
      ja: "まず見てみますね（見ているだけです）。",
      note: "店員さんに声をかけられたときのスマートな返し方。動詞を重ねる「看看」で「ちょっと見る」の軽い表現になります。"
    },
    {
      id: "s7",
      cat: "shopping",
      catLabel: "買物・決済",
      zh: "我要这个。",
      tones: [3, 4, 4, 4, 0],
      pinyin: "Wǒ yào zhège.",
      kana: "ウォー ヤオ ジェガ",
      ja: "これをください。",
      note: "指さしながら使える万能フレーズ。個数を足すなら「我要两个 (Wǒ yào liǎng gè)＝2つください」。※2個は「二」ではなく「两 liǎng」を使います！"
    },
    {
      id: "s8",
      cat: "shopping",
      catLabel: "買物・決済",
      zh: "需要袋子吗？／不用，谢谢。",
      tones: [1, 4, 4, 5, 5, 0, 0, 4, 4, 0, 4, 5, 0],
      pinyin: "Xūyào dàizi ma? / Bú yòng, xièxie.",
      kana: "シューヤオ ダイズ マ ／ ブー ヨン、シェシェ",
      ja: "袋はいりますか？／いりません、ありがとう。",
      note: "コンビニやスーパーで必ず聞かれるやり取り。「不用 (bú yòng)」は「必要ない」の丁寧な断り方です。"
    },

    // Business & Social (8)
    {
      id: "b1",
      cat: "business",
      catLabel: "交流・ビジネス",
      zh: "很高兴认识你！",
      tones: [3, 1, 4, 4, 5, 3, 0],
      pinyin: "Hěn gāoxìng rènshi nǐ!",
      kana: "ヘン ガオシン レンシ ニー",
      ja: "お会いできて嬉しいです！",
      note: "初対面の交流やビジネスミーティングで最初に使える好印象フレーズ。敬語にするなら「您 (nín)」。"
    },
    {
      id: "b2",
      cat: "business",
      catLabel: "交流・ビジネス",
      zh: "可以加一下你的微信吗？",
      tones: [3, 3, 1, 2, 4, 3, 5, 1, 4, 5, 0],
      pinyin: "Kěyǐ jiā yíxià nǐ de Wēixìn ma?",
      kana: "クーイー ジア イーシア ニー ダ ウェイシン マ",
      ja: "WeChat を交換してもいいですか？",
      note: "中国では友人づくりからビジネス連絡まで、名刺以上に WeChat（微信）のQRコード交換が中心です。"
    },
    {
      id: "b3",
      cat: "business",
      catLabel: "交流・ビジネス",
      zh: "我在自学中文。",
      tones: [3, 4, 4, 2, 1, 2, 0],
      pinyin: "Wǒ zài zìxué Zhōngwén.",
      kana: "ウォー ザイ ズーシュエ ジョンウェン",
      ja: "私は中国語を独学しています。",
      note: "「在＋動詞」で「〜している最中」。これを言うと相手の中国人がとても温かく応援してくれます！"
    },
    {
      id: "b4",
      cat: "business",
      catLabel: "交流・ビジネス",
      zh: "辛苦了！",
      tones: [1, 3, 5, 0],
      pinyin: "Xīnkǔ le!",
      kana: "シンクー ラ",
      ja: "お疲れ様です！／ご苦労様です！",
      note: "仕事仲間や案内してくれた人へのねぎらいの言葉。日本語の「お疲れ様」に最も近い表現です。"
    },
    {
      id: "b5",
      cat: "business",
      catLabel: "交流・ビジネス",
      zh: "没问题！",
      tones: [2, 4, 2, 0],
      pinyin: "Méi wèntí!",
      kana: "メイ ウェンティー",
      ja: "問題ありません！／了解です！",
      note: "依頼を快諾するときの頼もしい返事。チャットでは「OK」「好的 (Hǎo de)」と一緒によく使われます。"
    },
    {
      id: "b6",
      cat: "business",
      catLabel: "交流・ビジネス",
      zh: "请稍等一下。",
      tones: [3, 1, 3, 2, 4, 0],
      pinyin: "Qǐng shāoděng yíxià.",
      kana: "チン シャオデン イーシア",
      ja: "少々お待ちください。",
      note: "ビジネス電話・チャット・接客のすべてで使える丁寧な待機フレーズ。「稍等 (少し待つ)」がポイントです。"
    },
    {
      id: "b7",
      cat: "business",
      catLabel: "交流・ビジネス",
      zh: "你平时有什么爱好？",
      tones: [3, 2, 2, 3, 2, 5, 4, 4, 0],
      pinyin: "Nǐ píngshí yǒu shénme àihào?",
      kana: "ニー ピンシー ヨウ シェンマ アイハオ",
      ja: "普段どんな趣味がありますか？",
      note: "「趣味」は中国語で「爱好 (àihào)」と言います（日本語の「趣味」は中国語だと「面白み・品位」の意味になります）。"
    },
    {
      id: "b8",
      cat: "business",
      catLabel: "交流・ビジネス",
      zh: "干杯！",
      tones: [1, 1, 0],
      pinyin: "Gānbēi!",
      kana: "ガンベイ",
      ja: "乾杯！",
      note: "会食で乾杯する際、目上の人よりグラスの縁を少し低くして当てるのが中国の美しい礼儀作法です。"
    },

    // Emergency (8)
    {
      id: "e1",
      cat: "emergency",
      catLabel: "困ったとき",
      zh: "我听不懂，请说慢一点儿。",
      tones: [3, 1, 4, 3, 0, 3, 1, 4, 4, 3, 5, 0],
      pinyin: "Wǒ tīng bù dǒng, qǐng shuō màn yìdiǎnr.",
      kana: "ウォー ティン ブー ドン、チン シュオ マン イーディエンル",
      ja: "聞き取れません、もう少しゆっくり話してください。",
      note: "学習者の命綱フレーズ！「听不懂 (聞いて理解できない)」と「慢一点儿 (もう少しゆっくり)」は最強の組み合わせです。"
    },
    {
      id: "e2",
      cat: "emergency",
      catLabel: "困ったとき",
      zh: "请再说一遍。",
      tones: [3, 4, 1, 2, 4, 0],
      pinyin: "Qǐng zài shuō yíbiàn.",
      kana: "チン ザイ シュオ イービエン",
      ja: "もう一度言ってください。",
      note: "「一遍 (yíbiàn)」は最初から最後まで1回通すこと。会話が速かったときに遠慮せず使いましょう。"
    },
    {
      id: "e3",
      cat: "emergency",
      catLabel: "困ったとき",
      zh: "可以写下来吗？",
      tones: [3, 3, 3, 4, 2, 5, 0],
      pinyin: "Kěyǐ xiě xiàlái ma?",
      kana: "クーイー シエ シアライ マ",
      ja: "紙（画面）に書いてもらえますか？",
      note: "漢字圏の日本人の最大の武器「筆談」！聞き取れなくても書いてもらえば7〜8割は意味が通じます。"
    },
    {
      id: "e4",
      cat: "emergency",
      catLabel: "困ったとき",
      zh: "我迷路了。",
      tones: [3, 2, 4, 5, 0],
      pinyin: "Wǒ mílù le.",
      kana: "ウォー ミールー ラ",
      ja: "道に迷ってしまいました。",
      note: "「迷路」は文字通り「道に迷う」。地図アプリを見せながら近くの人に尋ねましょう。"
    },
    {
      id: "e5",
      cat: "emergency",
      catLabel: "困ったとき",
      zh: "我身体不舒服。",
      tones: [3, 1, 3, 4, 1, 5, 0],
      pinyin: "Wǒ shēntǐ bù shūfu.",
      kana: "ウォー シェンティー ブー シューフ",
      ja: "体調がよくありません。",
      note: "病院は「医院 (yīyuàn)」、薬局は「药店 (yàodiàn)」、救急車は「120」、警察は「110」です。"
    },
    {
      id: "e6",
      cat: "emergency",
      catLabel: "困ったとき",
      zh: "我的护照丢了。",
      tones: [3, 5, 4, 4, 1, 5, 0],
      pinyin: "Wǒ de hùzhào diū le.",
      kana: "ウォー ダ フージャオ ディウ ラ",
      ja: "パスポートをなくしました。",
      note: "「丢了 (diū le)」で「失くした」。財布なら「钱包 (qiánbāo)」、スマホなら「手机 (shǒujī)」に入れ替えられます。"
    },
    {
      id: "e7",
      cat: "emergency",
      catLabel: "困ったとき",
      zh: "这里有Wi-Fi吗？密码是多少？",
      tones: [4, 3, 3, 0, 0, 0, 0, 0, 5, 0, 4, 3, 4, 1, 3, 0],
      pinyin: "Zhèlǐ yǒu Wi-Fi ma? Mìmǎ shì duōshao?",
      kana: "ジェリー ヨウ ワイファイ マ？ ミーマー シー ドゥオシャオ",
      ja: "ここにWi-Fiはありますか？パスワードは何ですか？",
      note: "「密码 (mìmǎ)」はパスワードや暗証番号のこと。ホテルやカフェで頻繁に役立ちます。"
    },
    {
      id: "e8",
      cat: "emergency",
      catLabel: "困ったとき",
      zh: "请帮帮我！",
      tones: [3, 1, 1, 3, 0],
      pinyin: "Qǐng bāngbang wǒ!",
      kana: "チン バンバン ウォー",
      ja: "助けてください！／手伝ってください！",
      note: "困ったときに周囲へ助けを求める一言。切迫した緊急時は「救命！(Jiùmìng!＝助けて！)」を使います。"
    }
  ],

  grammarPoints: [
    {
      num: "POINT 01",
      title: "基本語順は「英語と同じ SVO」＋「時・場所が動詞の前」",
      formula: "主語 (S) ＋ いつ ＋ どこで ＋ 動詞 (V) ＋ 目的語 (O)",
      desc: "日本語は「私は・明日・上海で・小籠包を・食べる（SOV）」ですが、中国語は「我 明天 在上海 吃 小笼包」のように動詞が目的語の前に来ます。しかも『時』と『場所』は英語と違って動詞の前に置くのが鉄則です。",
      exZh: "我明天在上海吃小笼包。",
      exPy: "Wǒ míngtiān zài Shànghǎi chī xiǎolóngbāo.",
      exJa: "私は明日、上海で小籠包を食べます。"
    },
    {
      num: "POINT 02",
      title: "形容詞の前に「是」は使わない！（「很」の本当の役割）",
      formula: "主語 ＋ 很 ＋ 形容詞（× 我是忙 → ○ 我很忙）",
      desc: "日本人が最もやりがちなミスが「我是忙（私は忙しいです）」と「是」を入れてしまうこと。中国語では形容詞がそのまま述語になります。そして比較の意味を出さないために、意味の薄いクッションとして「很 (hěn)」を添えるのが自然です。",
      exZh: "中国菜很好吃。",
      exPy: "Zhōngguócài hěn hǎochī.",
      exJa: "中華料理は美味しいです。（※『とても』と強く訳さなくてOK）"
    },
    {
      num: "POINT 03",
      title: "疑問文は3パターンだけ！文末に「吗」をつけるだけ",
      formula: "① 平叙文 ＋ 吗？ ／ ② 動詞 ＋ 不 ＋ 動詞（反復疑問）",
      desc: "英語の Do you 〜? のような語順入れ替えは一切ありません！肯定文の最後に「吗 (ma)」をつけるだけで疑問文が完成します。「去不去？(行く？行かない？)」のように肯定と否定を並べる反復疑問文も会話で大活躍します。",
      exZh: "你喜欢喝茶吗？ ／ 你去不去北京？",
      exPy: "Nǐ xǐhuan hē chá ma? / Nǐ qù bu qù Běijīng?",
      exJa: "お茶を飲むのは好きですか？ ／ 北京に行きますか？"
    },
    {
      num: "POINT 04",
      title: "動詞の活用なし！時制は「了・过・在」を添えるだけ",
      formula: "完了：動詞＋了 ／ 経験：動詞＋过 ／ 進行：在＋動詞",
      desc: "中国語の動詞には過去形・複数形・三人称単数の変化がゼロです！その代わり、「了 (le)＝〜した」「过 (guo)＝〜したことがある」「在 (zài)＝〜している」という小さなパーツをくっつけるだけで時制を表現できます。",
      exZh: "我去过成都，吃了火锅。",
      exPy: "Wǒ qùguo Chéngdū, chīle huǒguō.",
      exJa: "私は成都に行ったことがあり、火鍋を食べました。"
    },
    {
      num: "POINT 05",
      title: "数詞と名詞の間には必ず「量詞」が入る",
      formula: "数詞（一・两・三…）＋ 量詞 ＋ 名詞",
      desc: "日本語の「1冊の本・2杯のお茶」と同様、中国語では数と名詞の間に必ず量詞を挟みます。迷ったときは万能量詞「个 (gè)」で通じることが多いですが、よく使う「本 (本)」「杯 (飲み物)」「张 (紙・切符)」「位 (丁寧な人)」を覚えると一気に上達します。",
      exZh: "我要两杯乌龙茶和一本书。",
      exPy: "Wǒ yào liǎng bēi wūlóngchá hé yì běn shū.",
      exJa: "ウーロン茶2杯と本1冊をください。"
    }
  ],

  sentenceBuilder: {
    subjects: [
      { zh: "我", py: "Wǒ", ja: "私は" },
      { zh: "我们", py: "Wǒmen", ja: "私たちは" },
      { zh: "我的朋友", py: "Wǒ de péngyou", ja: "私の友達は" },
      { zh: "你", py: "Nǐ", ja: "あなたは" }
    ],
    times: [
      { zh: "今天", py: "jīntiān", ja: "今日" },
      { zh: "明天", py: "míngtiān", ja: "明日" },
      { zh: "周末", py: "zhōumò", ja: "週末に" },
      { zh: "每天晚上", py: "měitiān wǎnshang", ja: "毎晩" }
    ],
    places: [
      { zh: "在北京", py: "zài Běijīng", ja: "北京で" },
      { zh: "在上海", py: "zài Shànghǎi", ja: "上海で" },
      { zh: "在成都", py: "zài Chéngdū", ja: "成都で" },
      { zh: "在家里", py: "zài jiālǐ", ja: "家で" },
      { zh: "在咖啡店", py: "zài kāfēidiàn", ja: "カフェで" }
    ],
    actions: [
      { zh: "学习中文", py: "xuéxí Zhōngwén", ja: "中国語を勉強します", gloss: "学ぶ・中国語" },
      { zh: "吃小笼包", py: "chī xiǎolóngbāo", ja: "小籠包を食べます", gloss: "食べる・小籠包" },
      { zh: "喝乌龙茶", py: "hē wūlóngchá", ja: "ウーロン茶を飲みます", gloss: "飲む・ウーロン茶" },
      { zh: "看中国电影", py: "kàn Zhōngguó diànyǐng", ja: "中国映画を観ます", gloss: "観る・中国映画" },
      { zh: "买纪念品", py: "mǎi jìniànpǐn", ja: "お土産を買います", gloss: "買う・記念品" }
    ]
  },

  falseFriends: [
    {
      zh: "手纸",
      jpKanji: "手紙",
      pinyin: "shǒuzhǐ",
      danger: "要注意 ★★★",
      jpMeaning: "レター・書簡",
      zhMeaning: "トイレットペーパー・ちり紙",
      fix: "「手紙を書いた」のつもりで言うと大爆笑に！手紙は中国語で「信 (xìn)」と言います。"
    },
    {
      zh: "勉强",
      jpKanji: "勉強",
      pinyin: "miǎnqiǎng",
      danger: "要注意 ★★★",
      jpMeaning: "学習する",
      zhMeaning: "無理をする・しぶしぶ行う",
      fix: "勉強するは「学习 (xuéxí)」。「別勉强」は「無理しないでね」という意味になります。"
    },
    {
      zh: "大丈夫",
      jpKanji: "大丈夫",
      pinyin: "dàzhàngfu",
      danger: "要注意 ★★★",
      jpMeaning: "問題ない・安心",
      zhMeaning: "立派な男・男の中の男",
      fix: "「大丈夫？」は中国語で「没关系吗？(Méi guānxi ma?)」や「没事吧？(Méishì ba?)」と言います。"
    },
    {
      zh: "爱人",
      jpKanji: "愛人",
      pinyin: "àirén",
      danger: "要注意 ★★★",
      jpMeaning: "不倫相手・浮気相手",
      zhMeaning: "配偶者（夫・妻）",
      fix: "中国大陸では正式な「夫・妻」を指すとても温かく健全な言葉です。恋人は「男女朋友 / 恋人」。"
    },
    {
      zh: "娘",
      jpKanji: "娘",
      pinyin: "niáng",
      danger: "要注意 ★★★",
      jpMeaning: "自分の女の子ども",
      zhMeaning: "母親・おかあさん",
      fix: "中国語で「娘（むすめ）」は「女儿 (nǚ'ér)」。「新娘 (xīnniáng)」は花嫁を指します。"
    },
    {
      zh: "老婆",
      jpKanji: "老婆",
      pinyin: "lǎopo",
      danger: "要注意 ★★★",
      jpMeaning: "年老いた女性",
      zhMeaning: "愛する妻・奥さん（口語）",
      fix: "若い新婚カップルでも夫が妻を親しみを込めて「老婆」と呼びます！夫は「老公 (lǎogōng)」。"
    },
    {
      zh: "汤",
      jpKanji: "湯",
      pinyin: "tāng",
      danger: "要注意 ★★",
      jpMeaning: "お湯・銭湯",
      zhMeaning: "スープ",
      fix: "中国で「お湯」は「热水 (rèshuǐ)」や「开水 (kāishuǐ＝沸かした白湯)」と言います。"
    },
    {
      zh: "汽车",
      jpKanji: "汽車",
      pinyin: "qìchē",
      danger: "要注意 ★★",
      jpMeaning: "蒸気機関車・列車",
      zhMeaning: "自動車・クルマ",
      fix: "鉄道の列車は「火车 (huǒchē)」、新幹線にあたる高速鉄道は「高铁 (gāotiě)」と呼びます。"
    },
    {
      zh: "走",
      jpKanji: "走",
      pinyin: "zǒu",
      danger: "要注意 ★★",
      jpMeaning: "走る（ラン）",
      zhMeaning: "歩く・出発する",
      fix: "走るは「跑 (pǎo)」。「走吧 (Zǒu ba)」は「歩こう・そろそろ行こう」という意味です。"
    },
    {
      zh: "新闻",
      jpKanji: "新聞",
      pinyin: "xīnwén",
      danger: "要注意 ★★",
      jpMeaning: "新聞紙",
      zhMeaning: "ニュース全般",
      fix: "紙の新聞は「报纸 (bàozhǐ)」。「看新闻」はテレビやスマホでニュースを見ることを指します。"
    },
    {
      zh: "小心",
      jpKanji: "小心",
      pinyin: "xiǎoxīn",
      danger: "要注意 ★★",
      jpMeaning: "臆病・気が小さい",
      zhMeaning: "気をつける・注意する",
      fix: "看板の「小心地滑」は「足元滑りやすいので注意！」という親切な表示です。"
    },
    {
      zh: "放心",
      jpKanji: "放心",
      pinyin: "fàngxīn",
      danger: "要注意 ★★",
      jpMeaning: "ぼーっとする・魂が抜ける",
      zhMeaning: "安心する",
      fix: "「请放心 (Qǐng fàngxīn)」は「どうぞご安心ください」というとても前向きな表現です。"
    },
    {
      zh: "便宜",
      jpKanji: "便宜",
      pinyin: "piányi",
      danger: "要注意 ★★",
      jpMeaning: "都合・便利さ",
      zhMeaning: "値段が安い",
      fix: "「很便宜 (hěn piányi)」は「とても安い！」。読みが biànyí ではなく piányi になる点にも注目。"
    },
    {
      zh: "床",
      jpKanji: "床",
      pinyin: "chuáng",
      danger: "要注意 ★★",
      jpMeaning: "フロア・ゆか",
      zhMeaning: "ベッド",
      fix: "「起床 (qǐchuáng)」は「ベッドから起きる＝起床」。部屋の床は「地板 (dìbǎn)」と言います。"
    },
    {
      zh: "大夫",
      jpKanji: "大夫",
      pinyin: "dàifu",
      danger: "要注意 ★★",
      jpMeaning: "歌舞伎や遊女の位・官位",
      zhMeaning: "お医者さん（口語）",
      fix: "病院で医師を呼ぶときに「医生 (yīshēng)」と並んで「大夫」がよく使われます。"
    },
    {
      zh: "麻雀",
      jpKanji: "麻雀",
      pinyin: "máquè",
      danger: "要注意 ★★",
      jpMeaning: "テーブルゲームのマージャン",
      zhMeaning: "鳥のスズメ",
      fix: "ゲームのマージャンは中国語で「麻将 (májiàng)」と書きます！"
    },
    {
      zh: "猪",
      jpKanji: "猪",
      pinyin: "zhū",
      danger: "要注意 ★★",
      jpMeaning: "イノシシ",
      zhMeaning: "ブタ（豚肉＝猪肉）",
      fix: "中国語でイノシシは「野猪 (yězhū)」。メニューの「猪肉」は豚肉のことです。"
    },
    {
      zh: "结束",
      jpKanji: "結束",
      pinyin: "jiéshù",
      danger: "要注意 ★",
      jpMeaning: "団結する",
      zhMeaning: "終わる・終了する",
      fix: "「会议结束了」は「会議が団結した」ではなく「会議が終わりました」。団結は「团结 (tuánjié)」。"
    },
    {
      zh: "得意",
      jpKanji: "得意",
      pinyin: "déyì",
      danger: "要注意 ★",
      jpMeaning: "上手・スキルが高い",
      zhMeaning: "得意満面・うぬぼれる",
      fix: "「〜が得意です」は「擅长 (shàncháng)」を使います。「得意」は少し自慢げなニュアンスになります。"
    },
    {
      zh: "免费",
      jpKanji: "無料（※注意）",
      pinyin: "miǎnfèi",
      danger: "要注意 ★",
      jpMeaning: "タダ（0円）",
      zhMeaning: "「無料」と書くと『材料がない』の意味に！",
      fix: "中国語で「無料（タダ）」は「免费 (miǎnfèi)」。日本語の「無料」は中国では通じにくいので要注意です。"
    },
    {
      zh: "邮票",
      jpKanji: "切手（※注意）",
      pinyin: "yóupiào",
      danger: "要注意 ★",
      jpMeaning: "郵便切手",
      zhMeaning: "「切手」と書くと『手を切る』と誤解される！",
      fix: "郵便局で切手を買うときは必ず「邮票 (yóupiào)」を使いましょう。"
    },
    {
      zh: "上火",
      jpKanji: "上火",
      pinyin: "shànghuǒ",
      danger: "要注意 ★",
      jpMeaning: "（日本語にない表現）",
      zhMeaning: "体のほてり・口内炎・のぼせ（中医学概念）",
      fix: "揚げ物や辛いものを食べすぎたときに中国人が必ず口にする生活語。「涼茶」や白湯で冷まします。"
    },
    {
      zh: "放心不下",
      jpKanji: "下车 / 放心",
      pinyin: "xiàchē",
      danger: "要注意 ★",
      jpMeaning: "下車（電車を降りる）",
      zhMeaning: "乗り物から降りる（バス・タクシー含む）",
      fix: "「下车」は電車だけでなくタクシーを降りるときにも使います。「乗る」は「上车 (shàngchē)」。"
    },
    {
      zh: "料理",
      jpKanji: "料理",
      pinyin: "liàolǐ",
      danger: "要注意 ★",
      jpMeaning: "食べ物・クッキング全般",
      zhMeaning: "処理する・切り盛りする（＋日本料理など外国料理）",
      fix: "日常の「中華料理」は「中国菜 (Zhōngguócài)」。「日本料理 (Rìběn liàolǐ)」のように日本食には「料理」が定着しています。"
    }
  ],

  simplificationRules: [
    { pair: "言 → 讠", name: "ごんべん", examples: "語→语 / 話→话 / 読→读 / 謝→谢" },
    { pair: "金 → 钅", name: "かねへん", examples: "銀→银 / 鉄→铁 / 銭→钱 / 鐘→钟" },
    { pair: "食 → 饣", name: "しょくへん", examples: "飯→饭 / 飲→饮 / 館→馆 / 餅→饼" },
    { pair: "糸 → 纟", name: "いとへん", examples: "経→经 / 練→练 / 紙→纸 / 紅→红" },
    { pair: "馬 → 马", name: "うま", examples: "駅→站(別字) / 駐→驻 / 騎→骑 / 験→验" },
    { pair: "門 → 门", name: "もんがまえ", examples: "間→间 / 問→问 / 開→开 / 関→关" },
    { pair: "貝 → 贝", name: "かい", examples: "買→买 / 売→卖 / 費→费 / 貴→贵" },
    { pair: "車 → 车", name: "くるま", examples: "東→东 / 軽→轻 / 転→转 / 輪→轮" },
    { pair: "見 → 见", name: "みる", examples: "観→观 / 覚→觉 / 視→视 / 現→现" },
    { pair: "鳥 → 鸟", name: "とり", examples: "島→岛 / 鳴→鸣 / 鶏→鸡 / 鴨→鸭" },
    { pair: "草書体化", name: "筆画の大胆な省略", examples: "東→东 / 書→书 / 長→长 / 楽→乐" },
    { pair: "同音パーツ置換", name: "簡単な音符へ置換え", examples: "漢→汉 / 難→难 / 歓→欢 / 遠→远" }
  ],

  hanziConversions: [
    { jp: "東京", zh: "东京", py: "Dōngjīng", rule: "東→东（草書体化）" },
    { jp: "中国語", zh: "中文 / 汉语", py: "Zhōngwén / Hànyǔ", rule: "漢→汉、語→语（ごんべん簡略化）" },
    { jp: "図書館", zh: "图书馆", py: "túshūguǎn", rule: "図→图、書→书、館→馆" },
    { jp: "電話", zh: "电话", py: "diànhuà", rule: "電→电（雨かんむり省略）、話→话" },
    { jp: "銀行", zh: "银行", py: "yínháng", rule: "銀→银（かねへん簡略化）" },
    { jp: "病院", zh: "医院", py: "yīyuàn", rule: "中国では「医院」を使用" },
    { jp: "空港", zh: "机场", py: "jīchǎng", rule: "機場→机场（木＋几、土＋𠃓）" },
    { jp: "地下鉄", zh: "地铁", py: "dìtiě", rule: "鉄→铁（かねへん＋失）" },
    { jp: "新幹線 / 高速鉄道", zh: "高铁", py: "gāotiě", rule: "高速鉄路の略" },
    { jp: "経済", zh: "经济", py: "jīngjì", rule: "経→经、済→济" },
    { jp: "国際", zh: "国际", py: "guójì", rule: "国は日中同形、際→际" },
    { jp: "練習", zh: "练习", py: "liànxí", rule: "練→练、習→习（羽の半分）" },
    { jp: "時間", zh: "时间", py: "shíjiān", rule: "時→时、間→间" },
    { jp: "問題", zh: "问题", py: "wèntí", rule: "問→问、題→题（頁→页）" },
    { jp: "歓迎", zh: "欢迎", py: "huānyíng", rule: "歓→欢（又＋欠）" },
    { jp: "伝統", zh: "传统", py: "chuántǒng", rule: "伝→传、統→统" },
    { jp: "歴史", zh: "历史", py: "lìshǐ", rule: "歴→历（厂＋力）" },
    { jp: "芸術", zh: "艺术", py: "yìshù", rule: "芸→艺、術→术" },
    { jp: "観光", zh: "观光 / 旅游", py: "guānguāng / lǚyóu", rule: "観→观（又＋见）" },
    { jp: "買物", zh: "购物", py: "gòuwù", rule: "購→购（貝→贝）" },
    { jp: "運転", zh: "开车 / 驾驶", py: "kāichē / jiàshǐ", rule: "開→开、車→车" },
    { jp: "音楽", zh: "音乐", py: "yīnyuè", rule: "楽→乐（草書体化）" },
    { jp: "映画", zh: "电影", py: "diànyǐng", rule: "電→电、影は同形" },
    { jp: "天気", zh: "天气", py: "tiānqì", rule: "気→气（中のメを省略）" }
  ],

  hskVocab: [
    // HSK 1 (15)
    { level: 1, zh: "我", py: "wǒ", pos: "代詞", ja: "私", ex: "我是学生。(Wǒ shì xuésheng.) 私は学生です。" },
    { level: 1, zh: "喜欢", py: "xǐhuan", pos: "動詞", ja: "好きだ", ex: "我喜欢中国文化。(中国文化が好きです。)" },
    { level: 1, zh: "朋友", py: "péngyou", pos: "名詞", ja: "友達", ex: "他是我的好朋友。(彼は私の親友です。)" },
    { level: 1, zh: "学习", py: "xuéxí", pos: "動詞", ja: "勉強する・学ぶ", ex: "我每天学习汉语。(毎日中国語を学びます。)" },
    { level: 1, zh: "现在", py: "xiànzài", pos: "名詞", ja: "今・現在", ex: "现在几点？(今何時ですか？)" },
    { level: 1, zh: "明天", py: "míngtiān", pos: "名詞", ja: "明日", ex: "明天见！(また明日！)" },
    { level: 1, zh: "老师", py: "lǎoshī", pos: "名詞", ja: "先生", ex: "王老师很亲切。(王先生はとても親切です。)" },
    { level: 1, zh: "饭店", py: "fàndiàn", pos: "名詞", ja: "レストラン・ホテル", ex: "这家饭店很有名。(このレストランは有名です。)" },
    { level: 1, zh: "喝茶", py: "hē chá", pos: "動詞", ja: "お茶を飲む", ex: "我们一起喝茶吧。(一緒にお茶を飲みましょう。)" },
    { level: 1, zh: "漂亮", py: "piàoliang", pos: "形容詞", ja: "美しい・きれいだ", ex: "西湖非常漂亮。(西湖はとても美しいです。)" },
    { level: 1, zh: "高兴", py: "gāoxìng", pos: "形容詞", ja: "嬉しい・楽しい", ex: "很高兴见到你。(お会いできて嬉しいです。)" },
    { level: 1, zh: "飞机", py: "fēijī", pos: "名詞", ja: "飛行機", ex: "坐飞机去上海。(飛行機で上海へ行きます。)" },
    { level: 1, zh: "水果", py: "shuǐguǒ", pos: "名詞", ja: "果物", ex: "我想买一些水果。(果物を少し買いたいです。)" },
    { level: 1, zh: "天气", py: "tiānqì", pos: "名詞", ja: "天気", ex: "今天天气很好。(今日はとてもいい天気です。)" },
    { level: 1, zh: "认识", py: "rènshi", pos: "動詞", ja: "知り合う・知っている", ex: "我认识很多汉字。(私は漢字をたくさん知っています。)" },

    // HSK 2 (15)
    { level: 2, zh: "旅游", py: "lǚyóu", pos: "動詞", ja: "旅行する", ex: "我打算去西安旅游。(西安へ旅行する予定です。)" },
    { level: 2, zh: "准备", py: "zhǔnbèi", pos: "動詞", ja: "準備する・〜するつもり", ex: "你准备好了吗？(準備はできましたか？)" },
    { level: 2, zh: "觉得", py: "juéde", pos: "動詞", ja: "〜と思う・感じる", ex: "我觉得四川菜很好吃。(四川料理は美味しいと思います。)" },
    { level: 2, zh: "希望", py: "xīwàng", pos: "動詞", ja: "願う・希望する", ex: "希望有机会去成都。(成都へ行く機会があるといいな。)" },
    { level: 2, zh: "介绍", py: "jièshào", pos: "動詞", ja: "紹介する", ex: "请介绍一下自己。(自己紹介をお願いします。)" },
    { level: 2, zh: "帮助", py: "bāngzhù", pos: "動詞", ja: "助ける・手伝う", ex: "谢谢你的帮助！(助けてくれてありがとう！)" },
    { level: 2, zh: "便宜", py: "piányi", pos: "形容詞", ja: "安い", ex: "这里的夜市东西很便宜。(ここの夜市は物が安いです。)" },
    { level: 2, zh: "舒服", py: "shūfu", pos: "形容詞", ja: "心地よい・快適だ", ex: "春天的杭州很舒服。(春の杭州はとても快適です。)" },
    { level: 2, zh: "问题", py: "wèntí", pos: "名詞", ja: "質問・問題", ex: "你还有问题吗？(まだ質問はありますか？)" },
    { level: 2, zh: "时间", py: "shíjiān", pos: "名詞", ja: "時間", ex: "周末你有时间吗？(週末は時間がありますか？)" },
    { level: 2, zh: "已经", py: "yǐjīng", pos: "副詞", ja: "すでに・もう", ex: "我已经学了半年中文。(もう半年中国語を学びました。)" },
    { level: 2, zh: "非常", py: "fēicháng", pos: "副詞", ja: "非常に・とても", ex: "长城非常壮观。(万里の長城は非常に壮観です。)" },
    { level: 2, zh: "可能", py: "kěnéng", pos: "助動詞", ja: "〜かもしれない", ex: "下午可能会下雨。(午後は雨が降るかもしれません。)" },
    { level: 2, zh: "明白", py: "míngbai", pos: "動詞", ja: "理解する・わかる", ex: "我明白了！(わかりました！)" },
    { level: 2, zh: "附近", py: "fùjìn", pos: "名詞", ja: "付近・近く", ex: "酒店附近有地铁站。(ホテルの近くに地下鉄駅があります。)" },

    // HSK 3 (15)
    { level: 3, zh: "文化", py: "wénhuà", pos: "名詞", ja: "文化", ex: "我对中国传统文化很感兴趣。(中国の伝統文化にとても興味があります。)" },
    { level: 3, zh: "历史", py: "lìshǐ", pos: "名詞", ja: "歴史", ex: "西安有几千年的历史。(西安には数千年の歴史があります。)" },
    { level: 3, zh: "习惯", py: "xíguàn", pos: "動詞/名詞", ja: "慣れる・習慣", ex: "我已经习惯喝热水了。(もう白湯を飲むことに慣れました。)" },
    { level: 3, zh: "方便", py: "fāngbiàn", pos: "形容詞", ja: "便利だ", ex: "在中国用手机支付很方便。(中国ではスマホ決済がとても便利です。)" },
    { level: 3, zh: "环境", py: "huánjìng", pos: "名詞", ja: "環境", ex: "这座城市的环境很美。(この都市の環境はとても美しいです。)" },
    { level: 3, zh: "影响", py: "yǐngxiǎng", pos: "動詞/名詞", ja: "影響する・影響", ex: "唐朝文化深刻影响了日本。(唐の文化は日本に深く影響しました。)" },
    { level: 3, zh: "决定", py: "juédìng", pos: "動詞", ja: "決定する", ex: "我决定考HSK三级。(HSK3級を受けることに決めました。)" },
    { level: 3, zh: "坚持", py: "jiānchí", pos: "動詞", ja: "続ける・貫く", ex: "学语言最重要的是坚持。(語学で最も大切なのは継続です。)" },
    { level: 3, zh: "比较", py: "bǐjiào", pos: "副詞/動詞", ja: "比較的・比べる", ex: "上海的冬天比较冷。(上海の冬は比較的寒いです。)" },
    { level: 3, zh: "突然", py: "tūrán", pos: "副詞", ja: "突然・急に", ex: "天气突然变凉了。(天気が急に涼しくなりました。)" },
    { level: 3, zh: "选择", py: "xuǎnzé", pos: "動詞/名詞", ja: "選ぶ・選択", ex: "菜单上有很多选择。(メニューにはたくさん選択肢があります。)" },
    { level: 3, zh: "交流", py: "jiāoliú", pos: "動詞", ja: "交流する", ex: "我想用中文和当地人交流。(中国語で現地の人と交流したいです。)" },
    { level: 3, zh: "其实", py: "qíshí", pos: "副詞", ja: "実は・本当は", ex: "其实声调并没有想象中难。(実は声調は想像ほど難しくありません。)" },
    { level: 3, zh: "越来越", py: "yuè lái yuè", pos: "副詞", ja: "ますます〜になる", ex: "你的中文越来越流利了！(中国語がますます流暢になりましたね！)" },
    { level: 3, zh: "关心", py: "guānxīn", pos: "動詞", ja: "気にかける・関心を持つ", ex: "谢谢你的关心。(お気遣いありがとうございます。)" }
  ]
};
