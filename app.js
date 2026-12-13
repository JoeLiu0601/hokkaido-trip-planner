const spots = [
  {
    id: "cocono-susukino",
    name: "COCONO SUSUKINO（薄野購物商場）",
    area: "札幌",
    type: "購物商場・美食",
    season: ["winter"],
    time: "0.5–1h",
    best: "食品超市、雜貨美妝、餐廳、NIKKA看板拍照",
    desc: "薄野路口的複合商場，南北線すすきの站5號出口直結。B2超市、B1食品、1–2F雜貨美妝，3–4F餐飲；2–3F戶外廣場可看NIKKA看板，冬天依現場開放與路況使用。一般 B2–2F 10:00–21:00、3F 11:00–23:00、4F 11:00–24:00，依各店與年末公告。適合與狸小路順逛、吃飯或室內暖身，先留30–60分鐘。與狸小路擇一或各縮短；購物樓層一般21:00結束，想逛店要先來。D6若改看藻岩山，優先保留18:00出發上山，不額外加長購物。",
    highlight: "薄野站直結・札幌逛街備選"
  },
  {
    id: "otaru-new-sanko",
    name: "ニュー三幸 小樽本店（洋食／燴炒麵）",
    area: "小樽",
    type: "洋食・餐食",
    season: ["winter"],
    time: "1h",
    best: "小樽燴炒麵、漢堡排、牛肉燉肉蛋包飯",
    desc: "Sun Mall一番街的老牌洋食餐廳，四人可各點喜歡的餐點。官網列燴炒麵¥1,430、漢堡排¥1,430、北海道產黑毛和牛牛肉燉肉蛋包飯¥1,925，價格依現場菜單。作為D3午餐候選，與若雞、武田擇一，當天看口味與候位再決定；含候位先留約1小時，候位過久需調整後續行程。尚未訂位，12/25特別營業行前確認。",
    highlight: "D3 午餐候選・當天選"
  },
  {
    id: "otaru-iso",
    name: "ISO（イソ）",
    area: "小樽",
    type: "洋食・餐食",
    season: ["winter"],
    time: "1–1.5h",
    best: "紅磚倉庫、薪火牛排、海鮮義大利麵",
    desc: "運河附近的紅磚倉庫餐廳，主打薪火料理和北海道食材。一般晚餐至22:00，餐點最後點餐21:00。可用食べログ查詢座位，12/25特別營業與空位請確認。",
    highlight: "D3 運河後晚餐候選"
  },
  {
    id: "otaru-waraku-sushi",
    name: "回轉壽司 和楽 小樽店",
    area: "小樽",
    type: "壽司・餐食",
    season: ["winter"],
    time: "1–1.5h",
    best: "北海道魚介、迴轉壽司、四人卡座",
    desc: "從運河步行幾分鐘即可到店。晚餐一般17:00–22:00，最後點餐21:30。不接受訂位，請到店候位並備現金。12/25特別營業另確認。",
    highlight: "D3 運河後晚餐候選・現場候位"
  },
  {
    id: "otaru-chiikawa",
    name: "吉伊卡哇 MOGUMOGU 小樽店",
    area: "小樽",
    type: "購物／甜點",
    season: ["winter"],
    time: "0.75h",
    best: "小樽限定周邊、吉伊卡哇雞蛋糕",
    desc: "在堺町通，從大正硝子館走過去，逛完接 LeTAO。12/25 周邊店與附設雞蛋糕店各自驗券，四人都進去就要各店四張。12/24 日本 20:00（台灣 19:00）開放官方 LINE 先到先得。拿到哪個時段就依券調整，沒拿到就照原順序續逛堺町。",
    highlight: "12/24 搶入店券"
  },
  {
    id: "otaru-gunjo-sui",
    name: "群青・翠 sui（日本茶與和菓子）",
    area: "小樽",
    type: "甜點・咖啡",
    season: ["winter"],
    time: "1–1.5h",
    best: "古民家、日本茶、手作和菓子、上天狗山前休息",
    desc: "百年日式宅邸裡的日本茶與和菓子店，排在天狗山夜景前。一般 11:00–18:00、最後點餐 17:00，週三、四休；冬天走建物後方停車場側入口。D3 約 15:30 到店，下午依現場到店順序入座，先確認 12/25 營業。四人若候位太久，可直接去天狗山。",
    highlight: "D3 天狗山前・下午現場候位"
  },
  {
    id: "lawson-furano-kitanomine",
    name: "Lawson 富良野北の峰店（輕食補給）",
    area: "富良野",
    type: "便利商店・餐食",
    season: ["winter"],
    time: "15–30min",
    best: "飯糰、便當、熱飲、回札幌前補給",
    desc: "精靈露臺看完燈景後，若不想等餐廳，可到 Lawson 買晚餐與熱飲，再直接開回札幌 APA。與くまげら、唯我獨尊擇一，不必再安排一頓餐廳晚餐。採買先留約 15–30 分鐘，餐點以現場庫存為準；回程仍走原本芦別方向，依當晚路況與體力調整休息。",
    highlight: "D2 晚餐輕食備選"
  },
  {
    id: "furano-kumagera",
    name: "くまげら（富良野鄉土料理）",
    area: "富良野",
    type: "鄉土料理・餐食",
    season: ["winter"],
    time: "1–1.5h",
    best: "和牛丼、山賊鍋（鹿／鴨／雞）、起司豆腐",
    desc: "富良野鄉土料理老店，可選和牛丼，或四人分享鹿肉、鴨肉與雞肉的味噌山賊鍋、起司豆腐。作為精靈露臺後的晚餐候選，與唯我獨尊擇一；含候位與用餐先留 60–90 分鐘，點鍋物不要硬趕一小時內吃完。官網列 11:30–21:30（最後點餐 21:00）、週三休，有停車場。一般可預約，但年末年始有限制；12/24 是否可訂位及特別營業請先詢問。",
    highlight: "D2 晚餐備選"
  },
  {
    id: "furano-yuiga-doxon",
    name: "唯我獨尊（唯我独尊咖哩）",
    area: "富良野",
    type: "咖哩・餐食",
    season: ["winter"],
    time: "1h",
    best: "自製香腸、蛋包咖哩、濃厚香料咖哩",
    desc: "富良野車站附近的咖哩老店，招牌是自製香腸咖哩與蛋包加香腸咖哩，口味偏濃厚。作為精靈露臺後的另一個晚餐候選，與くまげら擇一；含候位先抓約 1 小時，排隊久就調整回札幌時間。公布營業至 21:00（最後點餐 20:30），週一休（週一為國定假日則改休翌日）；有停車場、以現場候位為主，請備現金。12/24 晚間營業與最新規則行前再確認。",
    highlight: "D2 晚餐備選"
  },
  {
    id: "kamifurano-marumasu",
    name: "焼肉 まるます（上富良野）",
    area: "上富良野",
    type: "燒肉・定食",
    season: ["winter"],
    time: "1–1.5h",
    best: "豚サガリ、在地豬肉燒肉、炸豬排定食",
    desc: "上富良野在地燒肉店，可吃名物豚サガリ（豬橫膈膜）、牛肉或炸豬排定食，作為日之出公園後的午餐候選，兩間擇一即可。午餐 11:00–14:30、週日休；觀光協會列午餐約 ¥980–2,300。有約 20 格停車位、不收信用卡，含候餐先留 75–90 分鐘；12/24 臨時休業與菜單價格行前再確認。",
    highlight: "D2 午餐備選"
  },
  {
    id: "kamifurano-mansaku",
    name: "手打ちそば まん作（上富良野）",
    area: "上富良野",
    type: "蕎麥麵・餐食",
    season: ["winter"],
    time: "1h",
    best: "北海道蕎麥、自家石磨製粉、手打蕎麥麵",
    desc: "使用北海道蕎麥、自家石磨製粉的手打蕎麥麵店，安排在日之出公園後的上富良野午餐。預算約 ¥1,000–2,000；11:00–16:00（最後點餐 15:30），售完提早結束，週一、二休（國定假日例外）。不接受訂位、只收現金，滿座先在店內登記。停車約 8 格，滿位依店家指示停見晴台公園停車場，勿停路邊；店家 12 月行事曆未列 12/24 為休息日，出門前仍看看當天有無臨時休業。",
    highlight: "D2 午餐備選"
  },
  {
    id: "new-chitose-airport",
    name: "新千歲機場",
    area: "新千歲",
    type: "抵達點",
    season: ["winter"],
    time: "0h",
    best: "抵達北海道第一步",
    desc: "12/23 搭長榮 BR166，預計日本時間 11:00 抵達新千歲機場。入境、領行李與取車後前往旭川；本版先為冬季行車、服務區午餐與休息合計預留約 3.5 小時，雪天可能更久。",
    highlight: "旅程起點"
  },
  {
    id: "nippon-rentacar-new-chitose",
    name: "NIPPON 租車新千歲機場店",
    area: "新千歲",
    type: "取車",
    season: ["winter"],
    time: "1h",
    best: "機場櫃台、接駁取車、冬季自駕起點",
    desc: "抵達後先到新千歲機場租車櫃台報到，再搭接駁車到營業所取車。冬季建議把手續、接駁與熟悉雪地車況的時間一起抓進行程。",
    highlight: "先取車"
  },
  {
    id: "premier-cabin-asahikawa",
    name: "Premier Hotel-CABIN-旭川",
    area: "旭川",
    type: "入住飯店",
    season: ["winter"],
    time: "1h",
    best: "Check-in、溫泉、旭川站前",
    desc: "第一晚的旭川住宿點，位在旭川站附近。一般入住 15:00 起、退房 11:00 前；辦理入住後可先整理行李、休息一下，再步行到市區找晚餐。",
    highlight: "旭川入住"
  },
  {
    id: "apa-sapporo-susukino-ekinishi",
    name: "APA Hotel Sapporo Susukino Ekinishi（入住）",
    area: "札幌",
    type: "入住飯店",
    season: ["winter"],
    time: "0.5h",
    best: "Check-in、放行李、稍作休息",
    desc: "12/24 從富良野、美瑛返回札幌後，先到 APA 飯店辦理入住、放好行李，再前往大通公園與薄野。一般入住 15:00 起、退房 10:00 前。",
    highlight: "札幌入住"
  },
  {
    id: "toya-kohan-tei",
    name: "Toya Kohan Tei（入住）",
    area: "洞爺湖",
    type: "入住飯店",
    season: ["winter"],
    time: "0.5h",
    best: "Check-in、放行李、溫泉休息",
    desc: "12/29 Day 7 洞爺湖周邊行程結束後，前往 Toya Kohan Tei 辦理入住，晚上在湖畔休息。一般入住 15:00 起、退房 10:00 前；若預計 18:00 後抵達，請先通知飯店。",
    highlight: "洞爺湖入住"
  },
  {
    id: "lagent-hakodate-ekimae",
    name: "La'gent Stay Hakodate Ekimae（入住）",
    area: "函館",
    type: "入住飯店",
    season: ["winter"],
    time: "0.5h",
    best: "Check-in、放行李、函館站前",
    desc: "12/30 Day 8 逛完五稜郭後，回函館站前飯店辦理入住，整理行李並休息。一般入住 15:00 起、退房 11:00 前。",
    highlight: "函館入住"
  },
  {
    id: "tokiwa-park",
    name: "常磐公園",
    area: "旭川",
    type: "公園散步",
    season: ["winter"],
    time: "1h",
    best: "雪景、池畔、公園散步",
    desc: "旭川市中心的老牌公園，冬天很適合短暫散步醒醒腦。若第一天抵達後還有體力，可作為飯店入住後的輕量行程。",
    highlight: "旭川散步"
  },
  {
    id: "kamikawa-shrine",
    name: "上川神社",
    area: "旭川",
    type: "神社參拜",
    season: ["winter"],
    time: "1h",
    best: "旭川鎮守、參拜、靜謐感",
    desc: "旭川代表神社之一，位在神樂岡公園附近。適合和常磐公園擇一或串成旭川市區散步段，讓第一天有一個安靜收尾。",
    highlight: "旭川參拜"
  },
  {
    id: "asahikawa-heiwa-dori",
    name: "旭川平和通買物公園",
    area: "旭川",
    type: "商店街散步",
    season: ["winter"],
    time: "1.5h",
    best: "晚餐、逛街、旭川站前",
    desc: "從旭川站前延伸的步行商店街，周邊有餐廳與店家。很適合放在 Day1 晚上，用來逛街、找晚餐，回飯店也方便。",
    highlight: "逛街找吃的"
  },
  {
    id: "aeon-mall-asahikawa-ekimae",
    name: "AEON MALL 旭川站前",
    area: "旭川",
    type: "購物中心",
    season: ["winter"],
    time: "1h",
    best: "雪靴、防滑鞋、保暖配件、旭川站直結",
    desc: "JR 旭川站直結的室內購物中心，2F 有 ABC-MART SPORTS，可在第一天先補雪靴、防滑鞋或保暖鞋款，再順便買襪子、藥妝與晚餐。冬季尺寸與庫存以現場為準。",
    highlight: "Day1 裝備補給"
  },
  {
    id: "feeeal-asahikawa",
    name: "Feeeal 旭川",
    area: "旭川",
    type: "購物中心",
    season: ["winter"],
    time: "1h",
    best: "平和通、生活雜貨、室內逛街",
    desc: "位在平和通買物公園旁的市中心商場，從旭川站可步行抵達。適合與站前散步、找晚餐一起安排，作為下雪天的室內購物備案。",
    highlight: "平和通旁"
  },
  {
    id: "ginneko-asahikawa",
    name: "焼鳥専門ぎんねこ（新子燒）",
    area: "旭川",
    type: "在地美食",
    season: ["winter"],
    time: "1.5h",
    best: "炭烤半隻嫩雞、醬汁／鹽味、買物公園周邊",
    desc: "旭川名物新子燒的老店，位於 5・7 小路ふらりーと。新子燒現烤約 30 分鐘，可選醬汁、鹽味或各半；不接受座位預約，Day 1 晚餐視排隊情況決定。",
    highlight: "旭川新子燒"
  },
  {
    id: "jiyuken-asahikawa",
    name: "自由軒（豬肉定食）",
    area: "旭川",
    type: "食堂",
    season: ["winter"],
    time: "1h",
    best: "わらじ焼肉、炸豬排、1949 年創業",
    desc: "位在平和通買物公園 5 條通的老食堂，招牌わらじ焼肉是豬肉料理，另有炸豬排、豬排燒與咖哩。Day 1 可作為不吃羊肉的晚餐候選。",
    highlight: "旭川老食堂"
  },
  {
    id: "kinkarou-ichijo-asahikawa",
    name: "金花郎 一條本店（炭火燒肉）",
    area: "旭川",
    type: "燒肉",
    season: ["winter"],
    time: "1.5h",
    best: "蔥鹽牛舌、炭火燒肉、旭川站周邊晚餐",
    desc: "旭川市區的炭火燒肉店，官方招牌是用牛舌包蔥的蔥鹽牛舌。入住後想坐下來吃燒肉時，可和新子燒、自由軒擇一；食べログ列可預約，決定用餐後可先電話詢問座位。",
    highlight: "旭川燒肉備選"
  },
  {
    id: "seicomart-hot-chef",
    name: "Seicomart HOT CHEF（沿途補餐）",
    area: "北海道全域",
    type: "美食補給",
    season: ["winter"],
    time: "0.5h",
    best: "店內現做豬排飯、大飯糰、炸雞、彈性補餐",
    desc: "北海道便利商店的店內現做熟食，豬排飯、大飯糰與炸雞適合當早餐、點心或移動日補餐。不必特地繞路，沿途找有 HOT CHEF 標示的門市即可；各店品項、製作時段與庫存不同。",
    highlight: "沿途彈性補給"
  },
  {
    id: "sunagawa-highway-oasis",
    name: "砂川 Highway Oasis",
    area: "砂川",
    type: "休息補給",
    season: ["winter"],
    time: "0.75h",
    best: "道央道中途休息、北菓樓、伴手禮、洗手間",
    desc: "位在旭川與札幌之間、可由道央道砂川服務區直接進入，適合在 Day 2 Plan B 中途休息 30-45 分鐘，補充飲食、上洗手間或買空知伴手禮後再前往札幌。",
    highlight: "旭川札幌中繼"
  },
  {
    id: "hokkaido-shrine",
    name: "北海道神宮",
    area: "札幌",
    type: "神社散步",
    season: ["winter"],
    time: "2h",
    best: "買梅酒「神宮の梅」與御守、參拜看雪景",
    desc: "D3 提醒：記得買梅酒「神宮の梅」＋御守。08:00 抵達後先參拜或拍照，09:00 授與所開門後再買。梅酒供應與每人限量以神宮當天公告為準。",
    highlight: "D3 買梅酒＋御守"
  },
  {
    id: "sapporo-odori",
    name: "大通公園",
    area: "札幌",
    type: "城市散步",
    season: ["winter"],
    time: "1.5h",
    best: "雪祭、城市夜景",
    desc: "適合當作抵達北海道後的第一個節奏點，白天走逛，晚上看燈景。",
    highlight: "雪祭核心區"
  },
  {
    id: "shiroi-koibito-park",
    name: "白色戀人公園",
    area: "札幌",
    type: "觀光工廠",
    season: ["winter"],
    time: "2h",
    best: "甜點、拍照、伴手禮",
    desc: "D5 搭地鐵到宮の沢，從 5 號出口步行到園區。2026/12/1–2027/3/31 免費庭院點燈 16:00–19:00，付費區最後入場 16:30。離園後從宮の沢站搭東西線往新さっぽろ。",
    highlight: "甜點代表"
  },
  {
    id: "sapporo-susukino",
    name: "薄野美食街（拉麵／海鮮／居酒屋）",
    area: "札幌",
    type: "美食",
    season: ["winter"],
    time: "2h",
    best: "拉麵、海鮮、居酒屋",
    desc: "把晚餐時間留給這裡最剛好，能把札幌的夜生活一次收進來。",
    highlight: "深夜食堂"
  },
  {
    id: "gyoza-yamaokaya-susukino",
    name: "餃子の山岡家 すすきの店",
    area: "札幌",
    type: "美食",
    season: ["winter"],
    time: "30m",
    best: "24 小時、鍋貼、炸雞、可外帶",
    desc: "和 APA 薄野站西同一條大路，臨時想吃鍋貼、炸雞或帶回飯店很方便。全席禁菸。",
    highlight: "宵夜"
  },
  {
    id: "menya-yukikaze-susukino",
    name: "麺屋 雪風 すすきの店",
    area: "札幌",
    type: "拉麵",
    season: ["winter"],
    time: "45m",
    best: "濃厚味噌拉麵、深夜熱食",
    desc: "想吃札幌濃厚味噌拉麵時可來這裡。全席禁菸，座位少，四人想一起坐可先看現場候位。",
    highlight: "宵夜"
  },
  {
    id: "sho-rin-susukino",
    name: "SHO-RIN すすきの本店（湯咖哩）",
    area: "札幌",
    type: "美食／湯咖哩",
    season: ["winter"],
    time: "1h",
    best: "雞腿蔬菜湯咖哩、深夜用餐、可外帶",
    desc: "薄野站步行可達。想吃正餐可點雞腿蔬菜湯咖哩，全席禁菸。湯售完可能提早收店。",
    highlight: "宵夜"
  },
  {
    id: "nanakamado-susukino",
    name: "夜パフェ専門店 ななかま堂",
    area: "札幌",
    type: "甜點",
    season: ["winter"],
    time: "45m",
    best: "札幌夜聖代、季節水果",
    desc: "飯後想來一杯札幌夜聖代可選，全席禁菸，現場候位。",
    highlight: "宵夜"
  },
  {
    id: "otaru-canal",
    name: "小樽運河",
    area: "小樽",
    type: "經典景點",
    season: ["winter"],
    time: "2h",
    best: "燈光、運河、倉庫群",
    desc: "適合排在中午到傍晚，光線柔和時最有畫面感。",
    highlight: "必拍地標"
  },
  {
    id: "otaru-sakaimachi",
    name: "堺町通",
    area: "小樽",
    type: "街區散步",
    season: ["winter"],
    time: "2.5h",
    best: "甜點、玻璃工藝、伴手禮",
    desc: "如果你喜歡慢慢逛，這條街可以把甜點和小店安排成一整個下午。",
    highlight: "散步感滿分"
  },
  {
    id: "moiwa-yama",
    name: "藻岩山夜景",
    area: "札幌",
    type: "夜景",
    season: ["winter"],
    time: "2h",
    best: "夜景、城市輪廓、傍晚",
    desc: "搭纜車登高欣賞札幌夜景，適合傍晚到夜間參觀。冬季纜車 11:00–22:00，最後上山 21:30；12/31、1/1 休業。市電「纜車入口」附近有免費接駁到山麓站，約每 15 分鐘一班，冬季週末／假日 10:47 起、平日 17:17 起運行。出發前確認天候與運行狀況。",
    highlight: "城市夜色"
  },
  {
    id: "hokkaido-university",
    name: "北海道大學校園散步",
    area: "札幌",
    type: "校園散步",
    season: ["winter"],
    time: "約 75 分鐘",
    best: "中央草坪、克拉克像、古河講堂外觀",
    desc: "D5 鰻魚飯後搭南北線到北12条。從北13条門進校園，沿主路往南走，經古河講堂外觀、克拉克像與中央草坪。校園散步後回北12条搭地鐵去白色戀人公園看 16:00 點燈。",
    highlight: "校園雪景"
  },
  {
    id: "nakajima-park",
    name: "中島公園",
    area: "札幌",
    type: "公園・散步",
    season: ["winter"],
    time: "1h",
    best: "雪景散步、豐平館外觀、拍照",
    desc: "市中心的雪景散步點，可沿園路欣賞樹木與白藍色的豐平館外觀，預留約 30–60 分鐘。冬季日本庭園關閉，園路可能結冰，沿開放步道行走；天冷或風雪大時可縮短停留。",
    highlight: "市區雪景散步"
  },
  {
    id: "unagi-nakajima",
    name: "うなぎ仲じま（鰻魚飯）",
    area: "札幌",
    type: "鰻魚飯",
    season: ["winter"],
    time: "1.5h",
    best: "D5 11:30 已訂位・鰻重、ひつまぶし",
    desc: "12/27 11:30 已訂位。目標 11:20 到 Hotel Mystays Premier Sapporo Park 2F 的うなぎ仲じま，可出示訂位確認信。",
    highlight: "D5 午餐・11:30 已訂位"
  },
  {
    id: "ningle-terrace",
    name: "精靈露臺",
    area: "富良野",
    type: "木屋步道",
    season: ["winter"],
    time: "1.5h",
    best: "森林小屋、燈光、拍照",
    desc: "適合排在 Day 2 富良野周邊行程的尾聲，傍晚到小木屋區散步拍照，之後再前往札幌；冬季請留意雪地路況與當日營業時間。",
    highlight: "夜色木屋"
  },
  {
  "id": "otaru-tenguyama",
  "name": "小樽天狗山夜景",
  "area": "小樽",
  "type": "夜景／纜車",
  "season": [
    "winter"
  ],
  "time": "2h",
  "best": "山頂俯瞰小樽港與市街夜景",
  "desc": "D3 童話十字路之後前往山麓站，再搭纜車上山。冬季不導航到山頂；強風可能停駛。前段參拜與購物依時間取捨，保留夜景與運河的時間。",
  "highlight": "港町夜景"
},
  {
    id: "biei-blue",
    name: "白金青池（點燈備選）",
    area: "美瑛",
    type: "自然奇景",
    season: ["winter"],
    time: "0.5h",
    best: "冬季點燈、雪面與落葉松剪影",
    desc: "D1 入住旭川後的彈性夜景選項。12 月點燈 16:30–21:00，冬季池面可能結冰覆雪；不是保證看得到藍色水面。原入住時間通常趕不上 17:00，晚去須重排晚餐與採買。",
    highlight: "藍色名景"
  },
  {
    id: "yotei-mountain",
    name: "羊蹄山",
    area: "二世谷",
    type: "山景",
    season: ["winter"],
    time: "2h",
    best: "雪山、遠景、攝影",
    desc: "如果你有安排二世谷或洞爺湖周邊自駕，羊蹄山很適合放進路上當作經典雪山風景。",
    highlight: "雪山地標"
  },
  {
    id: "toyako-lake",
    name: "洞爺湖",
    area: "洞爺湖",
    type: "湖景",
    season: ["winter"],
    time: "半日",
    best: "湖景、山景、溫泉飯店",
    desc: "適合放進慢步調的一天，把移動與住宿節奏拉得更舒服。",
    highlight: "住一晚很棒"
  },
  {
    id: "restaurant-boyotei",
    name: "レストラン望羊蹄（漢堡排／蛋包飯）",
    area: "洞爺湖",
    type: "洋食",
    season: ["winter"],
    time: "1h",
    best: "漢堡排、牛排、蛋包飯、昭和洋食",
    desc: "洞爺湖溫泉街的老字號洋食店，有漢堡排、牛排和蛋包飯。D7 若住宿未含晚餐，可約 17:30 到店候位。12/29 依店家公告營業，年末期間暫停訂位。",
    highlight: "洞爺湖老字號"
  },
  {
    id: "noboribetsu-valley",
    name: "登別地獄谷",
    area: "登別",
    type: "地熱景觀",
    season: ["winter"],
    time: "2h",
    best: "地熱、溫泉、煙霧感",
    desc: "如果你想把冬季行程拉得更有特色，這裡非常適合和溫泉旅館搭配。",
    highlight: "地熱名所"
  },
  {
    id: "noboribetsu-onsen-street",
    name: "登別溫泉街散步・午餐自選",
    area: "登別",
    type: "溫泉街・午餐區域",
    season: ["winter"],
    time: "1.5–2h",
    best: "閻魔堂、鬼像、伴手禮、小吃、溫泉街散步",
    desc: "走完地獄谷後，到閻魔堂附近的登別溫泉街散步、找午餐。海鮮、閻魔炒麵、簡餐或小吃都可依當天口味、營業與候位決定，散步與午餐共留約 1.5–2 小時。",
    highlight: "D4 午餐當天決定"
  },
  {
    id: "noboribetsu-onsen-ichiba",
    name: "溫泉市場（海鮮／閻魔炒麵）",
    area: "登別",
    type: "在地美食",
    season: ["winter"],
    time: "0.5–1h",
    best: "海鮮丼、炭烤貝類、登別閻魔炒麵、溫泉蛋、生乳冰淇淋",
    desc: "在登別溫泉街極樂通一帶，可選海鮮料理與登別閻魔炒麵，也有溫泉蛋、生乳冰淇淋。適合在地獄谷散步後吃點在地口味；D4 加入後會接在溫泉街之後。",
    highlight: "溫泉街在地美食"
  },
  {
    id: "noboribetsu-cafe-denen",
    name: "喫茶田園（閻魔炒麵／蛋包飯）",
    area: "登別",
    type: "咖啡・洋食",
    season: ["winter"],
    time: "0.5–1h",
    best: "登別閻魔炒麵、蛋包飯、奶油餡蜜、咖啡",
    desc: "位於登別溫泉街閻魔堂前，可吃季節海鮮風味的閻魔炒麵，也有份量十足的蛋包飯與餡蜜。營業時間較短，適合作為 D4 溫泉街用餐或甜點備選。",
    highlight: "溫泉街餐食備選"
  },
  {
    id: "morning-market",
    name: "函館朝市（海鮮丼）",
    area: "函館",
    type: "海鮮早餐",
    season: ["winter"],
    time: "1.5h",
    best: "海鮮丼、早餐、在地味、元旦需確認",
    desc: "Day 10 是元旦，朝市各店自行決定年末營業，目前未確認 2027/1/1 各店名單；確認有開才去。沒開或不想碰運氣，就採函館站內逛街備案：先吃早餐、退房後帶齊行李到車站，10:00–11:00 逛四季彩館與站內伴手禮，11:00–12:00 用餐休息，再補買、整理行李，13:10 前直接候車。這套備案取代朝市與元町往返，不是再加行程；站內店家元旦營業也需確認，店休就休息、不追店。",
    highlight: "元旦高風險"
  },
  {
    id: "kanemori-warehouse",
    name: "金森紅磚倉庫",
    area: "函館",
    type: "港灣散步",
    season: ["winter"],
    time: "1.5h",
    best: "倉庫群、海港、咖啡",
    desc: "很適合接在函館朝市之後，白天看海港、下午慢慢逛商店和咖啡館。",
    highlight: "港邊經典"
  },
  {
    id: "motomachi",
    name: "元町散步",
    area: "函館",
    type: "街區散步",
    season: ["winter"],
    time: "2h",
    best: "坡道、教會、異國風",
    desc: "函館很適合留一段時間走元町坡道，和夜景一起湊成很完整的城市氣氛。",
    highlight: "函館街景"
  },
  {
    id: "goryokaku",
    name: "五稜郭公園",
    area: "函館",
    type: "歷史景點",
    season: ["winter"],
    time: "1h",
    best: "星形城郭、雪景、護城河散步",
    desc: "D9 早上從正面廣場入園，沿護城河、橋畔散步拍雪景。公園免費，12/31 箱館奉行所及對面休息處休館。09:45 往市電站走，積雪多就縮短路線，不必繞完整圈。",
    highlight: "D9 雪景散步"
  },
  {
    id: "goryokaku-tower",
    name: "五稜郭塔",
    area: "函館",
    type: "展望台",
    season: ["winter"],
    time: "1h",
    best: "星形城郭全景、雪景、室內展望台",
    desc: "D8 先排 15:30 到塔購票、16:00–17:30 觀景，看日景轉夜景。函館官方觀光網站公告「五稜星之夢」預定 2026/12/1–2027/2/28，日落點燈至 19:00。五稜郭塔 18:00 關門、17:50 停售展望票，成人 ¥1,200。若還車或午餐延誤，縮短室內休息，優先登塔，之後再去吃旬花。",
    highlight: "俯瞰完整星形"
  },
  {
    id: "hakodate-mt",
    name: "函館山夜景",
    area: "函館",
    type: "夜景",
    season: ["winter"],
    time: "2h",
    best: "夜景、海港、12/31 提早上山",
    desc: "Day 9 建議在傍晚提早上山看夜景，再回市區吃飯與休息。2026/12/31 纜車 10:00 開始，末班上山 17:30、下山 19:00。行程以 17:00 開始排隊下山為目標，營運仍依當日天候。",
    highlight: "跨年前夜景"
  },
  {
    id: "hakodate-hachimangu",
    name: "函館八幡宮",
    area: "函館",
    type: "神社參拜",
    season: ["winter"],
    time: "1.5h",
    best: "元旦初詣、祈福、跨年儀式感",
    desc: "D9 跨年初詣。23:00 從 La’gent Stay 函館站前搭計程車，約 23:20 抵達附近，依現場引導排隊。午夜參拜後預計 00:45 搭車回飯店。去回程都要先確認，石階積雪注意防滑。",
    highlight: "跨年初詣"
  },
  {
    id: "hakodate-airport",
    name: "函館機場",
    area: "函館",
    type: "離境點",
    season: ["winter"],
    time: "0h",
    best: "返程前最後補給",
    desc: "回程前從函館機場離境。車已在抵達函館時歸還，最後一天請預留從市區前往機場、報到與安檢的時間。",
    highlight: "旅程終點"
  },

  // 札幌百貨
  {
    id: "pokemon-center-sapporo",
    name: "寶可夢中心札幌（大丸 8F）",
    area: "札幌",
    type: "購物中心",
    season: ["winter"],
    time: "1h",
    best: "寶可夢周邊、玩偶、札幌必逛",
    desc: "寶可夢中心在札幌站直結的大丸札幌店 8F，和大丸一起逛。D6 下午和大丸一起逛，入場候位可用 Stellar Place 的時間調整。一般 10:00–20:00，熱門商品與入場規則依官方公告。",
    highlight: "D5 必逛・大丸 8F"
  },
  {
    id: "daimaru-sapporo",
    name: "大丸札幌店（8F 寶可夢中心）",
    area: "札幌",
    type: "百貨公司",
    season: ["winter"],
    time: "2h",
    best: "伴手禮、地下食品街、JR Tower",
    desc: "大丸與 8F 的寶可夢中心排同一站。可先上 8F，再逛想看的樓層或 B1 食品街。一般 B1–7F 百貨與 8F 寶可夢中心 10:00–20:00、8F 餐廳街 11:00–22:00，部分櫃位及年末時間另看公告。",
    highlight: "站內最好逛"
  },
  {
    id: "mitsukoshi-sapporo",
    name: "三越札幌店",
    area: "札幌",
    type: "百貨公司",
    season: ["winter"],
    time: "1.5h",
    best: "精品、甜點、食品街",
    desc: "位於大通公園附近，適合逛完公園後順道進來取暖，地下甜點街選擇豐富。一般 10:00–19:00，本館 B2–1F 與北館到 19:30，本館 10F 到 20:00。年末依官網公告。",
    highlight: "大通周邊"
  },
  {
    id: "marui-imai-sapporo",
    name: "丸井今井札幌本店",
    area: "札幌",
    type: "百貨公司",
    season: ["winter"],
    time: "2h",
    best: "地下食品街、伴手禮、北海道老舖",
    desc: "札幌市中心老字號百貨，和札幌三越、大通公園在同一區。適合排在大通周邊，買甜點、海鮮加工品和北海道限定伴手禮。一般 10:30–19:30，大通館 B1–B2 到 20:00。年末依官網公告。",
    highlight: "札幌老字號"
  },
  {
    id: "tokyu-sapporo",
    name: "東急百貨札幌店",
    area: "札幌",
    type: "百貨公司",
    season: ["winter"],
    time: "1.5h",
    best: "札幌站周邊、食品街、日用品",
    desc: "位在札幌站南口附近，和大丸、Stellar Place 可串成車站購物線。一般商場 10:00–20:00、10F 餐廳街 11:00–22:00，部分店家及年末時間依公告。",
    highlight: "車站南口"
  },
  {
    id: "stellar-place",
    name: "Stellar Place",
    area: "札幌",
    type: "購物中心",
    season: ["winter"],
    time: "2h",
    best: "流行服飾、餐廳、景觀",
    desc: "JR 札幌站正上方的購物中心，頂樓餐廳層可以俯瞰城市，適合雨雪天順逛。一般購物 10:00–20:00、6F 餐廳 11:00–23:00，部分店家及年末時間依公告。",
    highlight: "車站正上方"
  },
  {
    id: "apa-sogo", // 保留既有 ID，讓已儲存行程也能取得修正後資料。
    name: "LOFT モユク札幌店（moyuk 3F）",
    area: "札幌",
    type: "生活雜貨",
    season: ["winter"],
    time: "1.5h",
    best: "文具、雜貨、生活選品",
    desc: "位在 moyuk SAPPORO 3F 的 LOFT，適合挑文具、生活雜貨與小禮物，可接狸小路或 Pole Town 逛街。一般 10:00–21:00，退稅受理 10:00–20:30；年末營業以當年度公告為準。先列為有空再逛，不另占必去景點時間。",
    highlight: "雜貨控必逛"
  },
  {
    id: "donki-tanukikoji",
    name: "MEGA 唐吉訶德 札幌狸小路本店",
    area: "札幌",
    type: "購物中心",
    season: ["winter"],
    time: "1h",
    best: "藥妝、零食、伴手禮、狸小路",
    desc: "狸小路的 24 小時大型採買店，從大通、Pole Town 與薄野可步行串接。建議 D6 逛狸小路時預留 60–90 分鐘，含結帳與退稅緩衝，買完回 APA 整理；不必另外繞去函館店。醫藥品須在合資格人員在勤時購買。",
    highlight: "狸小路採買"
  },

  {
    id: "tanukikoji-shopping-street",
    name: "狸小路商店街",
    area: "札幌",
    type: "商店街",
    season: ["winter"],
    time: "1h",
    best: "有頂棚商店街、藥妝、伴手禮、餐飲",
    desc: "札幌市中心的有頂棚商店街，1–7 丁目延伸約 900 公尺，可逛藥妝、伴手禮、生活雜貨與餐飲。回 APA 停好車，晚餐後再步行來晃，先以 3–5 丁目為主、抓約 1 小時；也可順逛唐吉訶德。各店開關門不同，晚餐後以仍有營業的店為主，不代表全街 24 小時營業。",
    highlight: "薄野晚餐後散步"
  },

  // 札幌美食
  {
    id: "sandria-honten",
    name: "サンドリア本店（24 小時三明治）",
    area: "札幌",
    type: "外帶美食",
    season: ["winter"],
    time: "20–30 分鐘",
    best: "雙蛋三明治、外帶早餐、宵夜",
    desc: "札幌老字號外帶三明治店，雙蛋三明治是人氣口味。D3 從小樽回札幌後來買，作為 D4 07:00 出發前的早餐；採買先留 20–30 分鐘，買完回 APA，依包裝標示冷藏並確認食用期限。一般 24 小時營業；札幌官方觀光頁列 12/31–1/2 休息，今年年末安排仍請行前確認。",
    highlight: "D3 採買 D4 早餐"
  },
  {
    id: "rokkatei-ario-sapporo",
    name: "六花亭 Ario 札幌店（伴手禮）",
    area: "札幌",
    type: "甜點",
    season: ["winter"],
    time: "20–30 分鐘",
    best: "奶油葡萄夾心餅、草莓巧克力、伴手禮",
    desc: "位在 Ario 札幌 1F，可利用 D6 原本的商場停留順便採買，不必再跑札幌本店。想買六花亭可優先在這裡處理；D8 五稜郭店保留為有空才去的甜點休息備選。此店一般 10:00–21:00，年末特別營業另確認。",
    highlight: "D6 商場內順買"
  },
  {
    id: "sapporo-ramen-yokocho",
    name: "札幌拉麵橫丁（味噌拉麵）",
    area: "札幌",
    type: "美食街",
    season: ["winter"],
    time: "1h",
    best: "味噌拉麵、昭和風情、薄野",
    desc: "薄野核心的拉麵橫丁，十幾間小店並排，昭和感氛圍加上濃郁味噌湯頭，是冬天最療癒的一餐。",
    highlight: "拉麵名地"
  },
  {
    id: "soup-curry",
    name: "スープカレー（湯咖哩／雞腿蔬菜）",
    area: "札幌",
    type: "在地美食",
    season: ["winter"],
    time: "1h",
    best: "北海道蔬菜、雞腿、暖胃",
    desc: "札幌發源的獨特咖哩料理，湯底清爽帶辣、配料豪邁，推薦 Lavi 或奧芝商店，是最具代表性的在地味。",
    highlight: "札幌起源"
  },
  {
    id: "samurai-cocono-susukino",
    name: "SAMURAI COCONO SUSUKINO（湯咖哩）",
    area: "札幌",
    type: "湯咖哩美食",
    season: ["winter"],
    time: "1h",
    best: "多種蔬菜、雞肉湯咖哩、薄野站直結商場",
    desc: "以多種蔬菜搭配湯咖哩的札幌品牌，選薄野站直結 COCONO SUSUKINO 3F 分店，逛街時就能安排一餐。適合與其他湯咖哩店擇一，不接受座位預約，尖峰請另留候位時間。",
    highlight: "薄野湯咖哩備選"
  },
  {
    id: "kushidori-susukino-nishi5",
    name: "串鳥 薄野西五丁目店（串燒）",
    area: "札幌",
    type: "串燒美食",
    season: ["winter"],
    time: "1.5h",
    best: "雞翅、雞肉蔥串、豬肉蘆筍串、朋友聚餐",
    desc: "薄野一帶的串燒連鎖店，雞肉串與豬肉蔬菜串適合分著點。可作為藻岩山夜景後、回 APA 再步行出來聚餐的晚餐備選；Hot Pepper 可查空位與訂位，到店時間可依下山時刻決定。",
    highlight: "薄野聚餐備選"
  },
  {
    id: "tokuju-n-place",
    name: "德壽 N-place（圓山店）",
    area: "札幌",
    type: "燒肉",
    season: ["winter"],
    time: "1.5h",
    best: "12/27 17:30 已訂位・4 人",
    desc: "17:20 到 MARUYAMA CLASS 3F，出示 Google 確認信。12/27 日本時間 17:30 已訂 4 人桌席。主打白老和牛，想避開羊肉可單點。若無法赴約，確認信要求至少提前 72 小時取消。",
    highlight: "17:30 已訂位"
  },
  {
    id: "maruyama-class",
    name: "MARUYAMA CLASS 圓山商場",
    area: "札幌",
    type: "購物中心",
    season: ["winter"],
    time: "1.5h",
    best: "晚餐後逛街、MaxValu 超市",
    desc: "晚餐後直接下樓，先逛 20:00 打烊的商店，再到 1F MaxValu 補買早餐。若用餐較久就直接去超市，從地下通道回圓山公園站。",
    highlight: "德壽同棟"
  },
  {
    id: "totori-honten",
    name: "トトリ 本店（燒肉／冷麵）",
    area: "札幌",
    type: "燒肉",
    season: ["winter"],
    time: "1.5h",
    best: "和牛、サガリ、牛舌、冷麵、薄野晚餐",
    desc: "薄野燒肉備選。從白色戀人公園搭地鐵回薄野，餐廳就在 APA 附近。全席禁菸、店內無吸菸室，可自己烤和牛、牛舌與サガリ，最後搭配盛岡冷麵。食べログ燒肉 EAST 百名店 2026 入選。",
    highlight: "札幌燒肉必吃"
  },
  {
    id: "tokuju-k-place",
    name: "德壽 K-place（燒肉）",
    area: "札幌",
    type: "燒肉",
    season: ["winter"],
    time: "約 90 分鐘",
    best: "白老德壽牛、熟成牛舌、札幌站前",
    desc: "D5 白色戀人公園後的另一個晚餐選項。桌上自烤，主打自家白老德壽牛和熟成牛舌。店內全席禁菸、無吸菸室。餐廳在札幌站前大樓 10F，四人 19:30 空位待確認。",
    highlight: "D5 晚餐備選"
  },
  {
    id: "tamura-odori-bisse",
    name: "肉の割烹 田村 大通BISSE店",
    area: "札幌",
    type: "燒肉",
    season: ["winter"],
    time: "2h",
    best: "北海道和牛、牛舌、特上サガリ、大通站地下直結",
    desc: "D5 白色戀人公園後的晚餐選項，大通站下車後從地下直達 BISSE 4F。桌上自烤北海道和牛。¥10,000「和」套餐含暢飲，套餐未列羊肉，店家另有羊肉單點。餐廳全席禁菸，大樓另設吸菸區。12/27 19:30 四人尚未訂位。",
    highlight: "D5 晚餐備選"
  },
  {
    id: "gourmands-ito",
    name: "焼肉 グルマンズいとう",
    area: "札幌",
    type: "燒肉",
    season: ["winter"],
    time: "1.5h",
    best: "和牛橫膈膜、牛舌、韓式冷麵、狸小路旁",
    desc: "食べログ燒肉 EAST 百名店 2026 入選。桌上自烤，晚餐食べログ約 ¥10,000–14,999／人。現址列全席禁菸，店內是否另設吸菸室待確認。12/27 19:30 四人可送訂位申請，須等店家確認，目前尚未訂位。",
    highlight: "D5 晚餐備選"
  },
  {
    id: "sapporo-beer-museum",
    name: "札幌啤酒博物館",
    area: "札幌",
    type: "博物館",
    season: ["winter"],
    time: "1.5h",
    best: "啤酒歷史、限定試飲、紅磚建築",
    desc: "北海道代表性的啤酒主題博物館，自行參觀需買門票，試飲另計。旁邊就是 Ario 札幌，逛完可直接接商場取暖或吃飯。",
    highlight: "啤酒名所"
  },
  {
    id: "ario-sapporo",
    name: "Ario 札幌",
    area: "札幌",
    type: "購物中心",
    season: ["winter"],
    time: "2h",
    best: "商場、餐廳、超市、親子設施",
    desc: "D6 必逛 2F 的 Workman（＃ワークマン女子／WORKMAN Shoes），可看男女戶外服飾、雨具和鞋款，一般 10:00–21:00。1F 六花亭可順買伴手禮。商場緊鄰札幌啤酒博物館，從 JR 苗穗站北口步行約 3 分鐘；1F 餐廳街一般 11:00–21:00，年末以商場公告為準。",
    highlight: "博物館旁商場"
  },
  {
    id: "toriton-kita8",
    name: "Toriton 北8条光星店（迴轉壽司）",
    area: "札幌",
    type: "迴轉壽司",
    season: ["winter"],
    time: "1.5h",
    best: "北海道海鮮、迴轉壽司、人氣排隊店",
    desc: "D6 第一站。10:00–10:15 抵達，依現場指示候位。11:00 開門，入座後留滿 1 小時，估 12:00 吃完，排隊久就縮短後面的 Stellar Place。",
    highlight: "排隊名店"
  },
  {
    id: "hanamaru-stellar-place",
    name: "根室花まる JR Tower Stellar Place 店（迴轉壽司）",
    area: "札幌",
    type: "迴轉壽司",
    season: ["winter"],
    time: "1.5h",
    best: "札幌站直結、北海道旬魚、排隊名店",
    desc: "札幌站上方 Stellar Place 6F 的根室花まる，交通最方便，適合逛大丸、Stellar Place 或搭車前後排。人氣很高，尖峰常要等。",
    highlight: "札幌站首選"
  },
  {
    id: "shiki-hanamaru-tokeidai",
    name: "町のすし家 四季花まる 時計台店（壽司）",
    area: "札幌",
    type: "壽司店",
    season: ["winter"],
    time: "1.5h",
    best: "時計台、大通、可預約、午餐",
    desc: "靠近札幌時計台與大通公園，氣氛比迴轉壽司更像坐下來慢慢吃。部分時段可電話預約，很適合想避開長時間排隊時當備案。",
    highlight: "大通可預約"
  },
  {
    id: "ramen-haruka",
    name: "札幌拉麵悠 -はるか-（味噌拉麵）",
    area: "札幌",
    type: "拉麵",
    season: ["winter"],
    time: "1h",
    best: "味噌拉麵、辛味噌、拉麵橫丁",
    desc: "元祖札幌拉麵橫丁內的人氣店，主打帶創意感的札幌味噌拉麵，辛味噌和味噌起司都很適合冬天晚上吃。",
    highlight: "橫丁名店"
  },
  {
    id: "sapporo-pole-town",
    name: "札幌地下街・Pole Town",
    area: "札幌",
    type: "逛街購物",
    season: ["winter"],
    time: "約 25 分鐘",
    best: "地下商店、大通至薄野、狸小路",
    desc: "D6 從大通站出閘後，跟著「ポールタウン／すすきの」指標進地下街，往薄野方向逛約 400 公尺，順路接 KINOTOYA 與 3COINS。若想逛另一條地下街，Aurora Town 從大通往電視塔方向延伸，可依時間折返。",
    highlight: "大通到薄野"
  },
  {
    id: "kinotoya-bake-pole-town",
    name: "KINOTOYA BAKE Pole Town Store（起司塔／霜淇淋）",
    area: "札幌",
    type: "甜點",
    season: ["winter"],
    time: "0.5h",
    best: "極上牛乳霜淇淋、半熟起司、現烤塔",
    desc: "位在札幌地下街 Pole Town 的甜點店，適合逛狸小路、薄野或地下街時順路吃冰淇淋、現烤起司塔與半熟起司。",
    highlight: "地下街甜點"
  },
  {
    id: "3coins-pole-town",
    name: "3COINS 札幌 Pole Town 店",
    area: "札幌",
    type: "生活雜貨",
    season: ["winter"],
    time: "0.5h",
    best: "平價雜貨、旅行小物、Day6 地下街順逛",
    desc: "保留 Pole Town 店，因為同一天已有 KINOTOYA BAKE Pole Town 與薄野拉麵安排；店就在同一條地下街動線上，不必為了 3COINS 額外繞去其他分店。",
    highlight: "Day6 順路首選"
  },
  // 函館購物
  {
    id: "marui-imai-hakodate",
    name: "丸井今井函館店",
    area: "函館",
    type: "百貨公司",
    season: ["winter"],
    time: "1.5h",
    best: "五稜郭、本町商圈、食品與伴手禮",
    desc: "函館本町的代表百貨，離五稜郭公園前市電站很近。若 Day8 在五稜郭一帶，可作為購物、取暖或吃飯備案。一般 10:00–18:30，年末依官方公告。",
    highlight: "函館百貨"
  },
  {
    id: "share-star-hakodate",
    name: "シエスタハコダテ",
    area: "函館",
    type: "商場",
    season: ["winter"],
    time: "1.5h",
    best: "無印良品、LOFT、咖啡、五稜郭商圈",
    desc: "五稜郭本町商圈的複合商場，有無印良品、LOFT、咖啡與生活選品。B1–3F 店舖一般 10:00–20:00，12/31 17:00 閉館，1/1 全館休館。",
    highlight: "五稜郭商場"
  },
  {
    id: "kiralis-hakodate",
    name: "キラリス函館",
    area: "函館",
    type: "站前商場",
    season: ["winter"],
    time: "1h",
    best: "函館站前、餐飲、伴手禮",
    desc: "函館站前的複合商場，適合在搭車或回飯店前短暫逛逛。和函館朝市、車站周邊行程很好串。",
    highlight: "函館站前"
  },
  {
    id: "hanamaru-kiralis-hakodate",
    name: "根室花丸 Kiralis 函館店（迴轉壽司）",
    area: "函館",
    type: "迴轉壽司",
    season: ["winter"],
    time: "1.5h",
    best: "北海道海鮮、函館站前、還車後步行用餐",
    desc: "位在函館站前 Kiralis 地下 1 樓的根室花まる，適合還車後、回飯店前後吃壽司。可作為 12/30 函館晚餐備選，現場取號。官方年末班表列 12/31 僅取預訂外帶，2027/1/1–1/2 休店。",
    highlight: "函館站前壽司"
  },
  {
    id: "hokkaido-shikisai-hakodate",
    name: "北海道四季彩館 JR 函館店",
    area: "函館",
    type: "伴手禮購物",
    season: ["winter"],
    time: "0.5h",
    best: "函館站內、甜點、最後採買",
    desc: "位在 JR 函館站內的伴手禮店，集合北海道與函館的甜點、零食及加工食品。適合在朝市後、搭車前或前往機場前補齊禮物，冬天不必離開室內。",
    highlight: "站內最後採買"
  },
  {
    id: "hakodate-meijikan",
    name: "函館明治館",
    area: "函館",
    type: "玻璃工藝購物",
    season: ["winter"],
    time: "1h",
    best: "玻璃、音樂盒、工藝伴手禮、港邊",
    desc: "港灣區的歷史建築購物點，以玻璃、音樂盒與手作工藝品為主。可和金森紅磚倉庫、元町散步排在同一段，不需要移車。",
    highlight: "港邊工藝選物"
  },
  {
    id: "mega-donki-hakodate",
    name: "MEGA 唐吉訶德 函館店",
    area: "函館",
    type: "購物中心",
    season: ["winter"],
    time: "1h",
    best: "藥妝、零食、保暖用品、自駕補貨",
    desc: "美原一帶的大型折扣店，適合自駕時補藥妝、零食、日用品與臨時保暖用品。位置不在函館站、元町或五稜郭步行圈內，建議只在開車行程順路時安排。",
    highlight: "自駕補給"
  },

  // 截圖行程新增景點
  {
    id: "biei-shrine",
    name: "美瑛神社",
    area: "美瑛",
    type: "神社參拜",
    season: ["winter"],
    time: "1h",
    best: "丘守、雪景、安靜參拜",
    desc: "美瑛市街附近的鎮守神社，冬天人潮相對少，適合接在美瑛青池或富良野移動途中，讓 Day2 不只是自然景觀，也有一段安靜參拜。",
    highlight: "美瑛祈福"
  },
  {
    id: "hinode-park",
    name: "日之出公園",
    area: "上富良野",
    type: "丘陵展望",
    season: ["winter"],
    time: "1h",
    best: "十勝岳連峰、雪丘、開闊視野",
    desc: "上富良野的日之出公園，接在美瑛神社後、まん作午餐前。山頂薰衣草園依觀光指南冬季封閉。到公園周邊只在現場允許停車與步行的地方短停，遇封閉就直接前往午餐。",
    highlight: "富良野展望"
  },
  {
    id: "sapporo-fushimi-inari",
    name: "札幌伏見稻荷神社",
    area: "札幌",
    type: "神社參拜",
    season: ["winter"],
    time: "1h",
    best: "紅色鳥居、雪景、拍照",
    desc: "札幌市區南側、藻岩山麓一帶的稻荷神社，有連排紅色鳥居。D3 在北海道神宮後自駕前往，停約 20 分鐘參拜與拍照，再往手稻。冬季請使用現場開放的停車位及步道。",
    highlight: "雪中鳥居"
  },
  {
    id: "otaru-inari-shrine",
    name: "小樽稻荷神社",
    area: "小樽",
    type: "神社參拜",
    season: ["winter"],
    time: "1h",
    best: "在地神社、安靜氛圍、御朱印",
    desc: "小樽在地歷史很深的稻荷神社，位置比運河與堺町通更安靜，適合在小樽散策中加入一段不那麼觀光化的節奏。",
    highlight: "小樽在地感"
  },
  {
    id: "teine-shrine",
    name: "手稻神社",
    area: "札幌",
    type: "神社參拜",
    season: ["winter"],
    time: "0.17h",
    best: "順路買御守",
    desc: "D3 往小樽途中短停，只去授與所買御守。停車後先留 10 分鐘購買，買完就出發。",
    highlight: "D3 只買御守"
  },
  {
    id: "taisho-glass",
    name: "大正硝子館",
    area: "小樽",
    type: "玻璃工藝",
    season: ["winter"],
    time: "1h",
    best: "玻璃器皿、手作體驗、伴手禮",
    desc: "小樽堺町通一帶代表性的玻璃工藝店群，適合放在小樽運河與童話十字路之間，順著街區一路慢慢逛。",
    highlight: "小樽玻璃"
  },
  {
    id: "letao-otaru-honten",
    name: "LeTAO 小樽本店（必逛）",
    area: "小樽",
    type: "甜點・購物",
    season: ["winter"],
    time: "30–45 分鐘",
    best: "雙層乳酪蛋糕、伴手禮、童話十字路旁",
    desc: "確定要逛的 LeTAO 本店，位在童話十字路、音樂盒堂對面。安排在大正硝子之後、上天狗山之前，先留約 30–45 分鐘選蛋糕與伴手禮；若要坐咖啡廳，另留候位與用餐時間。一般商店及咖啡廳 09:00–18:00，咖啡廳最後點餐 17:30，混雜可能提早截止；12/25 特別營業依官方公告。",
    highlight: "D3 必逛・上山前逛"
  },
  {
    id: "otaru-meruhen-crossing",
    name: "小樽童話十字路",
    area: "小樽",
    type: "街區地標",
    season: ["winter"],
    time: "0.5h",
    best: "蒸汽鐘、常夜燈、甜點店",
    desc: "堺町通南端的經典路口，周邊有音樂盒堂、甜點與玻璃店。適合作為小樽散步的收尾點，再回札幌。",
    highlight: "小樽收尾點"
  },
  {
    id: "otaru-takeda",
    name: "武田鮮魚店・味処たけだ（整蟹／海鮮）",
    area: "小樽",
    type: "海鮮・餐食",
    season: ["winter"],
    time: "1.5–2h",
    best: "整隻螃蟹四人分食、刺身、海鮮丼",
    desc: "三角市場內的海鮮午餐候選，想四人分食整隻螃蟹、再搭刺身或海鮮丼可優先詢問。市場官方列有活帝王蟹、雪蟹與毛蟹；當天能否代客料理、是否需預留、整隻含料理總價與 12/25 營業請先向店家確認。整蟹餐先留 1.5–2 小時，候位另計，不沿用若雞的一小時午餐安排。",
    highlight: "D3 整蟹午餐候選"
  },
  {
    id: "wakadori-naruto-honten",
    name: "若鶏時代 なると 本店（炸半雞）",
    area: "小樽",
    type: "小樽美食",
    season: ["winter"],
    time: "1h",
    best: "若鶏半身揚げ、炸雞、午餐",
    desc: "小樽老字號炸雞名店，招牌是外皮酥脆、份量很有存在感的若鶏半身揚げ。離小樽站不遠，適合排在小樽神社與運河散步之間當午餐。",
    highlight: "D3 炸半雞午餐候選"
  },
  {
    id: "popura-farm-otaru",
    name: "ポプラファーム 小樽店（哈密瓜霜淇淋）",
    area: "小樽",
    type: "甜點",
    season: ["winter"],
    time: "0.5h",
    best: "サンタのヒゲ、哈密瓜、霜淇淋、小樽運河",
    desc: "位在小樽運河前的出拔小路，招牌是半顆哈密瓜搭配霜淇淋的「サンタのヒゲ」。適合和運河、堺町通一起安排；冬季可能縮短營業，出發前再確認。",
    highlight: "哈密瓜霜淇淋"
  },
  {
    id: "muroran-hakucho-bridge-view",
    name: "白鳥大橋（祝津公園展望台）",
    area: "室蘭",
    type: "展望台",
    season: ["winter"],
    time: "0.5h",
    best: "白鳥大橋、港灣、工場夜景",
    desc: "目的地：祝津公園展望台（室蘭市祝津町3丁目）。可眺望白鳥大橋、港灣與工場景觀，設有免費停車場，適合自駕短停約 20–30 分鐘。冬季先確認進場道路與步道積雪、結冰情況。",
    highlight: "室蘭港景"
  },
  {
    id: "happiness-bell",
    name: "幸福之鐘",
    area: "室蘭",
    type: "展望拍照",
    season: ["winter"],
    time: "0.5h",
    best: "拍照、海景、短暫停留",
    desc: "目的地：地球岬展望台（室蘭市母戀南町4丁目），幸福之鐘就在展望區內，可一併欣賞太平洋海景與燈塔。使用地球岬停車場，普通車目前 ¥500；停車後仍需步行上展望區，冬季留意坡道、階梯結冰與海風。",
    highlight: "短停拍照"
  },
  {
    id: "makkari-village",
    name: "真狩村",
    area: "二世谷",
    type: "羊蹄山景點",
    season: ["winter"],
    time: "1h",
    best: "羊蹄山、雪原、鄉村景",
    desc: "Day 7 先導航到「道の駅 真狩フラワーセンター」（真狩村字光8番地3）。有停車場、洗手間和休息空間，天氣好再拍羊蹄山。午餐在真狩村當天決定。",
    highlight: "羊蹄山視角"
  },
  {
    id: "silo-observatory",
    name: "SAIRO 展望台",
    area: "洞爺湖",
    type: "湖景展望",
    season: ["winter"],
    time: "1h",
    best: "洞爺湖全景、有珠山、伴手禮",
    desc: "洞爺湖西側高台的代表展望台，可一次看洞爺湖、山線與火山地形，也適合買點小伴手禮後再進湖畔飯店。",
    highlight: "洞爺湖全景"
  },
  {
    id: "konpira-crater-view",
    name: "金比羅火口展望台",
    area: "洞爺湖",
    type: "火山地形",
    season: ["winter"],
    time: "1h",
    best: "火口地形、洞爺湖景觀、冬季開放待確認",
    desc: "這裡安排的是火口展望台，不是金比羅山麓散策路；兩者的開放資訊不能混用。D7 是冬季，若想走散策路，須至少提前 3 天申請且可能不獲核准；若只去展望台，也要另查當天是否開放、道路除雪與停車狀況。",
    highlight: "火山地景"
  },
  {
    id: "hakodate-gokoku-shrine",
    name: "函館護國神社",
    area: "函館",
    type: "神社參拜",
    season: ["winter"],
    time: "1h",
    best: "函館山山麓、元町、祈求良緣",
    desc: "位於護國神社坂上方，以祈求良緣聞名。",
    highlight: "元町散步"
  },
  {
    id: "ajisai-honten-hakodate",
    name: "函館麺厨房 あじさい 本店（鹽味拉麵）",
    area: "函館",
    type: "鹽拉麵",
    season: ["winter"],
    time: "1h",
    best: "味彩鹽拉麵、五稜郭、函館老店",
    desc: "五稜郭旁的函館鹽拉麵代表店，清澈湯頭帶有昆布與海鮮鮮味。適合排在五稜郭散策前後，熱門用餐時段可能需要候位。",
    highlight: "函館鹽拉麵代表"
  },
  {
    id: "lucky-pierrot-bay-area",
    name: "小丑漢堡 Lucky Pierrot 海灣本店（中華雞腿漢堡）",
    area: "函館",
    type: "漢堡",
    season: ["winter"],
    time: "1h",
    best: "中華雞腿漢堡、函館限定、金森紅磚倉庫",
    desc: "函館限定連鎖的第一號店，就在金森紅磚倉庫旁。招牌中華雞腿漢堡份量足，適合當午餐、晚餐或港區散步後的彈性備選。",
    highlight: "函館限定漢堡"
  },
  {
    id: "lucky-pierrot-tokura",
    name: "小丑漢堡 Lucky Pierrot 戶倉店（中華雞腿漢堡）",
    area: "函館",
    type: "漢堡",
    season: ["winter"],
    time: "1h",
    best: "中華雞腿漢堡、戶倉地區、需另安排交通",
    desc: "保留為戶倉地區餐廳選項。D8 午餐安排在函館站前店；戶倉店不在元町或函館站步行圈，若另外選這間，需安排轉乘或計程車。餐點現做，候餐與年末年始營業請另確認。",
    highlight: "戶倉餐廳備選"
  },
  {
    id: "miyanomori-frances-church",
    name: "宮之森佛朗西斯教會（夜間備案）",
    area: "札幌",
    type: "教會・燈飾",
    season: ["winter"],
    time: "0.5–1h",
    best: "D2 晚間備選、宮の森フランセス教会、庭園燈飾",
    desc: "Day 2 天候備案（Plan B）中的夜間安排，先在 APA 入住休息，確認開放後再前往，之後回薄野吃飯。過往燈飾為 17:00–20:00、免費；2026/12/24 開放、點燈與聖誕活動尚未核實。婚禮或包場可能限制入場，請先電話確認能否一般參觀；若不開放或時間不足，可略過教會直接前往薄野。",
    highlight: "D2 夜間備案"
  },
  {
    id: "lucky-pierrot-goryokaku",
    name: "小丑漢堡 Lucky Pierrot 五稜郭公園前店",
    area: "函館",
    type: "漢堡",
    season: ["winter"],
    time: "1h",
    best: "D8 小丑漢堡、中華雞腿漢堡、五稜郭塔旁",
    desc: "若沒在站前吃小丑漢堡，可改選塔旁的五稜郭公園前店。可參考中華雞腿漢堡與招牌薯條；餐點現做、熱門時段易排隊，預留候餐時間。2026 年末特別營業仍需出發前確認。",
    highlight: "D8 五稜郭用餐"
  },
  {
    id: "hachimanzaka",
    name: "八幡坂",
    area: "函館",
    type: "街景・拍照",
    season: ["winter"],
    time: "0.5h",
    best: "坂頂港景、摩周丸、雪景",
    desc: "筆直的坡道通往函館港，從坂頂可望見摩周丸，是函館經典的港景拍照點。可預留約 20–30 分鐘散步拍照；冬季注意防滑，沿兩側步道行走，拍照不站車道。2026–2027 冬季燈飾日期與時間待確認。",
    highlight: "坂道港景"
  },
  {
    id: "lucky-pierrot-hakodate-station",
    name: "小丑漢堡 Lucky Pierrot 函館站前店",
    area: "函館",
    type: "漢堡",
    season: ["winter"],
    time: "1h",
    best: "函館站步行約 2 分鐘、朝市對面、車站用餐備選",
    desc: "位於函館朝市對面的 Hotel New Ohte 2 樓，函館站步行約 2 分鐘。D8 先到飯店寄行李、加油還車，再在站前店吃午餐，之後搭市電到五稜郭。一般 08:00–22:00，餐點最後點餐 21:30；08:00–10:00 只供應漢堡與咖哩。年末年始特別營業待確認，候餐先留緩衝。",
    highlight: "D8 站前午餐"
  },
  {
    id: "hakodate-shunka-sushi",
    name: "回轉壽司 函館 旬花",
    area: "函館",
    type: "壽司",
    season: ["winter"],
    time: "1–1.5h",
    best: "五稜郭塔對面、近海鮮魚、D8 晚餐",
    desc: "位於五稜郭塔對面的回轉壽司店，主打函館魚市場直送的近海鮮魚。D8 看完五稜郭塔夜景後步行過來吃晚餐，再搭市電回函館站前飯店，不用先往返車站。一般 11:00–21:00、最後點餐 20:30；Tabelog 店家資料列不可預約，先留候位與用餐約 1–1.5 小時。12/30 特別營業及當日魚貨仍需確認，勿與塔內的四季海鮮旬花混淆。",
    highlight: "D8 夜景後壽司"
  },
  {
    id: "hakodate-bugyosho",
    name: "箱館奉行所（五稜郭內）",
    area: "函館",
    type: "歷史建築",
    season: ["winter"],
    time: "0.5–1h",
    best: "D8 周邊備選、幕末歷史、木造建築",
    desc: "位於五稜郭公園內，喜歡歷史或日式建築可順遊。成人入館 ¥500；冬季 09:00–17:00，16:45 停止受理，12/31–1/3 休館，適合留在 D8（12/30）。館內須脫鞋，沒有行李寄放，大型行李可能無法入館；建議先寄放行李。",
    highlight: "D8 歷史備選"
  },
  {
    id: "rokkatei-goryokaku",
    name: "六花亭五稜郭店（甜點・休息）",
    area: "函館",
    type: "甜點",
    season: ["winter"],
    time: "0.5–1h",
    best: "D8 周邊備選、六花亭伴手禮、喫茶室",
    desc: "五稜郭周邊的甜點與伴手禮備選，可作散步後的休息點。商店 09:30–17:30；喫茶室 10:30–16:00、15:30 最後點餐，喫茶室週四休息。D8 是週三，仍需確認今年年末特別營業；想坐下吃甜點，要比商店打烊更早到。",
    highlight: "D8 甜點備選"
  },
  {
    id: "hakodate-station-airport-bus",
    name: "函館帝產巴士｜函館站前 → 機場",
    area: "函館",
    type: "交通",
    season: ["winter"],
    time: "約 20 分鐘＋候車",
    best: "D10 函館站前到機場、函館帝產巴士",
    desc: "從 JR 函館站前 11 號乘車處搭函館帝產巴士到機場。元旦適用的正式班次、抵達時間和計程車備援都列在這張卡。",
    highlight: "D10 交通選項"
  }
];

const sapporoStationShoppingIds = ["daimaru-sapporo", "pokemon-center-sapporo", "stellar-place"];

const flights = [
  {
    direction: "去程 · 台北 → 札幌",
    date: "2026 年 12 月 23 日（週三）",
    airline: "長榮航空",
    number: "BR166",
    departureTime: "06:15",
    departureCode: "TPE",
    departureAirport: "臺灣桃園國際機場",
    arrivalTime: "11:00",
    arrivalCode: "CTS",
    arrivalAirport: "新千歲機場",
    details: ["飛行 3 小時 45 分"]
  },
  {
    direction: "回程 · 函館 → 台北",
    date: "2027 年 1 月 1 日（週五）",
    airline: "星宇航空",
    number: "JX861",
    departureTime: "18:00",
    departureCode: "HKD",
    departureAirport: "函館機場",
    arrivalTime: "21:40",
    arrivalCode: "TPE",
    arrivalAirport: "臺灣桃園國際機場",
    // 星宇冬季排班通知：2026/12/1–2027/2/28 使用 A330neo。
    // https://www.city.hakodate.hokkaido.jp/docs/2020102800153/file_contents/file_20269931641_1.pdf
    details: ["直飛 · 4 小時 40 分", "經濟艙", "Airbus A330neo", "抵達第 1 航廈"]
  }
];

const winterTemplate = {
  "1": [
    "new-chitose-airport",
    "nippon-rentacar-new-chitose",
    "premier-cabin-asahikawa",
    "biei-blue",
    "aeon-mall-asahikawa-ekimae",
    "tokiwa-park",
    "kamikawa-shrine",
    "asahikawa-heiwa-dori"
  ],
  "2": [
    "biei-shrine",
    "hinode-park",
    "kamifurano-mansaku",
    "ningle-terrace",
    "apa-sapporo-susukino-ekinishi"
  ],
  "3": [
    "hokkaido-shrine",
    "teine-shrine",
    "taisho-glass",
    "otaru-chiikawa",
    "letao-otaru-honten",
    "otaru-meruhen-crossing",
    "otaru-gunjo-sui",
    "otaru-tenguyama",
    "otaru-canal",
    "sandria-honten",
    "otaru-inari-shrine"
  ],
  "4": [
    "noboribetsu-valley",
    "noboribetsu-onsen-street",
    "moiwa-yama"
  ],
  "5": [
    "nakajima-park",
    "unagi-nakajima",
    "hokkaido-university",
    "shiroi-koibito-park",
    "tokuju-n-place",
    "maruyama-class"
  ],
  "6": [
    "toriton-kita8",
    "sapporo-beer-museum",
    "ario-sapporo",
    "daimaru-sapporo",
    "stellar-place",
    "sapporo-pole-town",
    "kinotoya-bake-pole-town",
    "3coins-pole-town",
    "ramen-haruka"
  ],
  "7": [
    "makkari-village",
    "silo-observatory",
    "toyako-lake",
    "toya-kohan-tei"
  ],
  "8": [
    "lucky-pierrot-hakodate-station",
    "goryokaku-tower",
    "hakodate-shunka-sushi",
    "lagent-hakodate-ekimae"
  ],
  "9": [
    "goryokaku",
    "hachimanzaka",
    "kanemori-warehouse",
    "hakodate-mt",
    "hakodate-hachimangu"
  ],
  "10": [
    "morning-market",
    "motomachi",
    "hakodate-station-airport-bus",
    "hakodate-airport"
  ]
};const legacyDayTwoBackup = ["sapporo-odori", "shiroi-koibito-park", "sapporo-susukino"];
const previousDayTwoBackup = ["sunagawa-highway-oasis", "apa-sapporo-susukino-ekinishi", "shiroi-koibito-park", "sapporo-susukino"];
const formerDayTwoChurchBackup = ["sunagawa-highway-oasis", "apa-sapporo-susukino-ekinishi", "shiroi-koibito-park", "miyanomori-frances-church", "sapporo-susukino"];
const dayTwoBackup = ["sunagawa-highway-oasis", "apa-sapporo-susukino-ekinishi", "miyanomori-frances-church", "sapporo-susukino"];

const winterProfile = {
  label: "12/23-1/1",
  blurb: "新千歲入境，旭川與富良野 1 天；札幌 6 天（含小樽）；洞爺湖 1 天，函館跨年 2 天",
  route: "D1–D4、D7 自駕，D5、D6 札幌市區以步行與地鐵為主。D8 函館站前還車後改步行搭車。藻岩山夜景排 D4，出發前確認纜車運行情況。",
  style: "冬季限定"
};

const tripDates = ["12/23", "12/24", "12/25", "12/26", "12/27", "12/28", "12/29", "12/30", "12/31", "1/1"];
const dayTwoLunchIds = ["kamifurano-marumasu", "kamifurano-mansaku"];
const dayThreeLunchIds = ["wakadori-naruto-honten", "otaru-takeda", "otaru-new-sanko"];
const dayThreeDinnerIds = ["otaru-iso", "otaru-waraku-sushi"];
const dayFiveDinnerIds = ["tokuju-n-place", "totori-honten", "tokuju-k-place", "tamura-odori-bisse", "gourmands-ito"];
const dayFourOptionalStopIds = ["muroran-hakucho-bridge-view", "happiness-bell"];
const dayTenBusTarget = { departure: "13:30", arrival: "13:50", label: "首選" };
const dayTenBusTime = `${dayTenBusTarget.departure}–${dayTenBusTarget.arrival}`;
const dayTenBusCashNote = "現金搭車請備硬幣或千圓鈔，車上不收 ¥2,000 以上紙鈔。";
const dayTenBusTimetable = {
  rows: [
    { departure: "13:10", arrival: "13:30", label: "提早出發" },
    { departure: "13:20", arrival: "13:40", label: "提早出發" },
    dayTenBusTarget
  ],
  period: "2026/12/1–2027/1/4",
  note: `2027/1/1 適用。函館站前 11 號乘車處，上車先付費，車程約 20 分鐘。${dayTenBusCashNote}雪天另留緩衝。若 ${dayTenBusTarget.departure} 客滿或延誤，下一班 14:20 才發車，建議直接改搭計程車。`,
  infoUrl: "https://www.hakotaxi.co.jp/shuttlebus/"
};

const daySummaries = {
  "1": "11:00 抵達新千歲機場，入境後留約 1 小時逛機場，再接駁取車前往旭川。先規劃約 17:45 入住、18:15 採買雪靴、19:15 到平和通找晚餐；常磐公園與上川神社保留為彈性選項，晚到或疲累就略過。 飯店後新增白金青池點燈為可略過的開車支線；12 月 16:30–21:00 點燈，但原入住規劃約 18:15 才能離開，17:00 通常趕不上，晚去須另排採買與晚餐。",
  "2": "旭川退房後先到美瑛神社，再經日之出公園與上富良野午餐，約 15:00 到精靈露臺，留到天黑看木屋燈景。午餐在まん作現場候位。晚餐可選くまげら、唯我獨尊，或到 Lawson 買輕食後直接經芦別回札幌 APA。餐廳方案原估約 18:30 出發、22:00 入住；選輕食可提早離開，抵達仍依當晚路況。大通與薄野留作彈性備選。",
  "3": "07:00 從 APA 出發，08:00 到北海道神宮，買梅酒與御守。10:00 離開，10:40 到手稻神社買御守，10:50 直奔小樽。約 11:40 小樽午餐。大正硝子館後步行至吉伊卡哇，13:20–14:05 是預留時段，入店以整理券為準。逛完接 LeTAO、童話十字路、群青・翠，17:05 到天狗山。下山後逛運河、吃飯，再回札幌到 Sandria 買 D4 早餐。",
  "4": "07:00 從 APA 出發，09:40 到登別地獄谷，在溫泉街閻魔堂附近自選午餐，再直接開到藻岩山纜車山麓站。等天黑看夜景，下山後回 APA 停車，晚餐後可逛狸小路。",
  "5": "10:00 從 APA 出發，10:20 到中島公園，11:00 離開，11:20 到うなぎ仲じま，11:30 用餐（已訂位）。餐後搭南北線到北12条，在北海道大學校園散步。14:15 離開北大，16:00 看燈、16:40 離開白色戀人公園。搭東西線直達円山公園，17:30 德壽 N-place 已訂 4 人。飯後逛圓山商場與超市。",
  "6": "09:10 從 APA 走去搭東豐線，10:00–10:15 到 Toriton 候位。11:00 開門，入座後吃約 1 小時，搭 12:09 或 12:39 東63 到 Ario 站，先參觀啤酒博物館再逛商場，搭 JR 從苗穗到札幌。大丸與 8F 寶可夢中心一起逛，Stellar Place 有空再逛，接著走地下通道到大通、沿 Pole Town 往薄野。晚餐後步行回 APA。",
  "7": "約07:00從札幌APA退房出發，冬季含休息先抓約3小時、約10:00到真狩村；多出的時間留給休息與羊蹄山短拍，午餐仍等11:30後供餐。午餐後經SAIRO展望台到洞爺湖，15:15左右入住Toya Kohan Tei；不安排火口，下午留給泡湯與休息。車程為冬季估計。",
  "8": "07:00 從洞爺湖出發，約10:45到函館飯店寄行李、加油還車，再吃函館站前小丑漢堡，搭市電去五稜郭。先在塔旁取暖休息；15:30到塔購票、16:00–17:30看日景轉夜景，之後到對面的回轉壽司旬花吃晚餐，約20:05回飯店入住。湖畔亭早餐07:00開始，這版自備；車程與候餐皆為估計。",
  "9": "08:00 從函館站前飯店出發，搭市電去五稜郭公園。09:45 離園，搭 5 系統直達末廣町，接八幡坂與金森倉庫。14:15 往函館山，晚餐後回飯店休息。23:00 搭計程車前往函館八幡宮跨年，請先確認午夜開放與往返車輛。",
  "10": `朝市確認有開才短逛；未開就改函館站內逛街備案，10:00 前退房帶齊行李後去車站。採原元町路線則 10:15 前退房寄行李。兩條路線都以 13:10 前到函館站前 11 號乘車處為目標。元旦首選 ${dayTenBusTime} 帝產巴士，約 14:10 進國際線航廈；JX861 18:00 起飛。`
};
const dayOneTimingDraft = {
  "new-chitose-airport": {
    "time": "11:00–13:15",
    "duration": "入境約 75 分＋逛街約 1 小時",
    "note": "BR166 預計 11:00 抵達；11:00–12:15 入境、領行李，12:15–13:15 逛機場、買吃的。入境延誤就縮短逛街；取車預約時間請配合確認。"
  },
  "nippon-rentacar-new-chitose": {
    "time": "13:15–14:15",
    "duration": "約 1 小時",
    "note": "先在機場櫃台報到，再搭接駁車取車、確認雪胎與操作。接駁單程約 10–15 分鐘，等車與手續另留時間。"
  },
  "premier-cabin-asahikawa": {
    "time": "17:45–18:15",
    "duration": "約 30 分",
    "note": "14:15–17:45 先抓開車至旭川，含約 30 分鐘途中補餐與休息。抵達後停車、入住、放行李；下雪或塞車就順延。",
    "navigationMode": "driving"
  },
  "aeon-mall-asahikawa-ekimae": {
    "time": "18:15–19:15",
    "duration": "約 1 小時",
    "note": "步行到站前 AEON，先買雪靴、防滑鞋與保暖配件；時間含往返站前的步行緩衝。",
    "navigationMode": "walking"
  },
  "tokiwa-park": {
    "time": "彈性 · 約 20–30 分鐘",
    "duration": "約 20–30 分",
    "note": "有精神、天候好再短暫散步，不必排在晚餐前；晚上天黑、路滑或太冷就略過。",
    "optional": true,
    "navigationMode": "walking"
  },
  "kamikawa-shrine": {
    "time": "彈性 · 約 20–30 分鐘",
    "duration": "約 20–30 分",
    "note": "較早到旭川時才考慮。若要買御守，先確認授與所時間；傍晚後抵達就略過，不必為了這站再趕路。",
    "optional": true,
    "navigationMode": "driving"
  },
  "asahikawa-heiwa-dori": {
    "time": "19:15–20:45",
    "duration": "約 1.5 小時",
    "note": "散步找晚餐，餐廳當天再決定；先確認最後點餐，排隊太久就換附近店。約 20:45 後回飯店泡湯、休息，戶外散步隨體力決定。",
    "navigationMode": "walking"
  },
  "biei-blue": {
    "time": "彈性支線 · 約 19:45–20:15",
    "duration": "停留約 30 分＋往返開車約 3 小時",
    "note": "可去可不去，安排在旭川入住後。官方 2026/12 點燈 16:30–21:00；原規劃 18:15 才能離開飯店，雪天單程先抓 1.5 小時，約 19:45 抵達、20:15 折返、21:45 回飯店。通常趕不上 17:00；這條支線與原本採買／晚餐時段衝突，不可直接相加，需提早補餐或略過採買。能見度差、結冰或疲累就不去。",
    "optional": true,
    "navigationMode": "driving"
  }
};const dayOneTimedStopIds = Object.keys(dayOneTimingDraft).filter((id) => !dayOneTimingDraft[id].optional);

const dayNineTimingDraft = {
  goryokaku: {
    time: "08:50–09:45", duration: "約 55 分",
    note: "08:00 從飯店走到函館駅前，搭 2 或 5 系統往湯の川，五稜郭公園前下車後步行 15–20 分鐘。12/31 箱館奉行所休館，公園散步拍照，09:45 離園。"
  },
  hachimanzaka: {
    time: "10:55–11:25", duration: "約 30 分",
    note: "09:45 走回五稜郭公園前，只搭 5 系統往函館どつく前，在末広町下車，步行上坡至八幡坂。雪天含步行與候車留 70 分鐘。"
  },
  "kanemori-warehouse": {
    time: "11:40–12:30", duration: "約 50 分",
    note: "11:25 沿步道下坡，步行約 15 分鐘到金森。12:30–13:30 在海灣午餐，13:30–14:15 採買、取暖。若延誤先縮短購物，14:15 出發往纜車站。"
  },
  "hakodate-mt": {
    time: "15:30–17:00", duration: "約 1.5 小時",
    note: "14:15 離開海灣，目標 14:45 到山麓站，預留約 45 分鐘購票、排隊與上山。15:30–17:00 看日景轉夜景，冷時到室內取暖；17:00 開始排隊下山，連回站前交通留至 18:15。12/31 末班上山 17:30、下山 19:00，遇風雪仍以當日營運為準。"
  },
  "hakodate-hachimangu": {
    time: "23:20–翌日00:45", duration: "含排隊約 85 分鐘",
    note: "23:00 從飯店搭計程車到函館八幡宮（谷地頭町2-5），午夜初詣。先約好四人接送與回程上車點，預計 00:45 回程、01:30 前回飯店。若人潮多，提早聯絡司機調整。開放、車輛或天候不合適就在飯店跨年。"
  }
};
const dayNineTimedStopIds = Object.keys(dayNineTimingDraft);
const dayNineSchedule = [
  ["08:00–08:50", "飯店 → 五稜郭公園", dayNineTimingDraft.goryokaku.note],
  ["08:50–09:45", "五稜郭公園", "從正面廣場到橋畔看雪景，保留回程步行時間。"],
  ["09:45–10:55", "五稜郭公園 → 八幡坂", dayNineTimingDraft.hachimanzaka.note],
  ["10:55–11:25", "八幡坂拍照", "沿步道走，天候差時縮短停留。"],
  ["11:25–11:40", "步行到金森紅磚倉庫", "順坡往海灣走。"],
  ["11:40–12:30", "金森紅磚倉庫", "先看最想逛的店，晚到就縮短採買。"],
  ["12:30–13:30", "海灣周邊午餐", "餐廳未指定；先選 12/31 有營業的店，排隊過久就換店。"],
  ["13:30–14:15", "海灣採買／咖啡休息", "安排室內暖身與彈性緩衝；14:15 準時離開，留住下午上山時間。"],
  ["14:15–15:30", "前往山麓站、購票候車與上山", "14:45 抵達山麓站為目標，積雪時可改搭計程車；上山候車先留 45 分鐘。"],
  ["15:30–17:00", "函館山日景 → 夜景", "16:30–17:00 作為冬季夜景觀賞目標，並非精確日落預報；室內外交替取暖。"],
  ["17:00–18:15", "排隊下山 → 函館站前", "搭纜車回山麓站，步行下坡到十字街電停，搭 2 或 5 系統往湯の川，在函館駅前下車、步行回飯店。12/31 官方末班下山 19:00。先留約 45 分鐘下山、再留 30 分鐘回站前；坡道結冰或市電候車較久時，可從山麓站搭計程車。"],
  ["18:15–19:30", "站前晚餐", "先確認餐廳 12/31 營業與最後點餐時間，避免跨年晚間臨時找不到店。"],
  ["19:30–22:30", "回飯店休息", "補暖、充電、整理防滑鞋與保暖衣物，保留晚上的體力。"],
  ["22:30–23:00", "確認往返接送", "白天先向函館八幡宮確認午夜參拜，請飯店協助預約四人來回計程車。出門前再次核對天候與接車點。"],
  ["23:00–23:20", "計程車：飯店 → 函館八幡宮", "目的地：函館八幡宮（函館市谷地頭町2-5）。若有交通管制，依司機指示下車步行。"],
  ["23:20–翌日00:45", "函館八幡宮排隊、午夜初詣", "午夜開放和往返車輛都確認、天候也適合才去；任一項未確定就留在飯店跨年。"],
  ["翌日00:45–01:30", "計程車返回 La’gent Stay 函館站前", "在事前約好的地點上車；跨年深夜不依賴市電或臨時叫車。"]
];

const dayTenTimingDraft = {
  "morning-market": {
    time: "09:15–09:45（有營業才去）", duration: "最多約 30 分",
    note: "朝市確認有開才短逛。未開時改走函館站內備案，取代本段與元町：先吃早餐、10:00 前退房帶齊行李，10:00–11:00 站內採買、11:00–12:00 用餐休息，補買整理後直接候車。站內店家 2027 元旦營業待確認，沒有開就休息、吃備餐，不跑遠處找店。"
  },
  motomachi: {
    time: "10:45–11:45", duration: "約 1 小時",
    note: "10:15 前從飯店退房並寄放行李，步行至函館駅前電停，搭往谷地頭或函館どつく前方向的市電到十字街，再步行上坡逛元町；含候車與積雪步行留約 30 分鐘。11:45 準時折返。"
  },
  "hakodate-station-airport-bus": {
    time: dayTenBusTime, duration: "車程約 20 分＋候車",
    note: `帶齊行李，13:10 前到函館站前 11 號乘車處候車。元旦首選 ${dayTenBusTime} 函館帝產巴士，早到也可搭較早班。首選班次客滿或延誤就直接改搭計程車。`
  },
  "hakodate-airport": {
    time: "14:10 進國際線航廈目標", duration: "18:00 起飛",
    note: "帝產巴士約 13:50 到函館空港國內線側，下車後依現場標示前往國際線航廈 1F 星宇櫃檯，移動另留約 20 分鐘。JX861 18:00 起飛；星宇函館櫃檯通常 15:30 開始、17:00 截止。目標開櫃即報到、17:00 前完成安檢與出境並到登機門。"
  }
};
const dayTenRequiredStopIds = ["motomachi", "hakodate-station-airport-bus", "hakodate-airport"];
const dayTenSchedule = [
  ["09:15–09:45", "朝市有開才短逛／啟用站內備案", "朝市未開時，改採函館站內逛街備案，取代朝市及元町：08:30–09:15 早餐、10:00 前退房並帶齊行李、10:00–11:00 站內採買、11:00–12:00 用餐休息，補買整理後直接候車。下列元町往返僅適用原路線，不與站內備案疊加。"],
  ["09:45–10:15", "回飯店退房、寄行李", "La'gent Stay 一般 11:00 前退房，官方可寄放當日領回的行李；護照與貴重物品隨身帶。"],
  ["10:15–10:45", "函館駅前 → 十字街 → 元町", "飯店步行到函館駅前電停；搭市電 2 系統往谷地頭或 5 系統往函館どつく前，十字街下車後步行上坡。此段含候車與雪地步行。"],
  ["10:45–11:45", "元町散步", "只挑想看的街區，11:45 開始下坡；若天候差或團員疲累，就在站前休息。"],
  ["11:45–12:15", "十字街 → 函館駅前 → 飯店", "步行回十字街電停，搭往湯の川方向的市電，在函館駅前下車，回 La'gent Stay 取行李。"],
  ["12:15–13:10", "簡單午餐、前往乘車處", "站前找有營業的店快速用餐，或帶食物去機場；最晚 13:10 到函館站前巴士總站 11 號乘車處，先確認實際班次與付款方式。"],
  [dayTenBusTime, "函館帝產巴士 → 函館空港", dayTenTimingDraft["hakodate-station-airport-bus"].note],
  ["13:50–14:10", "國內線側下車 → 國際線 1F", "依機場標示移往國際線航廈的星宇報到櫃檯；帶大件行李或下雪時另留緩衝。"],
  ["15:30–17:00", "星宇報到、托運、出境", "函館櫃檯官方規則為起飛前 2.5 小時開櫃、起飛前 1 小時截止。目標 15:30 開櫃即辦，17:00 前到登機門。"],
  ["18:00", "JX861 函館 → 台北", "以機票及航空公司當日公告確認起飛時間和登機門。"],
  ["交通備援", "巴士不符或延誤 → 計程車", "若 13:30 左右沒有可搭巴士或排隊上不了車，立即從函館站前搭計程車；最晚 14:00 離開市區，目標 15:00 前到國際線航廈。風雪更早出發。"]
];

// 未個別標示日期的票券於 2026/10/6（Asia/Taipei）查核；金額為成人一般票價、日圓。
const spotLogistics = {
  "cocono-susukino": {
    hours: "B2–2F一般10:00–21:00；3F 11:00–23:00；4F 11:00–24:00，部分店家不同。年末年始依官方公告",
    access: "札幌市中央区南4条西4丁目1-1；南北線すすきのN08站5號出口直結，市電すすきの站步行約1分鐘。從APA或狸小路可步行串接，不需為此取車；餐廳與戶外廣場開放依現場",
    infoUrl: "https://cocono-susukino.jp/",
    foodUrl: "https://cocono-susukino.jp/information/detail/87",
    foodUrlLabel: "官方年末年始營業公告",
    checkedAt: "2026/11/19"
  },
  "otaru-new-sanko": {
    hours: "一般11:30–21:00（L.O.20:30），官網列元旦休；12/25特別營業另確認",
    access: "小樽市稲穂1-3-6 サンモール1番街；電話0134-33-3500。JR小樽站步行約5分鐘，專用停車場8格，滿位另找合法停車場。可由官網預約，本行程先保留當天選擇、未訂位",
    infoUrl: "https://www.hokkaido-sapporolion.jp/shop/newsanko/otaru.html",
    foodUrl: "https://booking.ebica.jp/webrsv/search/e014017301/30843?isfixshop=true",
    foodUrlLabel: "官方訂位／空位查詢",
    checkedAt: "2026/11/17"
  },
  "otaru-iso": {
    hours: "一般晚餐至22:00（最後點餐21:00）；12/25特別營業與空位另確認",
    access: "小樽市色内2丁目2-14；電話0134-31-1888。從中央橋步行前往。",
    infoUrl: "https://otaru.gr.jp/project/town-western-food-2",
    foodUrl: "https://tabelog.com/hokkaido/A0106/A010601/1057501/",
    foodUrlLabel: "食べログ菜單與訂位",
    checkedAt: "2026/11/24"
  },
  "otaru-waraku-sushi": {
    hours: "一般晚餐17:00–22:00（最後點餐21:30）；12/25特別營業另確認",
    access: "小樽市堺町3-1；電話0134-24-0011。接受現場候位，只收現金；有停車場。",
    infoUrl: "https://www.waraku1.jp/shop/05/",
    checkedAt: "2026/11/24"
  },
  "otaru-chiikawa": {
    hours: "周邊店 09:30–17:30；雞蛋糕店 10:00–17:00，可能提前停止受理",
    access: "北海道小樽市堺町6-1。兩間同址，堺町通內從大正硝子館步行串接 LeTAO；南小樽站步行約 8 分鐘",
    tickets: "12/25 兩間都需各自的數位整理券，每店每人一張",
    ticketNotes: "12/24 日本 20:00（台灣 19:00）在官方 LINE 先到先得。周邊店每人每日限入店一次，取得入店券也要看當日庫存。",
    ticketUrl: "https://www.chiikawamogumogu.jp/2026/12/04/post-2868/",
    infoUrl: "https://www.chiikawamogumogu.jp/stores/otaru/",
    foodUrl: "https://www.chiikawamogumogu.jp/2026/11/17/post-2782/",
    foodUrlLabel: "雞蛋糕店整理券公告",
    checkedAt: "2026/12/13"
  },
  "otaru-gunjo-sui": {
    hours: "11:00–18:00（L.O.17:00）；週三、四休；12/25 特別營業及四人座位需確認",
    access: "小樽市住ノ江2丁目2-4；電話0134-64-7812。建物後方有少量停車位，冬季走停車場側入口。D3 下午場採現場候位，四人先確認 12/25 營業。",
    infoUrl: "https://otaru-gunjo.com/",
    foodUrl: "https://booking.ebica.jp/webrsv/search/e020101901/34954",
    checkedAt: "2026/11/24"
  },
  "lawson-furano-kitanomine": {
    hours: "餐飲平台目前列 24 小時；12/24 臨時營業及餐點庫存以門市為準",
    access: "富良野市北の峰町1-26；電話 0167-23-4290；有停車場。精靈露臺離開後開車前往，採買後直接回札幌；不是園區內店家",
    infoUrl: "https://tabelog.com/hokkaido/A0104/A010403/1086354/",
    checkedAt: "2026/11/11"
  },
  "furano-kumagera": {
    hours: "11:30–21:30（L.O. 21:00）；週三休；12/24 特別營業與年末預約限制先向店家確認",
    access: "富良野市日の出町3-22；電話 0167-39-2345；有停車場，取車後再開回札幌",
    infoUrl: "https://www.furano.ne.jp/kumagera/",
    checkedAt: "2026/11/02"
  },
  "furano-yuiga-doxon": {
    hours: "公布營業至 21:00（L.O. 20:30）；週一休（國定假日改休翌日）；12/24 晚間營業行前確認",
    access: "富良野市日の出町11-8；電話 0167-23-4784；有停車場，以現場候位為主，請備現金",
    infoUrl: "https://furanobussan.com/archives/122",
    checkedAt: "2026/11/02"
  },
  "kamifurano-marumasu": {
    hours: "午餐 11:00–14:30；晚餐 17:00–21:45；週日休，12/24 臨休行前確認",
    access: "上富良野町緑町2丁目1-17；電話 0167-45-3521；停車約 20 格、不收信用卡",
    infoUrl: "https://www.kamifurano.jp/archives/facility_item/3312/",
    checkedAt: "2026/11/02"
  },
  "kamifurano-mansaku": {
    hours: "11:00–16:00（最後點餐 15:30），售完提早結束；店家 12 月行事曆未列 12/24 為休息日，當天臨休看最新公告",
    access: "上富良野町西町2丁目1；電話 0167-45-6523；不接受訂位、只收現金；停車約 8 格，滿位依店家指示停見晴台公園停車場",
    infoUrl: "https://r.goope.jp/mansaku0520/calendar",
    checkedAt: "2026/12/6"
  },
  "biei-blue": {
  "tickets": "入場免費；普通車停車費 1,000 日圓",
  "hours": "2026/10/22–2027/4/21 點燈；12 月 16:30–21:00，17:00 已亮燈",
  "access": "導航白金青池停車場，停車後走已開放步道。旭川飯店往返冬季先抓 3 小時，另加停留；不是從機場直達青池的時程。",
  "infoUrl": "https://www.biei-hokkaido.jp/ja/27188",
  "checkedAt": "2026/11/2"
},
  "otaru-tenguyama": {
  "tickets": "冬季纜車成人來回 2,000 日圓",
  "hours": "2026/11/28–2027/3/28：上山 09:00–19:48、下山至 20:00；風雪可停駛，12/25 出發前確認",
  "access": "自駕導航天狗山ロープウエイ山麓駅（小樽市最上2丁目16-15），山麓免費停車約 100 台；童話十字路取車後冬季含移動停車先抓 45 分，不開車上山頂。搭車備案：JR 小樽站前 4 號乘車處搭 9 系統天狗山線，到天狗山ロープウエイ下車，車程約 20 分、候車另計。",
  "ticketUrl": "https://tenguyama.ckk.chuo-bus.co.jp/hours-and-fees/",
  "infoUrl": "https://tenguyama.ckk.chuo-bus.co.jp/access/",
  "checkedAt": "2026/11/2"
},
  hachimanzaka: {
    hours: "戶外坂道，白天可拍港景；2026–2027 冬季燈飾檔期與時間待確認",
    access: "市電末廣町下車，官方列步行約 1 分鐘到八幡坂；拍攝坂頂港景仍需沿步道上坡。從函館站搭往函館どつく前方向的市電，雪地請預留步行緩衝",
    infoUrl: "https://www.hakobura.jp/spots/478",
    checkedAt: "2026/10/11"
  },
  "miyanomori-frances-church": {
    hours: "2026/12/24 夜間點燈與一般參觀待確認；前一季 17:00–20:00 僅供參考，婚禮／包場可能不開放",
    access: "札幌市中央区宮の森3条10丁目3-25。D2 札幌備案先到 APA 入住，再視開放情況去教會，之後到薄野用餐；電話 011-633-1111。",
    infoUrl: "https://www.j-mfc.com/",
    checkedAt: "2026/10/11"
  },
  "lucky-pierrot-goryokaku": {
    hours: "官方一般營業 09:30–22:00，餐點 L.O. 21:30；2026 年末特別營業待確認",
    access: "函館市五稜郭町30-14，五稜郭塔步行約 1 分鐘；從市電五稜郭公園前站下車後仍需步行至塔旁",
    infoUrl: "https://luckypierrot.jp/shop/goryokaku/",
    checkedAt: "2026/10/11"
  },
  "lucky-pierrot-hakodate-station": {
    hours: "官方一般 08:00–22:00（餐點 L.O. 21:30）；08:00–10:00 僅漢堡與咖哩。2027/1/1 營業待確認，2026/1/1 曾為 11:00 開店",
    access: "函館市若松町8-8，Hotel New Ohte 2 樓，1 樓有專用入口；函館站步行約 2 分鐘、朝市對面",
    infoUrl: "https://luckypierrot.jp/shop/hakodatest/",
    checkedAt: "2026/10/11"
  },
  "hakodate-shunka-sushi": {
    hours: "一般11:00–21:00，L.O.20:30；12/30年末特別營業待確認",
    access: "函館市五稜郭町29-18，五稜郭塔對面，步行先留約5分鐘。看完夜景直接步行用餐，餐後走回五稜郭公園前電停。Tabelog列不可預約，電話0138-83-2301。",
    infoUrl: "https://kaitensushi.shunka.jp/",
    checkedAt: "2026/11/11"
  },
  "hakodate-bugyosho": {
    tickets: "成人入館 ¥500",
    ticketNotes: "現場購票。冬季 16:45 停止受理；12/31–1/3 休館。須脫鞋，沒有行李寄放，請先寄放大型行李。",
    ticketUrl: "https://hakodate-bugyosho.jp/information/",
    checkedAt: "2026/10/11",
    hours: "11–3 月 09:00–17:00（16:45 停止受理）；12/31–1/3 休館，其他臨時休館請查官網",
    access: "函館市五稜郭町44-3，位於五稜郭公園內，從五稜郭塔步行進入公園"
  },
  "rokkatei-goryokaku": {
    hours: "商店 09:30–17:30；喫茶室 10:30–16:00（L.O. 15:30）、喫茶室週四休；年末特別營業待確認",
    access: "函館市五稜郭町27-6，五稜郭周邊可步行串遊；喫茶室不接受預約",
    infoUrl: "https://www.rokkatei.co.jp/shop/hakodate/",
    checkedAt: "2026/10/11"
  },
  "hakodate-station-airport-bus": {
    hours: `2027/1/1 適用正式班表；首選 ${dayTenBusTime}，較早班次請看時刻表`,
    access: "JR 函館站前搭函館帝產機場巴士。函館空港官網列成人 ¥700、車程約 20 分鐘；乘車處、票價與支付方式以出發前最新公告為準。電話 0138-55-1111",
    infoUrl: "https://www.hokkaido-airports.com/ja/hakodate/access/bus/",
    checkedAt: "2026/10/11"
  },
  "new-chitose-airport": {
    hours: "機場主體約 06:00-23:00（航班時段可能更早/更晚）",
    access: "取車後走道央道往旭川；D1 規劃為冬季行車、服務區午餐與休息合計留約 3.5 小時，風雪時可能更久"
  },
  "nippon-rentacar-new-chitose": {
    hours: "官方公告 2026/11/1–12/30 為 07:00–21:00；2026/12/31–2027/1/1 為 07:00–20:00",
    access: "抵達後到國內線 1F 到着口3附近租車櫃台報到，再搭接駁車到營業所，單程約 10–15 分鐘；這段搭接駁，不需自行走到營業所",
    infoUrl: "https://store.nipponrentacar.co.jp/b/nrs/info/810034/",
    checkedAt: "2026/10/12"
  },
  "premier-cabin-asahikawa": {
    hours: "一般入住 15:00 起、退房 11:00 前；會員或訂房方案可能有不同時間",
    infoUrl: "https://cabin.kenhotels.com/asahikawa/faq/",
    checkedAt: "2026/10/11",
    access: "JR 旭川站步行約 3 分鐘；旭川站前巴士總站步行約 5 分鐘"
  },
  "apa-sapporo-susukino-ekinishi": {
    hours: "一般入住 15:00 起、退房 10:00 前",
    infoUrl: "https://www.apahotel.com/hotel/hokkaido-tohoku/hokkaido/sapporosusukino-ekinishi/",
    checkedAt: "2026/10/11",
    access: "從富良野、美瑛方向抵達札幌後，先到飯店辦理入住並放行李，再前往大通公園"
  },
  "toya-kohan-tei": {
    hours: "一般入住 15:00 起、退房 10:00 前；部分訂房方案時間可能不同，到達超過 18:00 請通知飯店",
    infoUrl: "https://www.toya-kohantei.com/faq/",
    checkedAt: "2026/10/11",
    access: "Day 7 洞爺湖周邊景點結束後前往飯店，冬季行車請預留緩衝"
  },
  "lagent-hakodate-ekimae": {
    hours: "一般入住 15:00 起、退房 11:00 前；訂房方案可能另有規定",
    infoUrl: "https://lagent.jp/hakodate-ekimae/faq/",
    checkedAt: "2026/10/11",
    access: "Day 8 五稜郭行程結束後返回函館站前，辦理入住並放行李"
  },
  "tokiwa-park": {
    hours: "公園全天可散步；管理事務所常見 08:30-17:15",
    access: "JR 旭川站開車約 5 分鐘，也可由市區步行或搭巴士前往"
  },
  "kamikawa-shrine": {
    hours: "境內可參拜；授與所與御朱印依現場公告",
    access: "位於神樂岡公園內，自駕或計程車較順，冬季注意園內步道積雪"
  },
  "asahikawa-heiwa-dori": {
    hours: "街區全天可走；各店家營業時間不同，晚餐店建議現場確認",
    access: "JR 旭川站步行約 5 分鐘，從飯店步行逛街找餐廳很方便"
  },
  "aeon-mall-asahikawa-ekimae": {
    hours: "AEON MALL 專門店常見 10:00-21:00；ABC-MART SPORTS 也是 10:00-21:00，年末年始可能調整",
    access: "地址：旭川市宮下通7丁目2番5号。JR 旭川站直結，從 Premier Hotel-CABIN 旭川步行約 3-5 分鐘；2F ABC-MART SPORTS 可先找雪靴、防滑鞋與保暖鞋款"
  },
  "feeeal-asahikawa": {
    hours: "各店舖營業時間不同，出發前請以商場公告為準",
    access: "地址：旭川市1条通8丁目108番地。JR 旭川站步行約 5 分鐘，平和通買物公園旁"
  },
  "ginneko-asahikawa": {
    hours: "店家公告 13:00-22:00，週一休；座位不接受預約，12/23 營業請再確認",
    access: "地址：旭川市5条通7丁目右6，5・7 小路ふらりーと。位於平和通買物公園周邊，飯店入住後可步行前往"
  },
  "jiyuken-asahikawa": {
    hours: "商店街公告 11:30-14:00、17:00-21:00，週日休；12/23 營業請再確認",
    access: "地址：旭川市5条通8丁目，平和通買物公園沿線；飯店入住後可步行前往"
  },
  "kinkarou-ichijo-asahikawa": {
    hours: "午餐 11:30–14:30（L.O. 14:00）；晚餐平日 17:00、週末及假日 16:00 起，22:00 結束（L.O. 21:30）；不定休，12/23 營業請再確認",
    access: "地址：旭川市1条通4丁目2043-2。旭川站周邊可步行前往；電話 0166-22-8929，訂位可先詢問，固定開放預約日未確認",
    infoUrl: "https://www.kinkarou.jp/",
    foodUrl: "https://www.threads.com/@pk2168/post/DeROsBVkiY7",
    foodUrlLabel: "Threads 旅客用餐心得",
    checkedAt: "2026/10/29"
  },
  "seicomart-hot-chef": {
    hours: "各門市營業時間不同，並非每店都 24 小時或設有 HOT CHEF；熟食製作與供應時段依店家現場為準",
    access: "此為沿途補餐選項，尚未指定門市。地圖先搜尋 Seicomart，選定附近門市後再確認 HOT CHEF、營業時間及停車；不需座位訂位",
    infoUrl: "https://www.seicomart.co.jp/instore/lineup.html",
    foodUrl: "https://store.seicomart.co.jp/",
    foodUrlLabel: "官方門市搜尋（確認 HOT CHEF）",
    checkedAt: "2026/10/29"
  },
  "sunagawa-highway-oasis": {
    hours: "冬季（10/1-4/30）09:00-17:00；餐廳 10:30-17:00（L.O. 16:30），元旦休館",
    access: "地址：砂川市北光336番地7。從旭川往札幌可由道央道砂川 SA 上行線進入專用道路，停車與入館免費"
  },
  "biei-shrine": {
    hours: "境內通年可參拜；授與所依現場公告",
    access: "美瑛站步行約 30 分鐘；自駕停車較順，請勿進入鄰近私有地"
  },
  "hinode-park": {
    hours: "山頂薰衣草園冬季封閉。公園周邊以當天公告與現場開放範圍為準",
    access: "看現場指示使用開放的停車區，勿跟導航上封閉的展望車道。無處安全停車時直接前往まん作",
    infoUrl: "https://www.kamifurano.jp/wp-content/uploads/2025/04/kamifurano-pamphlet.pdf#page=9",
    checkedAt: "2026/12/6"
  },
  "ningle-terrace": {
    tickets: "入場免費，不需買票",
    ticketNotes: "木屋商品、飲食與體驗另計；各店可能不定休。",
    ticketUrl: "https://www.princehotels.co.jp/shinfurano/facility/ningle_terrace/",
    hours: "冬季常見約 12:00-20:45",
    access: "從旭川/富良野自駕最方便，夜間注意結冰路段"
  },
  "hokkaido-shrine": {
    hours: "冬季神門一般 07:00–16:00，授與品一般 09:00 至閉門；特別時段依官方公告",
    access: "D3 主線以自駕前往。若自行搭車：薄野（すすきの）搭南北線往麻生，到大通轉東西線往宮の沢，在円山公園下車後步行約 15 分鐘；不是 JR 路線",
    infoUrl: "https://www.hokkaidojingu.or.jp/charm_d3.html",
    checkedAt: "2026/11/19"
  },
  "sapporo-odori": {
    tickets: "公園散步、燈節與聖誕市集入場免費",
    ticketNotes: "市集飲食與購物另計。2026 大通燈節與聖誕市集都到 12/25，保留在 D2 12/24。",
    ticketUrl: "https://www.sapporo.travel/white-illumination/",
    hours: "公園全天可進入；活動檔期時間依主辦單位",
    access: "APA 出發可步行至大通公園。若搭地下鐵：薄野（すすきの）搭南北線往麻生，下一站大通下車；回程搭往真駒內（真駒内）方向到薄野"
  },
  "pokemon-center-sapporo": {
    hours: "一般 10:00–20:00；年末特別營業與臨時調整依官方公告",
    access: "地址：札幌市中央区北5条西4丁目7 大丸札幌店 8F。JR 札幌站／地下鐵さっぽろ站直結；從薄野可搭南北線往麻生，在さっぽろ下車，再依大丸指標前往 8F",
    infoUrl: "https://shop.pokemon.co.jp/ja/shop/pokemoncenter-sapporo/",
    checkedAt: "2026/11/04"
  },
  "apa-sogo": {
    hours: "一般 10:00–21:00；退稅受理 10:00–20:30，年末特別營業另確認",
    access: "地址：札幌市中央区南2条西3丁目20 moyuk SAPPORO 3F。大通站步行約 3 分鐘、薄野站約 5 分鐘、市電狸小路站約 1 分鐘；可與 Pole Town、狸小路一起逛",
    infoUrl: "https://www.loft.co.jp/shop_list/detail.php?shop_id=277OSCOLABO",
    checkedAt: "2026/11/04"
  },
  "daimaru-sapporo": {
    hours: "百貨 B1F–7F 與 8F 寶可夢中心一般 10:00–20:00；8F 餐廳街 11:00–22:00，特別營業依公告",
    access: "札幌市中央区北5条西4丁目7，JR 札幌站直結，沿大丸入口指標進館，再搭電梯或手扶梯上 8F 寶可夢中心",
    infoUrl: "https://www.daimaru.co.jp/sapporo/hours.html",
    checkedAt: "2026/11/9"
  },
  "mitsukoshi-sapporo": {
    hours: "一般 10:00–19:00，本館 B2–1F 與北館至 19:30，本館 10F 至 20:00，年末依公告",
    access: "地鐵大通站附近，和丸井今井札幌本店步行可串遊",
    infoUrl: "https://www.mitsukoshi.mistore.jp/sapporo.html",
    checkedAt: "2026/11/19"
  },
  "marui-imai-sapporo": {
    hours: "一般 10:30–19:30，大通館 B1–B2 至 20:00，年末依公告",
    access: "札幌市中央區南一条西2丁目，地鐵大通站步行可達",
    infoUrl: "https://www.maruiimai.mistore.jp/sapporo.html",
    checkedAt: "2026/11/19"
  },
  "tokyu-sapporo": {
    hours: "商場一般 10:00–20:00，10F 餐廳街 11:00–22:00，部分店家及年末依公告",
    access: "札幌站南口附近，JR/地鐵札幌站步行可達",
    infoUrl: "https://www.tokyu-dept.co.jp/sapporo/news/detail.html?id=1866",
    checkedAt: "2026/11/19"
  },
  "stellar-place": {
    hours: "購物一般 10:00–20:00；餐廳一般 11:00–23:00，部分店家不同，特別營業另確認",
    access: "JR 札幌站直結，下雪天移動最省力",
    infoUrl: "https://www.stellarplace.net/",
    checkedAt: "2026/11/9"
  },
  "donki-tanukikoji": {
    hours: "一般 24 小時營業、無固定店休；醫藥品僅在合資格人員在勤時販售，年末及退稅服務時間另確認",
    access: "地址：札幌市中央区南3条西4丁目12-1。導航請選 MEGAドン・キホーテ札幌狸小路本店，從大通、Pole Town、薄野可步行串接；不需特地開車",
    infoUrl: "https://www.donki.com/store/shop_detail.php?shop_id=555",
    checkedAt: "2026/11/04"
  },
  "tanukikoji-shopping-street": {
    hours: "商店街可散步，各店開關門與年末年始休業不同；採買請依想逛店家的營業時間，不視為全街 24 小時營業",
    access: "札幌市中央区南2・3条西1–7丁目；官方一般步行：大通站約 5 分、薄野站約 3 分、市電狸小路站約 1 分。晚餐後從 APA／用餐處步行前往，先逛 3–5 丁目；若改 D6，可從 Pole Town 指標到地面；雪地與過街另留緩衝",
    infoUrl: "https://tanukikoji.or.jp/access/",
    checkedAt: "2026/11/9"
  },
  "sandria-honten": {
    hours: "本店一般 24 小時；官方觀光頁列 12/31–1/2 休息，2026–2027 年末特別營業待確認",
    access: "地址：札幌市中央区南8条西9丁目758-14。APA 薄野站西出發可步行，雪天依現場路況預留時間；外帶專門店，不是屯田店。官網公告已停止預約、預留及配送，現場購買",
    infoUrl: "https://www.s-sandwich.com/",
    foodUrl: "https://www.sapporo.travel/gourmet/shop/sandria/",
    foodUrlLabel: "札幌官方觀光：地址與年末店休",
    checkedAt: "2026/11/04"
  },
  "rokkatei-ario-sapporo": {
    hours: "Ario 店舖頁列 10:00–21:00；年末特別營業另確認",
    access: "Ario 札幌 1F：札幌市東区北7条東9丁目2-20。與 D6 Ario 行程同一商場，館內步行即可，不用另外搭車",
    infoUrl: "https://sapporo.ario.jp/shop/1100000112/",
    checkedAt: "2026/11/04"
  },
  "shiroi-koibito-park": {
    tickets: "庭院與購物免費；付費參觀成人 ¥1,200",
    ticketNotes: "付費區可現場購票或官網預購；做餅乾等體驗另付費並依課程預約。12/31 付費區購票／換票到 15:30；2027/1/1、1/2 全館休館。",
    ticketUrl: "https://www.shiroikoibitopark.jp/facility/counter.html",
    hours: "2026/12/1–2027/3/31 園區 10:00-19:00、點燈 16:00-19:00，付費區最後受付 16:30；12/31、1/3 縮時至 17:00，1/1、1/2 休館",
    access: "從札幌站搭南北線到大通，轉東西線至終點宮の沢，由 5 號出口步行約 7 分鐘，雪天留 10–15 分鐘。回程搭往新さっぽろ，去德壽 N-place 在円山公園站下車。",
  },
  "sapporo-beer-museum": {
    tickets: "成人自行參觀 ¥1,000；試飲導覽 ¥2,000",
    ticketNotes: "自行參觀免預約、不含試飲；試飲導覽需預約、全程日語，週一停辦（遇假日改週二）。D6 12/28 週一以自行參觀為主；開車者不能酒精試飲，年末營業另查當年度公告。",
    ticketUrl: "https://www.sapporobeer.jp/brewery/s_museum/kengaku/",
    hours: "自行參觀 11:00-18:00（最終入館 17:30）；週一停辦導覽，不是固定全館休館；12/31 休館，其他年末安排以公告為準",
    access: "地址：札幌市東区北7条東9丁目1-1。Toriton 餐後可搭東63 往東営業所至アリオ札幌下車再步行，或全程步行 20–25 分鐘。搭東豐線前往時可從東区役所前 H05 的 4 號出口步行",
    infoUrl: "https://www.sapporobeer.jp/brewery/s_museum/access/",
    checkedAt: "2026/11/6"
  },
  "ario-sapporo": {
    hours: "專門店/2F 美食街常見 10:00-21:00；1F 餐廳街常見 11:00-21:00",
    access: "地址：札幌市東区北7条東9丁目2-20。JR 苗穗站北口步行約 3 分鐘，札幌啤酒博物館旁",
    infoUrl: "https://sapporo.ario.jp/information/access/",
    checkedAt: "2026/11/19"
  },
  "toriton-kita8": {
    hours: "11:00–22:00（最後點餐 21:30）；官方年末調整表從 12/29 起，12/28 依一般營業時間規劃",
    access: "地址：札幌市東区北8条東5丁目19-1。東豐線東区役所前站 4 號出口步行可達，雪地先留 15 分鐘。座位採現場候位",
    infoUrl: "https://toriton-kita1.jp/shop/kita8/",
    checkedAt: "2026/12/9"
  },
  "samurai-cocono-susukino": {
    hours: "官方一般 11:00–23:00（L.O. 21:30）；2026 年末特別營業請另確認",
    access: "地址：札幌市中央区南4条西4丁目1-1 COCONO SUSUKINO 3F，薄野站直結。電話 011-596-6980；不接受座位預約，現場候位",
    infoUrl: "https://samurai-curry.com/shop_susukino/",
    foodUrl: "https://www.threads.com/@pk2168/post/Dd8RAEDEYc5",
    foodUrlLabel: "Threads 品牌用餐心得（貼文未註明分店）",
    checkedAt: "2026/10/29"
  },
  "kushidori-susukino-nishi5": {
    hours: "平日 16:30–23:30，週末及假日 15:30–23:30；官方列 12/31、1/1–1/3 休息，年末臨時調整另查",
    access: "地址：札幌市中央区南4条西5丁目10-1 つむぎビル2F，薄野站步行約 3 分鐘，從 APA 可步行前往。電話 011-596-8090；Hot Pepper 可查座位預約，開放日期及空位依頁面與店家確認",
    infoUrl: "https://kushidori.com/shop/",
    foodUrl: "https://www.hotpepper.jp/strJ003943021/",
    foodUrlLabel: "Hot Pepper 座位預約／空位查詢",
    checkedAt: "2026/10/29"
  },
  "hanamaru-stellar-place": {
    hours: "常見 11:00-22:00（L.O. 21:30）；不定休依 Stellar Place",
    access: "地址：札幌市中央区北5条西2丁目 札幌ステラプレイス CENTER 6F。JR 札幌站直結；迴轉壽司席位通常不可預約，建議離峰或先取號"
  },
  "shiki-hanamaru-tokeidai": {
    hours: "日-四/祝 11:00-22:00（L.O. 21:30）；五六/祝前 11:00-23:00（L.O. 22:30）；平日午餐 11:00-15:00",
    access: "地址：札幌市中央区北1条西2丁目1 札幌時計台ビル1F。大通站步行約 3 分鐘；部分時段可電話預約"
  },
  "gyoza-yamaokaya-susukino": {
    hours: "官方一般 24 小時；年末特殊營業尚待確認",
    access: "地址：札幌市中央区南4条西5丁目6-3 第2秀高ビル1F。從 APA 薄野站西可步行前往，全席禁菸",
    infoUrl: "https://www.yamaokaya.com/shops/5104/",
    foodUrl: "https://tabelog.com/hokkaido/A0101/A010103/1072483/",
    foodUrlLabel: "店家禁菸與營業資訊",
    checkedAt: "2026/12/9"
  },
  "menya-yukikaze-susukino": {
    hours: "週一至四 18:00–翌日 03:00（最後點餐 02:30）；週五六至 04:00（03:30）；週日至 00:30（00:00）；年末特別營業待確認",
    access: "地址：札幌市中央区南7条西4丁目2-6 LC拾壱番館1F。從 APA 薄野站西可步行前往，全席禁菸",
    infoUrl: "https://menyayukikaze.com/shop/",
    foodUrl: "https://tabelog.com/hokkaido/A0101/A010103/1004868/",
    foodUrlLabel: "店家禁菸與營業資訊",
    checkedAt: "2026/12/9"
  },
  "sho-rin-susukino": {
    hours: "週一至六夜間至翌日 03:00（最後點餐 02:15）；週日來源不同，12/27 建議 22:30 前點餐；年末特別營業待確認",
    access: "地址：札幌市中央区南5条西3丁目10 グランド桂和ビル1F。從 APA 薄野站西可步行前往，全席禁菸",
    infoUrl: "https://susukino.sho-rin.site/access/",
    foodUrl: "https://tabelog.com/hokkaido/A0101/A010103/1000615/",
    foodUrlLabel: "店家禁菸與營業資訊",
    checkedAt: "2026/12/9"
  },
  "nanakamado-susukino": {
    hours: "店家公告 12/27–12/30 最晚 23:30 受理，客滿可能提前；12/31–1/2 休店；其他時段見店家公告",
    access: "地址：札幌市中央区南4条西5-10 第4藤井ビル2F。從 APA 薄野站西可步行前往，全席禁菸",
    infoUrl: "https://yoru-parfait-gaku.com/parfait/shop-info/",
    foodUrl: "https://tabelog.com/hokkaido/A0101/A010103/1055816/",
    foodUrlLabel: "店家禁菸與營業資訊",
    checkedAt: "2026/12/9"
  },
  "ramen-haruka": {
    hours: "官方目前列週一–週六 12:00–翌日 00:30、週日 12:00–23:00；不定休，售完即結束。D6（12/28 週一）年末特別營業仍需出發前確認",
    access: "地址：札幌市中央区南5条西3丁目 N・グランデビル1F 元祖ラーメン横丁内，薄野站周邊步行可達",
    infoUrl: "https://www.ramenharuka.com/maps",
    checkedAt: "2026/10/12"
  },
  "gourmands-ito": {
    hours: "週日通常 17:00–24:00（餐點最後點餐 23:00）；四人座位由店家回覆確認",
    access: "大通站沿 Pole Town 到狸小路出口，步行至札幌市中央區南3条西3丁目8 克美ビル 1F。",
    infoUrl: "https://tabelog.com/hokkaido/A0101/A010103/1068431/",
    foodUrl: "https://autoreserve.com/zh-tw/restaurants/N5Sxczf3s7TTRpxHgRQm",
    foodUrlLabel: "繁中訂位申請",
    checkedAt: "2026/12/8"
  },
  "tamura-odori-bisse": {
    hours: "晚餐 17:00–22:00（最後點餐 21:30）；12/31、1/1 休息",
    access: "東西線大通 T09 下車，循地下通道的大通 BISSE 指標進樓，上 4F（大通西3丁目7）。",
    infoUrl: "https://fmc-tamura.co.jp/oodori-bisse/faq/",
    foodUrl: "https://tabelog.com/hokkaido/A0101/A010102/1029717/party/285585986/?svd=20261227&svps=4&svt=1930",
    foodUrlLabel: "「和」套餐與四人空位",
    checkedAt: "2026/12/8"
  },
  "tokuju-k-place": {
    hours: "週日通常 11:30–22:30，最後點餐 22:00；19:30 四人空位待確認",
    access: "地下鐵さっぽろ站 14 號出口，カメイ札幌駅前ビル 10F。地址：札幌市中央區北4条西2丁目。",
    infoUrl: "https://www.tokuju.com/shop/k-place/",
    foodUrl: "https://yoyaku.toreta.in/k-place/",
    foodUrlLabel: "德壽 K-place 官方訂位",
    checkedAt: "2026/12/8"
  },
  "tokuju-n-place": {
    hours: "11:00–22:00，最後點餐 21:30",
    access: "円山公園站 T06 6 號出口直通 MARUYAMA CLASS 3F。電話 +81 11-590-1829。",
    infoUrl: "https://www.tokuju.com/shop/n-place/",
    foodUrl: "https://www.tokuju.com/shop/n-place_menu/",
    foodUrlLabel: "圓山店菜單",
    checkedAt: "2026/12/13"
  },
  "maruyama-class": {
    hours: "一般商店 10:00–20:00，1F MaxValu 07:00–23:00。年末與各店時間以現場為準。",
    access: "地下通道直連円山公園站 6 號出口。",
    infoUrl: "https://maruyama-class.com/facility",
    checkedAt: "2026/12/13"
  },
  "totori-honten": {
    hours: "一般 12:00–24:00。全席禁菸，店內無吸菸室；晚餐尚未訂位",
    access: "地址：札幌市中央區南5条西7丁目4番地。薄野站步行約 6 分鐘；從 APA 薄野站西步行約 2–4 分鐘，雪天另留緩衝。",
    infoUrl: "https://tabelog.com/hokkaido/A0101/A010103/1000023/",
    checkedAt: "2026/12/8"
  },
  "sapporo-pole-town": {
    hours: "店家營業時間各異，請看地下街官方公告",
    access: "從東豐線大通 H08 出閘，循「南北線／すすきの／ポールタウン」指標，朝薄野方向走。地下以現場指標與樓層地圖為準。",
    infoUrl: "https://sapporo-chikagai.jp/company/chikagai/index.html",
    checkedAt: "2026/12/7"
  },
  "kinotoya-bake-pole-town": {
    hours: "常見 10:00-21:00（L.O. 20:45）；休業日同 Pole Town",
    access: "地址：札幌市中央区南2条西3丁目 さっぽろ地下街ポールタウン内。大通、狸小路、薄野都可步行串遊"
  },
  "3coins-pole-town": {
    hours: "常見 10:00-20:00；以札幌地下街公告為準",
    access: "地址：札幌市中央区南2条西3丁目 札幌地下街ポールタウン B1F。與 KINOTOYA BAKE 同在 Pole Town，往薄野拉麵橫丁也順路"
  },
  "sapporo-fushimi-inari": {
    hours: "神社官方 2026 公告列參拜 24 小時，授與所另有白天時段；冬季除雪與臨時限制依現場公告",
    access: "地址：札幌市中央區伏見2丁目2-17，電話 011-562-1753。D3 從北海道神宮自駕，到場依指標停車；路面或坡道結冰時先確認通行。",
    infoUrl: "https://fushimiinari.or.jp/hokkaido-kamitama-junpai-2026/",
    checkedAt: "2026/11/11"
  },
  "teine-shrine": {
    hours: "一般受付 09:00–17:00；御守與特別營業依現場公告",
    access: "JR 手稻站步行約 2 分鐘，往小樽方向移動時很順",
    infoUrl: "https://teinejinjya.com/",
    checkedAt: "2026/11/19"
  },
  "otaru-canal": {
    hours: "全天可走訪；點燈與活動依季節",
    access: "JR 小樽站步行約 10-15 分鐘"
  },
  "otaru-sakaimachi": {
    hours: "多數商店約 10:00-18:00",
    access: "可由運河步行串遊，雪天建議防滑鞋"
  },
  "otaru-inari-shrine": {
    hours: "御朱印受付常見 09:00-12:00、13:00-17:00",
    access: "JR 小樽站前搭中央巴士往手宮方向，於手宮公園上周邊步行；自駕較彈性"
  },
  "taisho-glass": {
    tickets: "逛店不需門票；玻璃製作體驗另付費",
    ticketNotes: "費用依作品與課程。吹玻璃建議最晚前一天預約；蜻蜓玉（とんぼ玉）只接受當天店頭報名，不能事先預約。",
    ticketUrl: "https://www.otaruglass.com/otaru-glass-experience",
    hours: "本店常見 09:00-19:00；各分店與體驗時段不同",
    access: "小樽運河與堺町通可步行串遊，體驗的報名方式依課程不同"
  },
  "letao-otaru-honten": {
    hours: "一般商店 09:00–18:00；咖啡廳 09:00–18:00、L.O.17:30，混雜可能提早截止；無固定店休，季節與年末調整另查",
    access: "地址：小樽市堺町7-16，童話十字路、音樂盒堂對面。堺町逛街段步行串接即可。自駕可查官方特約「紅葉園小樽入船第一駐車場」（入船1-1-30），購物停車折抵依官網與現場規則，不預設免費。若想預約咖啡廳，官網列僅平日可詢問、不受理當日及週末假日預約；客服 0120-314-521 可協助轉接，尚未訂位",
    infoUrl: "https://www.letao-brand.jp/shop/letao/",
    checkedAt: "2026/11/06"
  },
  "otaru-meruhen-crossing": {
    hours: "街區全天可走；周邊商店多為白天到傍晚",
    access: "堺町通南端，從南小樽站或小樽運河皆可步行串遊"
  },
  "otaru-takeda": {
    hours: "小樽觀光協會列食堂 07:00–16:00、元旦休；12/25 及年末特別營業另確認，鮮魚店與食堂時間不同",
    access: "地址：小樽市稲穂3丁目10-16 三角市場內。導航請選味処たけだ，JR 小樽站步行約 1 分鐘；自駕先停周邊合法付費停車場，再步行入市場。電話 0134-22-9652；先詢問四人整蟹料理、總價、等待時間與預約可否，尚未訂位",
    infoUrl: "https://otaru.gr.jp/shop/otaru-takeda",
    foodUrl: "https://www.otaru-sankaku.com/shop12.html",
    foodUrlLabel: "三角市場官方：活蟹與鮮魚店介紹",
    checkedAt: "2026/11/06"
  },
  "wakadori-naruto-honten": {
    hours: "常見 11:00-21:00（L.O. 20:30）；定休日不定休，元旦常見休息",
    access: "地址：小樽市稲穂3丁目16番13号。JR 小樽站步行約 7-8 分鐘；有免費停車位，熱門時段可能需候位"
  },
  "popura-farm-otaru": {
    hours: "官方常見 11:00-17:30（L.O. 17:00）；可能縮短營業，不定休",
    access: "地址：小樽市色内1-1 小樽出抜小路內。JR 小樽站步行約 10 分鐘，位在小樽運河前"
  },
  "moiwa-yama": {
    tickets: "成人往返 ¥2,100（纜車＋迷你纜車）",
    ticketNotes: "可現場購票，也提供網路前售票。冬季觀光道路封閉；先看天候與運行狀況，再決定是否購票上山。",
    ticketUrl: "https://mt-moiwa.jp/guide/",
    hours: "冬季（12–3 月）纜車 11:00–22:00，最後上山 21:30；迷你纜車 11:10–21:50，最後上山 21:40；12/31、1/1 休業，惡劣天候可能停駛",
    access: "自駕請導航至纜車山麓站，冬季觀光道路封閉。搭市電在「ロープウェイ入口（纜車入口）」下車，步行約 1 分鐘到免費接駁乘車處，乘車約 2 分鐘抵達山麓站；約每 15 分鐘一班，冬季週末／假日 10:47 起、平日 17:17 起運行。搭車前往時請先確認市電與接駁末班",
    infoUrl: "https://mt-moiwa.jp/access/shuttlebus-tram/",
    checkedAt: "2026/10/11"
  },
  "hokkaido-university": {
    tickets: "校園戶外散步免費",
    access: "地下鐵南北線北12条站步行至北13条門，校園內沿主路往南。雪天從車站到入口先留 10–15 分鐘。",
    infoUrl: "https://www.hokudai.ac.jp/introduction/campus/campusmap/index.html",
    checkedAt: "2026/12/7"
  },
  "nakajima-park": {
    hours: "戶外散步免費；日本庭園冬季（11 月上旬–4 月下旬）關閉。管理事務所 09:00–17:00、12/29–1/3 休息，並非公園全面休園",
    access: "地址：札幌市中央區中島公園1。地下鐵中島公園站旁，散步後可走回公園北側的うなぎ仲じま用餐。公園無一般停車場，自駕使用周邊收費停車場；雪天留步行緩衝",
    infoUrl: "https://www.sapporo.travel/spot/facility/nakajima_park/",
    checkedAt: "2026/10/11"
  },
  "unagi-nakajima": {
    hours: "午餐 11:30-15:00（L.O. 14:00）；晚餐 17:00-22:00（L.O. 21:00）；年末營業請另行確認",
    access: "地址：札幌市中央區南9條西2丁目2-10 Hotel Mystays Premier Sapporo Park 2F；地下鐵中島公園站步行約 2 分鐘"
  },
  "toyako-lake": {
    hours: "湖畔散步全天可走；遊船/設施依季節營運",
    access: "自駕最方便，冬季注意風雪與能見度"
  },
  "restaurant-boyotei": {
    hours: "店家公告 12/29 營業，時段為 11:00–15:30（最後點餐 14:30）、17:00–20:30（最後點餐 19:30），晚間可能提早至約 19:00 打烊",
    access: "地址：北海道虻田郡洞爺湖町洞爺湖温泉36-12。D7 若未含飯店晚餐，約 17:30 步行到店候位；12/19 起至 1 月底暫停訂位。電話 0142-75-2311",
    infoUrl: "https://boyotei.sakura.ne.jp/announce.html",
    checkedAt: "2026/12/6"
  },
  "yotei-mountain": {
    hours: "觀景點全天可停留",
    access: "建議自駕沿線觀景，雪況差時不要進山路"
  },
  "noboribetsu-valley": {
    hours: "步道常見白天較安全（夜間不建議）",
    access: "洞爺湖與札幌間可順路停留，自駕最彈性"
  },
  "noboribetsu-onsen-street": {
    hours: "街區全天可通行；餐廳與商店多約 10:00 起營業，各店時間與休息日不同",
    access: "位在地獄谷入口與登別溫泉巴士總站之間；可續停地獄谷停車場，再步行逛溫泉街與用餐"
  },
  "noboribetsu-onsen-ichiba": {
    hours: "10:30–21:00；用餐區 11:00–21:00，不定休；12/26 年末營業與閻魔炒麵供應時間出發前確認",
    access: "地址：登別市登別温泉町50，位於溫泉街；電話 0143-84-2560",
    infoUrl: "https://noboribetsu-spa.jp/tw/spot/spot0169/",
    foodUrl: "https://www.noboribetsubrand.jp/enmayakisobainfo/%E6%B8%A9%E6%B3%89%E5%B8%82%E5%A0%B4/",
    foodUrlLabel: "登別閻魔炒麵店家介紹",
    checkedAt: "2026/10/11"
  },
  "noboribetsu-cafe-denen": {
    hours: "11:30–15:00，不定休；12/26 年末營業與閻魔炒麵供應時間出發前確認",
    access: "地址：登別市登別温泉町76，面向閻魔堂；電話 0143-84-2049",
    infoUrl: "https://noboribetsu-spa.jp/spot/spot0203/",
    foodUrl: "https://www.noboribetsubrand.jp/enmayakisobainfo/%E5%96%AB%E8%8C%B6%E7%94%B0%E5%9C%92/",
    foodUrlLabel: "登別閻魔炒麵店家介紹",
    checkedAt: "2026/10/11"
  },
  "muroran-hakucho-bridge-view": {
    hours: "戶外展望點；冬季開放與進場路況以現場公告為準",
    access: "導航目的地：祝津公園展望台，室蘭市祝津町3丁目。設有免費停車場，停車後步行至展望區；冬季請確認道路與步道狀況。",
    infoUrl: "https://muro-kanko.com/night/syukuzu.html",
    checkedAt: "2026/10/12"
  },
  "happiness-bell": {
    hours: "戶外拍照點通常可自由停留；冬季以現場路況為準",
    access: "導航目的地：地球岬展望台，室蘭市母戀南町4丁目。停地球岬停車場後步行至展望區與幸福之鐘；普通車目前 ¥500，冬季積雪、結冰與開放狀況另確認。",
    infoUrl: "https://www.city.muroran.lg.jp/content/?content=1559",
    checkedAt: "2026/10/12"
  },
  "makkari-village": {
    hours: "真狩花卉中心冬季一般 09:30–16:30；12/31–1/3 休館。",
    access: "導航到道の駅 真狩フラワーセンター（真狩村字光8番地3），到站後再看羊蹄山能見度並決定是否拍照。",
    infoUrl: "https://www.vill.makkari.lg.jp/kanko/kau/michinoeki/",
    checkedAt: "2026/11/24"
  },
  "silo-observatory": {
    tickets: "展望台免費，不需買票",
    ticketNotes: "商品、飲食與雪遊體驗另計；廁所只在店舖營業時間開放。",
    ticketUrl: "https://note.com/silo_tenboudai/n/n65c2324d8807",
    hours: "常見 08:30-17:00（11-4月），5-10月常見至 18:00",
    access: "道央道虻田洞爺湖 IC 開車約 15 分鐘；JR 洞爺站開車約 20 分鐘"
  },
  "konpira-crater-view": {
    tickets: "展望台票價與冬季營業待確認",
    ticketNotes: "先確認實際展望台入口與收費，不能把山麓散策路的資訊當成展望台票價；冬季開放、道路與停車也需另查。",
    hours: "展望台：12/29 是否開放待確認；金比羅山麓散策路：2026 年一般開放 4/25-10/31 09:00-16:00，冬季進入須至少提前 3 天申請",
    access: "導航時確認目的地是展望台，不是散策路入口；冬季先確認道路除雪、停車及展望台營業資訊"
  },
  "goryokaku": {
    tickets: "公園散策免費；展望塔與公園內其他收費設施另計",
    ticketNotes: "12/31 只逛公園，無需購票。",
    infoUrl: "https://www.hakodate-jts-kosya.jp/park/goryokaku/",
    checkedAt: "2026/12/13",
    hours: "冬季護城河內側 05:00–18:00，依現場開放路段通行",
    access: "函館市電五稜郭公園前站下車後，步行至五稜郭公園約 18 分鐘；也可另查五稜郭塔前接駁巴士"
  },
  "goryokaku-tower": {
    tickets: "成人 ¥1,200；國中／高中生 ¥900；小學生 ¥600；未就學兒童免費",
    ticketNotes: "可現場購票或購買便利商店前售票；公園散步不含登塔，兩者可分開安排。",
    ticketUrl: "https://www.goryokaku-tower.co.jp/price/",
    infoUrl: "https://www.hakobura.jp/events/369",
    checkedAt: "2026/11/19",
    hours: "09:00–18:00，17:50 停售展望票；官方目前列年中無休，特別公告另查",
    access: "函館市五稜郭町43-9，位於五稜郭公園入口旁；市電五稜郭公園前站下車後步行前往，雪地需留緩衝。塔無一般汽車專用停車場，使用周邊收費停車場。"
  },
  "ajisai-honten-hakodate": {
    hours: "官方營業 11:00-20:25（L.O.）；第 4 個週三休息，遇假日改翌平日",
    access: "地址：函館市五稜郭町29-22。市電五稜郭公園前站步行約 10 分鐘；設有 7 個免費停車位"
  },
  "hakodate-hachimangu": {
    hours: "2027 年旅遊指南列元旦 00:00 新年開扉祭、歲旦祭。當晚參拜動線與授與所時間請行前確認。",
    access: "函館市谷地頭町2-5，電話 0138-22-3636。跨年請事先安排往返計程車。",
    infoUrl: "https://rurubu.jp/andmore/spot/80000378/hatsumode",
    checkedAt: "2026/12/13"
  },
  "hakodate-mt": {
    tickets: "成人纜車往返 ¥1,800",
    ticketNotes: "可現場購票或官網預購；官方網路票有效期為購買起 90 天。先確認天候、是否停駛與 12/31 特別末班，再購票上山。",
    ticketUrl: "https://334.co.jp/ropeway/advance-ticket/",
    hours: "2026/12/31 纜車 10:00 開始營運，末班上山 17:30、下山 19:00。當日風雪可能停駛",
    infoUrl: "https://334.co.jp/news/2026/1123-22350/",
    checkedAt: "2026/12/6",
    access: "Day 9 規劃目標 14:45 到纜車山麓站，預留購票與排隊時間；風雪停駛時改排市區，不預設能開車上山"
  },
  "marui-imai-hakodate": {
    hours: "一般 10:00–18:30，年末依官方公告",
    access: "地址：函館市本町32-15。函館市電五稜郭公園前站步行約 1 分鐘，適合和五稜郭周邊同日安排",
    infoUrl: "https://www.maruiimai.mistore.jp/hakodate.html",
    checkedAt: "2026/11/19"
  },
  "share-star-hakodate": {
    hours: "B1–3F 店舖一般 10:00–20:00，1F Starbucks 07:00–22:00，12/31 17:00 閉館、1/1 全館休館",
    access: "函館市電五稜郭公園前站下車即達，本町商圈購物備案",
    infoUrl: "https://www.sharestar.jp/access",
    checkedAt: "2026/11/19"
  },
  "kiralis-hakodate": {
    hours: "各店舖與設施不同，出發前看官方樓層/店舖公告",
    access: "函館站前，適合和函館朝市、搭車或回飯店前後串在一起"
  },
  "hanamaru-kiralis-hakodate": {
    hours: "一般 11:00–22:00（最後點餐 21:45）；官方 12/30 為 11:00–21:00，12/31 僅取預訂外帶，2027/1/1–1/2 休店",
    access: "地址：函館市若松町20-1 キラリス函館 B1F，函館站前、La’gent Stay 周邊可步行前往。電話 0138-24-0870；不接受座位預約，店頭一般 10:00 起取號，可掃 QR 查看候位；全員到齊才入座，叫號後超過 15 分鐘未到需重新取號",
    infoUrl: "https://www.sushi-hanamaru.com/store/details/s16.html",
    foodUrl: "https://www.threads.com/@hokkaido_mr.open/post/DQO8jDZD4l6",
    foodUrlLabel: "Threads 函館用餐分享",
    checkedAt: "2026/12/9"
  },
  "hokkaido-shikisai-hakodate": {
    hours: "常見 07:00-20:00；站內個別專櫃可能較早結束，年末年始請確認公告",
    access: "地址：函館市若松町12-13 JR 函館站內。函館站出站即達，可和朝市、キラリス函館串接"
  },
  "hakodate-meijikan": {
    hours: "常見 09:30-18:00；季節性調整與年末年始營業請以官方公告為準",
    access: "地址：函館市豊川町11-17。十字街站步行約 5 分鐘，金森紅磚倉庫與元町周邊皆可步行串遊"
  },
  "mega-donki-hakodate": {
    hours: "常見 09:00-00:00，無固定公休日；年末年始請以店鋪公告為準",
    access: "地址：函館市美原1丁目7-1。非市中心步行圈，建議自駕從五稜郭或函館機場方向順路停靠"
  },
  "hakodate-gokoku-shrine": {
    hours: "市官方旅遊頁列一般利用 09:00–16:00；2026/12/31 午夜至 2027/1/1 開放、授與所與御朱印仍待確認",
    access: "函館山纜車山麓站附近，市電寶來町下車後上坡步行約 8–10 分鐘。電話 0138-23-0950；深夜市電不可預設仍有班次，先安排計程車往返",
    infoUrl: "https://www.hakobura.jp/spots/503",
    checkedAt: "2026/10/11"
  },
  "lucky-pierrot-bay-area": {
    hours: "官方營業 10:00-21:00（餐點 L.O. 20:30）",
    access: "地址：函館市末広町23-18。金森紅磚倉庫旁，市電末廣町站步行約 3 分鐘；店舖無停車場"
  },
  "lucky-pierrot-tokura": {
    hours: "官方營業 10:00-21:00（餐點 L.O. 20:30）；2027 元旦是否調整仍需看年末公告",
    access: "地址：函館市戶倉町30-1。市電到湯の川後離店仍有一段路，計程車較直接；D8 午餐安排在函館站前店"
  },
  "morning-market": {
    hours: "1–4 月一般約 06:00 至 14:00 後（各店不同）；2027/1/1 各店營業尚未確認，不把過往年份公告當成當天保證",
    access: "地址：函館市若松町9-19。函館站步行約 1-2 分鐘。D10 朝市未開時改函館站內逛街／用餐備案，不再同時跑元町；退房後帶齊行李，站內採買、午餐後直接到巴士乘車處，13:10 前候車",
    infoUrl: "https://www.hakodate-asaichi.com/",
    checkedAt: "2026/11/9"
  },
  "kanemori-warehouse": {
    hours: "多數店家常見 09:30-19:00；跨年與元旦通常縮短營業，請以當年度公告為準",
    access: "地址：函館市末広町14-12。函館站可步行或搭市電至十字街，步行約 5 分鐘"
  },
  motomachi: {
    tickets: "街區散步免費；公會堂入館成人 ¥300",
    ticketNotes: "舊函館區公會堂已公告 2026/12/31–2027/1/3 休館，D10 元旦以外觀參觀為主；其他教堂與館舍的參觀費用另計。",
    ticketUrl: "https://hakodate-kokaido.jp/",
    hours: "街區全天可散步；教堂/館舍多為白天開放",
    access: "建議從十字街一路沿坡道慢走"
  },
  "hakodate-airport": {
    hours: "航廈常見約 07:30-20:00（依航班）",
    access: `從函館站前 11 號乘車處搭元旦帝產巴士，首選 ${dayTenBusTime}。JX861 18:00 起飛，報到時間依星宇通知。`
  }
};

const requiredTemplateStops = {
  10: ["hakodate-airport"]
};

const accommodations = [
  {
    label: "12/23-12/24 旭川",
    name: "Premier Hotel -CABIN- Asahikawa",
    note: "旭川住宿",
    checkIn: "15:00 起",
    checkOut: "11:00 前",
    infoUrl: "https://cabin.kenhotels.com/asahikawa/faq/"
  },
  {
    label: "12/24-12/29 札幌",
    name: "APA Hotel Sapporo Susukino Ekinishi",
    id: "apa-sapporo-susukino-ekinishi",
    note: "〒064-0804 北海道札幌市中央区南4条西7-1-1",
    checkIn: "15:00 起",
    checkOut: "10:00 前",
    infoUrl: "https://www.apahotel.com/hotel/hokkaido-tohoku/hokkaido/sapporosusukino-ekinishi/"
  },
  {
    label: "12/29-12/30 洞爺湖",
    name: "Toya Kohan Tei",
    note: "洞爺湖住宿",
    checkIn: "15:00 起",
    checkOut: "10:00 前",
    infoUrl: "https://www.toya-kohantei.com/faq/"
  },
  {
    label: "12/30-1/1 函館",
    name: "La'gent Stay Hakodate Ekimae",
    note: "函館住宿",
    checkIn: "15:00 起",
    checkOut: "11:00 前",
    infoUrl: "https://lagent.jp/hakodate-ekimae/faq/"
  }
];

const dayBaseAreas = {
  1: "新千歲",
  2: "旭川",
  3: "札幌",
  4: "札幌",
  5: "札幌",
  6: "札幌",
  7: "札幌",
  8: "洞爺湖",
  9: "函館",
  10: "函館"
};

const drivingStartHotels = {
  2: accommodations[0],
  3: accommodations[1],
  4: accommodations[1],
  7: accommodations[1],
  8: accommodations[2]
};

// 固定住宿出發點獨立呈現，不加入景點排序或共編行程。
const dayDepartures = {
  2: { hotel: accommodations[0], name: "旭川 Premier Hotel-CABIN", time: "08:30", checkout: true },
  3: { hotel: accommodations[1], name: "札幌 APA 薄野站西", time: "07:00" },
  4: { hotel: accommodations[1], name: "札幌 APA 薄野站西", time: "07:00" },
  5: { hotel: accommodations[1], name: "札幌 APA 薄野站西", time: "10:00" },
  6: { hotel: accommodations[1], name: "札幌 APA 薄野站西", time: "10:00" },
  7: { hotel: accommodations[1], name: "札幌 APA 薄野站西", time: "07:00", checkout: true },
  8: { hotel: accommodations[2], name: "洞爺湖 湖畔亭", time: "07:00", checkout: true, note: "湖畔亭早餐 07:00 開始；這版 07:00 離開，早餐先自備，前晚完成退房確認與行李整理。" },
  9: { hotel: accommodations[3], name: "La’gent Stay 函館站前", time: "08:00" },
  10: { hotel: accommodations[3], name: "La’gent Stay 函館站前", time: "09:15", checkout: true, note: "先在飯店周邊吃早餐；10:15 前退房、寄行李，12:15 回來取行李。" }
};

function getDayDeparture(day) {
  const departure = dayDepartures[day];
  if (day === 3 && state.plan[3]?.includes("sapporo-fushimi-inari")) return { ...departure, time: "07:45" };
  if (day === 6 && state.plan[day]?.[0] === "toriton-kita8") {
    return { ...departure, time: "09:10", note: "從 APA 出發搭東豐線，目標 10:00–10:15 到 Toriton 現場候位。" };
  }
  return departure;
}

const drivingPlaceOverrides = {
  // APA 官方地圖的 Google Maps 定位 https://map.apahotel.com/map/176
  "apa-sapporo-susukino-ekinishi": "43.054532,141.3482541",
  "gyoza-yamaokaya-susukino": "餃子の山岡家 すすきの店 札幌市中央区南4条西5丁目6-3 第2秀高ビル1F",
  "menya-yukikaze-susukino": "麺屋 雪風 すすきの店 札幌市中央区南7条西4丁目2-6 LC拾壱番館1F",
  "sho-rin-susukino": "SHO-RIN すすきの本店 札幌市中央区南5条西3丁目10 グランド桂和ビル1F",
  "nanakamado-susukino": "夜パフェ専門店 ななかま堂 札幌市中央区南4条西5-10 第4藤井ビル2F",
  "cocono-susukino": "COCONO SUSUKINO 札幌市中央区南4条西4丁目1-1",
  "noboribetsu-onsen-street": "閻魔堂 北海道登別市登別温泉町",
  "letao-otaru-honten": "ルタオ本店 小樽市堺町7-16",
  "otaru-new-sanko": "ニュー三幸 小樽本店 小樽市稲穂1-3-6",
  "otaru-iso": "ISO 小樽市色内2丁目2-14",
  "otaru-waraku-sushi": "回転寿し 和楽 小樽店 小樽市堺町3-1",
  "otaru-takeda": "味処たけだ 小樽市稲穂3丁目10-16 三角市場",
  "apa-sogo": "モユク札幌ロフト 札幌市中央区南2条西3丁目20 モユクサッポロ3階",
  "pokemon-center-sapporo": "ポケモンセンターサッポロ 大丸札幌店 8F 札幌市中央区北5条西4丁目7",
  "hokkaido-university": "北海道大学 北13条門 札幌",
  "tokuju-n-place": "焼肉徳寿 N-place マルヤマクラス3F 札幌市中央区南1条西27丁目1-1",
  "maruyama-class": "マルヤマクラス 札幌市中央区南1条西27丁目1-1",
  "totori-honten": "トトリ 本店 札幌市中央区南5条西7丁目4番地",
  "tokuju-k-place": "焼肉 徳寿 K-place カメイ札幌駅前ビル 10階 札幌",
  "tamura-odori-bisse": "肉の割烹 田村 大通BISSE店 4階 札幌市中央区大通西3丁目7",
  "gourmands-ito": "焼肉 グルマンズいとう 克美ビル 1階 札幌市中央区南3条西3丁目8",
  "sapporo-pole-town": "さっぽろ地下街 ポールタウン 大通駅 札幌",
  "nakajima-park": "中島公園駅 1番出入口 札幌市中央区",
  "unagi-nakajima": "うなぎ仲じま ホテルマイステイズプレミア札幌パーク 2階 札幌市中央区南9条西2丁目2-10",
  "sandria-honten": "サンドリア本店 札幌市中央区南8条西9丁目758-14",
  "hakodate-shunka-sushi": "回転寿司 函館 旬花 函館市五稜郭町29-18",
  "rokkatei-ario-sapporo": "六花亭 アリオ札幌店 札幌市東区北7条東9丁目2-20 1F",
  "donki-tanukikoji": "MEGAドン・キホーテ札幌狸小路本店 札幌市中央区南3条西4丁目12-1",
  "tanukikoji-shopping-street": "狸小路商店街 3丁目 札幌市中央区南2条西3丁目",
  "furano-kumagera": "くまげら 北海道富良野市日の出町3-22",
  "furano-yuiga-doxon": "唯我独尊 北海道富良野市日の出町11-8",
  "lawson-furano-kitanomine": "ローソン 富良野北の峰店 北海道富良野市北の峰町1-26",
  "otaru-chiikawa": "ちいかわもぐもぐ本舗 小樽店 北海道小樽市堺町6-1",
  "otaru-gunjo-sui": "群青 翠 小樽市住ノ江2丁目2-4",
  "sapporo-fushimi-inari": "札幌伏見稲荷神社 札幌市中央区伏見2丁目2-17",
  "kamifurano-marumasu": "焼肉 まるます 北海道上富良野町緑町2丁目1-17",
  "kamifurano-mansaku": "手打ちそば まん作 北海道上富良野町西町2丁目1",
  "biei-blue": "白金青い池 駐車場 美瑛町白金 北海道",
  "otaru-tenguyama": "小樽天狗山ロープウエイ 山麓駅 小樽市最上2丁目16-15",
  "kinkarou-ichijo-asahikawa": "炭火焼き肉 金花郎 一条本店 北海道旭川市1条通4丁目2043-2",
  "samurai-cocono-susukino": "Rojiura Curry SAMURAI. COCONO SUSUKINO 札幌市中央区南4条西4丁目1-1 3F",
  "kushidori-susukino-nishi5": "串鳥 すすきの西五丁目店 札幌市中央区南4条西5丁目10-1 つむぎビル2F",
  "hanamaru-kiralis-hakodate": "回転寿司 根室花まる キラリス函館店 函館市若松町20-1 地下1階",
  "seicomart-hot-chef": "セイコーマート HOT CHEF 北海道",
  "premier-cabin-asahikawa": "プレミアホテル-CABIN-旭川 北海道旭川市1条通7丁目",
  "aeon-mall-asahikawa-ekimae": "イオンモール旭川駅前 旭川 北海道",
  "asahikawa-heiwa-dori": "旭川平和通買物公園 旭川駅前 北海道",
  "tokiwa-park": "常磐公園 旭川 北海道",
  "kamikawa-shrine": "上川神社 旭川 神楽岡公園 北海道",
  "muroran-hakucho-bridge-view": "祝津公園展望台 室蘭市祝津町3丁目 北海道",
  "happiness-bell": "地球岬展望台 室蘭市母恋南町4丁目 北海道",
  "miyanomori-frances-church": "札幌市中央区宮の森3条10丁目3-25 宮の森フランセス教会",
  "makkari-village": "道の駅 真狩フラワーセンター 北海道虻田郡真狩村字光8番地3",
  "nippon-rentacar-new-chitose": "北海道千歳市美々758-136 ニッポンレンタカー新千歳空港営業所",
  "moiwa-yama": "もいわ山ロープウェイ山麓駅 札幌 北海道",
  "lucky-pierrot-hakodate-station": "ラッキーピエロ 函館駅前店 ホテルニューオーテ2階 函館市若松町8-8",
  "kanemori-warehouse": "金森赤レンガ倉庫 函館市末広町",
  "morning-market": "函館朝市 駅二市場 函館市",
  "hakodate-airport": "函館空港 国際線旅客ターミナル",
  "goryokaku-tower": "五稜郭タワー 正面入口 函館",
  "hakodate-mt": "函館山ロープウェイ山麓駅 函館市元町19-7",
  "hakodate-station-airport-bus": "函館駅前バスターミナル 11番のりば",
  "lagent-hakodate-ekimae": "ラ・ジェント・ステイ函館駅前 函館市若松町12-8"
};

const unspecifiedDrivingStops = new Set([
  "asahikawa-heiwa-dori", "sapporo-odori", "sapporo-susukino", "otaru-canal",
  "otaru-sakaimachi", "otaru-meruhen-crossing", "yotei-mountain",
  "toyako-lake", "noboribetsu-onsen-street", "soup-curry", "sapporo-ramen-yokocho",
  "kinotoya-bake-pole-town", "3coins-pole-town",
  "konpira-crater-view", "motomachi", "seicomart-hot-chef"
]);

const knownWalkingLegs = {
  "nakajima-park|unagi-nakajima": "中島公園散步後步行回北側中島公園站附近的鰻魚飯餐廳；依園內位置預留約 5–15 分鐘，雪天另留緩衝",
  "noboribetsu-onsen-street|noboribetsu-onsen-ichiba": "登別溫泉街內步行至溫泉市場，沿極樂通散步即可",
  "noboribetsu-onsen-street|noboribetsu-cafe-denen": "登別溫泉街內步行至閻魔堂前的喫茶田園",
  "noboribetsu-onsen-ichiba|noboribetsu-cafe-denen": "兩處都在登別溫泉街，步行即可串遊",
  "noboribetsu-cafe-denen|noboribetsu-onsen-ichiba": "兩處都在登別溫泉街，步行即可串遊",
  "premier-cabin-asahikawa|aeon-mall-asahikawa-ekimae": "旭川站前飯店到 AEON MALL 步行即可，不必開車",
  "toriton-kita8|ario-sapporo": "從 Toriton 步行到 Ario，雪地先留 20–30 分鐘",
  "sapporo-beer-museum|ario-sapporo": "啤酒博物館與 Ario 相鄰，步行即可，不必開車",
  "noboribetsu-valley|noboribetsu-onsen-street": "地獄谷到登別溫泉街可步行串遊；雪地路滑請放慢腳步",
  "otaru-canal|taisho-glass": "小樽運河到大正硝子館建議步行，車輛停放處另確認",
  "taisho-glass|otaru-chiikawa": "從大正硝子館沿堺町通步行到吉伊卡哇小樽店；兩店同址，按各自的整理券入店",
  "otaru-chiikawa|letao-otaru-honten": "沿堺町通步行至 LeTAO 本店，車可留原停車場",
  "otaru-chiikawa|otaru-meruhen-crossing": "沿堺町通步行至童話十字路",
  "taisho-glass|otaru-meruhen-crossing": "大正硝子館到童話十字路建議步行，車輛停放處另確認",
  "sapporo-pole-town|kinotoya-bake-pole-town": "沿 Pole Town 往薄野方向，照地下街店家指標步行到 KINOTOYA",
  "kinotoya-bake-pole-town|3coins-pole-town": "兩間店都在 Pole Town 地下街，步行即可"
};

// 分組檢視只影響顯示，原共編景點與完成進度不因切換而更動。
const storageKey = "hokkaido-trip-planner-plan";
const mealPlanKey = "hokkaido-trip-planner-meals";
const planTemplateVersionKey = "hokkaido-trip-planner-plan-template-version";
const previousPlanTemplateVersions = ["2026-08-17-otaru-naruto", "2026-09-21-winter-shopping", "2026-09-22-day5-unagi", "2026-09-22-day5-unagi-lunch", "2026-09-22-day4-noboribetsu-onsen-street", "2026-09-22-day4-tenkatsu-lunch", "2026-09-22-hakodate-new-year"];
const hotelCheckInTemplateVersion = "2026-09-30-hotel-checkins";
const itineraryOptionsTemplateVersion = "2026-10-11-hakodate-options";
const dayEightRoutingTemplateVersion = "2026-10-11-day8-hachimanzaka";
const dayTwoEightRoutingTemplateVersion = "2026-10-11-day2-day8-routing";
const dayNineHachimanzakaTemplateVersion = "2026-10-11-day9-hachimanzaka";
previousPlanTemplateVersions.push(hotelCheckInTemplateVersion, itineraryOptionsTemplateVersion, dayEightRoutingTemplateVersion, dayTwoEightRoutingTemplateVersion, "2026-10-11-day5-nakajima");
previousPlanTemplateVersions.push(dayNineHachimanzakaTemplateVersion);
const nightReviewTemplateVersion = "2026-11-02-night-review";
const goryokakuPriorityTemplateVersion = "2026-11-02-goryokaku-priority";
const towerNightTemplateVersion = "2026-11-02-tower-night";
const dayFiveParkMeetingTemplateVersion = "2026-11-03-day5-park-meeting";
const daySevenRouteTemplateVersion = "2026-11-03-day7-route";
const currentPlanTemplateVersion = "2026-11-03-day2-scenery-note";
const formerDayThreeDefault = [
  "hokkaido-shrine", "sapporo-fushimi-inari", "teine-shrine", "otaru-inari-shrine",
  "taisho-glass", "letao-otaru-honten", "otaru-meruhen-crossing", "otaru-tenguyama", "otaru-canal"
];
const fixedCarModel = "VOXY";
const savedAtKey = "hokkaido-trip-planner-saved-at";
const syncCodeKey = "hokkaido-trip-planner-sync-code";
const syncClientIdKey = "hokkaido-trip-planner-sync-client-id";
const cloudPendingKey = "hokkaido-trip-planner-cloud-pending";
const localSnapshotKey = "hokkaido-trip-planner-local-snapshot";
let loadedPlanNeedsSync = false;
let loadedPlanNeedsSave = false;
const syncCodeMinLength = 2;
const syncCodeMaxLength = 40;
const foodTypes = ["美食", "食堂", "市場", "海鮮", "餐", "壽司", "拉麵", "甜點", "炸雞", "燒肉", "洋食", "漢堡", "天丼", "天婦羅", "鰻魚飯"];
const mealSlotDefinitions = [
  { id: "lunch", label: "午餐", defaultTime: "12:00" },
  { id: "dinner", label: "晚餐", defaultTime: "18:30" }
];
const mealPriorityOptions = [
  { value: "flexible", label: "彈性安排" },
  { value: "want", label: "想吃" },
  { value: "must", label: "必吃" }
];
const mealBookingOptions = [
  { value: "check", label: "待確認" },
  { value: "required", label: "需要預約" },
  { value: "booked", label: "已預約" },
  { value: "queue", label: "現場排隊" }
];

function buildPlan() {
  return {
    1: [...winterTemplate[1]],
    2: [...winterTemplate[2]],
    3: [...winterTemplate[3]],
    4: [...winterTemplate[4]],
    5: [...winterTemplate[5]],
    6: [...winterTemplate[6]],
    7: [...winterTemplate[7]],
    8: [...winterTemplate[8]],
    9: [...winterTemplate[9]],
    10: [...winterTemplate[10]]
  };
}

function createDefaultPlan() {
  return buildPlan();
}

function createMealEntry(slotId) {
  const definition = mealSlotDefinitions.find((slot) => slot.id === slotId);
  return {
    primaryId: "",
    backupId: "",
    time: definition?.defaultTime || "",
    priority: "flexible",
    booking: "check",
    note: ""
  };
}

function buildMealPlan() {
  return Object.keys(winterTemplate).reduce((mealPlan, key) => {
    const day = Number(key);
    mealPlan[day] = {
      lunch: createMealEntry("lunch"),
      dinner: createMealEntry("dinner")
    };
    return mealPlan;
  }, {});
}

function normalizeMealEntry(rawEntry, slotId) {
  const fallback = createMealEntry(slotId);
  const primary = spotById(rawEntry?.primaryId);
  const backup = spotById(rawEntry?.backupId);
  const validPriorities = new Set(mealPriorityOptions.map((option) => option.value));
  const validBookings = new Set(mealBookingOptions.map((option) => option.value));
  const rawTime = String(rawEntry?.time || "");

  return {
    primaryId: primary && typeIncludes(primary, foodTypes) ? primary.id : "",
    backupId: backup && typeIncludes(backup, foodTypes) && backup.id !== primary?.id ? backup.id : "",
    time: /^([01]\d|2[0-3]):[0-5]\d$/.test(rawTime) ? rawTime : fallback.time,
    priority: validPriorities.has(rawEntry?.priority) ? rawEntry.priority : fallback.priority,
    booking: validBookings.has(rawEntry?.booking) ? rawEntry.booking : fallback.booking,
    note: typeof rawEntry?.note === "string" ? rawEntry.note.trim().slice(0, 120) : ""
  };
}

function normalizeMealPlan(rawMealPlan) {
  const normalized = buildMealPlan();
  Object.keys(normalized).forEach((key) => {
    const day = Number(key);
    mealSlotDefinitions.forEach((slot) => {
      normalized[day][slot.id] = normalizeMealEntry(rawMealPlan?.[day]?.[slot.id], slot.id);
    });
  });
  normalized[1].lunch = createMealEntry("lunch");
  normalized[10].dinner = createMealEntry("dinner");
  return normalized;
}

function loadMealPlan() {
  const snapshot = loadLocalSnapshot();
  if (snapshot) {
    return normalizeMealPlan(snapshot.mealPlan);
  }
  const stored = readLocalStorage(mealPlanKey);
  if (!stored) {
    return buildMealPlan();
  }

  try {
    return normalizeMealPlan(JSON.parse(stored));
  } catch {
    return buildMealPlan();
  }
}

function ensureRequiredStops(plan) {
  Object.keys(requiredTemplateStops).forEach((key) => {
    const day = Number(key);
    if (!Array.isArray(plan[day])) {
      plan[day] = [];
    }

    requiredTemplateStops[day].forEach((spotId) => {
      if (spotById(spotId) && !plan[day].includes(spotId)) {
        plan[day].push(spotId);
      }
    });
  });

  return plan;
}

function planStopsEqual(first, second) {
  return Array.isArray(first)
    && Array.isArray(second)
    && first.length === second.length
    && first.every((spotId, index) => spotId === second[index]);
}

function insertDayTwoHotelCheckIn(plan) {
  const dayTwo = plan[2];
  if (!Array.isArray(dayTwo)) return false;

  const hotelId = "apa-sapporo-susukino-ekinishi";
  const currentIndex = dayTwo.indexOf(hotelId);
  if (currentIndex >= 0) return false;
  const odoriIndex = dayTwo.indexOf("sapporo-odori");
  const firstSapporoIndex = dayTwo.findIndex((id) => id !== hotelId && spotById(id)?.area === "札幌");
  const targetIndex = odoriIndex >= 0 ? odoriIndex : firstSapporoIndex;
  const targetId = targetIndex >= 0 ? dayTwo[targetIndex] : null;
  const insertionIndex = targetId ? dayTwo.indexOf(targetId) : dayTwo.length;
  dayTwo.splice(insertionIndex < 0 ? dayTwo.length : insertionIndex, 0, hotelId);
  return true;
}

function ensureHotelCheckIns(plan) {
  let changed = insertDayTwoHotelCheckIn(plan);
  [[7, "toya-kohan-tei"], [8, "lagent-hakodate-ekimae"]].forEach(([day, hotelId]) => {
    if (!Array.isArray(plan[day])) plan[day] = [];
    if (!plan[day].includes(hotelId)) {
      plan[day].push(hotelId);
      changed = true;
    }
  });
  return changed;
}

function migratePreviousTemplate(plan) {
  let changed = false;
  const dayOne = plan[1] || [];
  const hotelIndex = dayOne.indexOf("premier-cabin-asahikawa");

  if (hotelIndex >= 0 && !dayOne.includes("aeon-mall-asahikawa-ekimae")) {
    dayOne.splice(hotelIndex + 1, 0, "aeon-mall-asahikawa-ekimae");
    changed = true;
  }

  if (planStopsEqual(plan[2], legacyDayTwoBackup)) {
    plan[2] = [...dayTwoBackup];
    changed = true;
  }

  if (planStopsEqual(plan[5], ["moiwa-yama"])
    || planStopsEqual(plan[5], ["moiwa-yama", "unagi-nakajima"])) {
    plan[5] = [...winterTemplate[5]];
    changed = true;
  }

  if (planStopsEqual(plan[4], ["noboribetsu-valley", "muroran-hakucho-bridge-view", "happiness-bell"])
    || planStopsEqual(plan[4], ["noboribetsu-valley", "noboribetsu-onsen-street", "muroran-hakucho-bridge-view", "happiness-bell"])) {
    plan[4] = ["noboribetsu-valley", "noboribetsu-onsen-street", ...dayFourOptionalStopIds, "moiwa-yama"];
    changed = true;
  }

  if (planStopsEqual(plan[9], ["kanemori-warehouse", "hakodate-hachimangu", "hakodate-gokoku-shrine", "hakodate-mt"])) {
    plan[9] = [...winterTemplate[9]];
    changed = true;
  }

  if (planStopsEqual(plan[10], ["morning-market", "motomachi", "hakodate-airport"])) {
    plan[10] = [...winterTemplate[10]];
    changed = true;
  }

  if (ensureHotelCheckIns(plan)) changed = true;

  return changed;
}

function migrateHakodateOptions(plan) {
  // Only replace unchanged former defaults; custom orders and deleted stops stay intact.
  const oldDefaults = {
    8: ["goryokaku", "lagent-hakodate-ekimae"],
    9: ["kanemori-warehouse", "hakodate-gokoku-shrine", "hakodate-mt", "hakodate-hachimangu"],
    10: ["morning-market", "motomachi", "lucky-pierrot-tokura", "hakodate-airport"]
  };
  let changed = false;
  Object.entries(oldDefaults).forEach(([day, ids]) => {
    if (planStopsEqual(plan[day], ids)) {
      const otherDays = Object.entries(plan).filter(([key]) => key !== day);
      const conflict = winterTemplate[day].some((id) => otherDays.some(([, stops]) => stops.includes(id)));
      if (!conflict) {
        plan[day] = [...winterTemplate[day]];
        changed = true;
      }
    }
  });
  return changed;
}

function migrateDayNineHachimanzaka(plan) {
  const spotId = "hachimanzaka";
  if (!plan[8].includes(spotId)) return false;
  plan[8] = plan[8].filter((id) => id !== spotId);
  plan[9] = [spotId, ...plan[9].filter((id) => id !== spotId)];
  const changed = true;
  return changed;
}

function migrateDayTwoChurchBackup(plan) {
  if (!planStopsEqual(plan[2], previousDayTwoBackup)) return false;
  if (Object.entries(plan).some(([day, stops]) => Number(day) !== 2 && stops.includes("miyanomori-frances-church"))) return false;
  plan[2] = [...dayTwoBackup];
  return true;
}

function migrateDayFiveNakajima(plan) {
  if (!planStopsEqual(plan[5], ["unagi-nakajima", "moiwa-yama"])) return false;
  if (Object.values(plan).some((stops) => stops.includes("nakajima-park"))) return false;
  plan[5] = [...winterTemplate[5]];
  return true;
}

function migrateNightReviewPlan(plan) {
  let changed = false;
  const addAfter = (day, anchor, id) => {
    if (Object.values(plan).some(ids => ids.includes(id))) return;
    const at = plan[day].indexOf(anchor);
    if (at < 0) return;
    plan[day].splice(at + 1, 0, id); changed = true;
  };
  addAfter(1, "premier-cabin-asahikawa", "biei-blue");
  if (plan[2].includes("ningle-terrace")) {
    const kept = plan[2].filter(id => !["sapporo-odori", "sapporo-susukino"].includes(id));
    if (kept.length !== plan[2].length) { plan[2] = kept; changed = true; }
  }
  const formerDayThreeOrders = [
    ["sapporo-fushimi-inari", "hokkaido-shrine", "otaru-inari-shrine", "teine-shrine", "wakadori-naruto-honten", "otaru-canal", "taisho-glass", "otaru-meruhen-crossing"],
    ["hokkaido-shrine", "teine-shrine", "sapporo-fushimi-inari", "wakadori-naruto-honten", "otaru-inari-shrine", "otaru-canal", "taisho-glass", "otaru-meruhen-crossing"]
  ];
  if (formerDayThreeOrders.some(ids => planStopsEqual(ids, plan[3]))) {
    plan[3] = ["hokkaido-shrine", "sapporo-fushimi-inari", "teine-shrine", "wakadori-naruto-honten", "otaru-inari-shrine", "taisho-glass", "otaru-meruhen-crossing", "otaru-canal"];
    changed = true;
  }
  addAfter(3, "otaru-meruhen-crossing", "otaru-tenguyama");
  if (plan[3].includes("otaru-tenguyama") && plan[3].includes("otaru-canal")) {
    const before = JSON.stringify(plan[3]);
    plan[3] = plan[3].filter(id => id !== "otaru-canal");
    const at = plan[3].indexOf("otaru-tenguyama"); plan[3].splice(at + 1, 0, "otaru-canal");
    changed = changed || before !== JSON.stringify(plan[3]);
  }
  if (plan[5].includes("moiwa-yama")) { plan[5] = plan[5].filter(id => id !== "moiwa-yama"); changed = true; }
  addAfter(4, "happiness-bell", "moiwa-yama");
  if (!Object.values(plan).some(ids => ids.includes("moiwa-yama"))) { plan[4].push("moiwa-yama"); changed = true; }
  return changed;
}

function migrateGoryokakuPriorityPlan(plan) {
  const stops = plan[8];
  const coreIds = ["lucky-pierrot-goryokaku", "goryokaku", "goryokaku-tower", "lagent-hakodate-ekimae"];
  if (!stops.includes("lucky-pierrot-goryokaku") || !stops.includes("lagent-hakodate-ekimae")
      || !stops.some(id => ["goryokaku", "goryokaku-tower"].includes(id))
      || stops.some(id => !coreIds.includes(id)) || new Set(stops).size !== stops.length) return false;
  if (Object.entries(plan).some(([day, ids]) => Number(day) !== 8 && ids.includes("goryokaku-tower"))) return false;
  const ordered = coreIds.filter(id => id === "goryokaku-tower" || stops.includes(id));
  if (planStopsEqual(stops, ordered)) return false;
  plan[8] = ordered;
  return true;
}

function migrateOnsenLunchPlan(plan) {
  if (!plan[4].includes("tenkatsu-honten-muroran")) return false;
  const hasStreet = Object.values(plan).some(ids => ids.includes("noboribetsu-onsen-street"));
  plan[4] = plan[4].flatMap(id => id === "tenkatsu-honten-muroran" ? (hasStreet ? [] : ["noboribetsu-onsen-street"]) : [id]);
  return true;
}

function migrateDayFiveParkMeetingPlan(plan) {
  const id = "shiroi-koibito-park";
  if (!Array.isArray(plan[5])) return false;
  let changed = false;
  // The requested D5 meeting moves only this place; retain all other custom stops.
  for (const key of Object.keys(plan)) {
    if (Number(key) !== 5 && Array.isArray(plan[key]) && plan[key].includes(id)) {
      plan[key] = plan[key].filter(stopId => stopId !== id);
      changed = true;
    }
  }
  if (plan[5].includes(id)) return changed;
  const anchor = plan[5].includes("unagi-nakajima") ? "unagi-nakajima" : "nakajima-park";
  const at = plan[5].indexOf(anchor);
  plan[5].splice(at < 0 ? plan[5].length : at + 1, 0, id);
  return true;
}

function migrateDaySevenRoutePlan(plan) {
  const formerOrder = ["toyako-lake", "makkari-village", "silo-observatory", "konpira-crater-view", "toya-kohan-tei"];
  // Update the known old template without replacing a custom D7 itinerary.
  if (!planStopsEqual(plan[7], formerOrder)) return false;
  plan[7] = [...winterTemplate[7]];
  return true;
}

function migrateDayTwoSceneryPlan(plan) {
  if (!Array.isArray(plan[2]) || !plan[2].includes("furano-field")) return false;
  plan[2] = plan[2].filter(id => id !== "furano-field");
  return true;
}

function loadPlan() {
  const snapshot = loadLocalSnapshot();
  const stored = snapshot ? JSON.stringify(snapshot.plan) : readLocalStorage(storageKey);
  if (!stored) {
    return createDefaultPlan();
  }

  try {
    const storedTemplateVersion = snapshot?.templateVersion || readLocalStorage(planTemplateVersionKey);
    if (![...previousPlanTemplateVersions, nightReviewTemplateVersion, goryokakuPriorityTemplateVersion, towerNightTemplateVersion, dayFiveParkMeetingTemplateVersion, daySevenRouteTemplateVersion, currentPlanTemplateVersion].includes(storedTemplateVersion)) {
      return createDefaultPlan();
    }

    const parsed = JSON.parse(stored);
    const plan = Object.keys(winterTemplate).reduce((accumulator, key) => {
      const day = Number(key);
      accumulator[day] = Array.isArray(parsed[day]) ? parsed[day].filter((id) => spotById(id)) : [];
      return accumulator;
    }, {});
    const normalizedChanged = Object.keys(winterTemplate).some((key) => {
      const day = Number(key);
      return !planStopsEqual(Array.isArray(parsed[day]) ? parsed[day] : [], plan[day]);
    });
    loadedPlanNeedsSave = loadedPlanNeedsSave || normalizedChanged;
    loadedPlanNeedsSync = loadedPlanNeedsSync || normalizedChanged;

    if (previousPlanTemplateVersions.includes(storedTemplateVersion)) {
      loadedPlanNeedsSave = true;
      // The 9/30 template already had check-ins. Do not run older hotel/AEON insertion again.
      const legacyChanged = ![hotelCheckInTemplateVersion, itineraryOptionsTemplateVersion, dayEightRoutingTemplateVersion, dayTwoEightRoutingTemplateVersion, dayNineHachimanzakaTemplateVersion].includes(storedTemplateVersion) && migratePreviousTemplate(plan);
      const optionsChanged = ![itineraryOptionsTemplateVersion, dayEightRoutingTemplateVersion, dayTwoEightRoutingTemplateVersion, dayNineHachimanzakaTemplateVersion].includes(storedTemplateVersion) && migrateHakodateOptions(plan);
      const dayNineChanged = storedTemplateVersion !== dayNineHachimanzakaTemplateVersion && migrateDayNineHachimanzaka(plan);
      const dayTwoChanged = storedTemplateVersion !== dayNineHachimanzakaTemplateVersion && migrateDayTwoChurchBackup(plan);
      const dayFiveChanged = storedTemplateVersion !== dayNineHachimanzakaTemplateVersion && migrateDayFiveNakajima(plan);
      const nightChanged = migrateNightReviewPlan(plan);
      const migrationChanged = legacyChanged || optionsChanged || dayNineChanged || dayTwoChanged || dayFiveChanged || nightChanged;
      loadedPlanNeedsSync = normalizedChanged || migrationChanged;
    }

    if (![dayFiveParkMeetingTemplateVersion, daySevenRouteTemplateVersion, currentPlanTemplateVersion].includes(storedTemplateVersion)) {
      loadedPlanNeedsSave = true;
      if (storedTemplateVersion !== towerNightTemplateVersion) {
        loadedPlanNeedsSync = migrateGoryokakuPriorityPlan(plan) || loadedPlanNeedsSync;
        loadedPlanNeedsSync = migrateOnsenLunchPlan(plan) || loadedPlanNeedsSync;
      }
      loadedPlanNeedsSync = migrateDayFiveParkMeetingPlan(plan) || loadedPlanNeedsSync;
    }
    if (![daySevenRouteTemplateVersion, currentPlanTemplateVersion].includes(storedTemplateVersion)) {
      loadedPlanNeedsSave = true;
      loadedPlanNeedsSync = migrateDaySevenRoutePlan(plan) || loadedPlanNeedsSync;
    }
    if (storedTemplateVersion !== currentPlanTemplateVersion) {
      loadedPlanNeedsSave = true;
      loadedPlanNeedsSync = migrateDayTwoSceneryPlan(plan) || loadedPlanNeedsSync;
    }
    if ([formerDayTwoChurchBackup, previousDayTwoBackup].some(ids => planStopsEqual(plan[2], ids))) {
      plan[2] = plan[2].filter(id => id !== "shiroi-koibito-park");
      loadedPlanNeedsSave = true;
      loadedPlanNeedsSync = true;
    }
    if (!loadSyncCode() && planStopsEqual(plan[3], formerDayThreeDefault)
      && !Object.values(plan).some(ids => ids.includes("otaru-gunjo-sui") || ids.includes("sandria-honten"))) {
      plan[3] = [...winterTemplate[3]];
      loadedPlanNeedsSave = true;
    }
    const beforeRequiredStops = JSON.stringify(plan);
    ensureRequiredStops(plan);
    loadedPlanNeedsSync = loadedPlanNeedsSync || beforeRequiredStops !== JSON.stringify(plan);
    return plan;
  } catch {
    return createDefaultPlan();
  }
}

function readLocalStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function loadLocalSnapshot() {
  try {
    const snapshot = JSON.parse(readLocalStorage(localSnapshotKey) || "null");
    return snapshot?.version === 1 && snapshot.plan && snapshot.mealPlan
      && [...previousPlanTemplateVersions, nightReviewTemplateVersion, goryokakuPriorityTemplateVersion, towerNightTemplateVersion, dayFiveParkMeetingTemplateVersion, daySevenRouteTemplateVersion, currentPlanTemplateVersion].includes(snapshot.templateVersion)
      ? snapshot : null;
  } catch {
    return null;
  }
}

function savePlan(savedAt = new Date().toISOString()) {
  try {
    // A single write keeps the plan, meals and pending flag together on reload.
    window.localStorage.setItem(localSnapshotKey, JSON.stringify({
      version: 1,
      plan: state.plan,
      mealPlan: state.mealPlan,
      templateVersion: currentPlanTemplateVersion,
      savedAt,
      cloudPending: state.cloudPending,
      syncCode: state.syncCode,
      basePlan: cloud.baseCode === state.syncCode ? cloud.basePlan : null
    }));
    state.lastSavedAt = savedAt;
    state.dirty = false;
  } catch (error) {
    state.dirty = true;
    console.warn("Local plan save failed", error);
    return false;
  }

  // Older versions can still read these keys; the complete snapshot is authoritative.
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(state.plan));
    window.localStorage.setItem(mealPlanKey, JSON.stringify(state.mealPlan));
    window.localStorage.setItem(planTemplateVersionKey, currentPlanTemplateVersion);
    window.localStorage.setItem(savedAtKey, savedAt);
    if (state.cloudPending) window.localStorage.setItem(cloudPendingKey, "1");
    else window.localStorage.removeItem(cloudPendingKey);
  } catch {
    // The complete snapshot above already saved successfully.
  }
  return true;
}

function loadSavedAt() {
  return loadLocalSnapshot()?.savedAt || readLocalStorage(savedAtKey) || "";
}

function loadSyncCode() {
  return readLocalStorage(syncCodeKey) || loadLocalSnapshot()?.syncCode || "";
}

function loadCloudPending() {
  const snapshot = loadLocalSnapshot();
  return loadedPlanNeedsSync || (snapshot ? snapshot.cloudPending === true : readLocalStorage(cloudPendingKey) === "1");
}

function getOrCreateClientId() {
  const existing = readLocalStorage(syncClientIdKey);
  if (existing) {
    return existing;
  }

  const newId = `client-${Math.random().toString(36).slice(2, 10)}`;
  try {
    window.localStorage.setItem(syncClientIdKey, newId);
  } catch {
    // Cloud sync can still use a session client ID when device storage is blocked.
  }
  return newId;
}

const state = {
  selectedDay: 1,
  search: "",
  spotArea: "all",
  spotCategory: "all",
  spotPage: 0,
  summaryMode: "day",
  alternativePreview: "B",
  focusId: spots[0].id,
  plan: loadPlan(),
  mealPlan: loadMealPlan(),
  dragging: null,
  carModel: fixedCarModel,
  dirty: false,
  editRevision: 0,
  cloudPending: loadCloudPending(),
  lastSavedAt: loadSavedAt(),
  syncCode: loadSyncCode(),
  pendingChangeSummary: "初始化行程",
  pendingChangeDetail: "套用目前規劃",
  changeLog: []
};

const dom = {
  searchInput: document.getElementById("search-input"),
  dayTabs: document.getElementById("day-tabs"),
  itineraryList: document.getElementById("itinerary-list"),
  dayTimingDraft: document.getElementById("day-timing-draft"),
  dayDeparture: document.getElementById("day-departure"),
  itineraryDropzone: document.getElementById("itinerary-dropzone"),
  spotGrid: document.getElementById("spot-grid"),
  spotAreaTabs: document.getElementById("spot-area-tabs"),
  spotCategoryTabs: document.getElementById("spot-category-tabs"),
  spotPagination: document.getElementById("spot-pagination"),
  dayNote: document.getElementById("day-note"),
  metricDays: document.getElementById("metric-days"),
  metricSpots: document.getElementById("metric-spots"),
  metricSeason: document.getElementById("metric-season"),
  focusArea: document.getElementById("focus-area"),
  focusCopy: document.getElementById("focus-copy"),
  styleValue: document.getElementById("style-value"),
  routeValue: document.getElementById("route-value"),
  carModelValue: document.getElementById("car-model-value"),
  updatedValue: document.getElementById("updated-value"),
  focusTag: document.getElementById("focus-tag"),
  focusTitle: document.getElementById("focus-title"),
  focusDesc: document.getElementById("focus-desc"),
  focusMeta: document.getElementById("focus-meta"),
  focusPractical: document.getElementById("focus-practical"),
  changeLogGrid: document.getElementById("change-log-grid"),
  stayGrid: document.getElementById("stay-grid"),
  savePlanBtn: document.getElementById("save-plan-btn"),
  printPlanBtn: document.getElementById("print-plan-btn"),
  printReport: document.getElementById("print-report"),
  saveStatus: document.getElementById("save-status"),
  localSaveStatus: document.getElementById("local-save-status"),
  retryLocalSaveBtn: document.getElementById("retry-local-save-btn"),
  syncCodeInput: document.getElementById("sync-code-input"),
  connectSyncBtn: document.getElementById("connect-sync-btn"),
  syncStatus: document.getElementById("sync-status"),
  uiMessage: document.getElementById("ui-message"),
  mealSlots: document.getElementById("meal-slots"),
  mealProgress: document.getElementById("meal-progress")
};

let uiMessageTimer = null;
const savedCloudSnapshot = loadLocalSnapshot();

const cloud = {
  initialized: false,
  connecting: false,
  initializationPromise: null,
  configured: false,
  db: null,
  modules: null,
  unsubscribe: null,
  activeCode: "",
  connectionAttempt: 0,
  pendingTimer: null,
  pushInFlight: false,
  applyingRemote: false,
  clientId: getOrCreateClientId(),
  version: 0,
  syncedRevision: 0,
  baseCode: savedCloudSnapshot?.syncCode || "",
  basePlan: savedCloudSnapshot?.basePlan ? getRemoteCloudPlan({ plan: savedCloudSnapshot.basePlan }) : null,
  deferredRemote: null,
  conflict: null,
  hasSynced: false
};

function getEditorLabel() {
  return cloud.clientId.replace("client-", "裝置-");
}

const disclosureState = new Map();
let undoAction = null;

function disclosureIsOpen(key, defaultOpen = false) {
  return disclosureState.has(key) ? disclosureState.get(key) : defaultOpen;
}

function bindDisclosures(container) {
  container.querySelectorAll("details[data-disclosure]").forEach((details) => {
    details.addEventListener("toggle", () => {
      if (details.isConnected) disclosureState.set(details.dataset.disclosure, details.open);
    });
  });
}

function scrollToSection(element) {
  element?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
}

function ticketInfoHtml(spot, showDetails = false) {
  const logistics = getSpotLogistics(spot.id);
  if (!logistics?.tickets) return "";
  const summary = `<p class="spot-extra"><strong>票券：</strong>${escapeHtml(logistics.tickets)}</p>`;
  if (!showDetails) return summary;
  return `${summary}
    ${logistics.ticketNotes ? `<p><strong>購票提醒：</strong>${escapeHtml(logistics.ticketNotes)}</p>` : ""}
    ${logistics.ticketUrl ? `<p><a class="map-link" href="${escapeHtml(logistics.ticketUrl)}" target="_blank" rel="noopener noreferrer">官方資訊（${escapeHtml(logistics.checkedAt || "2026/10/6")} 查核）</a></p>` : ""}
  `;
}

function practicalOptionsHtml(spot) {
  const logistics = getSpotLogistics(spot.id);
  if (!logistics) return "";
  return `
    ${logistics.departures ? `<p><strong>參考班次（非 2027 元旦確定班表）：</strong></p><ul>${logistics.departures.map((departure) => `<li>${escapeHtml(departure)}</li>`).join("")}</ul><p>${escapeHtml(logistics.departureNote)}</p>` : ""}
    ${logistics.infoUrl ? `<p><a class="map-link" href="${escapeHtml(logistics.infoUrl)}" target="_blank" rel="noopener noreferrer">官方資訊（${escapeHtml(logistics.checkedAt || "2026/10/11")} 查閱）</a></p>` : ""}
    ${logistics.foodUrl ? `<p><a class="map-link" href="${escapeHtml(logistics.foodUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(logistics.foodUrlLabel || "店家特色資訊")}</a></p>` : ""}
  `;
}

function inlineSpotDetailsHtml(spot, day, index) {
  const logistics = getSpotLogistics(spot.id);
  const transport = index >= 0
    ? getDriveInfoForStop(day, index, spot.id)
    : "加入當日行程後，可查看接續交通。";
  return `
    <p><strong>看點：</strong>${escapeHtml(spot.best)}</p>
    ${ticketInfoHtml(spot, true)}
    ${logistics?.hours ? `<p><strong>營業資訊：</strong>${escapeHtml(logistics.hours)}</p>` : ""}
    ${logistics?.access ? `<p><strong>交通建議：</strong>${escapeHtml(logistics.access)}</p>` : ""}
    ${practicalOptionsHtml(spot)}
    <p>${escapeHtml(transport)}</p>
    ${stopTransportHtml(day, index, spot.id)}
    ${dayTenMorningBackupHtml(day, spot.id)}
    ${plannedDrivingRouteHtml(day, index, spot.id)}
    <p class="inline-detail-note">票價、營業時間與交通班次，請以官方最新公告為準。</p>
  `;
}

function bindPlacePanels(container) {
  container.querySelectorAll("[data-details-toggle], [data-adjust-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      const open = button.getAttribute("aria-expanded") !== "true";
      panel.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
      disclosureState.set(button.dataset.disclosureKey, open);
      button.textContent = button.hasAttribute("data-details-toggle")
        ? (open ? "收合細節" : "看細節")
        : (open ? "收合調整" : "調整");
    });
  });
}

function dismissUndo() {
  undoAction = null;
  document.getElementById("undo-toast").hidden = true;
  document.body.classList.remove("undo-toast-visible");
}

function offerUndo(action, message) {
  undoAction = { ...action, syncCode: state.syncCode };
  document.getElementById("undo-message").textContent = message;
  document.getElementById("undo-toast").hidden = false;
  document.body.classList.add("undo-toast-visible");
}

function restoreRemovedAction() {
  const action = undoAction;
  dismissUndo();
  if (!action || action.syncCode !== state.syncCode) return;

  if (action.kind === "spot") {
    if (Object.values(state.plan).some((list) => list.includes(action.spotId))) {
      setUiMessage("這個景點已在行程內。", "info");
      return;
    }
    const list = state.plan[action.day];
    const nextIndex = list.indexOf(action.nextId);
    const previousIndex = list.indexOf(action.previousId);
    const index = nextIndex >= 0 ? nextIndex : previousIndex >= 0 ? previousIndex + 1 : Math.min(action.index, list.length);
    list.splice(index, 0, action.spotId);
    state.focusId = action.spotId;
    recordChange("復原移除景點", `Day ${action.day}：${spotById(action.spotId)?.name || action.spotId}`);
  } else {
    if (!isMealEntryDefault(state.mealPlan[action.day][action.slotId], action.slotId)) {
      setUiMessage("這餐已有新的安排，請保留目前內容。", "info");
      return;
    }
    state.mealPlan[action.day][action.slotId] = action.entry;
    recordChange("復原餐食安排", `Day ${action.day}`);
  }
  state.selectedDay = action.day;
  state.summaryMode = "day";
  markDirty();
  render();
  window.requestAnimationFrame(() => {
    const target = action.kind === "spot"
      ? dom.itineraryList.querySelector(`[data-spot-id="${action.spotId}"]`)
      : document.getElementById(`meal-${action.day}-${action.slotId}-title`);
    scrollToSection(target);
  });
}

function recordChange(summary, detail = "") {
  state.pendingChangeSummary = summary;
  state.pendingChangeDetail = detail;
}

function getMapUrl(spot) {
  const query = drivingPlaceOverrides[spot.id] || `${spot.name} ${spot.area} 北海道`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function getDayOneNavigationMode(spotId) {
  return dayOneTimingDraft[spotId]?.navigationMode
    || (["ginneko-asahikawa", "jiyuken-asahikawa", "feeeal-asahikawa", "kinkarou-ichijo-asahikawa"].includes(spotId) ? "walking" : "");
}

function getDaySixTransport(day, index, spotId) {
  const stops = state.plan[day] || [];
  if (day !== 6 || index < 0 || stops[index] !== spotId) return null;
  const previous = stops[index - 1];
  const walk = (text, label, destination) => ({ text, label, destination, mode: "walking" });
  const rail = (text, origin, destination) => ({ text, label: "② 查看這段地鐵路線", origin, destination, mode: "transit" });
  const eastOffice = "東区役所前駅 4番出入口 札幌";
  const hosui = "豊水すすきの駅 2番出入口 札幌";
  const museum = "サッポロビール博物館 札幌市東区北7条東9丁目1-1";
  const toriton = "回転寿しトリトン 北8条光星店 札幌市東区北8条東5丁目19-1";
  const walkingGuide = (summary, steps) => ({ summary, steps });
  const susukino = "すすきの駅 4番出入口 札幌市営地下鉄南北線";
  const sapporo = "さっぽろ駅 南北線 札幌";
  const sapporoEast = "さっぽろ駅 東豊線 札幌";
  if (index === 0 && sapporoStationShoppingIds.includes(spotId)) {
    return {
      summary: "南北線往麻生｜薄野 N08 → さっぽろ N06",
      boarding: { label: "走到薄野站 4 號入口", destination: susukino },
      steps: [
        walk("從 APA 步行到薄野站 4 號入口。", "步行到薄野站", susukino),
        rail("搭南北線往「麻生」，2 站到「さっぽろ N06」。", susukino, sapporo),
        walk("出閘後沿 JR 札幌站／百貨指標走。寶可夢中心位在大丸 8F。", "步行到購物點", drivingPlaceOverrides[spotId] || spotById(spotId).name + " 札幌")
      ]
    };
  }
  if (spotId === "sapporo-beer-museum" && sapporoStationShoppingIds.includes(previous)) {
    return {
      summary: "東豐線往栄町｜さっぽろ H07 → 東区役所前 H05",
      boarding: { label: "走到札幌站東豐線入口", destination: sapporoEast },
      steps: [
        walk("約 11:35 離開札幌站購物區，沿地下鐵「東豊線」指標走到さっぽろ H07。", "步行到札幌站東豐線", sapporoEast),
        rail("搭東豐線往「栄町」，2 站到「東区役所前 H05」。", sapporoEast, "東区役所前駅 札幌"),
        walk("東区役所前站 4 號出口出站，雪地步行抓 15–20 分鐘到啤酒博物館。", "步行到啤酒博物館", museum)
      ]
    };
  }
  if (spotId === "moiwa-yama" && previous === "ramen-haruka") {
    return {
      summary: "18:00出發｜市電すすきのSC23 → ロープウェイ入口SC10 → 免費接駁",
      boarding: {label:"走到薄野市電站", destination:"すすきの停留場 外回り 札幌市電"},
      steps: [
        walk("晚餐提前至17:00，18:00離開餐廳，步行到市電すすきのSC23外回り乘車處；勿走進地下鐵月台。", "① 走到市電すすきの站", "すすきの停留場 外回り 札幌市電"),
        {text:"搭外回り往静修学園前／中央図書館前方向，到ロープウェイ入口SC10下車；候車與行車先留約40分鐘，不指定尚未公告的12/28班次。",label:"② 市電到纜車入口",origin:"すすきの停留場 札幌市電",destination:"ロープウェイ入口停留場 札幌市電",mode:"transit"},
        walk("下車步行約1分鐘到免費接駁處，轉乘約2分鐘至山麓站；週一一般17:17起約15分鐘一班，冬季班次行前確認。全段先留60分鐘。", "③ 走到免費接駁乘車處", "もいわ山ロープウェイ 無料シャトルバス乗り場"),
        {text:"目標21:30回山麓；接駁回SC10，搭內回り往電車事業所前／静修学園前，到すすきの再步行回APA。冬季末班須先核對，接不上改計程車。",label:"④ 查看回薄野市電路線",origin:"ロープウェイ入口停留場 札幌市電",destination:"すすきの停留場 札幌市電",mode:"transit"}
      ],
      sourceUrl:"https://mt-moiwa.jp/access/shuttlebus-tram/"
    };
  }
  if (spotId === "toriton-kita8" && index === 0) {
    return {
      summary: "東豐線往栄町｜豊水すすきの H09 → 東区役所前 H05",
      boarding: { label: "走到豊水すすきの站", destination: hosui },
      steps: [
        walk("09:10 從 APA 出發，沿南4条向東走到豊水すすきの站 2 號入口；雪地步行先留 15–20 分鐘，進站另留約 5 分鐘。", "① 走到上車站・2 號入口", hosui),
        rail("搭東豐線往「栄町」，目標 09:37，錯過接 09:44。4 站約 8 分鐘，到「東区役所前 H05」下車。", "豊水すすきの駅 札幌", "東区役所前駅 札幌"),
        walk("從 4 號出口步行到 Toriton，雪地先留約 15 分鐘，目標 10:00–10:15 到店。11:00 開門，現場依店員指示候位。", "③ 下車後走到 Toriton", toriton)
      ],
      timetable: [["09 時", "02 · 06 · 10 · 14 · 18 · 23 · 30 · 37 · 44 · 52 · 59"]],
      timetableTitle: "豊水すすきの出發・往栄町",
      timetableUrl: "https://www.city.sapporo.jp/st/s110/94305.html",
      sourceUrl: "https://www.city.sapporo.jp/st/subway/ekikonaizu/ekikonaizu.html"
    };
  }
  if (spotId === "sapporo-beer-museum" && previous === "toriton-kita8") {
    const stop = "北8条東5丁目 バス停 北海道中央バス 札幌市東区";
    return {
      summary: "12:09 東63｜北8条東5丁目 → 12:12 アリオ札幌",
      boarding: { label: "走到北8条東5丁目站牌", destination: stop },
      steps: [
        walk("12:00 吃完就出發，目標 12:04 到站。晚入座就改搭 12:39，不趕用餐。認明東63 往「東営業所」，不要搭往札幌駅北口方向。", "① 走到北8条東5丁目", stop),
        {text: "12/28 平日參考 12:09 → 12:12，下一班 12:39 → 12:42。在アリオ札幌下車。成人 ¥240。", label: "② 查看東63 搭車路線", origin: stop, destination: "アリオ札幌 バス停 北海道中央バス", mode: "transit"},
        walk("下車後走向紅磚館，預留約 10–13 分鐘。若錯過車或雪天誤點，可從餐廳直接走約 20–25 分鐘，或四人共乘計程車。", "③ 步行到啤酒博物館", museum)
      ],
      busSchedule: "https://www.chuo-bus.co.jp/feature/dia-winter2026/pdf/sapporo_Q.pdf"
    };
  }
  if (sapporoStationShoppingIds.includes(spotId) && ["ario-sapporo", "rokkatei-ario-sapporo"].includes(previous)) {
    const naebo = "JR苗穂駅 北口 札幌";
    return {
      summary: "JR 往札幌｜苗穗 → 札幌（1 站）",
      boarding: { label: "走到 JR 苗穗站北口", destination: naebo },
      steps: [
        walk("從 Ario 循連絡通道指標走到 JR 苗穗站北口。", "① 走到 JR 苗穗站北口", naebo),
        { text: "搭往「札幌・小樽方面」、會停札幌的列車，下一站札幌下車。", label: "② 查看 JR 苗穗到札幌", origin: "JR苗穂駅 札幌", destination: "JR札幌駅", mode: "transit" },
        walk("出站後照 JR 札幌站購物區指標走。大丸和寶可夢中心在同一棟，寶可夢中心在 8F。", "③ 查看購物點", drivingPlaceOverrides[spotId] || spotById(spotId).name + " 札幌")
      ]
    };
  }
  if (spotId === "sapporo-beer-museum" && (index === 0 || previous === "apa-sapporo-susukino-ekinishi")) {
    return {
      summary: "東豐線往栄町｜豊水すすきの H09 → 東区役所前 H05",
      boarding: { label: "走到豊水すすきの站", destination: hosui },
      steps: [
        walk("10:00 從 APA 出發，沿南4条往東走到豊水すすきの站 2 號入口；雪地步行先抓 15–20 分鐘，進站另留約 5 分鐘。這是東豐線 H09，不是南北線薄野站 N08。", "① 走到上車站・2 號入口", hosui),
        rail("搭東豐線往「栄町 Sakaemachi」，4 站、車上約 8 分鐘，到「東区役所前 H05」下車；全程不用轉車。目標搭 10:29，錯過可搭下一班。", "豊水すすきの駅 札幌", "東区役所前駅 札幌"),
        walk("從東区役所前站 4 號出口出站，步行到啤酒博物館。官方平常約 10 分鐘，雪地規劃 15–20 分鐘；以 11:00 開館入場為目標。", "③ 下車後走到啤酒博物館", museum)
      ],
      timetable: [["10 時", "07 · 14 · 22 · 29 · 37 · 44 · 52 · 59"], ["11 時", "07 · 14 · 22 · 29 · 37 · 44 · 52 · 59"]],
      timetableTitle: "豊水すすきの出發・往栄町",
      timetableUrl: "https://www.city.sapporo.jp/st/time/documents/09sui.pdf",
      sourceUrl: "https://www.sapporobeer.jp/brewery/s_museum/access/"
    };
  }
  if (spotId === "ario-sapporo" && previous === "sapporo-beer-museum") {
    return walkingGuide("步行約 5–10 分鐘｜啤酒博物館 → Ario", [walk("Ario 就在博物館旁，步行進商場即可；不用等巴士。所列時間已留冬季慢行餘裕。", "步行到 Ario 札幌", "アリオ札幌 札幌市東区北7条東9丁目2-20")]);
  }
  if (spotId === "rokkatei-ario-sapporo" && previous === "ario-sapporo") {
    return walkingGuide("館內步行｜Ario 1F 六花亭", [{ text: "六花亭在 Ario 札幌 1F，依商場樓層指標前往，不用搭車。" }]);
  }
  if (spotId === "toriton-kita8" && ["ario-sapporo", "rokkatei-ario-sapporo"].includes(previous)) {
    return walkingGuide("步行約 20–30 分鐘｜Ario → Toriton 北8条光星店", [walk("離開 Ario 往西到北8条東5丁目；雪地步行先留 20–30 分鐘。這段直接走，不排巴士；路面結冰難走時可改計程車。到店先取號。", "步行到 Toriton 北8条光星店", toriton)]);
  }
  const undergroundDestinations = {
    "sapporo-pole-town": drivingPlaceOverrides["sapporo-pole-town"],
    "kinotoya-bake-pole-town": "KINOTOYA BAKE ポールタウン店 札幌",
    "3coins-pole-town": "3COINS 札幌ポールタウン店"
  };
  if (Object.hasOwn(undergroundDestinations, spotId) && sapporoStationShoppingIds.includes(previous)) {
    return walkingGuide("室內步行｜札幌站 → チ・カ・ホ → 大通・Pole Town", [
      { text: "循南北線地下鐵「さっぽろ」與「チ・カ・ホ」指標往大通，再看「ポールタウン／すすきの」指標。全段先留 15–20 分鐘，地下以現場指標為準。", label: "查看地下街目的地", destination: undergroundDestinations[spotId], mapOnly: true }
    ]);
  }
  if (Object.hasOwn(undergroundDestinations, spotId) && previous === "toriton-kita8") {
    const destination = undergroundDestinations[spotId];
    return {
      summary: "東豐線往福住｜東区役所前 H05 → 大通 H08",
      boarding: { label: "走到東区役所前站", destination: eastOffice },
      steps: [
        walk("15:30 左右吃完，步行到東区役所前站 4 號入口；雪地先留 15–20 分鐘，進站另留約 5 分鐘。", "① 走到上車站・4 號入口", eastOffice),
        rail("搭東豐線往「福住 Fukuzumi」，3 站、車上約 6 分鐘，在「大通 H08」下車。若 15:30 離店，可先抓 15:57 這班，錯過接 16:05。", "東区役所前駅 札幌", "大通駅 東豊線 札幌"),
        { text: "大通出閘後循「南北線／すすきの／ポールタウン」指標走到 Pole Town，再找店家；不用上地面。站內加地下街先留 10–15 分鐘，室內以指標為準，地圖可能無法精準定位。", label: "③ 查看地下街目的地", destination, mapOnly: true }
      ],
      timetable: [["15 時", "05 · 12 · 20 · 27 · 35 · 42 · 50 · 57"], ["16 時", "05 · 12 · 20 · 27 · 35 · 40 · 46 · 51 · 56"]],
      timetableTitle: "東区役所前出發・往福住",
      timetableUrl: "https://www.city.sapporo.jp/st/time/documents/05hiku.pdf",
      sourceUrl: "https://www.city.sapporo.jp/st/subway/jikan_kyori/jikan_kyori.html"
    };
  }
  if (spotId === "kinotoya-bake-pole-town" && previous === "sapporo-pole-town") {
    return walkingGuide("地下街步行｜Pole Town → KINOTOYA", [
      { text: "沿 Pole Town 往薄野方向走，照店家指標到 KINOTOYA。", label: "查看 KINOTOYA 位置", destination: undergroundDestinations[spotId], mapOnly: true }
    ]);
  }
  if (spotId === "3coins-pole-town" && previous === "kinotoya-bake-pole-town") {
    return walkingGuide("地下街步行約 5–10 分鐘｜KINOTOYA → 3COINS", [{ text: "兩間店都在 Pole Town，沿地下街店家指標步行即可，不用再搭地鐵。" }]);
  }
  if (spotId === "ramen-haruka" && ["3coins-pole-town", "donki-tanukikoji"].includes(previous)) {
    const approach = previous === "donki-tanukikoji" ? "從狸小路唐吉訶德往南走到南5条西3丁目的元祖拉麵橫丁" : "從 Pole Town 南端循「すすきの」標示到地面，再走到南5条西3丁目的元祖拉麵橫丁";
    const steps = [walk(`${approach}；雪地先留約 10–15 分鐘，不用搭車。`, "步行到拉麵悠", "札幌らーめん悠 南5条西3丁目 元祖ラーメン横丁")];
    if (index === stops.length - 1) steps.push(walk("吃完步行回 APA 薄野站西；雪地先留約 15–20 分鐘。若飯前先回 APA 休息，晚餐出門也可用上面的步行導航。", "晚餐後步行回 APA", drivingPlaceOverrides["apa-sapporo-susukino-ekinishi"]));
    return walkingGuide(`步行至拉麵橫丁${index === stops.length - 1 ? "｜晚餐後步行回 APA" : ""}`, steps);
  }
  return null;
}

function getHakodateTransport(day, spotId, previous) {
  const station = "函館駅前停留場 函館市電";
  const goryokaku = "五稜郭公園前停留場 函館市電";
  const jujigai = "十字街停留場 函館市電";
  const hotel = drivingPlaceOverrides["lagent-hakodate-ekimae"];
  const outbound = "搭 2 系統往「谷地頭」或 5 系統往「函館どつく前」";
  const inbound = "搭 2 或 5 系統往「湯の川」";
  const walk = (text, label, destination) => ({ text, label, destination, mode: "walking" });
  const tram = (text, origin, destination) => ({ text, label: "查看這段市電路線", origin, destination, mode: "transit" });
  const target = drivingPlaceOverrides[spotId];
  if (day === 8 && spotId === "lucky-pierrot-hakodate-station") {
    return { summary: "還車後步行｜小丑漢堡站前店", steps: [
      walk("還車後往 JR 函館站走，再往朝市方向。找 Hotel New Ohte（ホテルニューオーテ）入口，上 2 樓。", "走到站前店", target)
    ] };
  }
  if (day === 8 && spotId === "hakodate-shunka-sushi" && previous === "goryokaku-tower") {
    return { summary: "下塔後走約 5 分鐘｜回転寿司 函館 旬花", steps: [
      walk("從塔一樓正門出去，過馬路找「回転寿司 函館 旬花」獨立店面。塔內「四季海鮮 旬花」是另一間。", "走到塔對面的迴轉壽司", target)
    ] };
  }
  if (day === 9 && spotId === "kanemori-warehouse" && previous === "hachimanzaka") {
    return { summary: "沿八幡坂下坡｜步行約 15 分鐘", steps: [
      walk("面向港口沿人行道下坡，往紅磚倉庫群走。午餐在海灣附近吃，14:15 出發去纜車站。", "走到金森紅磚倉庫", target)
    ] };
  }
  if (day === 9 && spotId === "hakodate-hachimangu") {
    return { summary: "23:00 往八幡宮｜給司機看日文地址", action: "查看接送", steps: [
      {text: "先請飯店確認四人來回接送、上下車點與午夜開放。未確認或風雪太大就留在飯店。"},
      {text: "去程：函館八幡宮（函館市谷地頭町2-5）までお願いします。", label: "給司機看八幡宮位置", destination: "函館八幡宮 函館市谷地頭町2-5", mapOnly: true},
      {text: "00:45 到約好的上車點。回程：ラ・ジェント・ステイ函館駅前（若松町12-8）までお願いします。", label: "給司機看飯店位置", destination: hotel, mapOnly: true}
    ] };
  }
  if (day === 10 && spotId === "hakodate-airport" && previous === "hakodate-station-airport-bus") {
    return { summary: "11 號站牌 → 函館空港 → 國際線 1F", action: "查看搭車步驟", steps: [
      {text: "13:10 前帶齊行李，在 11 號站牌確認車頭「函館空港」。搭 13:30 帝產巴士，客滿或延誤就改搭計程車。"},
      {text: "約 13:50 抵達，拿齊行李，循「国際線／International」標示到國際線航廈 1F，找星宇 JX861 櫃檯。15:30 開櫃即報到，17:00 截止。"}
    ] };
  }
  if ((day === 9 && spotId === "goryokaku" && !previous) ||
      (day === 8 && ["goryokaku", "goryokaku-tower"].includes(spotId) &&
       ["lucky-pierrot-hakodate-station", "lagent-hakodate-ekimae"].includes(previous))) {
    const destination = drivingPlaceOverrides[spotId] || "五稜郭公園 正面広場 函館";
    return {
      summary: "市電往湯の川｜函館駅前 → 五稜郭公園前",
      boarding: { label: "走到函館站前市電站", destination: station },
      steps: [
        walk(day === 9 ? "08:00 從飯店走到站前廣場，找路面市電「函館駅前」往湯の川月台。" : "吃完下樓走回站前廣場，找路面市電「函館駅前」往湯の川月台。不用進 JR 閘門。", "步行到函館駅前電停", station),
        tram(inbound + "，共 8 站。過「中央病院前」後按鈴，下一站「五稜郭公園前」下車。", station, goryokaku),
        walk(spotId === "goryokaku" ? "沿五稜郭塔方向走約 15–20 分鐘，到塔旁的公園正面廣場，過橋入園。09:45 沿原路回電停。" : "循五稜郭塔指標走約 15–20 分鐘，從塔正門進入一樓售票處。", spotId === "goryokaku" ? "下車後走到公園入口" : "下車後走到塔正門", destination)
      ]
    };
  }
  if (day === 8 && spotId === "lagent-hakodate-ekimae" && previous === "hakodate-shunka-sushi") {
    return {
      summary: "晚餐後搭市電｜五稜郭公園前 → 函館駅前",
      boarding: { label: "走到五稜郭公園前電停", destination: goryokaku },
      steps: [
        walk("吃完旬花，走回「五稜郭公園前」電停，雪地先留 15–20 分鐘。", "步行到五稜郭公園前電停", goryokaku),
        tram(outbound + "，共 8 站。過「松風町」後按鈴，下一站「函館駅前」下車。", goryokaku, station),
        walk("下車後步行回 La’gent Stay 辦理入住。", "步行回 La’gent Stay", hotel)
      ]
    };
  }
  if (day === 9 && spotId === "hachimanzaka" && (!previous || previous === "goryokaku")) {
    const fromPark = previous === "goryokaku";
    const origin = fromPark ? goryokaku : station;
    const label = fromPark ? "五稜郭公園前" : "函館駅前";
    const suehirocho = "末広町停留場 函館市電";
    return {
      summary: "搭 5 系統往函館どつく前｜" + label + " → 末広町",
      boarding: { label: "走到" + label + "電停", destination: origin },
      steps: [
        walk(fromPark ? "09:45 離園，原路走 15–20 分鐘回電停，搭往函館駅前方向的 5 系統，不搭 2 系統。" : "從飯店步行到函館駅前電停。", "步行到" + label + "電停", origin),
        tram("搭 5 系統往「函館どつく前」。" + (fromPark ? "經過函館駅前不用下車，直達「末広町」（共 12 站）。" : "坐 4 站到「末広町」。") + "過「十字街」後按鈴，下一站下車。", origin, suehirocho),
        walk("下車後沿八幡坂上坡到拍照點。積雪先留 15 分鐘。", "下車後步行去八幡坂", "八幡坂 函館")
      ]
    };
  }
  if (day === 9 && spotId === "hakodate-mt" && previous === "kanemori-warehouse") {
    return {
      summary: "金森 → 纜車山麓站｜下山搭市電回飯店",
      steps: [
        walk("14:15 從金森往山側上坡，循ロープウェイ指標，14:45 到山麓站購票。12/31 纜車末班上山 17:30、下山 19:00；依行程 17:00 開始排隊下山。", "步行到函館山纜車山麓站", drivingPlaceOverrides[spotId]),
        walk("回到山麓站後，沿坡走到「十字街」市電站。路面滑或排隊太久時可從山麓站搭計程車回飯店。", "下山後步行到十字街電停", jujigai),
        tram(inbound + "，坐 3 站。過「市役所前」後按鈴，下一站「函館駅前」下車。", jujigai, station),
        walk("步行回飯店附近吃飯、休息。午夜初詣的來回計程車，白天先請飯店協助確認。", "步行回 La’gent Stay", hotel)
      ]
    };
  }
  if (day === 10 && spotId === "motomachi" && (!previous || previous === "morning-market")) {
    return {
      summary: "先退房寄行李｜函館駅前 → 十字街",
      boarding: { label: "走到函館站前市電站", destination: station },
      steps: [
        walk("朝市後先回飯店，10:15 前退房寄放行李。", "步行回飯店退房", hotel),
        walk("寄好行李再走到路面上的「函館駅前」市電站。", "步行到函館駅前電停", station),
        tram(outbound + "，搭 3 站。過「魚市場通」後按鈴，在「十字街」下車。", station, jujigai),
        walk("下車後步行上坡逛元町，11:45 往回走。", "下車後步行逛元町", "函館 元町 カトリック元町教会")
      ]
    };
  }
  if (day === 10 && spotId === "hakodate-station-airport-bus" && previous === "motomachi") {
    return {
      summary: "11:45 元町折返｜市電回站前 → 取行李 → 11 號站牌",
      steps: [
        walk("11:45 沿坡從元町走回「十字街」市電站。", "步行到十字街電停", jujigai),
        tram(inbound + "，坐 3 站。過「市役所前」後按鈴，下一站「函館駅前」下車。", jujigai, station),
        walk("先回 La’gent Stay 取齊行李。", "回飯店取行李", hotel),
        walk(`13:10 前帶齊行李到函館站前巴士總站 11 號。首選 ${dayTenBusTime} 搭函館帝產巴士；客滿或延誤就改計程車去機場。`, "走到機場巴士 11 號站牌", drivingPlaceOverrides[spotId])
      ]
    };
  }
  return null;
}

function getStopTransport(day, index, spotId, skipNakajimaPark = false, previousOverride) {
  const stops = state.plan[day] || [];
  if (index < 0 || stops[index] !== spotId) return null;
  const previous = previousOverride ?? stops[index - 1];
  if (day >= 8) return getHakodateTransport(day, spotId, previous);
  if (day !== 5) return getDaySixTransport(day, index, spotId);
  const susukino = "すすきの駅 4番出入口 札幌市営地下鉄南北線";
  const nakajima = "中島公園駅 札幌市営地下鉄南北線";
  const sapporo = "さっぽろ駅 札幌市営地下鉄南北線";
  const odori = "大通駅 札幌市営地下鉄";
  const miyanosawa = "宮の沢駅 札幌市営地下鉄東西線";
  const walk = (text, label, destination) => ({ text, label, destination, mode: "walking" });
  const train = (text, label, origin, destination) => ({ text, label, origin, destination, mode: "transit" });

  const bookedMaruyama = stops.includes("tokuju-n-place");
  const maruyama = "円山公園駅 札幌市営地下鉄東西線";
  const kita12 = "北12条駅 札幌地下鉄南北線";
  if (spotId === "hokkaido-university" && previous === "unagi-nakajima") {
    return {
      summary: "南北線往麻生｜中島公園 N09 → 北12条 N05",
      boarding: { label: "走到中島公園站", destination: nakajima },
      steps: [
        walk("午餐後步行回中島公園站。", "步行到中島公園站", nakajima),
        train("搭南北線往「麻生」，4 站到「北12条 N05」。", "查看到北12条的地鐵路線", nakajima, kita12),
        walk("從北12条站走到北13条門，雪地先留 10–15 分鐘。進校門後沿主路朝古河講堂與中央草坪方向走。", "步行到北大北13条門", drivingPlaceOverrides[spotId])
      ]
    };
  }

  const fromApa = index === 0 || previous === "apa-sapporo-susukino-ekinishi";
  const directLunch = spotId === "unagi-nakajima" && (fromApa
    || (skipNakajimaPark && previous === "nakajima-park" && (index === 1 || stops[index - 2] === "apa-sapporo-susukino-ekinishi")));
  if ((spotId === "nakajima-park" && fromApa) || directLunch) {
    return {
      summary: "南北線往真駒内｜薄野 N08 → 中島公園 N09",
      boarding: { label: "走到薄野站 4 號入口", destination: susukino },
      steps: [
        walk(directLunch ? "如果還在 APA，保留約 20 分鐘搭車和步行，沿南4条往東走約 5 分鐘到薄野站 4 號入口。" : "10:00 從 APA 出發，沿南4条往東走約 5 分鐘到薄野站 4 號入口，雪天加留步行時間。", "步行到薄野站", susukino),
        train(`搭南北線往「真駒内（Makomanai）」，坐 1 站約 2 分鐘，在「中島公園 N09」下車${directLunch ? "。" : "，從 1 號出口到公園北側。"}`, "查看薄野到中島公園", susukino, nakajima),
        directLunch
          ? walk("從中島公園站步行約 2 分鐘到 Hotel Mystays Premier Sapporo Park 2F。若已在車站附近，可直接用這個步行導航。", "步行到うなぎ仲じま", drivingPlaceOverrides["unagi-nakajima"])
          : { text: "公園北側逛到 11:00，步行到飯店 2F 的うなぎ仲じま，目標 11:20 到店，11:30 已訂位。風雪大可從 APA 搭同一段地鐵直接去餐廳。" }
      ]
    };
  }
  if (spotId === "daimaru-sapporo" && previous === "unagi-nakajima") {
    return {
      summary: "南北線往麻生｜中島公園 N09 → 札幌 N06",
      boarding: { label: "走到中島公園站", destination: nakajima },
      steps: [
        walk("午餐後步行約 2 分鐘回中島公園站。", "步行到中島公園站", nakajima),
        train("搭南北線往「麻生（Asabu）」，3 站約 5 分鐘到「さっぽろ N06」。出閘後沿 JR 札幌站／大丸指標走，進大丸後上 8F 到寶可夢中心。", "查看中島公園到札幌", nakajima, sapporo)
      ]
    };
  }
  const miyanosawaEntrance = "宮の沢駅 5番出入口 札幌";
  const parkReturnSteps = (dinnerId) => {
    const toMiyanosawa = walk("從白色戀人公園步行到宮の沢站 5 號入口。", "回程步行到宮の沢站", miyanosawaEntrance);
    if (dinnerId === "tokuju-n-place") return [
      walk("16:40 離園，走回宮の沢站 5 號入口，雪地留 10–15 分鐘。", "步行到宮の沢站", miyanosawaEntrance),
      train("搭東西線往新さっぽろ，5 站直達円山公園 T06，免轉車。", "宮の沢 → 円山公園", miyanosawa, maruyama),
      walk("循 6 號出口直通 MARUYAMA CLASS，上 3F 到德壽。17:20 到店，17:30 已訂位。", "查看圓山店位置", drivingPlaceOverrides[dinnerId])
    ];
    if (dinnerId === "tokuju-k-place") return [
      toMiyanosawa,
      train("東西線往「新さっぽろ」，在大通 T09 下車，轉南北線。", "查看宮の沢到大通", miyanosawa, odori),
      train("南北線往「麻生」，1 站到さっぽろ N06。", "查看大通到札幌站", odori, sapporo),
      walk("循 14 號出口到カメイ札幌駅前ビル，上 10F。", "步行到德壽 K-place", drivingPlaceOverrides[dinnerId])
    ];
    if (["tamura-odori-bisse", "gourmands-ito"].includes(dinnerId)) return [
      toMiyanosawa,
      train("搭東西線往「新さっぽろ」，8 站到大通 T09 下車。", "查看宮の沢到大通", miyanosawa, odori),
      dinnerId === "tamura-odori-bisse"
        ? walk("出閘後循地下通道的大通 BISSE 指標進樓，上 4F 到田村。", "步行到大通 BISSE 田村", drivingPlaceOverrides[dinnerId])
        : walk("出閘後沿 Pole Town 往薄野走，從狸小路出口上地面。餐廳在南3条西3丁目8 克美ビル 1F。", "步行到グルマンズいとう", drivingPlaceOverrides[dinnerId])
    ];
    return [
      toMiyanosawa,
      train("搭東西線往「新さっぽろ」到大通，轉南北線往「真駒内」，在薄野 N08 下車，走 4 號出口回 APA。", "查看回薄野地鐵路線", miyanosawa, susukino)
    ];
  };
  if (spotId === "maruyama-class" && previous === "tokuju-n-place") {
    return {
      summary: "同棟逛街後回 APA｜円山公園 → 大通 → 薄野",
      steps: [
        {text: "一般商店先逛到 20:00，1F MaxValu 採買後從 6 號入口回地鐵。"},
        train("搭東西線往新さっぽろ，3 站至大通 T09。", "円山公園 → 大通", maruyama, odori),
        train("站內轉南北線往真駒内，1 站到薄野 N08，走 4 號出口。", "大通 → 薄野", odori, susukino),
        walk("沿南4条往西步行回 APA 薄野站西。", "步行回 APA", drivingPlaceOverrides["apa-sapporo-susukino-ekinishi"])
      ]
    };
  }
  const dinnerSummaries = {
    "tokuju-n-place": "16:40 離園｜宮の沢 → 円山公園 6 號出口 → 3F 德壽",
    "tokuju-k-place": "白色戀人 → 大通轉南北線 → 札幌站 → 德壽",
    "tamura-odori-bisse": "白色戀人 → 東西線到大通 → BISSE 4F 田村",
    "gourmands-ito": "白色戀人 → 東西線到大通 → Pole Town → グルマンズいとう"
  };
  if (previous === "shiroi-koibito-park" && dinnerSummaries[spotId]) {
    return {
      summary: dinnerSummaries[spotId],
      boarding: { label: "走到宮の沢站 5 號入口", destination: miyanosawaEntrance },
      steps: parkReturnSteps(spotId)
    };
  }
  if (spotId === "totori-honten" && previous === "shiroi-koibito-park") {
    return {
      summary: "白色戀人 → 大通轉南北線 → 薄野 → トトリ",
      boarding: { label: "走到宮の沢站 5 號入口", destination: miyanosawaEntrance },
      steps: [
        ...parkReturnSteps(),
        walk("可先回 APA 放東西，再步行到南5条西7丁目トトリ本店。19:30 暫定，四人尚未訂位。", "步行到トトリ本店", drivingPlaceOverrides[spotId])
      ]
    };
  }
  if (previous === "shiroi-koibito-park" && ["tanukikoji-shopping-street", "cocono-susukino"].includes(spotId)) {
    return { summary: "先搭地鐵回薄野，吃完晚餐再逛街", steps: parkReturnSteps() };
  }
  if (spotId === "shiroi-koibito-park" && ["daimaru-sapporo", "pokemon-center-sapporo", "stellar-place", "tokyu-sapporo", "unagi-nakajima", "nakajima-park", "hokkaido-university"].includes(previous)) {
    const fromNakajima = ["unagi-nakajima", "nakajima-park"].includes(previous);
    const fromUniversity = previous === "hokkaido-university";
    const boarding = fromUniversity
      ? { label: "走到北12条站", destination: kita12 }
      : fromNakajima
        ? { label: "走到中島公園站", destination: nakajima }
        : { label: "走到札幌地鐵站", destination: sapporo };
    return {
      summary: "地鐵在大通轉東西線｜搭到宮之澤 T01",
      boarding,
      steps: [
        walk(fromUniversity ? (bookedMaruyama ? "14:15" : "14:40") + " 左右離開北大，步行到北12条站。" : fromNakajima ? "先走到中島公園站。" : "離開札幌站購物區，沿地下鐵「南北線」指標走到さっぽろ N06。", boarding.label, boarding.destination),
        train(fromUniversity ? "搭南北線往真駒内，2 站到大通 N07。" : fromNakajima ? "搭南北線往麻生，2 站到大通 N07。" : "搭南北線往「真駒内」，1 站到大通 N07。", "查看南北線到大通", boarding.destination, odori),
        train("在大通站內轉東西線 T09 往「宮の沢」，搭 8 站約 16 分鐘，在終點 T01 下車。", "查看大通到宮之澤", odori, miyanosawa),
        walk("從宮之澤站 5 號出口去白色戀人公園，雪天步行先抓 10–15 分鐘。從 Welcome Gate 入園，16:00 起看燈。", "步行到白色戀人公園", "白い恋人パーク ウェルカムゲート 札幌"),
        ...parkReturnSteps(stops[index + 1])
      ]
    };
  }
  return null;
}

function daySixStepUrl(step) {
  if (!step.destination) return "";
  if (step.mapOnly) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(step.destination)}`;
  return `https://www.google.com/maps/dir/?api=1&${step.origin ? `origin=${encodeURIComponent(step.origin)}&` : ""}destination=${encodeURIComponent(step.destination)}&travelmode=${step.mode}${step.mode === "walking" ? "&dir_action=navigate" : ""}`;
}

function stopTransportHtml(day, index, spotId, skipNakajimaPark = false, previousOverride) {
  const guide = getStopTransport(day, index, spotId, skipNakajimaPark, previousOverride);
  if (!guide) return "";
  const usesTransit = guide.steps.some(step => step.mode === "transit");
  const tramTip = day >= 8 && usesTransit ? '<p class="day-six-timetable">市電中門上車。交通 IC 卡上下車各刷一次。付現上車抽整理券，下車先投券、再付剛好車資，不找零。聽到目的站廣播就按下車鈴。</p>' : "";
  return `<details class="day-six-transport"><summary>${escapeHtml(guide.summary)}<span>${guide.action || (guide.timetable ? "查看搭車步驟與班次" : guide.boarding || usesTransit ? "查看搭車步驟" : "查看步行方式")}</span></summary>
    <ol>${guide.steps.map(step => `<li><p>${escapeHtml(step.text)}</p>${step.destination ? `<a class="small-button map-link" href="${escapeHtml(daySixStepUrl(step))}" target="_blank" rel="noopener noreferrer">${escapeHtml(step.label)}</a>` : ""}</li>`).join("")}</ol>
    ${tramTip}
    ${guide.busSchedule ? `<a class="small-button map-link" href="${escapeHtml(guide.busSchedule)}" target="_blank" rel="noopener noreferrer">中央巴士冬季班表</a>` : ""}
    ${guide.timetable ? `<div class="day-six-timetable"><strong>${escapeHtml(guide.timetableTitle)}</strong><p>現行平日參考班次・白天多為約 7–8 分一班</p><dl>${guide.timetable.map(([hour, minutes]) => `<div><dt>${escapeHtml(hour)}</dt><dd>${escapeHtml(minutes)}</dd></div>`).join("")}</dl><p>12/28（週一）依平日班表，年末假日班表從 12/29 開始。錯過就搭同方向下一班。</p><a class="small-button map-link" href="${guide.timetableUrl}" target="_blank" rel="noopener noreferrer">官方完整時刻表</a><a class="small-button map-link" href="${guide.sourceUrl}" target="_blank" rel="noopener noreferrer">官方交通說明</a></div>` : ""}
  </details>`;
}

function dayTenMorningBackupHtml(day, spotId) {
  if (day !== 10 || !["morning-market", "hokkaido-shikisai-hakodate"].includes(spotId)) return "";
  const stationUrl = daySixStepUrl({ destination: "JR函館駅 正面入口 函館市若松町12-13", mode: "walking" });
  return `<details class="day-six-transport day-ten-morning-backup"><summary>${spotId === "morning-market" ? "朝市沒開 → 函館站內逛街備案" : "站內採買與午餐安排"}</summary>
    <div class="day-six-timetable"><p>退房後帶著全部行李到車站，採買、用餐後直接候車去機場。這套備案取代朝市與元町往返。</p></div>
    <ol><li><p><strong>08:30–09:15｜先吃早餐</strong><br>飯店已含早餐或事先確認可加購才採用，否則前晚備好輕食；不等到發現朝市沒開才找早餐。</p></li>
    <li><p><strong>09:15–10:00｜整理、退房，帶行李到車站</strong><br>帶齊全部行李，步行到旁邊的 JR 函館站。</p></li>
    <li><p><strong>10:00–11:00｜函館站內逛街、補買伴手禮</strong><br>以 1F 北海道四季彩館與站內甜點專櫃為主，先留約 45–60 分鐘。四季彩館現行一般 07:00–20:00，其他專櫃各自營業；2027/1/1 調整仍待確認，不保證全店開門。</p><a class="small-button map-link" href="${escapeHtml(stationUrl)}" target="_blank" rel="noopener noreferrer">步行到函館站・站內採買</a></li>
    <li><p><strong>11:00–12:00｜站內午餐／休息</strong><br>2F あじさい可吃函館鹽味拉麵，一般 10:00–19:30 最後點餐；2F「食の宝庫 北海道」有定食、蕎麥／烏龍麵與道產料理，一般 11:00–21:00。2027 元旦實際營業均待確認。</p><a class="small-button map-link" href="https://ajisai.tv/shop/" target="_blank" rel="noopener noreferrer">あじさい官方資訊</a><a class="small-button map-link" href="https://www.hkiosk.co.jp/shop/shokunohouko-hokkaido/" target="_blank" rel="noopener noreferrer">食の宝庫 北海道官方資訊</a></li>
    <li><p><strong>站內餐廳客滿或未開｜7-Eleven</strong><br>JR 函館站內店官方列 2027/1/1 起 06:30–22:00。可直接買便當或飯糰，吃完再往 11 號站牌。</p><a class="small-button map-link" href="https://www.hkiosk.co.jp/shop/7-11-hokkaido-st-hakodate/" target="_blank" rel="noopener noreferrer">站內 7-Eleven 營業資訊</a></li>
    <li><p><strong>12:00–13:00｜補買、休息與整理行李</strong><br>補齊紀念品和禮物，13:00 前結帳並整理好行李，再到站前巴士總站 11 號乘車處；13:10 前到站候車。</p></li></ol>
    <div class="day-six-timetable"><p>${escapeHtml(dayTenTimingDraft["hakodate-station-airport-bus"].note)}站內店家沒開就休息或吃備餐，維持約 14:10 進國際線的目標。</p><a class="small-button map-link" href="https://www.hkiosk.co.jp/shop/hokkaido-shikisaikan-jrhakodate/" target="_blank" rel="noopener noreferrer">四季彩館官方店家資訊</a></div>
  </details>`;
}

function getStopNavigation(day, index, spot, skipNakajimaPark = false, previousOverride) {
  if (day === 5 && spot.id === "maruyama-class" && state.plan[5]?.[index - 1] === "tokuju-n-place") {
    return {url: getMapUrl(spot), label: "查看同棟商場", mode: "", note: "德壽在 3F，吃完直接下樓。"};
  }
  if (day === 1 && spot.id === "nippon-rentacar-new-chitose") {
    return {
      url: "https://www.nipponrentacar.co.jp/shop/area/hokkaido/chitoseair.html",
      label: "看機場 1F 接駁櫃台位置",
      mode: "",
      note: "到國內線 1F「到着口3」附近的 NIPPON 櫃台報到，再搭接駁車到營業所取車。"
    };
  }
  if (day === 5 && index >= 0 && state.plan[5]?.[index] === spot.id && spot.id === "cocono-susukino") {
    if ((previousOverride ?? state.plan[5][index - 1]) === "tokuju-k-place") {
      return { url: daySixStepUrl({ destination: drivingPlaceOverrides[spot.id], mode: "transit" }), label: "搭地鐵到 COCONO", mode: "transit", note: "從札幌站搭南北線往真駒内，到薄野 N08 後循 COCONO 指標走。購物樓層一般 21:00 結束。" };
    }
    if ((previousOverride ?? state.plan[5][index - 1]) === "tamura-odori-bisse") {
      return { url: daySixStepUrl({ destination: drivingPlaceOverrides[spot.id], mode: "walking" }), label: "步行到 COCONO", mode: "walking", note: "從大通沿 Pole Town 往薄野走，循 COCONO 指標進商場。購物樓層一般 21:00 結束。" };
    }
    return {url: daySixStepUrl({destination:drivingPlaceOverrides[spot.id],mode:"walking"}), label:"步行到COCONO", mode:"walking", beforeUrl: state.plan[5][index-1] === "shiroi-koibito-park" ? getDayFiveReturnUrl() : "", beforeLabel:"走到宮の沢站 5 號入口", note:state.plan[5][index-1] === "totori-honten" ? "飯後步行到薄野站旁的 COCONO。購物樓層一般 21:00 結束。" : "白色戀人結束先搭地鐵回 APA、吃晚餐，再步行到COCONO；購物樓層一般21:00結束，可與狸小路擇一或各縮短。"};
  }
  if (day === 6 && spot.id === "sapporo-fushimi-inari") return {url: getMapUrl(spot), label: "計程車目的地", mode: "", note: "晚餐後夜間參拜，請給司機看札幌市中央区伏見2丁目2-17。往返計程車與叫車等待另留時間，不預設夜間巴士接得上。"};
  if (day === 4 && index >= 0 && state.plan[4]?.[index] === spot.id && spot.id === "tanukikoji-shopping-street") {
    return { url: daySixStepUrl({destination: drivingPlaceOverrides[spot.id], mode: "walking"}), label: "晚餐後步行去狸小路", mode: "walking",
      beforeUrl: daySixStepUrl({destination: getDrivingPlaceQuery(drivingStartHotels[4]), mode: "driving"}), beforeLabel: "先開車回 APA 停車",
      note: getKnownWalkingLeg(day, index, spot.id) };
  }
  if (day === 5 && index >= 0 && state.plan[5]?.[index] === spot.id && spot.id === "tanukikoji-shopping-street") {
    const destination = drivingPlaceOverrides[spot.id];
    const previous = previousOverride ?? state.plan[5][index - 1];
    const notes = {
      "totori-honten": "從トトリ步行到狸小路西側，再沿商店街往東逛。吃完若較晚，可直接回 APA。",
      "tokuju-k-place": "從札幌站經地下步行空間到大通，沿 Pole Town 走到狸小路出口；想少走路可搭南北線到薄野。",
      "tamura-odori-bisse": "從 BISSE 回大通地下通道，沿 Pole Town 到狸小路出口。吃完若較晚，可直接步行回 APA。",
      "gourmands-ito": "餐廳在狸小路 3 丁目旁。飯後可沿商店街往西逛，再回 APA。"
    };
    const note = notes[previous] || "白色戀人結束先搭地鐵回 APA、吃晚餐；之後再從飯店或用餐處步行去狸小路。";
    return { url: daySixStepUrl({ destination, mode: "walking" }), label: "晚餐後步行去狸小路", mode: "walking", beforeUrl: previous === "shiroi-koibito-park" ? getDayFiveReturnUrl() : "", beforeLabel: "走到宮の沢站 5 號入口", note };
  }
  if ((day === 5 || day === 6) && spot.id === "pokemon-center-sapporo" && state.plan[day]?.[index - 1] === "daimaru-sapporo") {
    return { url: getMapUrl(spot), label: "查看同棟 8F 位置", mode: "", note: "已在大丸內，搭電梯／手扶梯上 8F，不需出大樓。" };
  }
  const boarding = getStopTransport(day, index, spot.id, skipNakajimaPark, previousOverride)?.boarding;
  const mode = boarding ? "transit" : getStopNavigationMode(day, index, spot.id);
  const destination = mode === "driving" ? getDrivingPlaceQuery(spot)
    : drivingPlaceOverrides[spot.id] || `${spot.name} ${spot.area} 北海道`;
  if (!mode || !destination) return { url: getMapUrl(spot), label: "搜尋地點", mode: "" };
  // 不指定 origin，交由地圖 App 使用裝置目前位置；規劃用起點只放在細節。
  return {
    url: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=${mode}${mode === "transit" ? "" : "&dir_action=navigate"}`,
    label: mode === "driving" ? "從目前位置開車導航" : mode === "walking" ? "步行導航" : "搭車路線",
    mode,
    boardingUrl: boarding ? daySixStepUrl({ ...boarding, mode: "walking" }) : "",
    boardingLabel: boarding?.label || "",
    note: day === 5 && spot.id === "moiwa-yama"
      ? "目前清單已包含藻岩山；去程可搭市電＋免費接駁，回程與集合需另排。"
      : day === 6 && spot.id === "kinotoya-bake-pole-town" && mode === "transit"
        ? "搭車回大通／薄野，再步行逛地下街。" : ""
  };
}

function getStopNavigationMode(day, index, spotId) {
  const stops = state.plan[day] || [];
  if (index < 0 || stops[index] !== spotId) return "";
  if (spotId === "seicomart-hot-chef") return "";
  if (day === 1) {
    if (["new-chitose-airport", "nippon-rentacar-new-chitose"].includes(spotId)) return "";
    const mode = getDayOneNavigationMode(spotId);
    const pickupIndex = stops.indexOf("nippon-rentacar-new-chitose");
    if (mode === "walking") return mode;
    return pickupIndex >= 0 && index > pickupIndex ? "driving" : "";
  }
  const previous = stops[index - 1];
  if (day === 5 || day === 6) {
    if (day === 5 && spotId === "maruyama-class" && previous === "tokuju-n-place") return "";
    if (day === 5 && ["tanukikoji-shopping-street", "cocono-susukino"].includes(spotId)) return "walking";
    if (day === 5 && spotId === "nakajima-park" && (index === 0 || previous === "apa-sapporo-susukino-ekinishi")) return "transit";
    if (day === 6 && spotId === "toriton-kita8" && ["ario-sapporo", "rokkatei-ario-sapporo"].includes(previous)) return "walking";
    if ([previous, spotId].every(id => ["ario-sapporo", "rokkatei-ario-sapporo"].includes(id))) return "walking";
    if (getKnownWalkingLeg(day, index, spotId)) return "walking";
    const downtown = ["sapporo-pole-town", "kinotoya-bake-pole-town", "3coins-pole-town", "ramen-haruka", "sapporo-susukino", "sapporo-odori", "apa-sapporo-susukino-ekinishi", "samurai-cocono-susukino", "kushidori-susukino-nishi5"];
    downtown.push("donki-tanukikoji", "tanukikoji-shopping-street", "sandria-honten", "cocono-susukino");
    if (day === 6 && sapporoStationShoppingIds.includes(previous) && sapporoStationShoppingIds.includes(spotId)) return "walking";
    if (day === 6 && downtown.includes(spotId) && (index === 0 || downtown.includes(previous))) return "walking";
    return "transit";
  }
  if (day === 8) {
    if (index === 0 && spotId === "lagent-hakodate-ekimae") return "driving";
    if (previous === "lagent-hakodate-ekimae" && spotId === "lucky-pierrot-hakodate-station") return "walking";
    const nearby = ["goryokaku", "goryokaku-tower", "lucky-pierrot-goryokaku", "rokkatei-goryokaku", "hakodate-shunka-sushi"];
    if (nearby.includes(previous) && nearby.includes(spotId)) return "walking";
    return "transit";
  }
  if (day >= 9) {
    if (["hakodate-gokoku-shrine", "hakodate-hachimangu"].includes(spotId)) return "";
    if (spotId === "hakodate-mt" || (previous === "hachimanzaka" && spotId === "kanemori-warehouse")) return "walking";
    if (day === 10 && ["morning-market", "hakodate-station-airport-bus"].includes(spotId)) return "walking";
    return "transit";
  }
  if (getKnownWalkingLeg(day, index, spotId)) return "walking";
  if (day === 2 && ["sapporo-odori", "sapporo-susukino"].includes(spotId)
    && ["apa-sapporo-susukino-ekinishi", "sapporo-odori"].includes(previous)) return "walking";
  if (day === 3 && previous === "otaru-canal" && dayThreeDinnerIds.includes(spotId)) return "walking";
  const otaruWalk = ["letao-otaru-honten", "otaru-canal", "taisho-glass", "otaru-chiikawa", "otaru-meruhen-crossing", "otaru-sakaimachi"];
  if (otaruWalk.includes(previous) && otaruWalk.includes(spotId)) return "walking";
  return "driving";
}

function plannedDrivingRouteHtml(day, index, spotId) {
  const url = getDrivingRouteUrlForStop(day, index, spotId);
  if (!url) return "";
  return `<p><a class="map-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">查看飯店／上一站到這站的開車路線</a>（行前規劃）</p>`;
}

function isDayOneTimingDraftApplicable() {
  const timedStops = (state.plan[1] || []).filter((id) => dayOneTimedStopIds.includes(id));
  return JSON.stringify(timedStops) === JSON.stringify(dayOneTimedStopIds);
}

function isDayNineTimingDraftApplicable() {
  const stops = state.plan[9] || [];
  return JSON.stringify(stops) === JSON.stringify(dayNineTimedStopIds);
}

function isDayTenTimingDraftApplicable() {
  const stops = state.plan[10] || [];
  const withoutMarket = stops.filter((id) => id !== "morning-market");
  return JSON.stringify(withoutMarket) === JSON.stringify(dayTenRequiredStopIds)
    && stops.filter((id) => id === "morning-market").length <= 1
    && (stops[0] === "morning-market" || !stops.includes("morning-market"));
}

function getDailyTimingDraft(day) {
  const stops = state.plan[day] || [];
  if (day === 3) return buildDayThreeTimingDraft(stops);
  if (day === 5) return buildDayFiveTimingDraft(stops);
  if (day === 6) return buildDaySixTimingDraft(stops);
  if (day === 7) return buildDaySevenTimingDraft(stops);
  if (day === 4) return buildDayFourTimingDraft(stops);
  const hasFuranoRoute = stops.some((id) => ["biei-shrine", "hinode-park", "ningle-terrace"].includes(id));
  if (day === 2 && !hasFuranoRoute && stops.includes("apa-sapporo-susukino-ekinishi")
    && stops.some(id => ["sunagawa-highway-oasis", "miyanomori-frances-church", "sapporo-susukino"].includes(id))) return dayTwoBackupTimingDraft;
  return dailyTimingDrafts[day] || null;
}

function isWeatherAdjustedDay(day) {
  const stops = state.plan[day] || [];
  return (day === 4 && stops.includes("sapporo-fushimi-inari") && !stops.includes("moiwa-yama"))
    || (day === 6 && stops.includes("moiwa-yama") && !stops.includes("sapporo-fushimi-inari"));
}

function isDailyTimingDraftApplicable(day) {
  if (day === 3 && [dayThreeLunchIds, dayThreeDinnerIds].some(ids => ids.filter(id => state.plan[day]?.includes(id)).length > 1)) return false;
  if (day === 2 && [dayTwoLunchIds, ["furano-kumagera", "furano-yuiga-doxon"]].some(ids => ids.filter(id => state.plan[day]?.includes(id)).length > 1)) return false;
  const draft = getDailyTimingDraft(day);
  if (!draft) return false;
  const ranks = new Map(draft.stopGroups.flatMap((ids, rank) => ids.map((id) => [id, rank])));
  const arranged = state.plan[day] || [];
  // D8 飯店可列在最前代表上午寄行李，晚間仍回同一飯店入住。
  const ordered = day === 8 && arranged[0] === "lagent-hakodate-ekimae"
    ? [...arranged.slice(1), arranged[0]] : arranged;
  const stops = ordered.filter((id) => !draft.flexibleTimings?.[id]);
  return draft.requiredIds.every((id) => stops.includes(id))
    && new Set(stops).size === stops.length
    && stops.every((id, index) => ranks.has(id) && (index === 0 || ranks.get(stops[index - 1]) <= ranks.get(id)));
}

function isDayTimingDraftApplicable(day) {
  if (day === 1) return isDayOneTimingDraftApplicable();
  if (day === 9) return isDayNineTimingDraftApplicable();
  if (day === 10) return isDayTenTimingDraftApplicable();
  return isDailyTimingDraftApplicable(day);
}

function getTimingDraftForStop(day, spotId) {
  if (day === 1 && isDayOneTimingDraftApplicable()) return dayOneTimingDraft[spotId] || null;
  if (day === 9 && isDayNineTimingDraftApplicable()) return dayNineTimingDraft[spotId] || null;
  if (day === 10 && isDayTenTimingDraftApplicable()) return dayTenTimingDraft[spotId] || null;
  const draft = getDailyTimingDraft(day);
  if (!draft || !isDailyTimingDraftApplicable(day)) return null;
  if (draft.flexibleTimings?.[spotId]) return draft.flexibleTimings[spotId];
  if (draft.timingOverrides?.[spotId]) return draft.timingOverrides[spotId];
  const row = draft.rows.find((item) => item[3]?.includes(spotId));
  if (row) return { time: row[0], note: row[2], duration: row[4], optional: draft.optionalIds?.includes(spotId) || false,
    optionalLabel: day === 4 && dayFourOptionalStopIds.includes(spotId) ? "有空再去" : "" };
  return null;
}

function timingDraftHtml(draft) {
  return draft ? `
    <div class="stop-timing${draft.optional ? " stop-timing-optional" : ""}">
      <p><strong>${escapeHtml(draft.time)}</strong>${draft.optional ? `<span>${escapeHtml(draft.optionalLabel || "可略過")}</span>` : ""}</p>
      <p class="stop-timing-note">${escapeHtml(draft.note)}</p>
    </div>` : "";
}

function dayNineTimingDraftHtml(headingId = "day-timing-title") {
  const applicable = isDayNineTimingDraftApplicable();
  return `<h3 id="${headingId}">Day 9 時間規劃</h3>
    <p>08:00 從 La’gent Stay 函館站前出發。下列皆為日本時間與冬季移動估算，包含午、晚餐及回飯店休息；餐廳尚未指定，市電時間也不是預約班次。</p>
    ${!applicable ? `<p><strong>主要景點順序已調整：</strong>下方原規劃僅供參考，景點時間標籤已隱藏，需按新路線重新估算。</p>` : ""}
    <details class="day-schedule"><summary>查看完整規劃（午餐／休息／跨年）</summary>
      <ol>${dayNineSchedule.map(([time, title, note]) => `<li><strong class="day-schedule-time">${escapeHtml(time)}</strong><span><b>${escapeHtml(title)}</b><small>${escapeHtml(note)}</small></span></li>`).join("")}</ol>
    </details>
    <p>函館八幡宮跨年參拜動線與往返車輛仍需確認。12/31 白天聯絡神社，再請飯店協助確認去回程接車。出發前仍有一項不確定，或天候不佳，就在飯店跨年。</p>
    <p class="day-schedule-sources">行前再看：<a href="https://334.co.jp/news/2026/1123-22350/" target="_blank" rel="noopener noreferrer">函館山跨年末班公告</a> · <a href="https://hakodate-kanemori.com/" target="_blank" rel="noopener noreferrer">金森倉庫</a> · <a href="tel:+81138223636">函館八幡宮 0138-22-3636</a> · <a href="https://www.city.hakodate.hokkaido.jp/docs/2023052900065/" target="_blank" rel="noopener noreferrer">函館市計程車資訊</a> · <a href="https://www.city.hakodate.hokkaido.jp/docs/2014012100939/" target="_blank" rel="noopener noreferrer">函館市電</a></p>`;
}

function dayTenTimingDraftHtml(headingId = "day-timing-title") {
  const applicable = isDayTenTimingDraftApplicable();
  return `<h3 id="${headingId}">Day 10 回程時間規劃</h3>
    <p><strong>關鍵時間：</strong>13:10 前到函館站前 11 號乘車處；元旦首選 ${dayTenBusTime} 帝產巴士，14:10 前後到國際線 1F。JX861 18:00 起飛，星宇函館櫃檯 15:30 開始、17:00 截止報到。</p>
    ${!applicable ? `<p><strong>景點順序已調整：</strong>下方原規劃僅供參考，景點時間標籤已隱藏；請先按新路線重估，仍要保留機場報到時間。</p>` : ""}
    <details class="day-schedule"><summary>查看完整規劃與搭車路線</summary>
      <ol>${dayTenSchedule.map(([time, title, note]) => `<li><strong class="day-schedule-time">${escapeHtml(time)}</strong><span><b>${escapeHtml(title)}</b><small>${escapeHtml(note)}</small></span></li>`).join("")}</ol>
    </details>
    ${airportBusTimetableHtml()}
    <p>若巴士班次不符或無法上車，立即改搭計程車；最晚 14:00 離開函館市區，目標 15:00 前到機場。風雪時再提早，不把 17:00 報到截止當成抵達目標。</p>
    <p class="day-schedule-sources">行前確認：<a href="https://www.hakotaxi.co.jp/shuttlebus/" target="_blank" rel="noopener noreferrer">帝產巴士班表／11 號乘車處</a> · <a href="https://www.city.hakodate.hokkaido.jp/docs/2014012100939/" target="_blank" rel="noopener noreferrer">函館市電時刻</a> · <a href="https://www.starlux-airlines.com/ja-JP/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/Hakodate" target="_blank" rel="noopener noreferrer">星宇函館報到規則</a></p>`;
}

function dayFourDriveReviewHtml(draft) {
  const format = minutes => `${Math.floor(minutes / 60) ? Math.floor(minutes / 60) + " 小時 " : ""}${minutes % 60 ? minutes % 60 + " 分" : ""}`.trim();
  const showDetours = state.plan[4]?.some(id => dayFourOptionalStopIds.includes(id));
  const keys = [...new Set([...draft.driveReview.normal.legIds, "directMoiwa"])];
  const variants = [
    ["兩點都去", ["muroran-hakucho-bridge-view", "happiness-bell"]],
    ["只去白鳥大橋", ["muroran-hakucho-bridge-view"]],
    ["只去幸福之鐘", ["happiness-bell"]],
    ["兩點都略過", []]
  ];
  return `<details class="day-route-details drive-estimate-review"><summary>車程估算依據 · Google 基準／雪季緩衝</summary>
    <p>Google 地圖「立即出發」查閱：既有路段2026/11/03，不是 12/26 路況預報。高速路線以地圖當次推薦為基準；每段採「地圖分鐘 × 倍率＋停車／休息分鐘」，最後向上取整至 5 分鐘。×1.5、×2 都是規劃假設，不是官方冬季倍率，也不是封路或暴風雪的上限。</p>
    <p>完整時刻表使用 ×1.5；另列 ×2 保守比較。停車與短休息已在下列各段另加，景點、午餐與纜車候車再分開列入行程。</p>
    <ul>${keys.map(key => {
      const leg = dayFourDriveLegs[key];
      const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(drivingPlaceOverrides[leg.from] || leg.from)}&destination=${encodeURIComponent(drivingPlaceOverrides[leg.to] || leg.to)}&travelmode=driving`;
      return `<li><strong>${escapeHtml(leg.label)}</strong><p>Google 基準 ${format(leg.minutes)}／${leg.km} 公里；另加 ${leg.buffer} 分停車或休息。<br>×1.5＋緩衝：${format(dayFourDriveMinutes(leg, 1.5))}；×2＋緩衝：${format(dayFourDriveMinutes(leg, 2))}。</p><a class="map-link" href="${url}" target="_blank" rel="noopener noreferrer">查看這段 Google 路線</a></li>`;
    }).join("")}</ul>
    ${showDetours ? `<p><strong>四種走法比較：</strong>同樣 07:00 出發、地獄谷 1 小時、溫泉街 45 分、午餐 1 小時，以下皆為 ×2＋緩衝抵達山麓的時間。</p>
    <ul>${variants.map(([label, stops]) => { const scenario = calculateDayFourScenario(stops, 2); return `<li>${label}：約 ${dayFourTime(scenario.moiwaArrival)}${scenario.exceedsOperatingWindow ? "；再留 2.5 小時上山觀景下山會超過營業時間，需先刪減前段" : ""}。</li>`; }).join("")}</ul>` : ""}
  </details>`;
}

function dailyTimingDraftHtml(day, headingId = "day-timing-title") {
  const draft = getDailyTimingDraft(day);
  if (!draft) return "";
  const applicable = isDailyTimingDraftApplicable(day);
  return `<h3 id="${headingId}">Day ${day} 時間規劃${draft.weatherAdjusted ? " · 天候調整" : draft === dayTwoBackupTimingDraft ? " · 天候備案" : ""}</h3>
    <p>${escapeHtml(draft.intro)}</p>
    <p class="day-schedule-route"><strong>規劃路線：</strong>${escapeHtml(draft.route)}</p>
    ${!applicable ? `<p class="day-schedule-warning"><strong>本表採建議順序：</strong>目前景點卡的內容或排序與規劃不同，景點上的時間先隱藏。請 review 下方完整時間與路線，再決定如何調整景點。</p>` : ""}
    <details class="day-schedule"><summary>查看完整規劃與移動路線</summary>
      <p>以下皆為日本時間與冬季估算，已留用餐、候車／停車與休息；不是預約班次，遇風雪或候位需調整。</p>
      <ol>${draft.rows.map(([time, title, note]) => `<li><strong class="day-schedule-time">${escapeHtml(time)}</strong><span><b>${escapeHtml(title)}</b><small>${escapeHtml(note)}</small></span></li>`).join("")}</ol>
    </details>
    ${day === 4 && draft.driveReview ? dayFourDriveReviewHtml(draft) : ""}
    ${draft.notes.map((note) => `<p>${escapeHtml(note)}</p>`).join("")}
    <p class="day-schedule-sources">行前確認：${draft.sources.map(([label, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`).join(" · ")}</p>`;
}

function getDayTimingDraftHtml(day, headingId = "day-timing-title") {
  if (day === 9) return dayNineTimingDraftHtml(headingId);
  if (day === 10) return dayTenTimingDraftHtml(headingId);
  return dailyTimingDraftHtml(day, headingId);
}

function renderDayTimingDraft() {
  dom.dayTimingDraft.hidden = true;
  dom.dayTimingDraft.innerHTML = "";
}

function completeScheduleHtml(day, {station = false} = {}) {
  const rowsHtml = rows => `<details class="day-schedule" open><summary>交通、用餐與休息安排</summary><ol>${rows.map(([time, title, note]) => `<li><strong class="day-schedule-time">${escapeHtml(time)}</strong><span><b>${escapeHtml(title)}</b><small>${escapeHtml(note)}</small></span></li>`).join("")}</ol></details>`;
  if (day === 1) {
    const known = (state.plan[1] || []).every(id => dayOneTimingDraft[id]);
    const applicable = isDayOneTimingDraftApplicable() && known;
    const main = ["new-chitose-airport", "nippon-rentacar-new-chitose", "premier-cabin-asahikawa", "aeon-mall-asahikawa-ekimae", "asahikawa-heiwa-dori"];
    const rows = main.map(id => [dayOneTimingDraft[id].time, spotById(id).name, dayOneTimingDraft[id].note]);
    rows.splice(2, 0, ["14:15–17:45", "開車：新千歲租車店 → 旭川", "含途中補餐、休息與冬季移動先留3.5小時，風雪可能更久。"]);
    rows.push(["20:45之後", "回旭川飯店休息", "先把長途移動後的休息留好；晚到就縮短採買與戶外散步。"]);
    return `${!applicable ? '<p class="day-schedule-warning"><strong>目前行程已調整，下方原規劃僅供參考，需重新估時。</strong></p>' : ""}${rowsHtml(rows)}<details class="day-schedule"><summary>彈性支線，與主線擇一</summary><ol>${(state.plan[1] || []).filter(id => dayOneTimingDraft[id]?.optional).map(id => `<li><strong class="day-schedule-time">${escapeHtml(dayOneTimingDraft[id].time)}</strong><span><b>${escapeHtml(spotById(id).name)}</b><small>${escapeHtml(dayOneTimingDraft[id].note)}</small></span></li>`).join("")}</ol><p>白金青池支線包含額外往返開車，不能與原本採買、晚餐時段直接相加。</p></details>`;
  }
  const tools = window.HOKKAIDO_TRAVEL_TOOLS;
  if (day === 10 && station && tools?.stationSupported(state.plan[10] || [])) {
    const rows = [["08:30–09:15", "先吃早餐", "飯店早餐依訂房方案，未含餐則先備輕食；元旦營業另確認。"], ["09:15–10:00", "整理、退房，帶齊行李", "退房後直接步行到函館站，不再往返寄放行李或元町。"]];
    for (const id of tools.ids(10, state.plan[10], true)) {
      const timing = tools.timing(10, id, true) || dayTenTimingDraft[id];
      rows.push([timing.time, id === "hokkaido-shikisai-hakodate" ? "函館站採買、午餐與休息" : spotById(id).name, timing.note]);
    }
    rows.push(["15:30–17:00", "星宇報到、托運與出境", dayTenTimingDraft["hakodate-airport"].note], ["18:00", "JX861起飛", "以機票與航空公司當日通知為準。"]);
    return `<p><strong>目前選擇：D10車站備案</strong></p><p>本表取代朝市、元町往返；元旦站內店家營業仍需確認。機場巴士採用下方正式班表。</p>${rowsHtml(rows)}${airportBusTimetableHtml()}`;
  }
  return getDayTimingDraftHtml(day, "complete-schedule-day-title") || "<p>這天尚未有完整估時，請先確認景點順序與交通安排。</p>";
}

function getAccommodationMapUrl(hotel) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(drivingPlaceOverrides[hotel.id] || hotel.name)}`;
}

function getDayFiveReturnUrl() {
  return daySixStepUrl({ destination: "宮の沢駅 5番出入口 札幌", mode: "walking" });
}

function dayDepartureHtml(day) {
  const departure = getDayDeparture(day);
  if (!departure) return "";
  const timingMatches = isDayTimingDraftApplicable(day);
  const note = departure.note || (departure.checkout
    ? "先吃早餐、退房並帶齊行李，再出發。"
    : "今天續住，遊覽後回同一間飯店休息。");
  return `<section class="day-departure" aria-label="Day ${day} 出發點">
    <div class="day-departure-copy">
      <p class="day-departure-label">今日出發點${departure.checkout ? " · 退房日" : " · 續住"}</p>
      <h3>${escapeHtml(departure.name)}</h3>
      <p><strong>${departure.time}</strong> ${day === 10 ? "開始當日行程" : "參考出發時間"} · 日本時間</p>
      <p>${escapeHtml(note)}${timingMatches ? "" : " 目前路線與原規劃不同，出發時間需再確認。"}</p>
    </div>
    <a class="small-button map-link" href="${getAccommodationMapUrl(departure.hotel)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(departure.name)}，查看飯店地圖">飯店地圖</a>
  </section>`;
}

function getDrivingPlaceQuery(place) {
  if (!place || (place.id && unspecifiedDrivingStops.has(place.id))) {
    return null;
  }
  if (place.id && drivingPlaceOverrides[place.id]) {
    return drivingPlaceOverrides[place.id];
  }
  const placeName = place.name.replace(/（[^）]*）/g, "").trim();
  return `${placeName} ${place.area || ""} 北海道`.trim();
}

function getDrivingOriginForStop(day, index) {
  if (day === 3 && state.plan[day]?.[index] === "otaru-inari-shrine" && getDailyTimingDraft(day).optionalIds.includes("otaru-inari-shrine")) return null;
  if (index > 0) {
    return spotById((state.plan[day] || [])[index - 1]);
  }
  return drivingStartHotels[day] || null;
}

function getKnownWalkingLeg(day, index, spotId) {
  if (day === 4 && spotId === "tanukikoji-shopping-street") return "先開車回 APA 停車，晚餐後從薄野步行去狸小路。";
  const previousStop = (state.plan[day] || [])[index - 1];
  if (day === 6 && sapporoStationShoppingIds.includes(previousStop) && ["sapporo-pole-town", "kinotoya-bake-pole-town", "3coins-pole-town"].includes(spotId)) {
    return "從札幌站經チ・カ・ホ走到大通，再循地下街指標進 Pole Town。";
  }
  if (day === 6 && spotId === "tanukikoji-shopping-street" && ["kinotoya-bake-pole-town", "3coins-pole-town", "donki-tanukikoji"].includes(previousStop)) return "沿 Pole Town 的狸小路出口指標到地面，步行串接狸小路 3–5 丁目；不必再搭車。";
  if (day === 6 && previousStop === "tanukikoji-shopping-street" && spotId === "donki-tanukikoji") return "沿商店街步行到 MEGA 唐吉訶德札幌狸小路本店；已在同一逛街區，不必再搭車。";
  const stationShops = ["daimaru-sapporo", "pokemon-center-sapporo", "stellar-place", "tokyu-sapporo"];
  if (day === 5 && index > 0 && [state.plan[day]?.[index - 1], spotId].every(id => stationShops.includes(id))) {
    return "札幌站購物區步行銜接，沿 JR 札幌站／各商場指標移動；同棟寶可夢中心在大丸 8F，不另搭車。";
  }
  const previousId = index > 0 ? (state.plan[day] || [])[index - 1] : null;
  return previousId ? knownWalkingLegs[`${previousId}|${spotId}`] : null;
}

function getDrivingRouteUrlForStop(day, index, spotId) {
  if (getStopNavigationMode(day, index, spotId) !== "driving") return "";
  const origin = getDrivingPlaceQuery(getDrivingOriginForStop(day, index));
  const destination = getDrivingPlaceQuery(spotById(spotId));
  if (!origin || !destination) {
    return "";
  }
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;
}

const hakodateTransitLegs = {
  "8|lagent-hakodate-ekimae|lucky-pierrot-hakodate-station": "上午先在飯店寄行李、加油並完成函館站前門市還車，再步行到朝市對面的Hotel New Ohte 2樓吃小丑漢堡；還車時間依合約優先。",
  "8|lucky-pierrot-hakodate-station|goryokaku": "吃完步行到函館駅前電停，搭2或5系統往湯の川，在五稜郭公園前下車，再步行約15–20分鐘到公園；含候車與雪地步行先抓50分鐘。",
  "8|lucky-pierrot-hakodate-station|goryokaku-tower": "步行到函館駅前電停，搭2或5系統往湯の川，在五稜郭公園前下車，再步行至五稜郭塔；含候車與雪地步行先抓50分鐘。",
  "8|goryokaku-tower|hakodate-shunka-sushi": "下塔後步行到對面的回轉壽司函館旬花，雪地先留約5分鐘；這間不是塔內的四季海鮮旬花。",
  "8|hakodate-shunka-sushi|lagent-hakodate-ekimae": "餐後步行約15–20分鐘到五稜郭公園前電停，搭2系統往谷地頭或5系統往函館どつく前，在函館駅前下車，再步行回飯店取行李入住；含候車與雪地步行先留1小時。",
  "8|lagent-hakodate-ekimae|goryokaku": "中午先寄飯店行李、加油，到已確認的函館站前門市還車；步行至函館駅前電停，搭 2 或 5 系統往湯の川，在五稜郭公園前下車，再步行約 15–20 分到公園。規劃含候車與雪地步行抓約 50 分，傍晚回飯店正式入住",
  "8|hachimanzaka|goryokaku": "八幡坂沿步道下坡返回末廣町電停，搭往湯の川方向的市電到五稜郭公園前，再步行到五稜郭；冬季候車與雪地步行請留緩衝",
  "9|goryokaku|hachimanzaka": dayNineTimingDraft.hachimanzaka.note,
  "9|hachimanzaka|kanemori-warehouse": "從八幡坂沿步道下坡，步行前往金森倉庫；積雪或路面結冰時放慢腳步，必要時改搭市電或計程車",
  "8|goryokaku|lucky-pierrot-hakodate-station": "從五稜郭公園步行到五稜郭公園前電停，搭往函館駅前方向的市電，再步行到朝市對面的 Hotel New Ohte 2 樓用餐",
  "8|lucky-pierrot-hakodate-station|lagent-hakodate-ekimae": "用餐後步行回函館站旁的飯店入住；若行李寄放飯店，先回飯店取行李即可",
  "10|motomachi|lucky-pierrot-hakodate-station": "元町步行下坡到十字街，搭往函館駅前方向的市電，站前店在朝市對面；元旦營業及候餐時間先確認",
  "10|lucky-pierrot-hakodate-station|hakodate-station-airport-bus": "從站前店步行返回函館站，帶齊行李，13:10 前到站前 11 號乘車處。",
  "8|goryokaku|lucky-pierrot-goryokaku": "從五稜郭塔步行約 1 分鐘到小丑漢堡五稜郭公園前店；公園內出發則先走回塔旁",
  "8|goryokaku|goryokaku-tower": "從五稜郭公園走回入口旁的五稜郭塔，依散步位置預留步行時間；17:50 停售展望票，請提早抵達",
  "8|goryokaku-tower|goryokaku": "下塔後步行進五稜郭公園散策，雪地步行留意防滑",
  "8|goryokaku-tower|lucky-pierrot-goryokaku": "從五稜郭塔步行約 1 分鐘到小丑漢堡五稜郭公園前店",
  "8|lucky-pierrot-goryokaku|lagent-hakodate-ekimae": "用餐後步行到五稜郭公園前電停，搭 2 系統往谷地頭或 5 系統往函館どつく前，在函館駅前下車，步行回飯店入住；大雪時可改計程車",
  "8|goryokaku|lagent-hakodate-ekimae": "從五稜郭公園步行到五稜郭公園前，搭 2 系統往谷地頭或 5 系統往函館どつく前，在函館駅前下車，步行回飯店辦理入住",
  "9|kanemori-warehouse|hakodate-mt": "由金森倉庫步行上坡到函館山纜車山麓站，積雪時可改搭計程車。D9 規劃 14:15 離開海灣、14:45 到站；先確認 12/31 特別營業與風雪停駛狀況",
  "9|hakodate-mt|hakodate-gokoku-shrine": "先搭纜車下山，再回市區吃飯休息；午夜初詣前另前往護國神社，勿在山上等到跨年。神社靠近山麓站，深夜往返飯店先安排計程車；當年夜間開放需確認",
  "9|kanemori-warehouse|hakodate-gokoku-shrine": "從金森倉庫步行經元町坡道到函館護國神社；積雪時注意防滑，也可搭計程車",
  "9|hakodate-gokoku-shrine|hakodate-mt": "從函館護國神社步行到函館山纜車山麓站，再搭纜車上山；跨年當天先確認末班",
  "9|hakodate-mt|hakodate-hachimangu": "下山後回函館站前吃晚餐、回飯店休息。23:00 搭預約計程車前往函館八幡宮，00:45 在約定地點搭車回飯店",
  "10|morning-market|motomachi": "朝市有開才短逛；10:15 前回 La'gent Stay 退房並寄放行李。步行到函館駅前電停，搭往谷地頭／函館どつく前方向的市電到十字街，再步行上坡逛元町",
  "10|motomachi|hakodate-station-airport-bus": "11:45 從元町下坡到十字街，搭往湯の川方向的市電到函館駅前，回 La'gent Stay 取行李，再步行到函館站前巴士總站。13:10 前到 11 號乘車處。",
  "10|hakodate-station-airport-bus|hakodate-airport": `函館帝產巴士從函館站前到機場，元旦首選 ${dayTenBusTime}；雪天另留緩衝，回程 JX861 18:00 起飛。`,
  "10|motomachi|lucky-pierrot-tokura": "元町到戶倉店以計程車較實際；若搭市電，可從十字街往湯の川方向搭到終點，但下車後仍需走較長一段",
  "10|lucky-pierrot-tokura|hakodate-airport": "從戶倉店到函館機場建議搭計程車；市電不直達機場，若改搭巴士須先查元旦班次"
};

function getHakodateTransitInfo(day, index, spotId, dayStops) {
  if (index === 0 && day === 9 && spotId === "goryokaku") return dayNineTimingDraft.goryokaku.note;
  if (index === 0 && day === 9 && spotId === "hachimanzaka") {
    return "從 La'gent Stay 步行到函館駅前電停，搭 5 系統往函館どつく前，在末廣町（末広町）下車，再步行上坡至八幡坂；2 系統往谷地頭不經末廣町。雪地與候車請預留緩衝";
  }

  if (day === 8 && index === 0) {
    if (spotId === "lagent-hakodate-ekimae") {
      return "從洞爺湖開車到函館站前 La'gent Stay，先寄行李、加油，再到已確認的函館站前門市還車；實際店址與截止時間依租車合約。一般入住15:00起，這版看完五稜郭塔並在旬花吃晚餐後約20:05回飯店正式入住";
    }
    if (spotId === "hachimanzaka") {
      return "從洞爺湖自駕抵達函館並還車，先寄放行李；由函館駅前搭往函館どつく前方向的市電到末廣町，再步行前往八幡坂。拍坂頂港景需上坡，雪地請慢走";
    }
    return spotId === "goryokaku"
      ? "從洞爺湖自駕抵達函館並還車；若從函館駅前出發，搭往湯の川方向的市電到五稜郭公園前，再步行約 18 分鐘。回飯店可搭反方向市電返回函館駅前"
      : "從洞爺湖自駕抵達函館並還車；後續交通請依還車地點查市電／巴士／步行路線";
  }

  if (index === 0 && day === 9 && spotId === "kanemori-warehouse") {
    return "函館已還車｜從函館駅前搭往谷地頭／函館どつく前方向的市電到十字街，再步行至金森倉庫；也可從飯店步行";
  }

  if (index === 0 && day === 10 && spotId === "morning-market") {
    return "函館已還車｜La'gent Stay 函館站前步行可到朝市；元旦有店營業才去，09:45 回飯店準備退房";
  }
  if (index === 0 && day === 10 && spotId === "motomachi") {
    return "函館已還車｜10:15 前從 La'gent Stay 退房寄行李，步行到函館駅前電停，搭市電 2 系統往谷地頭或 5 系統往函館どつく前，到十字街下車後步行上坡";
  }

  const prevId = index > 0 ? dayStops[index - 1] : null;
  const transitLeg = prevId && hakodateTransitLegs[`${day}|${prevId}|${spotId}`];
  if (transitLeg) {
    return `函館已還車｜${transitLeg}`;
  }

  const prevSpot = prevId ? spotById(prevId) : null;
  const origin = prevSpot ? prevSpot.name : "函館市區";
  return `函館已還車｜由 ${origin} 前往，請依實際位置查步行／市電／巴士／計程車路線`;
}

function getDriveInfoForStop(day, index, spotId) {
  const spot = spotById(spotId);
  if (!spot) {
    return day >= 8 ? "函館已還車｜請查步行／市電／巴士／計程車路線與時間" : "開車路線待確認";
  }

  const dayStops = state.plan[day] || [];
  if (day === 5 || day === 6) {
    const mode = getStopNavigationMode(day, index, spotId);
    if (spotId === "cocono-susukino" && index >= 0 && dayStops[index] === spotId && (day === 5 || mode === "walking")) return day === 5
      ? "白色戀人公園後先搭地鐵回 APA、吃晚餐，再步行到COCONO。可與狸小路擇一或各縮短；購物樓層一般21:00結束，別等逛完狸小路才來。"
      : "Pole Town沿すすきの站／COCONO指標，經南北線すすきの站5號出口直結商場，逛完步行至薄野晚餐。若今天換成藻岩山夜景，縮短其他購物，保留18:00離開薄野。";
    const prefix = "札幌市區交通｜";
    if (day === 6 && spotId === "sapporo-fushimi-inari") return `${prefix}晚餐後天黑再去，往返先以計程車規劃，各留45分鐘含叫車與冬季交通；神社短暫參拜約30分鐘，地址札幌市中央区伏見2丁目2-17。若改搭車可從円山公園轉JR巴士至慈啓会前再步行，但必須確認夜間班次，不當作本版已安排好的交通。`;
    if (day === 6 && spotId === "moiwa-yama") return `${prefix}17:00先吃晚餐，18:00從市電すすきのSC23搭外回り，ロープウェイ入口SC10下車轉免費接駁；19:00–21:30纜車與觀景。下山轉接駁及內回り市電回薄野、步行回APA，約22:30抵達；末班行前核對，接不上就計程車。若前站不是拉麵悠，出發點與時刻需另確認。`;
    const guide = getStopTransport(day, index, spotId);
    if (guide) return `${prefix}${guide.summary}。${guide.steps.map(step => step.text).join(" ")}`;
    if (day === 5 && spotId === "tanukikoji-shopping-street") return getStopNavigation(day, index, spotById(spotId)).note;
    if (spotId === "pokemon-center-sapporo" && dayStops[index - 1] === "daimaru-sapporo") return "同棟移動｜已在大丸札幌，搭電梯／手扶梯上 8F，不需出大樓或搭車。";
    if (day === 5 && spotId === "shiroi-koibito-park") {
      const previous = dayStops[index - 1];
      const fromUniversity = previous === "hokkaido-university";
      const fromStation = ["daimaru-sapporo", "pokemon-center-sapporo", "stellar-place", "tokyu-sapporo"].includes(previous);
      const outbound = fromUniversity ? "離開北大，搭南北線從北12条往真駒内到大通"
        : fromStation ? "從地下鐵さっぽろ N06 搭南北線往真駒内，1 站到大通" : "中島公園／薄野站搭南北線往麻生至大通";
      const next = dayStops[index + 1];
      const evening = {
        "tokuju-n-place": "16:40 離園，搭東西線往新さっぽろ到円山公園站，6 號出口直通 3F 德壽。",
        "tamura-odori-bisse": "回程搭東西線到大通，下車後經地下通道去 BISSE 4F。",
        "gourmands-ito": "回程搭東西線到大通，沿 Pole Town 到狸小路出口再步行到店。",
        "tokuju-k-place": "回程在大通轉南北線到札幌站。"
      }[next] || "回程在大通轉南北線到薄野。";
      return prefix + outbound + "，轉東西線往宮の沢至終點，再步行約 7 分（雪天留 10–15 分）。16:00 起看點燈。" + evening;
    }
    if (day === 5 && spotId === "moiwa-yama") return `自行加回 D5 的搭車備案｜APA 步行到資生館小学校前，搭市電至ロープウェイ入口，再搭免費接駁至夜景纜車山麓站。依當日清單安排，回程依市電與接駁末班安排。`;
    if (mode === "walking") return `${prefix}${getKnownWalkingLeg(day, index, spotId) || "步行串接附近景點，雪地請留緩衝；走累可改計程車。"}`;
    return `${prefix}依目前位置搭地鐵／市電／巴士前往，班次不合或風雪大可改計程車；不需回 APA 取車或停車。`;
  }
  if (day >= 8) {
    return getHakodateTransitInfo(day, index, spotId, dayStops);
  }

  if (day === 1) {
    if (spotId === "new-chitose-airport") {
      return "抵達新千歲機場｜入境、領行李後逛機場約 1 小時，再到租車櫃台搭接駁；尚未取車";
    }
    if (spotId === "nippon-rentacar-new-chitose") {
      return "從機場搭租車公司接駁車到營業所取車；這段不是自駕";
    }
    if (getDayOneNavigationMode(spotId) === "walking") {
      return getKnownWalkingLeg(day, index, spotId)
        || "由目前位置步行前往｜點名稱或步行導航開啟 Google 地圖；雪地步行請留緩衝";
    }
    const pickupIndex = dayStops.indexOf("nippon-rentacar-new-chitose");
    if (pickupIndex < 0 || index <= pickupIndex) {
      return "尚未取車｜請先確認這段的接駁或步行方式";
    }
  }

  const walkingLeg = getKnownWalkingLeg(day, index, spotId);
  if (walkingLeg) {
    return walkingLeg;
  }

  if (getStopNavigationMode(day, index, spotId) === "walking") return "由目前位置步行前往｜雪地步行請留緩衝，主按鈕使用步行模式";

  const origin = getDrivingOriginForStop(day, index);
  if (!origin && day === 3 && spotId === "otaru-inari-shrine") return "小樽市區有空再從目前位置導航，往返車程另計。";
  if (!origin) {
    return "自駕起點待確認｜請先確認出發地點";
  }

  if (!getDrivingPlaceQuery(origin)) {
    return `由 ${origin.name} 前往｜上一站未指定明確停靠點，請先確認實際位置`;
  }
  if (!getDrivingPlaceQuery(spot)) {
    return `由 ${origin.name} 前往｜此站尚無明確自駕停靠點，請先確認目的地與停車處`;
  }
  return `規劃由 ${origin.name} 前往；主按鈕從手機目前位置開車導航，飯店／上一站路線收在細節。冬季路況及停車處另確認`;
}

function getDriveInfoForFocus() {
  const selectedIndex = (state.plan[state.selectedDay] || []).indexOf(state.focusId);
  if (selectedIndex >= 0) {
    return getDriveInfoForStop(state.selectedDay, selectedIndex, state.focusId);
  }
  return state.selectedDay >= 8
    ? "函館已還車｜加入當日行程後顯示接續交通"
    : "加入當日行程後顯示接續開車路線";
}

function normalizeSyncCode(rawCode) {
  return String(rawCode || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "")
    .slice(0, syncCodeMaxLength);
}

function isValidSyncCode(code) {
  return new RegExp(`^[a-z0-9_-]{${syncCodeMinLength},${syncCodeMaxLength}}$`).test(code);
}

function hasPendingCloudChanges() {
  return cloud.pushInFlight || state.cloudPending || state.editRevision > cloud.syncedRevision;
}

function isSyncConfigValid() {
  const config = window.HOKKAIDO_SYNC_CONFIG || {};
  const required = ["apiKey", "authDomain", "projectId", "appId"];
  return required.every((field) => typeof config[field] === "string" && config[field].trim());
}

function setSyncStatus(message) {
  if (dom.syncStatus) {
    dom.syncStatus.textContent = `雲端同步：${message}`;
  }
  updateSaveUi();
}

function setUiMessage(message = "", kind = "info") {
  if (!dom.uiMessage) {
    return;
  }

  if (uiMessageTimer) {
    window.clearTimeout(uiMessageTimer);
    uiMessageTimer = null;
  }

  if (!message) {
    dom.uiMessage.textContent = "";
    dom.uiMessage.hidden = true;
    dom.uiMessage.removeAttribute("data-kind");
    return;
  }

  dom.uiMessage.textContent = message;
  dom.uiMessage.hidden = false;
  dom.uiMessage.dataset.kind = kind;

  uiMessageTimer = window.setTimeout(() => {
    setUiMessage("");
  }, 3200);
}

function updateSyncUi() {
  if (dom.syncCodeInput) {
    dom.syncCodeInput.value = state.syncCode;
  }

  if (dom.connectSyncBtn) {
    dom.connectSyncBtn.textContent = state.syncCode ? "重新連線同步" : "啟用自動同步";
  }
}

async function ensureCloudInitialized() {
  if (cloud.initialized) {
    return true;
  }

  if (cloud.initializationPromise) {
    return cloud.initializationPromise;
  }

  if (!isSyncConfigValid()) {
    cloud.configured = false;
    setSyncStatus("尚未設定（請先填 sync-config.js）");
    return false;
  }

  cloud.connecting = true;
  setSyncStatus("初始化中...");
  const config = window.HOKKAIDO_SYNC_CONFIG;

  cloud.initializationPromise = (async () => {
    try {
      const [{ initializeApp, getApp, getApps }, firestoreModule] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js")
      ]);

      const app = getApps().length ? getApp() : initializeApp(config);
      cloud.modules = firestoreModule;
      cloud.db = firestoreModule.getFirestore(app);
      cloud.initialized = true;
      cloud.configured = true;
      setSyncStatus("已就緒");
      return true;
    } catch (error) {
      console.error("Cloud sync initialization failed", error);
      setSyncStatus("初始化失敗，請重新連線");
      setUiMessage("Firebase 初始化失敗，請檢查網路後重試", "warn");
      return false;
    } finally {
      cloud.connecting = false;
      cloud.initializationPromise = null;
    }
  })();

  return cloud.initializationPromise;
}

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value));
}

function getLocalCloudPlan() {
  return {
    ...cloneJson(state.plan),
    _meals: cloneJson(state.mealPlan)
  };
}

function getRemoteCloudPlan(payload) {
  const plan = normalizeImportedPlan(payload?.plan || {});
  const rawMeals = payload?.plan?._meals ?? payload?.mealPlan;
  return {
    ...plan,
    _meals: rawMeals === undefined ? buildMealPlan() : normalizeMealPlan(rawMeals)
  };
}

function valuesEqual(first, second) {
  return JSON.stringify(first) === JSON.stringify(second);
}

function conflictSignature(local, remote) {
  return JSON.stringify([local, remote]);
}

function selectMergeConflict(conflict, choices, conflicts) {
  conflicts.items.push(conflict);
  const selected = choices[conflict.id];
  if (selected?.signature === conflictSignature(conflict.local, conflict.remote)
    && ["local", "remote"].includes(selected.side)) {
    return cloneJson(conflict[selected.side]);
  }
  conflicts.pending.push(conflict);
  // This provisional value is never sent while conflicts remain unresolved.
  return cloneJson(conflict.local);
}

function mergeValue(base, local, remote, conflict, choices, conflicts, hasBase) {
  if (valuesEqual(local, remote)) return cloneJson(local);
  if (hasBase && valuesEqual(local, base)) return cloneJson(remote);
  if (hasBase && valuesEqual(remote, base)) return cloneJson(local);
  return selectMergeConflict({ ...conflict, local, remote }, choices, conflicts);
}

function completeStopOrder(preferred, other, ids) {
  const allowed = new Set(ids);
  const order = preferred.filter((id) => allowed.has(id));
  other.forEach((id, index) => {
    if (!allowed.has(id) || order.includes(id)) return;
    const next = other.slice(index + 1).find((candidate) => order.includes(candidate));
    const previous = other.slice(0, index).reverse().find((candidate) => order.includes(candidate));
    const insertion = next ? order.indexOf(next) : previous ? order.indexOf(previous) + 1 : order.length;
    order.splice(insertion, 0, id);
  });
  ids.filter((id) => !order.includes(id)).sort().forEach((id) => order.push(id));
  return order;
}

function mergeStopOrder(day, base, local, remote, ids, choices, conflicts) {
  const relation = (list, first, second) => {
    const firstIndex = list.indexOf(first);
    const secondIndex = list.indexOf(second);
    return firstIndex >= 0 && secondIndex >= 0 ? firstIndex < secondIndex : null;
  };
  const edges = new Map(ids.map((id) => [id, new Set()]));
  const incoming = new Map(ids.map((id) => [id, 0]));
  let incompatible = false;
  ids.forEach((first, index) => {
    ids.slice(index + 1).forEach((second) => {
      const before = relation(base || [], first, second);
      const here = relation(local, first, second);
      const there = relation(remote, first, second);
      let order = here ?? there ?? before;
      if (here !== null && there !== null && here !== there) {
        if (before === here) order = there;
        else if (before === there) order = here;
        else incompatible = true;
      }
      if (order === null) return;
      const from = order ? first : second;
      const to = order ? second : first;
      edges.get(from).add(to);
      incoming.set(to, incoming.get(to) + 1);
    });
  });

  const ready = ids.filter((id) => incoming.get(id) === 0).sort();
  const order = [];
  while (ready.length) {
    const id = ready.shift();
    order.push(id);
    edges.get(id).forEach((next) => {
      incoming.set(next, incoming.get(next) - 1);
      if (incoming.get(next) === 0) {
        ready.push(next);
        ready.sort();
      }
    });
  }
  if (!incompatible && order.length === ids.length) return order;

  return selectMergeConflict({
    id: `order-${day}`, kind: "order", title: `Day ${day} 景點順序`,
    local: completeStopOrder(local, remote, ids),
    remote: completeStopOrder(remote, local, ids)
  }, choices, conflicts);
}

function mergeCloudPlans(basePlan, localPlan, remotePlan, choices = {}) {
  const merged = {};
  const conflicts = { pending: [], items: [] };
  const days = Object.keys(winterTemplate).map(Number);
  const location = (plan, id) => days.find((day) => (plan?.[day] || []).includes(id)) ?? null;
  const ids = [...new Set(days.flatMap((day) => [...(basePlan?.[day] || []), ...(localPlan[day] || []), ...(remotePlan[day] || [])]))];
  const reordered = (plan, id, day) => {
    const before = basePlan?.[day] || [];
    const after = plan[day] || [];
    return before.some((anchor) => anchor !== id && after.includes(anchor)
      && (before.indexOf(id) < before.indexOf(anchor)) !== (after.indexOf(id) < after.indexOf(anchor)));
  };
  const destinations = new Map(ids.map((id) => {
    const before = location(basePlan, id);
    const local = location(localPlan, id);
    const remote = location(remotePlan, id);
    const conflict = { id: `place-${id}`, kind: "location", title: `${spotById(id)?.name || id} 的日期` };
    const removalVsOrder = before !== null && (
      local === null && remote === before && reordered(remotePlan, id, before)
      || remote === null && local === before && reordered(localPlan, id, before)
    );
    const destination = removalVsOrder
      ? selectMergeConflict({ ...conflict, local, remote }, choices, conflicts)
      : mergeValue(before, local, remote, conflict, choices, conflicts, Boolean(basePlan));
    return [id, destination];
  }));

  days.forEach((day) => {
    const dayIds = ids.filter((id) => destinations.get(id) === day);
    merged[day] = mergeStopOrder(day, basePlan?.[day], localPlan[day] || [], remotePlan[day] || [], dayIds, choices, conflicts);
  });

  const fieldLabels = { primaryId: "首選餐廳", backupId: "備選餐廳", time: "時間", priority: "優先度", booking: "訂位狀態", note: "備註" };
  merged._meals = buildMealPlan();
  days.forEach((day) => {
    mealSlotDefinitions.forEach((slot) => {
      const fallback = createMealEntry(slot.id);
      const base = basePlan?._meals?.[day]?.[slot.id] || fallback;
      const local = localPlan._meals?.[day]?.[slot.id] || fallback;
      const remote = remotePlan._meals?.[day]?.[slot.id] || fallback;
      Object.keys(fallback).forEach((field) => {
        merged._meals[day][slot.id][field] = mergeValue(
          base[field], local[field], remote[field],
          { id: `meal-${day}-${slot.id}-${field}`, kind: "meal", field, title: `Day ${day} ${slot.label} · ${fieldLabels[field]}` },
          choices, conflicts, Boolean(basePlan)
        );
      });
      const meal = merged._meals[day][slot.id];
      if (meal.primaryId && meal.primaryId === meal.backupId) {
        const pair = selectMergeConflict({
          id: `meal-pair-${day}-${slot.id}`, kind: "meal-pair", title: `Day ${day} ${slot.label} · 首選與備選重複`,
          local: { primaryId: local.primaryId, backupId: local.backupId },
          remote: { primaryId: remote.primaryId, backupId: remote.backupId }
        }, choices, conflicts);
        Object.assign(meal, pair);
      }
      merged._meals[day][slot.id] = normalizeMealEntry(meal, slot.id);
    });
  });

  return { plan: merged, conflicts: conflicts.pending, items: conflicts.items };
}

function describeConflictValue(item, value) {
  const name = (id) => spotById(id)?.name || "尚未安排";
  if (item.kind === "location") return value === null ? "移除這個景點" : `安排在 Day ${value}`;
  if (item.kind === "order") return value.map(name).join(" → ") || "沒有景點";
  if (item.kind === "meal-pair") return `首選：${name(value.primaryId)}；備選：${name(value.backupId)}`;
  if (["primaryId", "backupId"].includes(item.field)) return name(value);
  if (item.field === "priority") return mealPriorityOptions.find((option) => option.value === value)?.label || value;
  if (item.field === "booking") return mealBookingOptions.find((option) => option.value === value)?.label || value;
  return value || "空白";
}

function renderSyncConflict() {
  const panel = document.getElementById("sync-conflict-panel");
  const context = cloud.conflict;
  panel.hidden = !context;
  if (!context) return;
  const merge = mergeCloudPlans(context.basePlan, getLocalCloudPlan(), getRemoteCloudPlan(context.payload), context.choices);
  context.items = merge.items;
  const options = document.getElementById("sync-conflict-options");
  options.innerHTML = context.items.map((item, index) => `
    <fieldset class="sync-conflict-item">
      <legend>${escapeHtml(item.title)}</legend>
      ${["local", "remote"].map((side) => {
        const choice = context.choices[item.id];
        const selected = choice?.side === side && choice.signature === conflictSignature(item.local, item.remote);
        return `<label>
          <input type="radio" name="sync-choice-${index}" value="${side}" data-conflict-id="${escapeHtml(item.id)}" ${selected ? "checked" : ""}>
          <span><strong>${side === "local" ? "這台裝置" : "雲端內容"}</strong><span>${escapeHtml(describeConflictValue(item, item[side]))}</span></span>
        </label>`;
      }).join("")}
    </fieldset>`).join("");
  const button = document.getElementById("resolve-sync-conflicts-btn");
  const updateButton = () => {
    button.disabled = context.items.some((item) => {
      const selected = context.choices[item.id];
      return !selected || selected.signature !== conflictSignature(item.local, item.remote);
    });
  };
  options.querySelectorAll("[data-conflict-id]").forEach((input) => {
    input.addEventListener("change", () => {
      const item = context.items.find((item) => item.id === input.dataset.conflictId);
      context.choices[item.id] = { side: input.value, signature: conflictSignature(item.local, item.remote) };
      renderSyncConflict();
      const replacement = [...options.querySelectorAll("[data-conflict-id]")].find((candidate) => candidate.dataset.conflictId === item.id && candidate.value === input.value);
      replacement?.focus({ preventScroll: true });
    });
  });
  document.getElementById("sync-conflict-note").textContent = context.items.length
    ? "這台裝置與雲端的內容有衝突。請逐項選擇；確認前，這台裝置的修改會保留並暫停同步。"
    : "目前修改已能合併，按下方按鈕繼續同步。";
  updateButton();
}

function pauseForSyncConflict(basePlan, payload) {
  const previous = cloud.conflict;
  if (previous?.code === cloud.activeCode && previous.attempt === cloud.connectionAttempt
    && Number(previous.payload.version || 0) > Number(payload.version || 0)) return;
  cloud.conflict = {
    code: cloud.activeCode, attempt: cloud.connectionAttempt,
    basePlan: basePlan ? cloneJson(basePlan) : null,
    payload: cloneJson(payload),
    choices: previous?.code === cloud.activeCode && previous.attempt === cloud.connectionAttempt ? previous.choices : {},
    items: []
  };
  // Retain the common ancestor so a reload can detect the same unresolved edits.
  cloud.baseCode = cloud.activeCode;
  cloud.basePlan = basePlan ? cloneJson(basePlan) : null;
  state.cloudPending = true;
  if (cloud.pendingTimer) {
    window.clearTimeout(cloud.pendingTimer);
    cloud.pendingTimer = null;
  }
  savePlan();
  renderSyncConflict();
  setSyncStatus("內容有衝突，請在日期下方確認");
}

function resolveSyncConflicts() {
  const context = cloud.conflict;
  if (!context || context.code !== cloud.activeCode || context.attempt !== cloud.connectionAttempt) return;
  const remotePlan = getRemoteCloudPlan(context.payload);
  const merge = mergeCloudPlans(context.basePlan, getLocalCloudPlan(), remotePlan, context.choices);
  if (merge.conflicts.length) {
    renderSyncConflict();
    setUiMessage("內容有更新，請確認尚未選擇的項目。", "warn");
    return;
  }
  dismissUndo();
  state.plan = normalizeImportedPlan(merge.plan);
  state.mealPlan = normalizeMealPlan(merge.plan._meals);
  cloud.basePlan = cloneJson(remotePlan);
  cloud.baseCode = context.code;
  cloud.version = Number.isSafeInteger(context.payload.version) ? context.payload.version : cloud.version;
  state.changeLog = Array.isArray(context.payload.changes) ? context.payload.changes.slice(0, 30) : state.changeLog;
  cloud.conflict = null;
  recordChange("確認同步衝突", "保留可合併的修改，依選擇處理衝突內容");
  markDirty();
  render();
  queueCloudPush(0);
}

function buildSyncPayload(plan = getLocalCloudPlan()) {
  return {
    plan,
    carModel: fixedCarModel,
    updatedAt: Date.now(),
    updatedBy: cloud.clientId
  };
}

function applyRemotePayload(payload) {
  dismissUndo();
  const hasRemoteMeals = payload?.plan?._meals !== undefined || payload?.mealPlan !== undefined;
  const remotePlan = getRemoteCloudPlan(payload);
  state.plan = normalizeImportedPlan(remotePlan);
  if (hasRemoteMeals) {
    state.mealPlan = normalizeMealPlan(remotePlan._meals);
  }
  state.carModel = fixedCarModel;
  if (!state.plan[state.selectedDay]) state.selectedDay = 1;
  if (!state.plan[state.selectedDay].includes(state.focusId)) {
    state.focusId = state.plan[state.selectedDay][0] || spots[0].id;
  }

  const remoteTime = typeof payload?.updatedAt === "number" && Number.isFinite(payload.updatedAt) ? new Date(payload.updatedAt) : null;
  const savedIso = remoteTime && !Number.isNaN(remoteTime.getTime()) ? remoteTime.toISOString() : new Date().toISOString();
  state.cloudPending = !hasRemoteMeals;
  cloud.syncedRevision = state.editRevision;
  cloud.hasSynced = true;
  cloud.baseCode = cloud.activeCode;
  cloud.version = typeof payload?.version === "number" ? payload.version : cloud.version;
  cloud.basePlan = remotePlan;
  state.changeLog = Array.isArray(payload?.changes) ? payload.changes.slice(0, 30) : [];
  savePlan(savedIso);
  render();
  updateSaveUi();
  return { needsMigration: !hasRemoteMeals };
}

function applyDeferredRemotePayload() {
  const deferred = cloud.deferredRemote;
  cloud.deferredRemote = null;
  if (!deferred || deferred.code !== cloud.activeCode || deferred.attempt !== cloud.connectionAttempt) {
    return;
  }
  const remoteVersion = Number.isSafeInteger(deferred.payload?.version) ? deferred.payload.version : 0;
  if (remoteVersion <= cloud.version) return;
  if (cloud.conflict) {
    pauseForSyncConflict(cloud.conflict.basePlan, deferred.payload);
    return;
  }

  if (hasPendingCloudChanges()) {
    const remotePlan = getRemoteCloudPlan(deferred.payload);
    const basePlan = cloud.baseCode === deferred.code ? cloud.basePlan : null;
    const merge = mergeCloudPlans(basePlan, getLocalCloudPlan(), remotePlan);
    if (merge.conflicts.length) {
      pauseForSyncConflict(basePlan, deferred.payload);
      return;
    }
    const mergedPlan = merge.plan;
    dismissUndo();
    state.plan = normalizeImportedPlan(mergedPlan);
    state.mealPlan = normalizeMealPlan(mergedPlan._meals);
    state.cloudPending = true;
    cloud.baseCode = deferred.code;
    cloud.basePlan = cloneJson(remotePlan);
    cloud.version = remoteVersion;
    cloud.hasSynced = true;
    state.changeLog = Array.isArray(deferred.payload.changes) ? deferred.payload.changes.slice(0, 30) : [];
    savePlan();
    render();
    setSyncStatus(`收到遠端 v${remoteVersion}，正在同步本機變更`);
  } else {
    try {
      cloud.applyingRemote = true;
      applyRemotePayload(deferred.payload);
    } finally {
      cloud.applyingRemote = false;
    }
    setSyncStatus(`已同步到最新版本 v${remoteVersion}`);
  }
}

async function pushCloudState() {
  if (!cloud.initialized || !cloud.activeCode || cloud.applyingRemote || cloud.pushInFlight || cloud.conflict) {
    return false;
  }

  const { doc, runTransaction } = cloud.modules;
  const pushCode = cloud.activeCode;
  const pushConnectionAttempt = cloud.connectionAttempt;
  const pushBasePlan = cloud.baseCode === pushCode && cloud.basePlan ? cloneJson(cloud.basePlan) : null;
  const ref = doc(cloud.db, "tripPlans", pushCode);
  const pushedRevision = state.editRevision;
  const localPlan = getLocalCloudPlan();
  const syncPayload = cloneJson(buildSyncPayload(localPlan));
  let pushSucceeded = false;
  cloud.pushInFlight = true;
  setSyncStatus("正在同步...");

  try {
    const changeItem = {
      at: Date.now(),
      by: getEditorLabel(),
      clientId: cloud.clientId,
      summary: String(state.pendingChangeSummary || "更新行程").slice(0, 80),
      detail: String(state.pendingChangeDetail || "").slice(0, 160)
    };

    const result = await runTransaction(cloud.db, async (transaction) => {
      const snapshot = await transaction.get(ref);
      const data = snapshot.exists() ? snapshot.data() : {};
      const remotePlan = getRemoteCloudPlan(data);
      const basePlan = snapshot.exists() ? pushBasePlan : remotePlan;
      const merge = mergeCloudPlans(basePlan, localPlan, remotePlan);
      if (merge.conflicts.length) {
        const error = new Error("Sync choices required");
        error.code = "planner/sync-conflict";
        error.basePlan = basePlan;
        error.payload = data;
        throw error;
      }
      const mergedPlan = merge.plan;
      const currentVersion = typeof data?.version === "number" ? data.version : 0;
      const existingChanges = Array.isArray(data?.changes) ? data.changes : [];
      const nextVersion = currentVersion + 1;
      const nextChanges = [changeItem, ...existingChanges].slice(0, 30);

      transaction.set(ref, {
        ...syncPayload,
        plan: mergedPlan,
        version: nextVersion,
        changes: nextChanges
      }, { merge: true });

      return { version: nextVersion, changes: nextChanges, plan: mergedPlan };
    });

    pushSucceeded = true;
    if (pushConnectionAttempt !== cloud.connectionAttempt || cloud.activeCode !== pushCode) {
      return true;
    }
    cloud.version = result.version;
    cloud.baseCode = pushCode;
    cloud.basePlan = cloneJson(result.plan);
    state.changeLog = result.changes.slice(0, 30);
    cloud.syncedRevision = Math.max(cloud.syncedRevision, pushedRevision);
    cloud.hasSynced = true;
    const hasNewEdits = state.editRevision !== pushedRevision;
    const reconciliation = hasNewEdits
      ? mergeCloudPlans(localPlan, getLocalCloudPlan(), result.plan)
      : { plan: result.plan, conflicts: [] };
    if (reconciliation.conflicts.length) {
      pauseForSyncConflict(localPlan, { plan: result.plan, version: result.version, changes: result.changes });
      return true;
    }
    const reconciledPlan = reconciliation.plan;
    state.plan = normalizeImportedPlan(reconciledPlan);
    state.mealPlan = normalizeMealPlan(reconciledPlan._meals);
    state.cloudPending = hasNewEdits || !valuesEqual(getLocalCloudPlan(), result.plan);
    savePlan();
    render();
    updateSaveUi();
    setSyncStatus(state.cloudPending ? "本次同步完成，正在等待同步新變更" : "同步完成");
  } catch (error) {
    if (pushConnectionAttempt !== cloud.connectionAttempt || cloud.activeCode !== pushCode) {
      return false;
    }
    if (error?.code === "planner/sync-conflict") {
      pauseForSyncConflict(error.basePlan, error.payload);
      return false;
    }
    console.error("Cloud sync push failed", error);
    setSyncStatus(state.dirty ? "同步失敗，存到此裝置也失敗，請重試" : "同步失敗，已存此裝置，等待重試");
  } finally {
    cloud.pushInFlight = false;
    applyDeferredRemotePayload();
    updateSaveUi();
    if (hasPendingCloudChanges()) {
      queueCloudPush(pushSucceeded ? 0 : 5000);
    }
  }

  return pushSucceeded;
}

function queueCloudPush(delay = 700) {
  if (!cloud.initialized || !cloud.activeCode || cloud.applyingRemote || cloud.conflict || !hasPendingCloudChanges()) {
    return;
  }

  if (cloud.pendingTimer) {
    window.clearTimeout(cloud.pendingTimer);
  }

  cloud.pendingTimer = window.setTimeout(() => {
    cloud.pendingTimer = null;
    pushCloudState();
  }, delay);
}

async function connectCloudSync(rawCode) {
  const trimmed = String(rawCode || "").trim();
  const code = normalizeSyncCode(rawCode);
  if (!code) {
    setSyncStatus("請先輸入同步代碼");
    setUiMessage("請輸入 2–40 字同步代碼，例如 py", "warn");
    return;
  }

  if (!isValidSyncCode(code)) {
    setSyncStatus("同步代碼格式不符");
    setUiMessage("同步代碼須為 2–40 字，只能使用英數、-、_", "warn");
    return;
  }

  if (trimmed !== code) {
    setUiMessage("同步代碼已自動修正為英數小寫格式", "info");
  }

  state.syncCode = code;
  cloud.hasSynced = false;
  cloud.deferredRemote = null;
  cloud.conflict = null;
  renderSyncConflict();
  if (cloud.baseCode !== code) {
    cloud.baseCode = code;
    cloud.basePlan = null;
    cloud.version = 0;
  }
  try {
    window.localStorage.setItem(syncCodeKey, code);
  } catch {
    setUiMessage("同步代碼無法存到此裝置，下次開啟需重新輸入。", "warn");
  }
  updateSyncUi();

  const attemptId = ++cloud.connectionAttempt;
  cloud.activeCode = "";
  const ready = await ensureCloudInitialized();
  if (!ready || attemptId !== cloud.connectionAttempt) {
    return;
  }

  if (cloud.pendingTimer) {
    window.clearTimeout(cloud.pendingTimer);
    cloud.pendingTimer = null;
  }

  if (cloud.unsubscribe) {
    cloud.unsubscribe();
    cloud.unsubscribe = null;
  }

  const { doc, getDoc, onSnapshot } = cloud.modules;
  const ref = doc(cloud.db, "tripPlans", code);
  cloud.activeCode = "";
  cloud.hasSynced = false;
  setSyncStatus("連線中...");

  try {
    const snapshot = await getDoc(ref);
    if (attemptId !== cloud.connectionAttempt) {
      return;
    }

    cloud.activeCode = code;
    if (snapshot.exists()) {
      const data = snapshot.data();
      const remoteVersion = Number.isSafeInteger(data?.version) ? data.version : 0;
      if (hasPendingCloudChanges()) {
        if (cloud.baseCode !== code) {
          cloud.baseCode = code;
          cloud.basePlan = null;
        }
        cloud.version = Math.max(cloud.version, remoteVersion);
        savePlan();
        setSyncStatus("已連線，正在保留並送出本機變更");
        queueCloudPush(0);
      } else {
        let remoteResult;
        try {
          cloud.applyingRemote = true;
          remoteResult = applyRemotePayload(data);
        } finally {
          cloud.applyingRemote = false;
        }
        setSyncStatus("已連線，自動同步中");
        if (remoteResult?.needsMigration) {
          queueCloudPush(0);
        }
      }
    } else {
      recordChange("建立雲端同步", `同步代碼：${code}`);
      cloud.baseCode = code;
      cloud.basePlan = null;
      cloud.version = 0;
      state.cloudPending = true;
      savePlan();
      const created = await pushCloudState();
      if (attemptId !== cloud.connectionAttempt || cloud.activeCode !== code) return;
      setSyncStatus(created ? "已連線，已建立雲端資料" : "雲端建立失敗，本機資料仍保留");
    }
  } catch (error) {
    console.error("Cloud sync connection failed", error);
    if (attemptId !== cloud.connectionAttempt) {
      return;
    }

    cloud.activeCode = "";
    setSyncStatus("連線失敗，請稍後重試");
    if (error?.code === "permission-denied") {
      setUiMessage("Firebase 規則拒絕讀寫，請先發布 firestore.rules", "warn");
    } else {
      setUiMessage("雲端連線失敗，請檢查網路或 Firebase 規則", "warn");
    }
    return;
  }

  cloud.unsubscribe = onSnapshot(
    ref,
    (docSnap) => {
      if (attemptId !== cloud.connectionAttempt || !docSnap.exists()) {
        return;
      }

      const data = docSnap.data();
      if (!data) {
        return;
      }

      const remoteVersion = Number.isSafeInteger(data.version) ? data.version : 0;
      if (remoteVersion <= cloud.version) {
        return;
      }
      if (cloud.conflict) {
        const shownVersion = Number.isSafeInteger(cloud.conflict.payload.version) ? cloud.conflict.payload.version : 0;
        if (remoteVersion > shownVersion) pauseForSyncConflict(cloud.conflict.basePlan, data);
        return;
      }

      if (hasPendingCloudChanges()) {
        if (cloud.pushInFlight && (!cloud.deferredRemote || remoteVersion > cloud.deferredRemote.payload.version)) {
          cloud.deferredRemote = { code, attempt: attemptId, payload: cloneJson(data) };
        }
        setSyncStatus(`收到遠端 v${remoteVersion}；先保留本機變更`);
        return;
      }

      let remoteResult;
      try {
        cloud.applyingRemote = true;
        remoteResult = applyRemotePayload(data);
      } finally {
        cloud.applyingRemote = false;
      }
      setSyncStatus(`已同步到最新版本 v${remoteVersion}`);
      if (remoteResult?.needsMigration) {
        queueCloudPush(0);
      }
    },
    (error) => {
      console.error("Cloud sync listener failed", error);
      if (attemptId !== cloud.connectionAttempt || cloud.activeCode !== code) {
        return;
      }

      cloud.unsubscribe = null;
      cloud.activeCode = "";
      setSyncStatus("即時同步中斷，請重新連線");
      if (error?.code === "permission-denied") {
        setUiMessage("Firebase 規則拒絕即時同步，請檢查 Firestore 規則", "warn");
      } else {
        setUiMessage("即時同步已中斷，請按「重新連線同步」重試", "warn");
      }
    }
  );
}

function formatSavedAt(isoText) {
  if (!isoText) {
    return "";
  }

  const date = new Date(isoText);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleString("zh-TW", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function updateSaveUi() {
  if (dom.savePlanBtn) {
    dom.savePlanBtn.disabled = !state.dirty && Boolean(state.lastSavedAt);
    dom.savePlanBtn.textContent = state.dirty ? "重試儲存" : "儲存到此裝置";
  }

  if (dom.retryLocalSaveBtn) {
    dom.retryLocalSaveBtn.hidden = !state.dirty;
  }

  let message;
  let statusKind;
  if (state.dirty) {
    message = "存到此裝置失敗，請重試";
    statusKind = "error";
  } else if (!state.lastSavedAt) {
    message = "編輯後會自動存到此裝置";
    statusKind = "ready";
  } else if (cloud.conflict) {
    message = "已存此裝置 · 同步需確認";
    statusKind = "conflict";
  } else if (state.cloudPending && (state.syncCode || cloud.activeCode)) {
    message = "已存此裝置 · 等待同步";
    statusKind = "pending";
  } else if (cloud.hasSynced && !hasPendingCloudChanges()) {
    message = "已存此裝置 · 已同步";
    statusKind = "synced";
  } else {
    message = "已存此裝置";
    statusKind = "local";
  }

  const savedText = formatSavedAt(state.lastSavedAt);
  [dom.localSaveStatus, dom.saveStatus].forEach((status) => {
    if (!status) return;
    status.textContent = message;
    status.dataset.state = statusKind;
    status.title = savedText ? `上次存到此裝置：${savedText}` : "";
  });
}

function persistState() {
  if (!state.lastSavedAt) state.cloudPending = true;
  savePlan();
  renderSummary();
  updateSaveUi();
  queueCloudPush(0);
}

function markDirty() {
  state.dirty = true;
  state.editRevision += 1;
  state.cloudPending = true;
  savePlan();
  renderSummary();
  if (cloud.conflict) renderSyncConflict();
  updateSaveUi();
  queueCloudPush();
}

function normalizeImportedPlan(rawPlan) {
  const normalized = buildPlan();

  Object.keys(winterTemplate).forEach((key) => {
    const day = Number(key);
    if (!Array.isArray(rawPlan?.[day])) {
      normalized[day] = [];
      return;
    }

    const uniqueIds = new Set();
    normalized[day] = rawPlan[day].filter((id) => {
      if (!spotById(id) || uniqueIds.has(id)) {
        return false;
      }
      uniqueIds.add(id);
      return true;
    });
  });

  return ensureRequiredStops(normalized);
}

function normalizePlanBackup(parsed) {
  const rawPlan = parsed?.plan ?? parsed;
  const days = Object.keys(winterTemplate);
  if (!rawPlan || typeof rawPlan !== "object" || Array.isArray(rawPlan)
    || !days.some((day) => Object.hasOwn(rawPlan, day))
    || days.some((day) => Object.hasOwn(rawPlan, day)
      && (!Array.isArray(rawPlan[day]) || rawPlan[day].some((id) => typeof id !== "string")))) {
    throw new Error("請選擇有效的行程備份檔。");
  }
  if (parsed?.version !== undefined && ![1, 2].includes(parsed.version)) {
    throw new Error("這份行程備份的版本尚不支援。");
  }
  return {
    plan: normalizeImportedPlan(rawPlan),
    mealPlan: normalizeMealPlan(parsed?.mealPlan ?? rawPlan._meals ?? parsed?._meals ?? {})
  };
}

function exportPlanAsJson() {
  const payload = {
    version: 2,
    exportedAt: new Date().toISOString(),
    carModel: fixedCarModel,
    plan: state.plan,
    mealPlan: state.mealPlan
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `hokkaido-plan-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

async function importPlanFromFile(file) {
  if (!file) {
    return;
  }

  const before = { revision: state.editRevision, plan: state.plan, meals: state.mealPlan };
  try {
    if (file.size > 2000000) throw new Error("行程備份檔請小於 2 MB。");
    const text = await file.text();
    const parsed = JSON.parse(text);
    const imported = normalizePlanBackup(parsed);
    if (state.editRevision !== before.revision || state.plan !== before.plan || state.mealPlan !== before.meals) {
      throw new Error("讀取備份時行程已有更新，請確認目前內容後再匯入。");
    }
    dismissUndo();
    state.plan = imported.plan;
    state.mealPlan = imported.mealPlan;

    state.carModel = fixedCarModel;

    const hasFocus = Object.values(state.plan).some((dayList) => dayList.length > 0);
    const firstId = hasFocus ? Object.values(state.plan).flat()[0] : spots[0].id;
    state.focusId = firstId || spots[0].id;
    state.selectedDay = 1;
    recordChange("匯入行程", "由 JSON 匯入並覆蓋目前內容");
    markDirty();
    render();
  } catch (error) {
    const reason = error?.name === "SyntaxError" ? "檔案不是有效的行程備份。" : error?.message || "無法讀取備份檔，請重新選擇。";
    setUiMessage(`匯入失敗：${reason}`, "warn");
  }
}

function spotById(id) {
  return spots.find((spot) => spot.id === id);
}

function getSpotLogistics(id) {
  return spotLogistics[id] || null;
}

function resetToDefaultPlan() {
  const confirmed = window.confirm("這會清除目前的行程與用餐安排，是否繼續？");
  if (!confirmed) {
    return;
  }

  try {
    window.localStorage.removeItem(dayTwoOriginalKey());
  } catch {
    setUiMessage("無法清除原行程備份，請確認瀏覽器允許儲存後再試。", "warn");
    return;
  }

  state.plan = createDefaultPlan();
  state.mealPlan = buildMealPlan();
  dismissUndo();
  state.selectedDay = 1;
  state.summaryMode = "day";
  state.focusId = state.plan[1][0] || spots[0].id;
  recordChange("恢復預設行程", "清除目前行程與用餐安排，重置為 10 天預設行程");
  markDirty();
  render();
}

function addSpotToDay(spotId, day, mode = "toggle") {
  const selectedDay = Object.keys(state.plan).find((planDay) => state.plan[Number(planDay)].includes(spotId));
  if (selectedDay && Number(selectedDay) !== day) {
    const spot = spotById(spotId);
    setUiMessage(`${spot?.name || "此景點"} 已在 Day ${selectedDay}，先移除才能改到其他天`, "warn");
    state.selectedDay = Number(selectedDay);
    state.focusId = spotId;
    render();
    return;
  }

  const list = state.plan[day];
  const spot = spotById(spotId);
  if (mode === "toggle" && list.includes(spotId)) {
    removeSpotFromDay(spotId, day);
    return;
  } else if (!list.includes(spotId)) {
    list.push(spotId);
    recordChange("加入景點", `Day ${day}：${spot?.name || spotId}`);
  }
  state.selectedDay = day;
  state.focusId = spotId;
  markDirty();
  render();
}

function removeSpotFromDay(spotId, day) {
  removeSpotAtIndex(day, state.plan[day].indexOf(spotId));
}

function removeSpotAtIndex(day, index) {
  const list = state.plan[day];
  if (index < 0 || index >= list.length) return;
  const spotId = list[index];
  const spot = spotById(spotId);
  const action = { kind: "spot", day, spotId, index, previousId: list[index - 1], nextId: list[index + 1] };
  list.splice(index, 1);
  if (state.focusId === spotId) {
    state.focusId = list[0] || spots[0].id;
  }
  recordChange("移除景點", `Day ${day}：${spot?.name || spotId}`);
  markDirty();
  render();
  offerUndo(action, `已移除「${spot?.name || spotId}」`);
}

function moveSpotInDay(day, fromIndex, toIndex) {
  const list = state.plan[day];
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= list.length || toIndex >= list.length) {
    return;
  }

  const [moved] = list.splice(fromIndex, 1);
  list.splice(toIndex, 0, moved);
  const movedSpot = spotById(moved);
  recordChange("調整景點順序", `Day ${day}：${movedSpot?.name || moved} 由第 ${fromIndex + 1} 站移到第 ${toIndex + 1} 站`);
  markDirty();
  renderItinerary();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getMealCandidates(day) {
  const dayAreas = new Set((state.plan[day] || []).map((id) => spotById(id)?.area).filter(Boolean));
  return spots
    .filter((spot) => typeIncludes(spot, foodTypes))
    .sort((first, second) => {
      const firstPreferred = dayAreas.has(first.area) ? 0 : 1;
      const secondPreferred = dayAreas.has(second.area) ? 0 : 1;
      if (firstPreferred !== secondPreferred) {
        return firstPreferred - secondPreferred;
      }
      return `${first.area}${first.name}`.localeCompare(`${second.area}${second.name}`, "zh-Hant");
    });
}

function getMealSlotsForDay(day) {
  return mealSlotDefinitions.filter((slot) => {
    if (day === 1 && slot.id === "lunch") {
      return false;
    }
    if (day === 10 && slot.id === "dinner") {
      return false;
    }
    return true;
  });
}

function renderMealOptions(day, selectedId, excludedId, placeholder) {
  const options = getMealCandidates(day)
    .filter((spot) => spot.id !== excludedId)
    .map((spot) => `
      <option value="${spot.id}" ${spot.id === selectedId ? "selected" : ""}>${escapeHtml(spot.area)}｜${escapeHtml(spot.name)}</option>
    `)
    .join("");
  return `<option value="">${placeholder}</option>${options}`;
}

function updateMealEntry(slotId, field, rawValue, refresh = true) {
  const day = state.selectedDay;
  const current = state.mealPlan[day]?.[slotId] || createMealEntry(slotId);
  const allowedFields = new Set(["primaryId", "backupId", "time", "priority", "booking", "note"]);
  if (!allowedFields.has(field)) {
    return;
  }

  const value = field === "note" ? String(rawValue || "").slice(0, 120) : String(rawValue || "");
  if (field === "backupId" && value && value === current.primaryId) {
    setUiMessage("備選餐廳不能和首選相同", "warn");
    renderMealPlanner();
    return;
  }

  const next = normalizeMealEntry({ ...current, [field]: value }, slotId);
  if (field === "primaryId" && next.primaryId && next.primaryId === current.backupId) {
    next.backupId = "";
  }

  if (valuesEqual(current, next)) {
    return;
  }

  state.mealPlan[day][slotId] = next;
  const definition = mealSlotDefinitions.find((slot) => slot.id === slotId);
  const primaryName = spotById(next.primaryId)?.name || "尚未安排";
  recordChange(`更新${definition?.label || "餐食"}`, `Day ${day}：${primaryName}`);
  markDirty();
  if (refresh) {
    renderMealPlanner();
    renderDayTabs();
  } else {
    const timeLabel = dom.mealSlots?.querySelector(`[data-meal-summary-time="${slotId}"]`);
    if (timeLabel) timeLabel.textContent = next.time || definition?.defaultTime || "";
    const noteLabel = dom.mealSlots?.querySelector(`[data-meal-summary-note="${slotId}"]`);
    if (noteLabel) {
      noteLabel.textContent = next.note;
      noteLabel.hidden = !next.note;
    }
    const clearButton = dom.mealSlots?.querySelector(`[data-clear-meal="${slotId}"]`);
    if (clearButton) clearButton.disabled = isMealEntryDefault(next, slotId);
  }
}

function clearMealEntry(slotId) {
  const definition = mealSlotDefinitions.find((slot) => slot.id === slotId);
  const day = state.selectedDay;
  const entry = cloneJson(state.mealPlan[day][slotId]);
  if (isMealEntryDefault(entry, slotId)) return;
  state.mealPlan[state.selectedDay][slotId] = createMealEntry(slotId);
  recordChange(`清除${definition?.label || "餐食"}`, `Day ${state.selectedDay}`);
  markDirty();
  renderMealPlanner();
  renderDayTabs();
  offerUndo({ kind: "meal", day, slotId, entry }, `已清除 Day ${day} ${definition?.label || "餐食"}`);
}

function isMealEntryDefault(entry, slotId) {
  return valuesEqual(normalizeMealEntry(entry, slotId), createMealEntry(slotId));
}

function renderMealPlanner() {
  if (!dom.mealSlots) {
    return;
  }

  const day = state.selectedDay;
  const activeControl = document.activeElement;
  const activeEditor = activeControl?.closest?.("details.meal-editor[data-disclosure]");
  const activeSlot = activeControl?.dataset?.mealSlot;
  const activeField = activeControl?.dataset?.mealField;
  const focusedMeal = dom.mealSlots.contains(activeControl)
    && activeControl.matches(".meal-control[data-meal-field]")
    && activeEditor?.dataset.disclosure === `meal-${day}-${activeSlot}`
    && activeEditor.open
    ? {
      slotId: activeSlot,
      field: activeField,
      value: activeControl.value,
      selectionStart: activeField === "note" ? activeControl.selectionStart : null,
      selectionEnd: activeField === "note" ? activeControl.selectionEnd : null
    }
    : null;
  const meals = state.mealPlan[day] || buildMealPlan()[day];
  const slots = getMealSlotsForDay(day);
  const arrangedCount = slots.filter((slot) => meals[slot.id]?.primaryId).length;
  if (dom.mealProgress) {
    dom.mealProgress.textContent = `${arrangedCount} / ${slots.length} 已安排`;
  }

  dom.mealSlots.innerHTML = slots.map((slot) => {
    const entry = meals[slot.id] || createMealEntry(slot.id);
    const primary = spotById(entry.primaryId);
    const primaryNavigation = primary ? getStopNavigation(day, (state.plan[day] || []).indexOf(primary.id), primary) : null;
    const backup = spotById(entry.backupId);
    const logistics = primary ? getSpotLogistics(primary.id) : null;
    const disclosureKey = `meal-${day}-${slot.id}`;
    const priorityLabel = mealPriorityOptions.find((option) => option.value === entry.priority)?.label || "彈性安排";
    const bookingLabel = mealBookingOptions.find((option) => option.value === entry.booking)?.label || "待確認";
    const priorityOptions = mealPriorityOptions.map((option) => `
      <option value="${option.value}" ${option.value === entry.priority ? "selected" : ""}>${option.label}</option>
    `).join("");
    const bookingOptions = mealBookingOptions.map((option) => `
      <option value="${option.value}" ${option.value === entry.booking ? "selected" : ""}>${option.label}</option>
    `).join("");

    return `
      <section class="meal-slot" aria-labelledby="meal-${day}-${slot.id}-title">
        <div class="meal-slot-head">
          <div>
            <p class="meal-time-label" data-meal-summary-time="${slot.id}">${escapeHtml(entry.time || slot.defaultTime)}</p>
            <h4 id="meal-${day}-${slot.id}-title">${slot.label}</h4>
          </div>
          <div class="meal-status-tags">
            <span class="tag ${entry.priority === "must" ? "meal-tag-important" : ""}">${priorityLabel}</span>
            <span class="tag ${entry.booking === "booked" ? "meal-tag-booked" : ""}">${bookingLabel}</span>
          </div>
        </div>

        <div class="meal-summary">
          <p class="meal-summary-row"><span>首選</span><strong>${escapeHtml(primary?.name || "尚未安排")}</strong></p>
          <p class="meal-summary-row"><span>備選</span><span>${escapeHtml(backup?.name || "沒有備選")}</span></p>
          <p class="meal-summary-note" data-meal-summary-note="${slot.id}" ${entry.note ? "" : "hidden"}>${escapeHtml(entry.note)}</p>
        </div>
        ${primary ? `
          <div class="meal-summary-actions">
            <a class="map-link" href="${primaryNavigation.url}" target="_blank" rel="noopener noreferrer">${primaryNavigation.label}（首選餐廳）</a>
          </div>
        ` : ""}

        <details class="meal-editor" data-disclosure="${disclosureKey}" ${disclosureIsOpen(disclosureKey, false) ? "open" : ""}>
          <summary>編輯${slot.label}</summary>
          <div class="meal-editor-content">
            <div class="meal-fields">
              <label class="meal-field meal-field-primary">
                <span>首選餐廳</span>
                <select class="meal-control" data-meal-slot="${slot.id}" data-meal-field="primaryId">
                  ${renderMealOptions(day, entry.primaryId, "", "尚未安排")}
                </select>
              </label>
              <label class="meal-field meal-field-backup">
                <span>備選餐廳</span>
                <select class="meal-control" data-meal-slot="${slot.id}" data-meal-field="backupId">
                  ${renderMealOptions(day, entry.backupId, entry.primaryId, "沒有備選")}
                </select>
              </label>
              <label class="meal-field meal-field-time">
                <span>時間</span>
                <input class="meal-control" type="time" value="${escapeHtml(entry.time)}" data-meal-slot="${slot.id}" data-meal-field="time" />
              </label>
              <label class="meal-field meal-field-priority">
                <span>優先度</span>
                <select class="meal-control" data-meal-slot="${slot.id}" data-meal-field="priority">${priorityOptions}</select>
              </label>
              <label class="meal-field meal-field-booking">
                <span>訂位狀態</span>
                <select class="meal-control" data-meal-slot="${slot.id}" data-meal-field="booking">${bookingOptions}</select>
              </label>
              <label class="meal-field meal-field-note">
                <span>備註</span>
                <input class="meal-control" type="text" maxlength="120" value="${escapeHtml(entry.note)}" placeholder="取號、預約時間、想吃的餐點" data-meal-slot="${slot.id}" data-meal-field="note" />
              </label>
            </div>
            ${primary ? `
              <div class="meal-selection">
                <div>
                  <span>${escapeHtml(primary.area)} · ${escapeHtml(primary.highlight)}</span>
                  ${logistics?.hours ? `<small>常見營業：${escapeHtml(logistics.hours)}</small>` : ""}
                  ${logistics?.access ? `<small>交通建議：${escapeHtml(logistics.access)}</small>` : ""}
                </div>
              </div>
            ` : ""}
            <button class="small-button alt meal-clear" type="button" data-clear-meal="${slot.id}" ${isMealEntryDefault(entry, slot.id) ? "disabled" : ""}>清除此餐</button>
          </div>
        </details>
      </section>
    `;
  }).join("");

  dom.mealSlots.querySelectorAll("[data-meal-field]").forEach((control) => {
    if (control.dataset.mealField === "note" || control.dataset.mealField === "time") {
      control.addEventListener("input", () => {
        updateMealEntry(control.dataset.mealSlot, control.dataset.mealField, control.value, false);
      });
    }
    control.addEventListener("change", () => {
      updateMealEntry(control.dataset.mealSlot, control.dataset.mealField, control.value);
    });
  });

  dom.mealSlots.querySelectorAll("[data-clear-meal]").forEach((button) => {
    button.addEventListener("click", () => clearMealEntry(button.dataset.clearMeal));
  });

  bindDisclosures(dom.mealSlots);
  if (focusedMeal) {
    const control = dom.mealSlots.querySelector(`[data-meal-slot="${focusedMeal.slotId}"][data-meal-field="${focusedMeal.field}"]`);
    if (control?.closest("details.meal-editor")?.open) {
      control.focus({ preventScroll: true });
      if (focusedMeal.field === "note" && control.value === focusedMeal.value
        && Number.isInteger(focusedMeal.selectionStart) && Number.isInteger(focusedMeal.selectionEnd)) {
        control.setSelectionRange(focusedMeal.selectionStart, focusedMeal.selectionEnd);
      }
    }
  }
}

function dayTwoOriginalKey() {
  return `hokkaido-day2-original:${state.syncCode || "local"}`;
}

function isDayTwoBackup() {
  return JSON.stringify(state.plan[2]) === JSON.stringify(dayTwoBackup);
}

function getDayTwoSnapshot() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(dayTwoOriginalKey()));
    if (Array.isArray(saved?.original) && saved.original.every((id) => spotById(id))) return saved;
  } catch { /* Use the default original route when no valid snapshot exists. */ }
  return null;
}

function getDayTwoOriginal() {
  const snapshot = getDayTwoSnapshot();
  if (snapshot?.backupActive || isDayTwoBackup()) {
    return [...(snapshot?.original || winterTemplate[2])];
  }
  return [...state.plan[2]];
}

function renderDayAlternative() {
  const panel = document.getElementById("day-alternative");
  document.getElementById("day-alternative-shell").hidden = state.selectedDay !== 2;
  panel.hidden = state.selectedDay !== 2;
  if (panel.hidden) return;
  const backup = state.alternativePreview === "B";
  const ids = backup ? dayTwoBackup : getDayTwoOriginal();
  const applied = JSON.stringify(state.plan[2]) === JSON.stringify(ids);
  panel.innerHTML = `
    <h3>Day 2 · 富良野行程備案</h3>
    <div class="alternative-tabs">
      <button type="button" class="small-button" data-alternative="A" aria-pressed="${!backup}">原行程</button>
      <button type="button" class="small-button" data-alternative="B" aria-pressed="${backup}">Plan B · 札幌景點版</button>
    </div>
    <p>${backup ? "假設不幸遇到火山活動或道路管制，導致美瑛、富良野支線無法通行，就切換 Plan B：從旭川出發，途中在砂川 Highway Oasis 休息補給，抵達札幌先到 APA 飯店寄放行李、入住休息；晚間確認宮之森佛朗西斯教會開放後再前往，最後到薄野吃飯。" : "保留美瑛、富良野的安排，再前往札幌；若曾套用備案，這裡會還原切換前的景點順序。"}</p>
    <p class="alternative-route">${ids.map((id) => escapeHtml(spotById(id).name)).join(" → ") || "尚未安排景點"}</p>
    ${backup ? `<p>宮之森教會 2026/12/24 點燈與一般參觀仍待確認；婚禮或包場可能不開放，先電話確認。若時間不足或不能入場，略過教會直接到薄野。</p>` : ""}
    <p>遇封路或不適合開車時，先留在安全地點確認交通狀況。切換後請重新確認用餐地點與營業時間。</p>
    <p>原行程備份保留在這台裝置，套用後的行程照常同步。</p>
    <button type="button" class="small-button" id="apply-day-alternative" ${applied ? "disabled" : ""}>${applied ? "目前已套用此方案" : backup ? "套用 Plan B" : "還原原行程"}</button>`;
  panel.querySelectorAll("[data-alternative]").forEach((button) => {
    button.addEventListener("click", () => {
      state.alternativePreview = button.dataset.alternative;
      renderDayAlternative();
    });
  });
  panel.querySelector("#apply-day-alternative").addEventListener("click", () => {
    const conflict = ids.find((id) => Object.entries(state.plan).some(([day, stops]) => Number(day) !== 2 && stops.includes(id)));
    if (conflict) {
      setUiMessage(`${spotById(conflict).name} 已安排在其他天，請先移除再套用方案。`, "warn");
      return;
    }
    try {
      const snapshot = getDayTwoSnapshot();
      const original = backup ? (snapshot?.backupActive ? snapshot.original : [...state.plan[2]]) : ids;
      window.localStorage.setItem(dayTwoOriginalKey(), JSON.stringify({ original, backupActive: backup }));
    } catch {
      setUiMessage("無法備份原行程，請確認瀏覽器允許儲存後再試。", "warn");
      return;
    }
    state.plan[2] = [...ids];
    state.summaryMode = "day";
    recordChange(backup ? "套用 Day 2 備案" : "還原 Day 2 原行程", ids.map((id) => spotById(id).name).join(" → "));
    markDirty();
    render();
  });
}

const dayOptionalSpots = {
  5: {
    title: "D5 札幌購物備選",
    note: "北大逛完直接搭地鐵去白色戀人。D6 下午逛札幌站，大丸與 8F 寶可夢中心排同一站。圓山店與 MARUYAMA CLASS 同棟，行程更動不會取消餐廳訂位。",
    ids: [...dayFiveDinnerIds, "cocono-susukino"],
    dinnerIds: dayFiveDinnerIds
  },
  3: {
    title: "D3 小樽用餐選擇",
    ids: [...dayThreeLunchIds, ...dayThreeDinnerIds],
    dinnerIds: dayThreeDinnerIds
  },
  2: {
    title: "D2 晚餐備選",
    note: "精靈露臺後選餐廳晚餐，或到 Lawson 買輕食後直接回札幌。先保留候選，尚未選定或預約；若改走札幌天候備案，這些富良野選項就不適用。午餐只保留まん作，接在日之出公園後。",
    ids: ["kamifurano-mansaku", "furano-kumagera", "furano-yuiga-doxon", "lawson-furano-kitanomine"],
    dinnerIds: ["furano-kumagera", "furano-yuiga-doxon", "lawson-furano-kitanomine"]
  },
  4: {
    title: "D4 天候調整與用餐備選",
    note: "主行程只排閻魔堂附近的溫泉街區域，午餐當天決定。以下店家供查資料與地圖，不必事先選定；12/26 營業與供餐行前確認。",
    ids: ["noboribetsu-onsen-ichiba", "noboribetsu-cafe-denen"]
  },
  6: {
    title: "D6 天候調整與市區備選",
    note: "有空再選，不必全部加入。狸小路若已在其他天安排就不用重複，改日期可接 Pole Town 地下街。六花亭在 Ario 順買，三明治可當早餐或宵夜。COCONO可接地下街後順逛，與D5擇一天；若D6換看藻岩山，不擠掉18:00出發。正式加入後請依當天體力調整其他停留，原規劃不會自動多出購物時間。",
    ids: ["tanukikoji-shopping-street", "rokkatei-ario-sapporo", "donki-tanukikoji", "sandria-honten", "cocono-susukino"]
  },
  10: {
    title: "車站到機場巴士",
    timetable: dayTenBusTimetable,
    ids: []
  }
};

function airportBusTimetableHtml() {
  const timetable = dayOptionalSpots[10].timetable;
  return `<article class="day-option-card bus-timetable-card" aria-label="函館站前到函館機場正式班表">
    <h3>函館帝產巴士｜函館站前 → 函館機場</h3>
    <p><strong>正式班表：</strong>${escapeHtml(timetable.period)}</p>
    <table class="airport-bus-timetable">
      <thead><tr><th scope="col">站前出發</th><th scope="col">機場抵達</th><th scope="col">安排</th></tr></thead>
      <tbody>${timetable.rows.map((row) => `<tr><td>${escapeHtml(row.departure)}</td><td>${escapeHtml(row.arrival)}</td><td>${escapeHtml(row.label)}</td></tr>`).join("")}</tbody>
    </table>
    <p class="bus-timetable-note">${escapeHtml(timetable.note)}</p>
    <a class="map-link" href="${escapeHtml(timetable.infoUrl)}" target="_blank" rel="noopener noreferrer">函館帝產巴士現行班表</a>
  </article>`;
}

function getDayTwoLunchInsertionIndex(ids) {
  if (state.selectedDay !== 2 || ids.includes("kamifurano-mansaku")) return -1;
  const park = ids.indexOf("hinode-park");
  if (park >= 0) return park + 1;
  const lunch = ids.findIndex(id => dayTwoLunchIds.includes(id));
  if (lunch >= 0) return lunch;
  const terrace = ids.indexOf("ningle-terrace");
  if (terrace >= 0) return terrace;
  const shrine = ids.indexOf("biei-shrine");
  return shrine >= 0 ? shrine + 1 : -1;
}

function dayTwoLunchOptionsHtml() {
  return dayTwoMealOptionsHtml(["kamifurano-mansaku"], "上富良野午餐", "日之出公園後吃手打ちそば まん作，先留約 11:30–13:00，含候位。店家不接受訂位，當天現場候位。", "午餐");
}

function getDayDinnerInsertionIndex(ids, day = state.selectedDay) {
  const anchor = { 2: "ningle-terrace", 3: "otaru-canal", 5: "shiroi-koibito-park" }[day];
  const index = ids.indexOf(anchor);
  return index >= 0 ? index + 1 : -1;
}

function dayDinnerOptionsHtml() {
  if (state.selectedDay === 5) return dayTwoMealOptionsHtml(dayFiveDinnerIds, "白色戀人公園後晚餐", "德壽 N-place 圓山店已訂 17:30 四人桌。更換行程不會取消訂位。", "晚餐", 5);
  if (state.selectedDay === 3) return dayTwoMealOptionsHtml(dayThreeDinnerIds, "小樽運河後晚餐", "逛完運河後，ISO 與和楽擇一，約 19:45 用餐。ISO 可先查空位，和楽採現場候位、只收現金。12/25 特別營業請確認。", "晚餐", 3);
  return dayTwoMealOptionsHtml(dayOptionalSpots[2].dinnerIds, "富良野晚餐", "精靈露臺看完燈景後，可選くまげら／唯我獨尊用餐，或到 Lawson 買輕食、熱飲就直接回札幌。三種方式擇一；餐廳原留約 17:30–18:30，Lawson 採買先留 15–30 分鐘，回程與入住時間依當晚路況調整。", "晚餐");
}

function getDayThreeLunchInsertionIndex(ids, day = state.selectedDay) {
  if (day !== 3 || !ids.some(id => spotById(id)?.area === "小樽")) return -1;
  const lunch = ids.findIndex(id => dayThreeLunchIds.includes(id));
  if (lunch >= 0) return lunch;
  const anchor = ids.findIndex(id => ["otaru-inari-shrine", "taisho-glass", "otaru-meruhen-crossing", "otaru-tenguyama", "otaru-canal"].includes(id));
  return anchor >= 0 ? anchor : ids.length;
}

function dayThreeLunchOptionsHtml() {
  const draft = getDailyTimingDraft(3);
  const slot = draft.rows.find(row => row[1] === "小樽午餐（店家待選）");
  const timing = slot && isDailyTimingDraftApplicable(3) ? `預留 ${slot[0]} 吃午餐。` : "";
  return dayTwoMealOptionsHtml(dayThreeLunchIds, "小樽午餐", `${timing}若雞炸半雞／武田海鮮／ニュー三幸洋食，當天依口味與候位決定。ニュー三幸11:30開門；若選武田整蟹餐，先留1.5–2小時、候位另計，須重估下午行程。均未代訂位。`, "午餐", 3);
}

function dayTwoMealOptionsHtml(ids, title, note, meal, day = 2) {
  const selectedIds = ids.filter(id => state.plan[day].includes(id));
  const choiceLabel = { 1: "餐廳資訊", 2: "二選一", 3: "三選一", 4: "四選一" }[ids.length] || ids.length + " 選一";
  return `<details class="day-alternative inline-lunch-options" aria-label="${title}${choiceLabel}">
    <summary>${title} · ${choiceLabel} · ${selectedIds.length === 1 ? escapeHtml(spotById(selectedIds[0]).name) : "選擇用餐"}</summary>
    <p>${note}</p>
    ${ids.map(id => {
      const spot = spotById(id);
      const selected = selectedIds.includes(id) && selectedIds.length === 1;
      const otherDay = Object.keys(state.plan).find(key => Number(key) !== day && state.plan[key].includes(id));
      return `<details class="day-option-card lunch-candidate">
        <summary>${escapeHtml(spot.name)}${selected ? " · 已選" : ""}</summary>
        <p>${escapeHtml(spot.best)}</p><p>${escapeHtml(spot.desc)}</p>
        ${practicalOptionsHtml(spot)}
        ${otherDay ? `<p>目前已安排在 Day ${escapeHtml(otherDay)}。</p>` : ""}
        <div class="day-option-actions"><button type="button" class="small-button" data-day-option="${id}" ${selected || otherDay ? "disabled" : ""}>${selected ? `已選這間${meal}` : selectedIds.length ? `改選這間${meal}` : `選這間${meal}`}</button><a class="small-button map-link" href="${getMapUrl(spot)}" target="_blank" rel="noopener noreferrer">地圖</a></div>
      </details>`;
    }).join("")}
  </details>`;
}

function dayWeatherSwapMode(plan = state.plan) {
  const mountain = "moiwa-yama", shrine = "sapporo-fushimi-inari";
  const all = Object.values(plan).flat();
  if (all.filter(id => id === mountain).length !== 1 || all.filter(id => id === shrine).length !== 1) return "";
  if (plan[4]?.includes(mountain) && plan[6]?.includes(shrine)) return "normal";
  if (plan[4]?.includes(shrine) && plan[6]?.includes(mountain)) return "swapped";
  return "";
}

function dayWeatherSwapHtml() {
  if (![4, 6].includes(state.selectedDay)) return "";
  const mode = dayWeatherSwapMode();
  if (!mode) return "";
  const swapped = mode === "swapped";
  return `<details class="day-alternative"><summary>天候調整 · D4／D6互換</summary>
    <p>${swapped ? "目前D4伏見稻荷、D6藻岩山夜景。" : "目前D4藻岩山夜景、D6伏見稻荷。"}</p>
    <p>D4天氣不適合看夜景時可手動交換，也能換回。交換這兩站後會套用對應的冬季估時。${swapped ? "D4從登別回札幌後天黑參拜伏見稻荷、自駕回APA再吃晚餐；D6地下街短逛、17:00先吃晚餐，18:00搭市電與免費接駁，約22:30回APA。" : "D4藻岩山自駕；D6伏見稻荷排天黑後，以計程車往返。"}</p>
    <button type="button" class="small-button" data-weather-swap-mode="${mode}">${swapped ? "換回D4藻岩山・D6神社" : "改為D4神社・D6藻岩山"}</button></details>`;
}

function applyDayWeatherSwap(expectedMode) {
  const mode = dayWeatherSwapMode();
  if (![4, 6].includes(state.selectedDay) || !mode || mode !== expectedMode) return false;
  const from4 = mode === "normal" ? "moiwa-yama" : "sapporo-fushimi-inari";
  const from6 = mode === "normal" ? "sapporo-fushimi-inari" : "moiwa-yama";
  state.plan[4] = state.plan[4].map(id => id === from4 ? from6 : id);
  state.plan[6] = state.plan[6].map(id => id === from6 ? from4 : id);
  recordChange("D4／D6天候互換", mode === "normal" ? "D4伏見稻荷、D6藻岩山" : "D4藻岩山、D6伏見稻荷");
  markDirty();
  render();
  return true;
}

function renderDayOptions() {
  const shell = document.getElementById("day-options-shell");
  const panel = document.getElementById("day-options");
  const day = state.selectedDay;
  const options = dayOptionalSpots[day];
  shell.hidden = !options || day === 2 || day === 3;
  if (!options || day === 2 || day === 3) return;
  // Each day's accordion starts closed when changing days.
  if (shell.dataset.day !== String(day)) shell.open = false;
  shell.dataset.day = String(day);
  document.getElementById("day-options-title").textContent = options.title;
  const timetable = options.timetable ? airportBusTimetableHtml() : "";
  const visibleIds = day === 5 ? options.ids.filter(id => !options.dinnerIds.includes(id)) : options.ids;
  panel.innerHTML = `${dayWeatherSwapHtml()}${options.note ? `<p class="day-options-note">${escapeHtml(options.note)}</p>` : ""}${timetable}${visibleIds.map((id) => {
    const spot = spotById(id);
    const selected = state.plan[day].includes(id);
    const multipleDinners = day === 2 && options.dinnerIds.filter(spotId => state.plan[day].includes(spotId)).length > 1;
    const otherDay = Object.keys(state.plan).find((key) => Number(key) !== day && state.plan[key].includes(id));
    const canMove = otherDay && Number(otherDay) === options.moveFromDay;
    let actionLabel = "加入當日行程";
    if (canMove) actionLabel = "從 D8 移至 D9 早上";
    if (selected) actionLabel = "已在當日行程";
    if (multipleDinners) actionLabel = "只保留這間晚餐";
    return `<article class="day-option-card">
      <h3>${escapeHtml(spot.name)}</h3>
      <p>${escapeHtml(spot.desc)}</p>
      ${ticketInfoHtml(spot)}
      ${practicalOptionsHtml(spot)}
      ${otherDay ? `<p>目前已安排在 Day ${escapeHtml(otherDay)}。</p>` : ""}
      <div class="stop-quick-actions">
        <button type="button" class="small-button" data-day-option="${id}" ${(selected && !multipleDinners) || (otherDay && !canMove) ? "disabled" : ""}>${actionLabel}</button>
        <a class="small-button map-link" href="${getMapUrl(spot)}" target="_blank" rel="noopener noreferrer">地圖</a>
      </div>
    </article>`;
  }).join("")}`;
  bindDayOptionButtons(panel, day, options);
  panel.querySelector("[data-weather-swap-mode]")?.addEventListener("click", event => applyDayWeatherSwap(event.currentTarget.dataset.weatherSwapMode));
}

function bindDayOptionButtons(panel, day, options, onChoose) {
  panel.querySelectorAll("[data-day-option]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.dayOption;
      if (state.selectedDay !== day || !options.ids.includes(id)) return;
      const isDinner = options.dinnerIds?.includes(id);
      if ([3, 5].includes(day) && isDinner && getDayDinnerInsertionIndex(state.plan[day]) < 0) return;
      const choiceIds = isDinner ? options.dinnerIds : day === 3 ? dayThreeLunchIds : day === 2 ? dayTwoLunchIds : [];
      if (state.plan[day].includes(id) && (!choiceIds.length || choiceIds.filter(spotId => state.plan[day].includes(spotId)).length === 1)) return;
      const otherDays = Object.keys(state.plan).filter(key => Number(key) !== day && state.plan[key].includes(id));
      if (otherDays.some(key => Number(key) !== options.moveFromDay)) return;
      for (const key of otherDays) state.plan[key] = state.plan[key].filter(spotId => spotId !== id);
      const oldLunchIndex = day === 3 && !isDinner ? state.plan[day].findIndex(spotId => choiceIds.includes(spotId)) : -1;
      if (choiceIds.length) state.plan[day] = state.plan[day].filter(spotId => !choiceIds.includes(spotId));
      const stops = state.plan[day];
      let insertion = -1;
      if (day === 2) {
        const anchorIndex = stops.indexOf(isDinner ? "ningle-terrace" : "hinode-park");
        if (anchorIndex >= 0) {
          insertion = anchorIndex + 1;
          while (insertion < stops.length && options.ids.includes(stops[insertion]) && options.dinnerIds.includes(stops[insertion]) === isDinner) insertion += 1;
        } else {
          insertion = stops.indexOf(isDinner ? "apa-sapporo-susukino-ekinishi" : "ningle-terrace");
        }
      } else if (day === 3) {
        insertion = isDinner ? getDayDinnerInsertionIndex(stops) : oldLunchIndex >= 0 ? oldLunchIndex : getDayThreeLunchInsertionIndex(stops);
      } else if (day === 4) {
        const streetIndex = stops.indexOf("noboribetsu-onsen-street");
        if (streetIndex >= 0) {
          insertion = streetIndex + 1;
          while (insertion < stops.length && dayOptionalSpots[day].ids.includes(stops[insertion])) insertion += 1;
        } else {
          const valleyIndex = stops.indexOf("noboribetsu-valley");
          insertion = valleyIndex >= 0 ? valleyIndex + 1 : stops.findIndex(spotId => [...dayFourOptionalStopIds, "moiwa-yama"].includes(spotId));
        }
      } else if (day === 5) {
        const shoppingIndex = stops.indexOf("tanukikoji-shopping-street");
        insertion = isDinner ? getDayDinnerInsertionIndex(stops) : shoppingIndex;
      } else if (day === 6) {
        const anchor = id === "rokkatei-ario-sapporo" ? "ario-sapporo" : ["tanukikoji-shopping-street", "cocono-susukino"].includes(id) ? "3coins-pole-town" : id === "donki-tanukikoji" ? (stops.includes("tanukikoji-shopping-street") ? "tanukikoji-shopping-street" : "3coins-pole-town") : null;
        const anchorIndex = anchor ? stops.indexOf(anchor) : -1;
        insertion = anchorIndex >= 0 ? anchorIndex + 1 : stops.indexOf("apa-sapporo-susukino-ekinishi");
      } else if (day === 9) {
        insertion = 0;
      } else if (day === 10) {
        const beforeId = id === "lucky-pierrot-hakodate-station" && stops.includes("hakodate-station-airport-bus") ? "hakodate-station-airport-bus" : "hakodate-airport";
        insertion = stops.indexOf(beforeId);
      }
      stops.splice(insertion < 0 ? stops.length : insertion, 0, id);
      recordChange(otherDays.length ? "移動當日備選" : "加入當日備選", `${otherDays.length ? "Day " + otherDays.join("、") + " → " : ""}Day ${day}：${spotById(id).name}`);
      state.summaryMode = "day";
      markDirty();
      render();
      onChoose?.(id);
    });
  });
}

function renderDayTabs() {
  const previousScroll = dom.dayTabs.scrollLeft;
  dom.dayTabs.innerHTML = Array.from({ length: 10 }, (_, index) => {
    const day = index + 1;
    const places = state.plan[day].length;
    return `
      <button class="day-tab ${state.selectedDay === day ? "active" : ""}" data-day="${day}" data-drop-day="${day}" aria-label="Day ${day} (${tripDates[index]})" ${state.selectedDay === day ? 'aria-current="date"' : ""}>
        <strong>Day ${day}</strong>
        <small class="day-tab-date">${tripDates[index]}</small>
        <span>${places} 個點位</span>
      </button>
    `;
  }).join("");

  dom.dayTabs.scrollLeft = previousScroll;
  dom.dayTabs.querySelectorAll("[data-day]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedDay = Number(button.dataset.day);
      state.summaryMode = "day";
      render();
    });
  });

  dom.dayTabs.querySelectorAll("[data-drop-day]").forEach((button) => {
    button.addEventListener("dragover", (event) => {
      if (!Array.from(event.dataTransfer.types || []).includes("application/x-hokkaido-spot")) {
        return;
      }
      event.preventDefault();
      button.classList.add("drop-target");
      event.dataTransfer.dropEffect = "copy";
    });

    button.addEventListener("dragleave", () => {
      button.classList.remove("drop-target");
    });

    button.addEventListener("drop", (event) => {
      event.preventDefault();
      const spotId = event.dataTransfer.getData("application/x-hokkaido-spot");
      if (!spotId) {
        return;
      }
      button.classList.remove("drop-target");
      addSpotToDay(spotId, Number(button.dataset.dropDay), "add");
    });
  });
}

function renderItinerary() {
  const ids = state.plan[state.selectedDay];
  const lunchIndex = state.selectedDay === 3 ? getDayThreeLunchInsertionIndex(ids) : getDayTwoLunchInsertionIndex(ids);
  const lunchOptionsHtml = () => state.selectedDay === 3 ? dayThreeLunchOptionsHtml() : dayTwoLunchOptionsHtml();
  const dinnerIndex = getDayDinnerInsertionIndex(ids);
  dom.dayDeparture.innerHTML = dayDepartureHtml(state.selectedDay);
  window.HOKKAIDO_JOURNEY?.render();
  renderDayTimingDraft();
  dom.dayNote.textContent = `今天編輯第 ${state.selectedDay} 天的行程，建議保持同區域或同主題移動。`;

  if (!ids.length) {
    dom.itineraryList.innerHTML = `
      <div class="stop-card">
        <div class="stop-top">
          <div>
            <h3>這一天還是空白的</h3>
            <p class="stop-desc">從景點庫點按加入，開始安排這一天的路線。</p>
          </div>
        </div>
      </div>
    `;
  } else {
    dom.itineraryList.innerHTML = ids
      .map((id, index) => {
        const spot = spotById(id);
        const navigation = getStopNavigation(state.selectedDay, index, spot);
        const timingDraft = getTimingDraftForStop(state.selectedDay, spot.id);
        const key = `stop-${state.selectedDay}-${spot.id}`;
        const detailsOpen = disclosureIsOpen(`${key}-details`);
        const adjustOpen = disclosureIsOpen(`${key}-adjust`);
        return `${index === lunchIndex ? lunchOptionsHtml() : ""}${index === dinnerIndex ? dayDinnerOptionsHtml() : ""}
          <article class="stop-card" data-index="${index}" data-spot-id="${spot.id}">
            ${timingDraftHtml(timingDraft)}
            <div class="stop-top">
              <div>
                <div class="stop-title-row">
                  <span class="drag-handle" draggable="${!window.matchMedia("(max-width: 640px)").matches}" title="拖曳調整順序" aria-hidden="true">⋮⋮</span>
                  <h3><a class="stop-name-link" href="${navigation.url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(spot.name)}，${navigation.label}">${index + 1}. ${spot.name}</a></h3>
                </div>
                <p class="stop-desc">${spot.desc}</p>
                ${ticketInfoHtml(spot)}
                <p class="spot-extra">${getDriveInfoForStop(state.selectedDay, index, spot.id)}</p>
              </div>
              <span class="tag">${timingDraft?.duration || spot.time}</span>
            </div>
            <div class="place-meta">
              <span class="tag">${spot.area}</span>
              <span class="tag">${spot.type}</span>
              <span class="tag tag-extra">${spot.best}</span>
            </div>
            <div class="stop-quick-actions">
              <a class="small-button map-link" href="${navigation.url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(spot.name)}，${navigation.label}">${navigation.mode === "driving" ? "開車導航" : navigation.label}</a>
              <button class="small-button alt" data-details-toggle data-disclosure-key="${key}-details" aria-controls="${key}-details" aria-expanded="${detailsOpen}">${detailsOpen ? "收合細節" : "看細節"}</button>
              <button class="small-button" data-adjust-toggle data-disclosure-key="${key}-adjust" aria-controls="${key}-adjust" aria-expanded="${adjustOpen}">${adjustOpen ? "收合調整" : "調整"}</button>
            </div>
            ${state.selectedDay === 10 && spot.id === "hakodate-station-airport-bus" ? airportBusTimetableHtml() : ""}
            <div class="stop-inline-details" id="${key}-details" data-inline-details ${detailsOpen ? "" : "hidden"}>
              ${inlineSpotDetailsHtml(spot, state.selectedDay, index)}
            </div>
            <div class="stop-adjust-panel" id="${key}-adjust" data-adjust-panel ${adjustOpen ? "" : "hidden"}>
              <div class="stop-actions">
                <button class="small-button" data-move-up="${spot.id}" ${index === 0 ? "disabled" : ""}>上移</button>
                <button class="small-button" data-move-down="${spot.id}" ${index === ids.length - 1 ? "disabled" : ""}>下移</button>
                <button class="small-button" data-remove="${spot.id}">移除</button>
              </div>
            </div>
          </article>${index === ids.length - 1 && lunchIndex === ids.length ? lunchOptionsHtml() : ""}${index === ids.length - 1 && dinnerIndex === ids.length ? dayDinnerOptionsHtml() : ""}
        `;
      })
      .join("");
  }

  dom.itineraryList.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => removeSpotFromDay(button.dataset.remove, state.selectedDay));
  });

  dom.itineraryList.querySelectorAll("[data-move-up]").forEach((button) => {
    button.addEventListener("click", () => {
      if (ids.length < 2) {
        return;
      }
      const index = ids.indexOf(button.dataset.moveUp);
      if (index > 0) moveSpotInDay(state.selectedDay, index, index - 1);
    });
  });

  dom.itineraryList.querySelectorAll("[data-move-down]").forEach((button) => {
    button.addEventListener("click", () => {
      if (ids.length < 2) {
        return;
      }
      const index = ids.indexOf(button.dataset.moveDown);
      if (index >= 0 && index < ids.length - 1) moveSpotInDay(state.selectedDay, index, index + 1);
    });
  });

  bindPlacePanels(dom.itineraryList);
  if ([2, 3, 5].includes(state.selectedDay)) bindDayOptionButtons(dom.itineraryList, state.selectedDay, dayOptionalSpots[state.selectedDay]);

  dom.itineraryList.querySelectorAll(".stop-card").forEach((card) => {
    const handle = card.querySelector(".drag-handle[draggable='true']");
    handle?.addEventListener("dragstart", (event) => {
      state.dragging = Number(card.dataset.index);
      card.classList.add("dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("application/x-hokkaido-stop-index", card.dataset.index);
      event.dataTransfer.setDragImage(card, 14, 14);
    });

    handle?.addEventListener("dragend", () => {
      state.dragging = null;
      card.classList.remove("dragging");
      dom.itineraryList.querySelectorAll(".drop-target").forEach((dropCard) => dropCard.classList.remove("drop-target"));
    });

    card.addEventListener("dragover", (event) => {
      if (!Array.from(event.dataTransfer.types || []).includes("application/x-hokkaido-stop-index")) {
        return;
      }
      event.preventDefault();
      card.classList.add("drop-target");
      event.dataTransfer.dropEffect = "move";
    });

    card.addEventListener("dragleave", () => {
      card.classList.remove("drop-target");
    });

    card.addEventListener("drop", (event) => {
      if (!Array.from(event.dataTransfer.types || []).includes("application/x-hokkaido-stop-index")) return;
      const rawIndex = event.dataTransfer.getData("application/x-hokkaido-stop-index");
      if (!/^\d+$/.test(rawIndex)) return;
      const fromIndex = Number(rawIndex);
      if (!Number.isInteger(fromIndex) || fromIndex >= state.plan[state.selectedDay].length) return;
      event.preventDefault();
      const toIndex = Number(card.dataset.index);
      card.classList.remove("drop-target");
      moveSpotInDay(state.selectedDay, fromIndex, toIndex);
    });
  });

  if (!dom.itineraryList.dataset.dropBound) {
    dom.itineraryList.dataset.dropBound = "true";

    dom.itineraryList.addEventListener("dragover", (event) => {
      if (!Array.from(event.dataTransfer.types || []).includes("application/x-hokkaido-spot")) {
        return;
      }
      event.preventDefault();
      dom.itineraryList.classList.add("drop-target");
      event.dataTransfer.dropEffect = "copy";
    });

    dom.itineraryList.addEventListener("dragleave", () => {
      dom.itineraryList.classList.remove("drop-target");
    });

    dom.itineraryList.addEventListener("drop", (event) => {
      const spotId = event.dataTransfer.getData("application/x-hokkaido-spot");
      if (!spotId) {
        return;
      }
      event.preventDefault();
      dom.itineraryList.classList.remove("drop-target");
      addSpotToDay(spotId, state.selectedDay, "add");
    });
  }

  if (!dom.itineraryDropzone.dataset.dropBound) {
    dom.itineraryDropzone.dataset.dropBound = "true";

    dom.itineraryDropzone.addEventListener("dragover", (event) => {
      if (!Array.from(event.dataTransfer.types || []).includes("application/x-hokkaido-stop-index")) {
        return;
      }
      event.preventDefault();
      dom.itineraryDropzone.classList.add("active-dropzone");
      event.dataTransfer.dropEffect = "move";
    });

    dom.itineraryDropzone.addEventListener("dragleave", () => {
      dom.itineraryDropzone.classList.remove("active-dropzone");
    });

    dom.itineraryDropzone.addEventListener("drop", (event) => {
      if (!Array.from(event.dataTransfer.types || []).includes("application/x-hokkaido-stop-index")) return;
      const rawIndex = event.dataTransfer.getData("application/x-hokkaido-stop-index");
      if (!/^\d+$/.test(rawIndex)) return;
      const fromIndex = Number(rawIndex);
      if (!Number.isInteger(fromIndex) || fromIndex >= state.plan[state.selectedDay].length) return;
      event.preventDefault();
      dom.itineraryDropzone.classList.remove("active-dropzone");
      removeSpotAtIndex(state.selectedDay, fromIndex);
    });
  }
}

function matchesFilters(spot) {
  const term = state.search.trim().toLowerCase();
  return matchesSpotArea(spot) && matchesSpotCategory(spot) && (!term || [spot.name, spot.area, spot.type, spot.desc, spot.best, spot.highlight]
    .join(" ")
    .toLowerCase()
    .includes(term));
}

function matchesSpotArea(spot) {
  return state.spotArea === "all" || spot.area === state.spotArea;
}

const spotCategories = [
  { id: "all", label: "全部" },
  { id: "sightseeing", label: "景點類" },
  { id: "shopping", label: "逛街購物" },
  { id: "food", label: "美食" }
];

const spotAreas = [
  { id: "all", label: "全部" },
  ...Array.from(new Set(spots.map((spot) => spot.area))).map((area) => ({ id: area, label: area }))
];

const shoppingSpotIds = new Set([
  "cocono-susukino",
  "letao-otaru-honten",
  "pokemon-center-sapporo",
  "asahikawa-heiwa-dori",
  "aeon-mall-asahikawa-ekimae",
  "feeeal-asahikawa",
  "otaru-sakaimachi",
  "taisho-glass",
  "kanemori-warehouse",
  "daimaru-sapporo",
  "mitsukoshi-sapporo",
  "marui-imai-sapporo",
  "tokyu-sapporo",
  "stellar-place",
  "apa-sogo",
  "donki-tanukikoji",
  "tanukikoji-shopping-street",
  "ario-sapporo",
  "3coins-pole-town",
  "rokkatei-ario-sapporo",
  "marui-imai-hakodate",
  "share-star-hakodate",
  "kiralis-hakodate",
  "hokkaido-shikisai-hakodate",
  "hakodate-meijikan",
  "mega-donki-hakodate"
]);
const utilityTypes = ["抵達點", "離境點", "取車", "入住飯店", "休息補給", "交通"];

function typeIncludes(spot, keywords) {
  return keywords.some((keyword) => spot.type.includes(keyword) || spot.name.includes(keyword));
}

function matchesSpotCategory(spot) {
  if (state.spotCategory === "all") {
    return true;
  }

  if (state.spotCategory === "shopping") {
    return shoppingSpotIds.has(spot.id);
  }

  if (state.spotCategory === "food") {
    return typeIncludes(spot, foodTypes);
  }

  if (state.spotCategory === "sightseeing") {
    return !shoppingSpotIds.has(spot.id)
      && !typeIncludes(spot, foodTypes)
      && !typeIncludes(spot, utilityTypes);
  }

  return true;
}

function getCategoryCount(categoryId) {
  const previousCategory = state.spotCategory;
  state.spotCategory = categoryId;
  const count = spots.filter((spot) => matchesSpotArea(spot) && matchesSpotCategory(spot)).length;
  state.spotCategory = previousCategory;
  return count;
}

function getAreaCount(areaId) {
  const previousArea = state.spotArea;
  state.spotArea = areaId;
  const count = spots.filter((spot) => matchesSpotArea(spot) && matchesSpotCategory(spot)).length;
  state.spotArea = previousArea;
  return count;
}

function renderSpotAreaTabs() {
  if (!dom.spotAreaTabs) {
    return;
  }

  dom.spotAreaTabs.innerHTML = spotAreas
    .map(area => ({ ...area, count: getAreaCount(area.id) }))
    .sort((a, b) => Number(b.id === "all") - Number(a.id === "all") || b.count - a.count)
    .map((area) => `
      <button class="spot-category-tab ${state.spotArea === area.id ? "active" : ""}" data-area="${escapeHtml(area.id)}" type="button">
        <span>${escapeHtml(area.label)}</span>
        <strong>${area.count}</strong>
      </button>
    `)
    .join("");

  dom.spotAreaTabs.querySelectorAll("[data-area]").forEach((button) => {
    button.addEventListener("click", () => {
      state.spotArea = button.dataset.area;
      state.spotPage = 0;
      renderSpotGrid();
      renderSpotAreaTabs();
      renderSpotCategoryTabs();
    });
  });
}

function renderSpotCategoryTabs() {
  if (!dom.spotCategoryTabs) {
    return;
  }

  dom.spotCategoryTabs.innerHTML = spotCategories
    .map(category => ({ ...category, count: getCategoryCount(category.id) }))
    .sort((a, b) => Number(b.id === "all") - Number(a.id === "all") || b.count - a.count)
    .map((category) => `
      <button class="spot-category-tab ${state.spotCategory === category.id ? "active" : ""}" data-category="${category.id}" type="button">
        <span>${category.label}</span>
        <strong>${category.count}</strong>
      </button>
    `)
    .join("");

  dom.spotCategoryTabs.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.spotCategory = button.dataset.category;
      state.spotPage = 0;
      renderSpotGrid();
      renderSpotAreaTabs();
      renderSpotCategoryTabs();
    });
  });
}

const SPOTS_PER_PAGE = 10;

function renderSpotGrid() {
  const list = spots.filter(matchesFilters);
  const totalPages = Math.max(1, Math.ceil(list.length / SPOTS_PER_PAGE));
  if (state.spotPage >= totalPages) {
    state.spotPage = totalPages - 1;
  }
  const pageList = list.slice(state.spotPage * SPOTS_PER_PAGE, (state.spotPage + 1) * SPOTS_PER_PAGE);

  dom.spotGrid.innerHTML = pageList
    .map((spot) => {
      const selectedDay = Object.keys(state.plan).find((day) => state.plan[Number(day)].includes(spot.id));
      const isSelected = Boolean(selectedDay);
      const buttonLabel = isSelected ? `已加入 Day ${selectedDay}` : `＋ 加入 Day ${state.selectedDay}`;
      const selectedIndex = (state.plan[state.selectedDay] || []).indexOf(spot.id);
      const key = `library-${state.selectedDay}-${spot.id}-details`;
      const detailsOpen = disclosureIsOpen(key);
      return `
        <article class="spot-card ${isSelected ? "selected" : ""}" data-spot="${spot.id}">
          <div class="spot-top">
            <div>
              <div class="stop-title-row">
                ${isSelected ? "" : `<span class="drag-handle" draggable="${!window.matchMedia("(max-width: 640px)").matches}" title="拖曳加入行程" aria-hidden="true">⋮⋮</span>`}
                <h3>${spot.name}</h3>
              </div>
              <p class="spot-desc">${spot.desc}</p>
              ${ticketInfoHtml(spot)}
            </div>
            <span class="tag">${spot.time}</span>
          </div>
          <div class="place-meta">
            <span class="tag">${spot.area}</span>
            <span class="tag">${spot.type}</span>
            <span class="tag tag-extra">${spot.highlight}</span>
          </div>
          <div class="stop-quick-actions">
            <button class="small-button alt" data-add="${spot.id}" ${isSelected ? "disabled" : ""}>${buttonLabel}</button>
            <a class="small-button map-link" href="${getMapUrl(spot)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(spot.name)}地圖">搜尋地點</a>
            <button class="small-button" data-details-toggle data-disclosure-key="${key}" aria-controls="${key}" aria-expanded="${detailsOpen}">${detailsOpen ? "收合細節" : "看細節"}</button>
          </div>
          <div class="stop-inline-details" id="${key}" data-inline-details ${detailsOpen ? "" : "hidden"}>
            ${inlineSpotDetailsHtml(spot, state.selectedDay, selectedIndex)}
          </div>
        </article>
      `;
    })
    .join("");

  if (!list.length) {
    dom.spotGrid.innerHTML = `
      <div class="stop-card">
        <div class="stop-top">
          <div>
            <h3>沒有找到符合條件的景點</h3>
            <p class="stop-desc">可以換個地區、類型或關鍵字再找一次。</p>
          </div>
        </div>
      </div>
    `;
    dom.spotPagination.innerHTML = "";
    return;
  }

  // 分頁控制列
  dom.spotPagination.innerHTML = `
    <button class="page-btn" id="spot-prev" aria-label="上一頁景點" ${state.spotPage === 0 ? "disabled" : ""}>&#8249;</button>
    <span class="page-info">${state.spotPage + 1} / ${totalPages}</span>
    <button class="page-btn" id="spot-next" aria-label="下一頁景點" ${state.spotPage >= totalPages - 1 ? "disabled" : ""}>&#8250;</button>
  `;
  document.getElementById("spot-prev").addEventListener("click", () => {
    if (state.spotPage > 0) {
      state.spotPage--;
      renderSpotGrid();
      if (window.matchMedia("(max-width: 640px)").matches) scrollToSection(dom.spotGrid.closest(".explore-panel"));
    }
  });
  document.getElementById("spot-next").addEventListener("click", () => {
    if (state.spotPage < totalPages - 1) {
      state.spotPage++;
      renderSpotGrid();
      if (window.matchMedia("(max-width: 640px)").matches) scrollToSection(dom.spotGrid.closest(".explore-panel"));
    }
  });

  dom.spotGrid.querySelectorAll("[data-add]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      addSpotToDay(button.dataset.add, state.selectedDay);
    });
  });

  bindPlacePanels(dom.spotGrid);

  dom.spotGrid.querySelectorAll(".spot-card").forEach((card) => {
    const handle = card.querySelector(".drag-handle[draggable='true']");
    handle?.addEventListener("dragstart", (event) => {
      state.dragging = card.dataset.spot;
      card.classList.add("dragging");
      event.dataTransfer.effectAllowed = "copy";
      event.dataTransfer.setData("application/x-hokkaido-spot", card.dataset.spot);
      event.dataTransfer.setData("text/plain", card.dataset.spot);
      event.dataTransfer.setDragImage(card, 14, 14);
    });

    handle?.addEventListener("dragend", () => {
      state.dragging = null;
      card.classList.remove("dragging");
      dom.dayTabs.querySelectorAll(".drop-target").forEach((dropButton) => dropButton.classList.remove("drop-target"));
      dom.itineraryList.classList.remove("drop-target");
    });
  });
}

function renderSummary() {
  document.getElementById("back-to-day").hidden = state.summaryMode === "day";
  const focus = spotById(state.focusId) || spots[0];
  const logistics = getSpotLogistics(focus.id);
  const uniqueAreas = new Set(
    Object.values(state.plan)
      .flat()
      .map((id) => spotById(id)?.area)
      .filter(Boolean)
  );

  dom.metricDays.textContent = String(Object.keys(state.plan).length);
  dom.metricSpots.textContent = String(spots.length);
  dom.metricSeason.textContent = winterProfile.label;
  dom.focusArea.textContent = [...uniqueAreas].slice(0, 3).join(" / ") || "尚未開始排程";
  dom.focusCopy.textContent = "12/23～1/1。從新千歲機場入境，旭川 1 天；札幌 6 天；洞爺湖 1 天，函館 2 天。";
  dom.styleValue.textContent = winterProfile.style;
  dom.routeValue.textContent = winterProfile.route;
  dom.carModelValue.textContent = fixedCarModel;
  if (state.dirty) {
    dom.updatedValue.textContent = "尚未儲存";
  } else {
    dom.updatedValue.textContent = formatSavedAt(state.lastSavedAt) || "尚未儲存";
  }

  if (state.summaryMode === "day") {
    const day = state.selectedDay;
    const daySpots = (state.plan[day] || []).map((id) => spotById(id)).filter(Boolean);
    const dayAreas = [...new Set(daySpots.map((spot) => spot.area))];

    if (dom.focusTag) {
      dom.focusTag.textContent = "當日行程";
    }
    dom.focusTitle.textContent = `Day ${day} · ${tripDates[day - 1]}`;
    dom.focusDesc.textContent = daySpots.length
      ? (day === 2 && isDayTwoBackup()
          ? "Plan B：假設美瑛、富良野方向因火山活動或道路管制無法通行，從旭川出發，途中在砂川 Highway Oasis 休息補給。抵達札幌先到 APA 飯店寄放行李、入住休息，確認宮之森佛朗西斯教會開放後再前往，最後到薄野吃飯。"
          : isWeatherAdjustedDay(day)
            ? getDailyTimingDraft(day).intro
          : JSON.stringify(state.plan[day]) === JSON.stringify(winterTemplate[day])
            ? daySummaries[day]
            : `從${dayBaseAreas[day]}出發，安排${dayAreas.join("、")}共 ${daySpots.length} 個點位，包含${[...new Set(daySpots.map((spot) => spot.type))].slice(0, 3).join("、")}。`)
      : "這天還沒有安排景點，可以從左側清單加入。";
    dom.focusMeta.innerHTML = `
      <span class="tag">${dayBaseAreas[day] || "未設定起點"} 出發</span>
      <span class="tag">${daySpots.length} 個點位</span>
    `;

    if (dom.focusPractical) {
      dom.focusPractical.innerHTML = `
        <details class="day-route-details"><summary>查看 ${daySpots.length} 個點位的順序</summary><p>${daySpots.map((spot) => escapeHtml(spot.name)).join(" → ") || "尚未安排景點"}</p></details>
      `;
    }
  } else {
    const focusIndex = (state.plan[state.selectedDay] || []).indexOf(focus.id);
    const navigation = focusIndex >= 0 ? getStopNavigation(state.selectedDay, focusIndex, focus) : { url: getMapUrl(focus), label: "搜尋地點" };
    const focusMapUrl = navigation.url;
    const focusMapLabel = `Google Maps ${navigation.label}`;
    if (dom.focusTag) {
      dom.focusTag.textContent = "景點詳情";
    }
    dom.focusTitle.textContent = focus.name;
    dom.focusDesc.textContent = focus.desc;
    dom.focusMeta.innerHTML = `
      <span class="tag">${focus.area}</span>
      <span class="tag">${focus.type}</span>
      <span class="tag">${focus.best}</span>
      <span class="tag">建議停留 ${focus.time}</span>
    `;

    if (dom.focusPractical) {
      dom.focusPractical.innerHTML = logistics
        ? `
          ${ticketInfoHtml(focus, true)}
          <p><strong>常見營業：</strong>${logistics.hours}</p>
          <p><strong>交通建議：</strong>${logistics.access}</p>
          ${practicalOptionsHtml(focus)}
          <p><strong>${getDriveInfoForFocus()}</strong></p>
          <p><a class="map-link" href="${focusMapUrl}" target="_blank" rel="noopener noreferrer">${focusMapLabel}（${focus.name}）</a></p>
          <p>提醒：營業時間與交通班次可能因季節調整，請以官方最新公告為準。</p>
        `
        : `
          <p><strong>${getDriveInfoForFocus()}</strong></p>
          <p><a class="map-link" href="${focusMapUrl}" target="_blank" rel="noopener noreferrer">${focusMapLabel}（${focus.name}）</a></p>
          <p>提醒：此景點尚未補齊營業與交通資訊，可先用地圖快速確認當日資訊。</p>
        `;
    }
  }

  if (dom.changeLogGrid) {
    if (!state.changeLog.length) {
      dom.changeLogGrid.innerHTML = `
        <article class="change-log-card">
          <p class="change-log-main">尚無雲端變更紀錄</p>
          <p class="change-log-sub">啟用同步後，會顯示最近編輯內容與版本。</p>
        </article>
      `;
    } else {
      const previousDetails = dom.changeLogGrid.querySelector(".change-log-details");
      const wasOpen = Boolean(previousDetails?.open);
      const visibleChanges = state.changeLog.slice(0, 4);
      const olderChanges = state.changeLog.slice(4);
      const renderChangeLogCard = (item, index) => {
        const candidateTime = typeof item?.at === "number" && Number.isFinite(item.at) ? new Date(item.at) : null;
        const timeText = candidateTime && !Number.isNaN(candidateTime.getTime())
          ? formatSavedAt(candidateTime.toISOString())
          : "時間未知";
        const summary = typeof item?.summary === "string" ? item.summary.slice(0, 80) : "更新行程";
        return `
          <article class="change-log-card">
            <p class="change-log-main">v${Math.max(cloud.version - index, 1)} ${escapeHtml(summary)}</p>
            <p class="change-log-sub">${timeText}</p>
          </article>
        `;
      };

      const olderChangesHtml = olderChanges.length
        ? `
          <details class="change-log-details"${wasOpen ? " open" : ""}>
            <summary class="change-log-summary">
              <span>查看較早紀錄</span>
              <span class="change-log-count">${olderChanges.length} 筆</span>
            </summary>
            <div class="change-log-more-list">
              ${olderChanges.map((item, index) => renderChangeLogCard(item, index + 4)).join("")}
            </div>
          </details>
        `
        : "";

      dom.changeLogGrid.innerHTML = `${visibleChanges.map(renderChangeLogCard).join("")}${olderChangesHtml}`;
    }
  }

  dom.stayGrid.innerHTML = accommodations
    .map((hotel) => `
      <article class="stay-card">
        <span class="stay-label">${hotel.label}</span>
        <h3>${hotel.name}</h3>
        <p>${hotel.note}</p>
        <p>入住 ${hotel.checkIn}・退房 ${hotel.checkOut}</p>
        <a class="map-link" href="${getAccommodationMapUrl(hotel)}" target="_blank" rel="noopener noreferrer">Google Maps 搜尋地點</a>
        <a class="map-link" href="${escapeHtml(hotel.infoUrl)}" target="_blank" rel="noopener noreferrer">飯店官方資訊</a>
      </article>
    `)
    .join("");
}

function getAccommodationForDay(day) {
  if (day === 1) return accommodations[0];
  if (day >= 2 && day <= 6) return accommodations[1];
  if (day === 7) return accommodations[2];
  if (day === 8 || day === 9) return accommodations[3];
  return null;
}

function flightCardsHtml(items = flights) {
  return items.map((flight) => `
    <article class="flight-card">
      <div class="flight-card-head">
        <span class="flight-direction">${escapeHtml(flight.direction)}</span>
        <strong>${escapeHtml(flight.airline)} ${escapeHtml(flight.number)}</strong>
      </div>
      <p class="flight-date">${escapeHtml(flight.date)}</p>
      <div class="flight-route">
        <div class="flight-point">
          <time>${escapeHtml(flight.departureTime)}</time>
          <strong>${escapeHtml(flight.departureCode)}</strong>
          <span>${escapeHtml(flight.departureAirport)}</span>
        </div>
        <span class="flight-arrow" aria-hidden="true">→</span>
        <div class="flight-point">
          <time>${escapeHtml(flight.arrivalTime)}</time>
          <strong>${escapeHtml(flight.arrivalCode)}</strong>
          <span>${escapeHtml(flight.arrivalAirport)}</span>
        </div>
      </div>
      <div class="flight-meta">${flight.details.map((detail) => `<span>${escapeHtml(detail)}</span>`).join("")}</div>
    </article>
  `).join("");
}

function dayFlightHtml(day, context = "edit") {
  if (day !== 1 && day !== 10) return "";
  const flight = flights[day === 1 ? 0 : 1];
  const title = day === 1 ? "去程航班" : "回程航班";
  const titleId = `day-flight-${context}-${day}-title`;
  const disclosure = `flight-details-${day}`;
  return `<section class="flight-panel day-flight-panel card" aria-labelledby="${titleId}">
    <div class="flight-panel-heading"><h3 id="${titleId}">D${day} ${title}</h3><p>起降均為當地時間</p></div>
    <div class="flight-grid">${flightCardsHtml([flight])}</div>
    <div class="flight-mobile-summary"><div class="flight-mobile-lines"><div>
      <strong>${escapeHtml(flight.airline)} ${escapeHtml(flight.number)}</strong>
      <span>${escapeHtml(flight.date)}</span>
      <span><time>${escapeHtml(flight.departureTime)}</time> ${escapeHtml(flight.departureCode)} → <time>${escapeHtml(flight.arrivalTime)}</time> ${escapeHtml(flight.arrivalCode)}</span>
    </div></div>
    <details data-disclosure="${disclosure}" ${disclosureIsOpen(disclosure) ? "open" : ""}><summary>航班詳情</summary><div class="flight-mobile-details">${flightCardsHtml([flight])}</div></details></div>
  </section>`;
}

function renderFlightCards() {
  const host = document.getElementById("day-flight");
  if (!host) return;
  host.innerHTML = dayFlightHtml(state.selectedDay);
  bindDisclosures(host);
}

function concisePrintNote(note = "") {
  const sentences = note.match(/[^。！？]+[。！？]?/g) || [];
  if (sentences.length < 2) return note;
  return (sentences[0].length + sentences[1].length <= 108 ? sentences.slice(0, 2).join("") : sentences[0]).trim();
}

function printItineraryRows(day, data) {
  const rows = [...data.main];
  if (data.applicable && day === 1) {
    const pickup = rows.findIndex(row => row.id === "nippon-rentacar-new-chitose");
    if (pickup >= 0) rows.splice(pickup + 1, 0, {
      time: "14:15–17:45", name: "開車往旭川",
      note: "途中吃午餐、休息。含冬季移動預留約 3.5 小時，風雪可能更久。"
    });
  }
  if (data.applicable && day === 9) {
    for (const [stopId, title] of [["kanemori-warehouse", "海灣周邊午餐"], ["hakodate-mt", "站前晚餐"]]) {
      const index = rows.findIndex(row => row.id === stopId);
      const [time, name, note] = dayNineSchedule.find(row => row[1] === title);
      if (index >= 0) rows.splice(index + 1, 0, { time, name, note, meal: true });
    }
  }
  const mealNotes = {
    "d2-dinner-choice": "可在富良野用餐，也可到 Lawson 外帶後直接回札幌。",
    "d3-lunch-choice": "看候位擇一。若想點整隻蟹，須重估下午行程。",
    "d3-dinner-choice": "ISO 可查四人位。和楽現場候位、只收現金。",
    "d5-dinner-choice": "四人擇一，先確認座位與年末營業。"
  };
  const choiceTimes = {
    "d2-dinner-choice": "17:30–18:30",
    "d3-lunch-choice": data.applicable && day === 3 ? getDailyTimingDraft(3).rows.find(row => row[1] === "小樽午餐（店家待選）")?.[0] : "",
    "d3-dinner-choice": "19:45",
    "d5-dinner-choice": "晚餐"
  };
  for (const choice of data.choices) {
    const ids = rows.map(row => row.id);
    const index = choice.insertionIndex(ids, day);
    if (index < 0) continue;
    const options = choice.options.map(id => spotById(id)?.name.replace(/（[^）]*）/g, "")).filter(Boolean);
    rows.splice(index, 0, {
      time: data.applicable ? choiceTimes[choice.id] : "",
      name: choice.title + "（擇一）", note: options.join("／") + "。 " + mealNotes[choice.id], meal: true
    });
  }
  return [...rows, ...data.optional];
}

function renderPrintReport() {
  if (!dom.printReport) return;
  const generatedAt = new Intl.DateTimeFormat("zh-TW", {
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Taipei"
  }).format(new Date());
  const days = tripDates.map((date, index) => {
    const day = index + 1;
    const title = window.HOKKAIDO_SCENES?.days[index]?.title || dayBaseAreas[day];
    return { day, date, title };
  });
  const flightHtml = flight => `<div class="print-flight">
    <span>${escapeHtml(flight.airline)} ${escapeHtml(flight.number)} · ${escapeHtml(flight.date)}</span>
    <strong>${flight.departureTime} ${flight.departureCode} → ${flight.arrivalTime} ${flight.arrivalCode}</strong>
    <small>${escapeHtml(flight.departureAirport)} → ${escapeHtml(flight.arrivalAirport)}${flight.arrivalCode === "TPE" ? "第 1 航廈" : ""}</small>
  </div>`;
  const contextRow = html => `<tr class="print-context-row"><td colspan="2">${html}</td></tr>`;
  const dayPages = days.map(({ day, date, title }) => {
    const data = window.HOKKAIDO_JOURNEY?.printableDay(day) || {
      main: (state.plan[day] || []).map(id => spotById(id)).filter(Boolean).map(spot => ({
        id: spot.id, name: spot.name, navigation: { url: getMapUrl(spot), label: "地圖" }
      })),
      optional: [], choices: [], applicable: false, station: false
    };
    const departure = getDayDeparture(day);
    const hotel = getAccommodationForDay(day);
    const weekday = new Intl.DateTimeFormat("zh-TW", { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 11, 22 + day)));
    const rows = printItineraryRows(day, data);
    const bus = rows.find(row => row.id === "hakodate-station-airport-bus");
    const critical = day === 10 && bus ? contextRow(`<div class="print-important">
      <strong>13:10 前到函館站前 11 號站牌</strong>
      <p>首選 ${dayTenBusTarget.departure} → ${dayTenBusTarget.arrival}。客滿或延誤即搭計程車。</p>
      <p>JX861 18:00 起飛 · 17:00 截止報到</p>
      <p>早到可搭 ${dayTenBusTimetable.rows.slice(0, 2).map(row => row.departure + " → " + row.arrival).join(" 或 ")}。</p>
      <p><a href="${escapeHtml(bus.navigation.url)}">11 號站牌地圖</a></p>
    </div>`) : "";
    const flight = day === 1 ? contextRow(flightHtml(flights[0])) : "";
    const starts = departure || hotel ? contextRow(`<div class="print-departure">
      ${departure ? `<strong>${data.applicable ? escapeHtml(departure.time) + " " : ""}${data.station ? "帶齊行李，10:00 前退房" : "出發 · " + escapeHtml(departure.name)}</strong>` : ""}
      ${hotel ? `<p>今晚 · <a href="${escapeHtml(getAccommodationMapUrl(hotel))}">${escapeHtml(hotel.name)}</a><br>入住 ${escapeHtml(hotel.checkIn)} · 退房 ${escapeHtml(hotel.checkOut)}</p>` : ""}
      ${departure && !data.applicable ? "<p>站序已變動，請重新估時。</p>" : ""}
    </div>`) : "";
    const fallback = day === 10 && bus && window.HOKKAIDO_TRAVEL_TOOLS?.stationSupported(state.plan[day]) ? contextRow(`<div class="print-departure">
      <strong>${data.station ? "已選車站備案" : "朝市沒開就走車站備案"}</strong>
      <p>${data.station ? "退房帶行李去函館站，採買及用餐後直接候車。" : "10:00 前退房，帶行李直接去函館站，不往返元町。"}餐廳沒開可到站內 7-Eleven。</p>
    </div>`) : "";

    const stopRows = rows.map(row => `<tr class="print-stop${row.optional ? " print-optional" : ""}${row.meal ? " print-meal" : ""}">
      <td class="print-time">${row.optional ? "<small>彈性</small><br>" : ""}${escapeHtml(row.time?.replace("–", "– ") || "待估")}</td>
      <td class="print-stop-copy">
        <h3>${escapeHtml(row.name)}</h3>
        ${row.transport ? `<p class="print-row-note"><strong>${escapeHtml(row.transport)}</strong></p>` : ""}
        <p class="print-row-note">${row.id === "hakodate-station-airport-bus" ? escapeHtml(dayTenBusCashNote) : row.id === "hakodate-airport" ? "國內線側下車後到國際線 1F。市區免稅品先辦海關確認，再託運。" : escapeHtml(concisePrintNote(row.note))}
          ${row.navigation?.url ? `<a class="print-row-links" href="${escapeHtml(row.navigation.url)}">${escapeHtml(row.navigation.label.startsWith("走到") ? row.navigation.label : "地圖")} ↗</a>` : ""}
          ${row.id === "otaru-chiikawa" ? '<a class="print-row-links" href="https://lin.ee/Di0FUyj">官方 LINE ↗</a>' : ""}
        </p>
      </td>
    </tr>`).join("");
    return `<article class="print-day" id="pdf-day-${day}">
      <table class="print-timeline">
        <thead><tr><th colspan="2"><div class="print-day-head"><p>Day ${day} · ${escapeHtml(date)} · ${escapeHtml(weekday)} <a class="print-back" href="#pdf-index">回索引 ↑</a></p><h2>${escapeHtml(title)}</h2></div></th></tr></thead>
        <tbody>
          ${critical}${flight}${starts}${fallback}
          ${stopRows || contextRow("<p>尚未安排景點</p>")}
        </tbody>
      </table>
    </article>`;
  }).join("");

  dom.printReport.innerHTML = `
    <header class="print-index" id="pdf-index">
      <p class="print-trip-meta">2026/12/23 - 2027/1/1 · 4 人</p>
      <h1>北海道冬季行程</h1>
      <section class="print-flights"><h2>航班 <small>起降皆為當地時間</small></h2>
        <div class="print-flight-grid">${flights.map(flightHtml).join("")}</div>
      </section>
      <h2>旅程索引</h2>
      <nav class="print-index-grid" aria-label="旅程索引">
        ${days.map(({ day, date, title }) => `<a href="#pdf-day-${day}"><small>D${day} · ${escapeHtml(date)}</small><strong>${escapeHtml(title)} ›</strong></a>`).join("")}
      </nav>
      <p class="print-offline-note">行程為日本時間估計，地圖連結需網路。<br>快照 ${escapeHtml(generatedAt)}（台灣時間）</p>
    </header>
    ${dayPages}
  `;
}

function printPlanAsPdf() {
  renderPrintReport();
  const previousTitle = document.title;
  document.title = "北海道冬季行程_12-23至01-01";
  dom.printReport?.setAttribute("aria-hidden", "false");

  window.addEventListener("afterprint", () => {
    document.title = previousTitle;
    dom.printReport?.setAttribute("aria-hidden", "true");
  }, { once: true });

  window.requestAnimationFrame(() => window.print());
}

function render() {
  renderFlightCards();
  renderDayAlternative();
  renderDayOptions();
  renderDayTabs();
  renderSyncConflict();
  renderMealPlanner();
  renderItinerary();
  renderSpotAreaTabs();
  renderSpotCategoryTabs();
  renderSpotGrid();
  renderSummary();
}

function revealSpotDetails() {
  if (window.matchMedia("(max-width: 640px)").matches) {
    document.getElementById("focus-card").scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  }
}

function positionDaySummary() {
  const card = document.getElementById("focus-card");
  const mobileHost = document.getElementById("mobile-day-summary");
  const desktopHost = document.querySelector(".detail-panel");
  const toolbar = document.querySelector(".toolbar");
  const workspace = document.querySelector(".workspace");
  const itineraryPanel = document.querySelector(".itinerary-panel");
  if (window.matchMedia("(max-width: 640px)").matches) {
    mobileHost.appendChild(card);
    itineraryPanel.insertAdjacentElement("afterend", toolbar);
  } else {
    desktopHost.insertBefore(card, desktopHost.querySelector(".change-log-section"));
    workspace.insertAdjacentElement("beforebegin", toolbar);
  }
}

function bindGlobalEvents() {
  positionDaySummary();
  window.matchMedia("(max-width: 640px)").addEventListener("change", () => {
    positionDaySummary();
    renderItinerary();
    renderSpotGrid();
  });
  document.getElementById("undo-action-btn").addEventListener("click", restoreRemovedAction);
  document.getElementById("undo-dismiss-btn").addEventListener("click", dismissUndo);
  document.getElementById("resolve-sync-conflicts-btn").addEventListener("click", resolveSyncConflicts);
  document.getElementById("back-to-day").addEventListener("click", () => {
    state.summaryMode = "day";
    renderSummary();
  });
  dom.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    state.spotPage = 0;
    renderSpotGrid();
  });

  dom.savePlanBtn?.addEventListener("click", persistState);
  dom.retryLocalSaveBtn?.addEventListener("click", persistState);
  dom.printPlanBtn?.addEventListener("click", printPlanAsPdf);
  document.getElementById("print-travel-plan")?.addEventListener("click", () => {
    document.getElementById("planner-menu")?.removeAttribute("open");
    printPlanAsPdf();
  });
  window.addEventListener("beforeprint", renderPrintReport);
  dom.connectSyncBtn?.addEventListener("click", () => connectCloudSync(dom.syncCodeInput?.value));
  dom.syncCodeInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      connectCloudSync(dom.syncCodeInput?.value);
    }
  });

  window.addEventListener("beforeunload", (event) => {
    if (!state.dirty) {
      return;
    }
    event.preventDefault();
    event.returnValue = "";
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
      event.preventDefault();
      persistState();
    }
  });

  document.getElementById("reset-plan-btn")?.addEventListener("click", resetToDefaultPlan);
}

if (loadedPlanNeedsSave || loadedPlanNeedsSync) savePlan();
bindGlobalEvents();
render();
updateSaveUi();
updateSyncUi();

if (state.syncCode) {
  connectCloudSync(state.syncCode);
} else {
  setSyncStatus("未啟用");
}
