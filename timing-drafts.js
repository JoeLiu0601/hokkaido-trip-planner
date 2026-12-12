const dailyTimingDrafts = {
  2: {
    intro: "08:30 從旭川飯店退房，經美瑛神社到日之出公園，再接上富良野午餐；15:00 左右到精靈露臺，天黑看燈。17:30–18:30 富良野晚餐後直接回札幌，約 22:00 入住，車程皆為冬季估計。",
    route: "旭川 → 美瑛神社 → 日之出公園 → 上富良野午餐 → 精靈露臺夜景 → 富良野晚餐或沿途補餐 → 札幌 APA",
    stopGroups: [["biei-shrine"],["hinode-park"],["kamifurano-mansaku"],["ningle-terrace"],["furano-kumagera","furano-yuiga-doxon"],["apa-sapporo-susukino-ekinishi"],["sapporo-odori"],["sapporo-susukino"]],
    requiredIds: ["biei-shrine","hinode-park","ningle-terrace","apa-sapporo-susukino-ekinishi"],
    rows: [
      ["07:30–08:30","早餐、退房與清車積雪","08:30 從旭川飯店出發，護照、租車資料與隨身用品先備妥。"],
      ["08:30–09:30","開車：旭川 → 美瑛神社","經國道 237 號往美瑛，先抓約 1 小時含停車。風雪時延長並縮短後續戶外點。"],
      ["09:30–10:00","美瑛神社","參拜、拍照約 30 分；御朱印與授與所是否開放依當日公告。",["biei-shrine"],"約 30 分"],
      ["10:00–10:40","開車：美瑛 → 上富良野","沿主要除雪道路前往日之出公園；不為找雪景繞入小路。"],
      ["10:40–11:10","日之出公園","山頂薰衣草園冬季封閉，只在公園周邊已開放且安全的區域短停。現場封閉或無處安全停車就直接去まん作。",["hinode-park"],"約 30 分"],
      ["11:10–11:30","開車到上富良野午餐店","日之出公園後在上富良野就近用餐，車程與停車先留約 20 分鐘；午餐選まん作。"],
      ["11:30–13:00","上富良野午餐：手打ちそば まん作","手打蕎麥午餐，不接受訂位；含現場候位先留 90 分鐘，排隊過久就調整午餐後休息。",["kamifurano-mansaku"],"含候位約 1.5 小時"],
      ["13:00–14:30","前往富良野、午餐後休息／彈性時間","含開車到富良野約 30 分鐘，剩餘時間留給咖啡、休息與停車緩衝；15:00 精靈露臺不變。"],
      ["14:30–15:00","開車到新富良野王子飯店、停車","走正式停車場與已開放步道。"],
      ["15:00–17:15","精靈露臺：白天轉夜間燈景","約 15:00 抵達，等天黑看木屋燈光。官方冬季 12:00–20:45；沒有承諾固定點燈分鐘。",["ningle-terrace"],"約 2 小時 15 分"],
      ["17:15–17:30","取車、前往富良野用餐","餐廳尚未指定，留意最後點餐。"],
      ["17:30–18:30","富良野晚餐","くまげら／唯我獨尊二選一，約 18:00–19:00 吃完離開的規劃；也可不在市區吃，直接出發沿途補餐。",["furano-kumagera","furano-yuiga-doxon"],"含候位約 1 小時"],
      ["18:30–22:00","開車：富良野 → 札幌 APA","夜間冬季含休息抓約 3.5 小時；沿途用餐則需計入全段，風雪會更晚。"],
      ["22:00–22:40","APA 入住、停車與休息","晚到時間請先通知飯店並核對訂房條款；今晚不再安排大通／薄野。",["apa-sapporo-susukino-ekinishi"],"約 40 分"]
    ],
    notes: ["留在富良野吃到 19:00 才出發，則約 22:30–23:00 抵飯店，風雪可能更晚。","沿途補餐版：17:15 左右離開精靈露臺，餐食與休息一併計入約 4 小時車程緩衝，約 21:15 後到 APA；服務區餐廳營業需事先確認。","大通與薄野仍留在選項，不代表今晚要走完。12/24 市集有結束時間，這版無法保證趕上。"],
    sources: [["上富良野觀光指南・日之出公園","https://www.kamifurano.jp/wp-content/uploads/2025/04/kamifurano-pamphlet.pdf#page=9"],["まん作 12 月休息日","https://r.goope.jp/mansaku0520/calendar"],["精靈露臺冬季時間","https://www.princehotels.co.jp/shinfurano/facility/ningle_terrace/"],["札幌燈飾活動","https://www.sapporo.travel/white-illumination/"]],
    optionalIds: ["sapporo-odori","sapporo-susukino"]
  },
  3: {
    intro: "07:45 從 APA 出發，以 08:45 前抵達北海道神宮為目標，第一段含冬季行車、停車與步行先留 1 小時，並非保證車程。神宮保留約 50 分鐘，09:00 後買梅酒與御守；手稻只停靠買御守，其他神社短暫參拜；童話十字路後上天狗山，再回運河。",
    route: "APA → 北海道神宮 → 伏見稻荷 → 手稻神社 → 小樽午餐 → 小樽稻荷 → 大正硝子 → LeTAO 本店 → 童話十字路 → 天狗山夜景 → 運河 → APA",
    stopGroups: [["hokkaido-shrine"],["sapporo-fushimi-inari"],["teine-shrine"],["wakadori-naruto-honten"],["otaru-inari-shrine"],["taisho-glass"],["letao-otaru-honten"],["otaru-meruhen-crossing"],["otaru-tenguyama"],["otaru-canal"]],
    requiredIds: ["hokkaido-shrine","sapporo-fushimi-inari","teine-shrine","wakadori-naruto-honten","otaru-inari-shrine","taisho-glass","otaru-meruhen-crossing","otaru-canal","otaru-tenguyama"],
    optionalIds: [],
    rows: [
      ["07:45–08:45","開車：APA → 北海道神宮","早餐、清車積雪先完成；冬季行車、停車與步行先留 1 小時，以 9 點前抵達為目標，風雪時仍會延長。"],
      ["08:45–09:35","北海道神宮","08:45 先參拜、拍照，09:00 授與所開門後買梅酒「神宮の梅」＋御守；梅酒供應與限量依當天公告。",["hokkaido-shrine"],"約 50 分"],
      ["09:35–10:10","開車至札幌伏見稻荷、移動緩衝","先完成札幌市內兩座，再向西走，避免從手稻折返札幌。預留冬季移動與停車緩衝。"],
      ["10:10–10:30","札幌伏見稻荷神社","短暫參拜約 20 分；停車／坡道不安全就略過。",["sapporo-fushimi-inari"],"約 20 分"],
      ["10:30–11:15","開車至手稻神社","含市區路口、冬季行車與找車位預留約 45 分。"],
      ["11:15–11:40","手稻神社","只停靠買御守，買完接小樽午餐。",["teine-shrine"],"約 25 分"],
      ["11:40–12:30","開車：手稻 → 小樽","走可通行的主要道路／札樽道，含進城停車先抓約 50 分。"],
      ["12:30–13:30","若鶏時代 なると 本店午餐","炸半雞午餐含候位約 1 小時；用餐後依原順序前往小樽稻荷。",["wakadori-naruto-honten"],"約 1 小時"],
      ["13:30–14:20","小樽稻荷神社與往返","開車約 20–25 分後參拜約 20–25 分；只走已開放且安全的區域，御朱印依授與所當日開放。",["otaru-inari-shrine"],"含移動約 50 分"],
      ["14:20–14:45","移車至運河／堺町周邊停車場","確認可停到傍晚，接下來商店街與運河以步行串接，保留取車路程。"],
      ["14:45–15:25","大正硝子館","先逛店；這版不含製作體驗。若預約體驗，需另留時間並減少神社。",["taisho-glass"],"約 40 分"],
      ["15:25–15:55","LeTAO 小樽本店","必逛點放在上山前，先留約 30 分鐘採買；咖啡廳另留候位與用餐時間。",["letao-otaru-honten"],"先留約 30 分"],
      ["15:55–16:10","童話十字路","LeTAO 本店就在路口旁，短拍後準備取車上天狗山。",["otaru-meruhen-crossing"],"約 15 分"],
      ["16:10–16:55","取車、開車到天狗山山麓站","含走回停車場、冬季行車與停車抓 45 分；不是從十字路直接步行上山。"],
      ["16:55–18:25","天狗山夜景與纜車往返","含購票候車、上下山與看景抓 90 分。冬季上山末班 19:48、下山 20:00；遇強風停駛就回市區。",["otaru-tenguyama"],"約 90 分"],
      ["18:25–19:10","開車回運河周邊停車","重新停車並走到運河，若餓先簡單補餐。"],
      ["19:10–19:40","小樽運河夜景","必去段保留約 30 分；不是店家購物時段。",["otaru-canal"],"約 30 分"],
      ["19:40–21:30","取車、開車回 APA","含冬季返程、一次短休息與市區停車，風雪另延長。"],
      ["21:30 之後","飯店附近簡單補餐","不等到此時才吃第一份晚餐，下午或天狗山下山後先吃。"]
    ],
    notes: ["四座神社都是主要安排；北海道神宮約 50 分鐘，手稻只停靠買御守，其他神社短暫參拜，不另外排長時間散步。","參拜時間不含開車、停車與雪地步行；保持原有移動緩衝。晚餐考慮上天狗山前吃，餐廳與時間仍待決定，另加用餐需重估下午時段。"],
    sources: [["北海道神宮公告","https://www.hokkaidojingu.or.jp/"],["大正硝子館","https://www.otaruglass.com/"],["天狗山冬季營業／票價","https://tenguyama.ckk.chuo-bus.co.jp/hours-and-fees/"],["天狗山山麓停車／交通","https://tenguyama.ckk.chuo-bus.co.jp/access/"]]
  },
  4: {
    intro: "藻岩山夜景是 D4 必去重點；白鳥大橋與幸福之鐘有空再去，建議最多挑一處。",
    route: "APA → 登別地獄谷／溫泉街午餐 → 室蘭備選（有空再去）→ 藻岩山（必去）→ APA",
    stopGroups: [["noboribetsu-valley"],["noboribetsu-onsen-street","noboribetsu-onsen-ichiba"],["muroran-hakucho-bridge-view"],["happiness-bell"],["moiwa-yama"],["tanukikoji-shopping-street"]],
    requiredIds: ["noboribetsu-valley","moiwa-yama"],
    optionalIds: ["noboribetsu-onsen-ichiba","muroran-hakucho-bridge-view","happiness-bell"],
    rows: [],
    notes: [],
    sources: [["登別溫泉市場","https://noboribetsu-spa.jp/tw/spot/spot0169/"],["北海道道路資訊","https://info-road.hdb.hkd.mlit.go.jp/"],["藻岩山營業／冬季道路封閉","https://mt-moiwa.jp/guide/"],["NEXCO 車程估算說明","https://www.driveplaza.com/dp/SearchQuick?startPlaceKana=札幌南&arrivePlaceKana=登別東"]]
  },
  5: {
    intro: "11:30 吃已訂位的鰻魚飯，再逛大丸與 8F 寶可夢中心。14:20 左右離開札幌站購物區，搭地鐵去白色戀人公園看燈。約 18:00 原路搭地鐵回市區，晚餐後步行逛狸小路。",
    route: "APA → 中島公園／鰻魚飯 → 大丸札幌／寶可夢中心 → 大通轉東西線 → 白色戀人 → 大通轉南北線 → 薄野／APA → 晚餐 → 狸小路",
    stopGroups: [["nakajima-park"],["unagi-nakajima"],["daimaru-sapporo"],["pokemon-center-sapporo"],["shiroi-koibito-park"],["tanukikoji-shopping-street"]],
    requiredIds: ["nakajima-park","unagi-nakajima","daimaru-sapporo","pokemon-center-sapporo","shiroi-koibito-park","tanukikoji-shopping-street"],
    rows: [
      ["10:00–10:20","南北線：薄野 N08 → 中島公園 N09","從 APA 步行到薄野站 4 號入口，搭往真駒内 1 站約 2 分鐘。中島公園 1 號出口到公園北側；整段含步行與候車先留 20 分鐘。"],
      ["10:20–11:00","中島公園雪景散步","在北側與已清雪步道散步，11:00 從公園出發去餐廳。日本庭園冬季關閉。",["nakajima-park"],"約 40 分"],
      ["11:00–11:20","步行到うなぎ仲じま","往公園北側的 Hotel Mystays Premier Sapporo Park 2F，含雪地步行與找路先留 20 分鐘。"],
      ["11:20–11:30","到店報到與緩衝","到 2F 櫃檯出示訂位確認信；11:30 用餐。"],
      ["11:30–12:45","うなぎ仲じま午餐（已訂位）","12/27 11:30 已訂位，預估 12:45 用餐結束；到店可出示訂位確認信。",["unagi-nakajima"],"約 75 分"],
      ["12:45–13:15","南北線：中島公園 N09 → さっぽろ N06","從餐廳步行到中島公園站，搭往麻生，3 站約 5 分鐘到さっぽろ，再沿 JR札幌站／大丸標示走到百貨；整段含候車與步行先留 30 分鐘。"],
      ["13:15–13:35","大丸札幌短逛","先看地下食品街或最想逛的樓層，接著上同棟 8F；這不是安排完整逛完每一層。",["daimaru-sapporo"],"約 20 分"],
      ["13:35–14:20","寶可夢中心札幌・大丸 8F","必逛約 45 分，熱門商品或入場候位另計；排隊久就縮短大丸採買，14:20 左右離開，保留到白色戀人看燈的時間。",["pokemon-center-sapporo"],"約 45 分"],
      ["14:20–15:30","地鐵：さっぽろ → 大通 → 宮の沢","回地下鐵南北線さっぽろ，搭往真駒内 1 站到大通，轉東西線往宮の沢至終點。宮の沢 5 號出口往白色戀人，官方平常步行約 7 分、雪天留 10–15 分；含百貨離場、轉乘與步行先留 70 分鐘。"],
      ["15:30–16:00","抵達園區、休息緩衝","可先逛商店、找室內暖身。想進付費區請在 16:30 前購票入場。"],
      ["16:00–18:00","白色戀人公園看燈飾","逛免費庭院、商店與拍照，當季點燈 16:00–19:00。",["shiroi-koibito-park"],"約 2 小時"],
      ["18:00–19:00","地鐵：宮の沢 → 大通 → 薄野","步行到宮の沢站 5 號入口，搭東西線往新さっぽろ，在大通轉南北線往真駒内。薄野 4 號出口出站，步行回 APA。含雪地步行與轉乘先留 1 小時。"],
      ["19:00–20:00","飯店附近晚餐","餐廳與實際時間待討論，吃完再步行去狸小路。"],
      ["20:00–21:00","晚餐後逛狸小路商店街","回 APA、吃完晚餐後再步行到 3–5 丁目，先抓約 1 小時；依仍有營業的店採買、散步，太晚就縮短。",["tanukikoji-shopping-street"],"約 1 小時，含步行"]
    ],
    notes: ["燈飾庭院免費。付費區、咖啡及商店各有截止時間，要參觀工廠請在 16:30 前入場。"],
    sources: [["札幌地鐵站間時間","https://www.city.sapporo.jp/st/subway/jikan_kyori/jikan_kyori.html"],["中島公園出口","https://www.sapporo-park.or.jp/nakajima/?page_id=5"],["うなぎ仲じま","https://unaginakajima.owst.jp/"],["白色戀人當季燈飾","https://www.shiroikoibitopark.jp/illumination/"],["公園交通與停車","https://www.shiroikoibitopark.jp/park-guide/access.html"]]
  },
  6: {
    intro: "10:00 從 APA 步行到豊水すすきの，搭東豐線直達東区役所前，再步行到啤酒博物館；Ario 與 Toriton 以步行串接，下午東豐線回大通。搭車卡已列方向、出口及現行平日參考班次。",
    route: "APA → 豊水すすきの H09 → 東豐線往栄町 → 東区役所前 H05 → 啤酒博物館 → Ario → Toriton → 東区役所前 H05 → 東豐線往福住 → 大通 H08 → Pole Town／3COINS → 拉麵悠 → 步行回 APA",
    stopGroups: [["sapporo-beer-museum"],["ario-sapporo"],["toriton-kita8"],["kinotoya-bake-pole-town"],["3coins-pole-town"],["ramen-haruka"]],
    requiredIds: ["sapporo-beer-museum","ario-sapporo","toriton-kita8","kinotoya-bake-pole-town","3coins-pole-town","ramen-haruka"],
    rows: [
      ["09:15–10:00","早餐、準備出門","午餐安排較晚，早餐先吃飽。今天搭東豐線與步行。"],
      ["10:00–11:00","東豐線直達：APA → 啤酒博物館","APA 步行 15–20 分鐘到豊水すすきの H09 的 2 號入口，進站另留 5 分鐘；目標搭現行平日 10:29 往栄町，4 站約 8 分鐘到東区役所前 H05，4 號出口再走 15–20 分鐘到博物館。下一班 10:37、10:44 可銜接。12/28 依現行平日班表，年末假日班表從 12/29 開始。"],
      ["11:00–12:00","札幌啤酒博物館自行參觀","D6 是週一，不排週一停辦的導覽；若有自行參觀後的付費試飲需求，另留時間。當年度年末營業仍需再查。",["sapporo-beer-museum"],"約 1 小時"],
      ["12:00–13:30","Ario 札幌・Workman","從博物館步行到 Ario，先上 2F 逛 Workman。逛完有時間再採買或休息。",["ario-sapporo"],"約 1.5 小時"],
      ["13:30–14:00","步行／計程車至 Toriton","雪地步行先留約 30 分鐘；太冷或路面不好就搭計程車。到店先取號，無座位預約，實際候位另計。"],
      ["14:00–15:30","Toriton 迴轉壽司午餐","離峰規劃仍留 90 分含候位；若要等超過 1 小時，可改鄰近餐廳，或刪減後面的購物時間。",["toriton-kita8"],"含候位約 1.5 小時"],
      ["15:30–16:30","東豐線：東区役所前 H05 → 大通 H08","Toriton 雪地步行 15–20 分鐘到東区役所前站 4 號入口，進站另留 5 分鐘；先抓現行平日 15:57 往福住，錯過接 16:05。3 站約 6 分鐘到大通 H08，再循南北線／すすきの／Pole Town 指標走 10–15 分鐘到地下街；這段全程規劃 1 小時。"],
      ["16:30–17:00","Pole Town、KINOTOYA 甜點","進地下街後步行；壽司吃飽了就外帶或略過甜點。",["kinotoya-bake-pole-town"],"約 30 分"],
      ["17:00–17:40","3COINS Pole Town","在同一地下街逛約 40 分，購物不必趕，想加逛可用後面的自由時間。",["3coins-pole-town"],"約 40 分"],
      ["17:40–18:30","自由逛街／回飯店休息","保留食慾與體力，晚餐前不再硬塞景點。"],
      ["18:30–19:45","札幌拉麵悠晚餐","從 Pole Town／APA 步行到薄野拉麵橫丁；約 75 分含候位，排隊太久或售完就改附近拉麵店。",["ramen-haruka"],"含候位約 75 分"],
      ["19:45–20:15","步行回 APA","今晚整理採買品與行李，方便明天退房出發洞爺湖。"]
    ],
    notes: ["午餐時間先規劃 14:00；若你習慣準時吃，可縮短 Ario，提早到 Toriton 取號，其他購物往後移。","去回程都搭東豐線，不需轉巴士或 JR。步行估時為雪地規劃緩衝，不是官方步行保證；進地下街後以站內指標為準。","12/28（週一）依現行平日班表，年末假日班表從 12/29 開始。景點營業與餐廳候位依當日情況；錯過班次就搭同方向下一班。"],
    sources: [["豊水すすきの官方時刻表","https://www.city.sapporo.jp/st/time/documents/09sui.pdf"],["東区役所前官方時刻表","https://www.city.sapporo.jp/st/time/documents/05hiku.pdf"],["東豐線官方站間時間","https://www.city.sapporo.jp/st/subway/jikan_kyori/jikan_kyori.html"],["博物館官方交通","https://www.sapporobeer.jp/brewery/s_museum/access/"],["札幌地下鐵站內圖","https://www.city.sapporo.jp/st/subway/ekikonaizu/ekikonaizu.html"],["Ario 札幌","https://sapporo.ario.jp/"],["Ario 2F Workman","https://sapporo.ario.jp/shop/1100000164/"],["拉麵悠店家資訊","https://www.ramenharuka.com/maps"]]
  },
  7: {
    intro: "約07:00從APA退房出發，冬季含休息先抓約3小時，約10:00到真狩村。提早抵達的時間留給羊蹄山短拍與休息，午餐仍排11:30；經SAIRO展望台到洞爺湖，15:15左右入住湖畔亭，不排火口。",
    route: "APA → 真狩村 → SAIRO 展望台 → 洞爺湖湖畔 → Toya Kohan Tei",
    stopGroups: [["makkari-village"],["silo-observatory"],["toyako-lake"],["toya-kohan-tei"]],
    requiredIds: ["makkari-village","silo-observatory","toyako-lake","toya-kohan-tei"],
    rows: [
      ["06:00–07:00","早餐、退房與裝行李","一般退房10:00前，這版約07:00出發；早餐、清車積雪及加油事先安排好。"],
      ["07:00–10:00","開車：札幌 → 真狩村","以國道230號經定山溪、中山峠、留壽都往真狩方向，含中途休息先抓約3小時。若太早經過休息站，餐飲可能尚未開門；峠道風雪或封路時改走確認可通行路線，真狩可略過。"],
      ["10:00–12:30","真狩村看羊蹄山、休息與午餐","先到道の駅 真狩フラワーセンター（真狩村字光8番地3）停車休息，冬季一般 09:30–16:30。能見度好再短拍羊蹄山，11:30 後在村內選午餐。",["makkari-village"],"含休息與午餐約2.5小時"],
      ["12:30–13:30","開車：真狩村 → SAIRO 展望台","走已除雪主要道路往洞爺湖，含停車先留約 1 小時。"],
      ["13:30–14:00","SAIRO 展望台","先看高處湖景、買小伴手禮與上洗手間；強風或看不到湖就縮短。",["silo-observatory"],"約 30 分"],
      ["14:00–14:30","開車到洞爺湖溫泉街","下到湖畔飯店區，尋找可用停車位置，避免重複移車。"],
      ["14:30–15:15","洞爺湖湖畔散步","短走約 45 分看湖景；不含遊船，也不排金比羅火口。太冷就直接去飯店等入住。",["toyako-lake"],"約 45 分"],
      ["15:15–16:00","Toya Kohan Tei 入住","一般 15:00 起入住，辦手續、放行李、確認晚餐時段與隔日早餐。",["toya-kohan-tei"],"約 45 分"],
      ["16:00–17:30","溫泉、房內休息","把長途行車後的下午留給泡湯；不用再開車追展望點。"],
      ["17:30–19:00","晚餐","若住宿方案含晚餐，依飯店安排時段；未含餐則在溫泉街找有營業的店，行前確認。"],
      ["19:00 之後","飯店休息","隔天 07:00 要出發函館，今晚整理好行李、確認提早退房，並備妥早餐；飯店早餐 07:00 才開始。"]
    ],
    notes: ["若路況讓抵達洞爺湖延到 15:00 之後，先入住，湖畔改成飯店旁短走；晚到超過 18:00 請通知飯店。","中山峠、國道與高速道路的當天通行情況須出發前確認，這份車程不是積雪時的保證時間。"],
    sources: [["洞爺湖交通與路線","https://www.toya-usu-geopark.org/access1"],["湖畔亭入住／用餐","https://www.toya-kohantei.com/faq/"],["北海道道路資訊","https://info-road.hdb.hkd.mlit.go.jp/"]]
  },
  8: {
    intro: "07:00 從洞爺湖出發，冬季含休息約 3 小時 45 分，先寄行李、加油還車。中午吃函館站前小丑漢堡、公園可略過，保留 15:30 到塔購票、16:00–17:30 看日景轉夜景；登塔後到對面的回轉壽司旬花吃晚餐，約20:05正式入住。湖畔亭早餐 07:00 開始，這版自備；函館山維持 D9。",
    route: "湖畔亭 → 函館站前寄行李／還車 → 小丑漢堡站前店 → 公園短逛（可略過）／休息 → 五稜郭塔傍晚夜景（重點）→ 回轉壽司旬花晚餐 → 飯店入住",
    stopGroups: [["lucky-pierrot-hakodate-station"],["goryokaku"],["goryokaku-tower"],["hakodate-shunka-sushi"],["lagent-hakodate-ekimae"]],
    requiredIds: ["lagent-hakodate-ekimae","goryokaku-tower","lucky-pierrot-hakodate-station","hakodate-shunka-sushi"],
    optionalIds: ["goryokaku"],
    timingOverrides: {"lagent-hakodate-ekimae":{"time":"10:45 寄行李／20:05 入住","duration":"寄放約 20 分＋入住約 30 分","note":"上午先寄行李，一般入住 15:00 起；看完五稜郭塔夜景並在旬花吃晚餐後，約20:05回飯店辦理入住。"}},
    rows: [
      ["06:00–07:00","準備早餐、退房與裝行李","07:00 離開湖畔亭；飯店早餐 07:00 才開始，前晚先備好早餐，能否另作安排請問飯店，不預設有外帶服務。出發前清車積雪並確認路況。"],
      ["07:00–10:45","開車：洞爺湖 → 函館站前","經虻田洞爺湖 IC、道央道往大沼公園 IC，再接國道 5 號／函館新道進城；冬季含一次休息、進城先留約 3 小時 45 分。風雪、封路可能更久。"],
      ["10:45–11:05","La'gent Stay 寄行李","到櫃檯先寄大件行李，之後開車加油、還車。晚餐後再回來辦理入住。",["d8-luggage-drop"],"約 20 分"],
      ["11:05–12:00","加油、函館站前門市還車","先依租車單加油與還車。若租車單寫 NIPPON 函館駅前，導航到函館市若松町22番5号，車機 Mapcode 86 072 594。辦妥後步行去站前小丑漢堡。",["d8-car-return"],"約 55 分"],
      ["12:00–13:00","小丑漢堡函館站前店午餐","寄行李、還車後先在站前店吃，含步行與候餐先留1小時；排隊太久就縮短公園與休息，保留登塔時間。",["lucky-pierrot-hakodate-station"],"含候餐約1小時"],
      ["13:00–13:50","市電：函館駅前 → 五稜郭公園前","搭2或5系統往湯の川，到五稜郭公園前下車，再步行約15–20分到塔旁／公園；含候車與雪地步行先抓50分。"],
      ["13:50–14:20","五稜郭公園短逛（可略過）","有餘裕才去入口附近拍照，先抓 20–30 分鐘，不預設繞完整圈；沒逛到可考慮 D9 早上，也可以不補。",["goryokaku"],"彈性約 20–30 分"],
      ["14:20–15:30","周邊室內休息／候位緩衝","找有營業的咖啡或甜點店休息；不新增必去點。15:30 前回塔旁，不為公園或購物耽誤登塔。"],
      ["15:30–16:00","五稜郭塔購票、候梯","以 16:00 左右到展望台為目標，排隊比預期久就縮短前面的休息；不等到 17:50 停售票才趕到。"],
      ["16:00–17:30","五稜郭塔：日景轉夜景（重點）","從塔上看日景轉夜景。「五稜星之夢」2026/12/1–2027/2/28 日落至 19:00 點燈，今年因石牆修整移到護城河外側。五稜郭塔 18:00 關門、17:50 停售展望票。前段延誤就縮短休息或略過公園，保留登塔與下塔後的晚餐。",["goryokaku-tower"],"觀景約 1.5 小時，購票另留 30 分"],
      ["17:30–17:35","步行：五稜郭塔 → 回轉壽司旬花","下塔後走到對面的獨立店面，雪地先留5分鐘，不是塔內的四季海鮮旬花。"],
      ["17:35–19:05","回轉壽司函館旬花晚餐","候位與用餐先留約1.5小時；一般11:00–21:00、20:30最後點餐，12/30特別營業另確認。不可預約，若候位超出預期可縮短用餐或改附近有開的店。",["hakodate-shunka-sushi"],"含候位約1.5小時"],
      ["19:05–20:05","市電：五稜郭公園前 → 函館駅前","步行回五稜郭公園前，搭2系統往谷地頭或5系統往函館どつく前，在函館駅前下車，再步行回飯店；含候車與雪地步行抓1小時。"],
      ["20:05–20:35","La'gent Stay 正式入住","吃完旬花，從五稜郭公園前搭 2 系統往谷地頭或 5 系統往函館どつく前，在函館駅前下車。步行回飯店取行李、辦入住。",["lagent-hakodate-ekimae"],"約 30 分"]
    ],
    notes: ["登塔是 D8 重點，公園可略過，省下的時間留作候車與休息；還車合約時間永遠優先，不為景點延遲還車。","公園外圍步道一圈約 1.8 公里；冬季含拍照先估 45–75 分鐘，短看入口約 20–30 分鐘即可，不必走完整圈。","D9 早上補公園只是備選，不自動加入主線；含市電往返與雪地步行先留約 2–2.5 小時，採用後需提早出門並重估八幡坂／金森時段，保留下午函館山。"],
    sources: [["回轉壽司旬花官方","https://kaitensushi.shunka.jp/"],["小丑漢堡站前店官方","https://luckypierrot.jp/shop/hakodatest/"],["洞爺湖交通","https://www.toya-usu-geopark.org/access1"],["湖畔亭早餐時間","https://www.toya-kohantei.com/cuisine/"],["La'gent Stay 寄行李／入住","https://lagent.jp/hakodate-ekimae/faq/"],["NIPPON 函館站前門市","https://store.nipponrentacar.co.jp/b/nrs/info/810551/"],["五稜郭塔時間","https://www.goryokaku-tower.co.jp/price/"],["五稜星之夢點燈公告","https://www.goryokaku-tower.co.jp/cht/eventtopics/20261130-12476/"],["五稜郭公園外圍步道","https://www.hakodate-jts-kosya.jp/park/goryokaku/scenery/"],["函館市電","https://www.city.hakodate.hokkaido.jp/docs/2014012100939/"]]
  }
};
// 依現行共編順序重排；各段為冬季移動、停車與候位的規劃預留，非即時導航結果。
function buildDayThreeTimingDraft(stops) {
  const lunchIds = ["wakadori-naruto-honten", "otaru-takeda", "otaru-new-sanko"];
  const lunch = lunchIds.find(id => stops.includes(id));
  const dinner = dayThreeDinnerIds.find(id => stops.includes(id));
  const dinnerTitle = dinner === "otaru-iso" ? "ISO 晚餐" : dinner ? "和楽小樽店晚餐" : "運河後晚餐（ISO／和楽擇一）";
  const dinnerRow = ["19:45–20:50", dinnerTitle, "從運河步行到店。ISO 最後點餐21:00，可先查訂位；和楽最後點餐21:30，現場候位、只收現金。12/25特別營業另確認，候位過久就調整晚餐，保留回札幌車程。", dinner ? [dinner] : [], "含候位約65分鐘"];
  if (!stops.some(id => ["otaru-gunjo-sui", "sandria-honten"].includes(id))) {
    const original = dailyTimingDrafts[3];
    const base = {...original,
      route: original.route.replace("運河 → APA", "運河 → 晚餐 → APA"),
      stopGroups: [...original.stopGroups, dayThreeDinnerIds],
      rows: [...original.rows.slice(0, -2), dinnerRow, ["20:50–22:40","取車、開車回 APA", "含冬季返程、短休息與市區停車，風雪可能延長。"]],
      notes: [original.notes[0], "運河後步行用餐，約20:50取車回札幌。"]
    };
    if (lunch && lunch !== "otaru-new-sanko") return base;
    return {...base,
      requiredIds: base.requiredIds.flatMap(id => id === "wakadori-naruto-honten" ? (lunch ? [lunch] : []) : [id]),
      stopGroups: base.stopGroups.map(ids => ids.includes("wakadori-naruto-honten") ? lunchIds : ids),
      rows: base.rows.map(row => row[3]?.includes("wakadori-naruto-honten")
        ? (lunch ? [row[0], "ニュー三幸 小樽本店午餐", "11:30開門，含候位預留約1小時；候位過久須調整後續行程。", [lunch], row[4]]
          : [row[0], "小樽午餐（店家待選）", "預留約1小時含候位，當天決定店家；用餐後接小樽稻荷。"])
        : row)
    };
  }
  const letao = stops.includes("letao-otaru-honten");
  const hasFushimi = stops.includes("sapporo-fushimi-inari");
  const chiikawa = stops.includes("otaru-chiikawa") && !hasFushimi;
  // 兼容原先午餐後固定參拜的舊行程。新版的稻荷不參與主線估時。
  const inari = "otaru-inari-shrine";
  const flexibleInari = stops.includes(inari) && (stops.includes("otaru-chiikawa") || stops.at(-1) === inari);
  const hasOtaruInari = stops.includes(inari) && !flexibleInari;
  const shrineIds = hasFushimi ? ["sapporo-fushimi-inari"] : [];
  const shrineRoute = hasFushimi ? " → 伏見稻荷" : "";
  const time = chiikawa
    ? { teine: "10:40–10:50", otaru: "10:50–11:40", lunch: "11:40–12:40", parking: "12:40–13:00", glass: "13:00–13:20", chiikawa: "13:20–14:05", letao: "14:05–14:35", crossing: "14:35–14:50" }
    : hasFushimi
    ? { teine: "11:15–11:35", otaru: "11:35–12:25", lunch: "12:25–13:25", toInari: "13:25–13:50", inari: "13:50–14:05", parking: "14:05–14:25", glass: "14:25–14:40", letao: "14:40–14:55", crossing: "14:55–15:00" }
    : { teine: "10:40–10:50", otaru: "10:50–11:40", lunch: "11:40–12:40", toInari: "12:40–12:55", inari: "12:55–13:15", parking: "13:15–13:40", glass: "13:40–14:15", letao: "14:15–14:45", crossing: "14:45–15:00" };
  const direct = !hasFushimi;
  const toTeine = hasFushimi ? dailyTimingDrafts[3].rows.slice(2, 5) : [
    ["10:00–10:40","開車：北海道神宮 → 手稻神社","含冬季路口、停車與步行預留40分鐘。"]
  ];
  return {
    intro: (direct ? "07:00 從 APA 出發，08:00 到神宮，10:00 離開。" : "07:45 從 APA 出發，08:45 到神宮。") + (hasFushimi ? "10:10 短停伏見稻荷，再經手稻前往小樽，約 12:25 午餐。堺町先以快速採買和拍照為主。" : "神宮後經手稻前往小樽。") + (chiikawa ? "13:20–14:05 預留吉伊卡哇，實際依整理券時段。 " : "") + "15:30 群青・翠後看天狗山夜景，再到運河、約 19:45 晚餐。回札幌買 Sandria 早餐，約 23:10 回 APA。",
    route: `APA → 北海道神宮${shrineRoute} → 手稻神社 → 小樽午餐${hasOtaruInari ? " → 小樽稻荷" : ""} → 大正硝子${chiikawa ? " → 吉伊卡哇" : ""}${letao ? " → LeTAO" : ""} → 童話十字路 → 群青・翠 → 天狗山夜景 → 運河 → 晚餐 → Sandria → APA`,
    stopGroups: [["hokkaido-shrine"],...shrineIds.map(id => [id]),["teine-shrine"],lunchIds,["otaru-inari-shrine"],["taisho-glass"],...(chiikawa ? [["otaru-chiikawa"]] : []),["letao-otaru-honten"],["otaru-meruhen-crossing"],["otaru-gunjo-sui"],["otaru-tenguyama"],["otaru-canal"],dayThreeDinnerIds,["sandria-honten"]],
    requiredIds: ["hokkaido-shrine",...shrineIds,"teine-shrine",...(hasOtaruInari ? ["otaru-inari-shrine"] : []),"taisho-glass","otaru-meruhen-crossing","otaru-gunjo-sui","otaru-tenguyama","otaru-canal","sandria-honten"],
    optionalIds: flexibleInari ? [inari] : [],
    flexibleTimings: flexibleInari ? {
      [inari]: {time: "彈性參拜", optional: true, optionalLabel: "有空再去", duration: "約 1 小時", note: "在小樽有空再繞去，含往返與參拜先留約 1 小時。優先配合吉伊卡哇整理券與群青・翠的時間。"}
    } : {},
    rows: [
      ...(direct ? [
        ["07:00–08:00","開車：APA → 北海道神宮","出發前先清車上積雪。雪地行車、停車及步行留 1 小時。"],
        ["08:00–10:00","北海道神宮","先參拜拍照，09:00 後買神宮の梅與御守，09:45 走回車上。",["hokkaido-shrine"],"約 2 小時"]
      ] : dailyTimingDrafts[3].rows.slice(0,2)),
      ...toTeine,
      [time.teine,"手稻神社","只到授與所買御守，買完直接出發往小樽。",["teine-shrine"],direct ? "約10分鐘" : "約20分鐘"],
      [time.otaru,"開車：手稻 → 小樽午餐","走可通行的主要道路／札樽道，含進城停車預留50分鐘；風雪另延長。"],
      [time.lunch, lunch ? "小樽午餐：若雞／武田／ニュー三幸擇一" : "小樽午餐（店家待選）", "含候位先留1小時，餐廳可從午餐選項當天決定。若打算吃整隻蟹，應依候位及料理時間重估下午時段。", lunch ? [lunch] : [], "含候位約1小時"],
      ...(hasOtaruInari ? [
        [time.toInari,"開車到小樽稻荷神社","預留停車與雪地步行時間。"],
        [time.inari,"小樽稻荷神社","短暫參拜，只走安全開放區域。",["otaru-inari-shrine"],hasFushimi ? "約15分鐘" : "約20分鐘"]
      ] : []),
      [time.parking,"移車至堺町周邊停車場","玻璃店與童話十字路以步行串接，先確認車位與取車路程。"],
      [time.glass,"大正硝子館",chiikawa ? "短逛 5 分鐘，13:05 沿堺町通走去吉伊卡哇；晚到先跳過玻璃店。" : hasFushimi ? "短逛，晚到可先縮短，預留 LeTAO 採買與 15:30 群青・翠。" : "逛店約35分鐘，不含製作體驗。",["taisho-glass"],chiikawa ? "含步行約20分鐘" : hasFushimi ? "約15分鐘" : "約35分鐘"],
      ...(chiikawa ? [[time.chiikawa,"吉伊卡哇小樽店・周邊與雞蛋糕","12/24 日本 20:00（台灣 19:00）官方 LINE 搶券，兩店各需一人一張。13:20–14:05 先留 45 分；以取得的入店時段為準，沒拿到券就續逛堺町。",["otaru-chiikawa"],"約45分鐘・以整理券為準"]] : []),
      letao ? [time.letao,"LeTAO本店",hasFushimi ? "先買想帶走的品項，咖啡廳另留候位時間。" : "採買先留30分鐘，不含咖啡廳候位。",["letao-otaru-honten"],hasFushimi ? "約15分鐘" : "約30分鐘"] : [time.letao,"堺町步行、取暖與延誤緩衝","前面晚到可用這段吸收；留足移動與停車時間。"],
      [time.crossing,"童話十字路","路口短拍後取車前往群青。",["otaru-meruhen-crossing"],hasFushimi ? "約5分鐘" : "約15分鐘"],
      ["15:00–15:30","取車、前往群青・翠","含取車、開車、停車及走後方入口先留30分鐘；請停正式車位。"],
      ["15:30–16:30","群青・翠下午茶","日本茶與和菓子，不是晚餐。下午現場候位，這1小時不保證能入座；候位超過預期就縮短／放棄本次入店，保住天狗山。一般18:00關門、17:00最後點餐。",["otaru-gunjo-sui"],"候位及下午茶先留1小時"],
      ["16:30–17:05","開車：群青 → 天狗山山麓站","含雪地行車、停車與走到售票處先留35分鐘；不要導航山頂。"],
      ["17:05–18:35","天狗山夜景、纜車往返","含購票候車、上下山及觀景留90分鐘。2026–27冬季官方上山末班19:48、下山20:00；強風停駛改回市區。下山後先逛運河，再吃晚餐。",["otaru-tenguyama"],"含候車約90分鐘"],
      ["18:35–19:10","下山取車、回運河附近停車","可停小樽港第1觀光停車場，含停車與步行留35分鐘。"],
      ["19:10–19:35","小樽運河夜景","沿淺草橋到中央橋短逛。12/25 燭光活動在小樽 Port Square，16:00–20:00 點燈，有餘裕再去。",["otaru-canal"],"約25分鐘"],
      ["19:35–19:45","步行：運河 → 晚餐","餐廳在運河周邊，走已清雪路段。"],
      dinnerRow,
      ["20:50–22:30","取車、開車回札幌Sandria本店","含取車、冬季返程、短休與市區停車先留100分鐘；風雪可能更久。"],
      ["22:30–22:55","Sandria買D4早餐","回札幌後採買隔日早餐，含候餐留25分鐘。依包裝標示保存與確認食用期限，買完回APA。",["sandria-honten"],"約25分鐘"],
      ["22:55–23:10","回APA、停車休息","約23:10回飯店為完整清單估計；D4隔天07:00出發，今晚不要再加宵夜或購物。"]
    ],
    notes: ["車程是冬季規劃預留，非本輪Google逐段實測或固定雪季倍率，也不是暴風雪上限。","下午茶候位、午餐吃整隻蟹或商店久逛都會讓回飯店更晚；優先縮短購物／候位，保留天狗山與運河。","D4隔天07:00出發，約23:10回飯店偏晚。若想早點休息，縮短堺町緩衝、群青候位與用餐時間；三明治採買保留。12/25各店營業與座位尚未保證。"],
    sources: [...(chiikawa ? [["周邊店年末整理券","https://www.chiikawamogumogu.jp/2026/12/04/post-2868/"],["雞蛋糕店整理券","https://www.chiikawamogumogu.jp/2026/11/17/post-2782/"],["加入官方 LINE","https://lin.ee/Di0FUyj"]] : []),["群青官方營業","https://otaru-gunjo.com/"],["群青預約規則","https://booking.ebica.jp/webrsv/search/e020101901/34954"],["天狗山2026–27冬季時間","https://tenguyama.ckk.chuo-bus.co.jp/hours-and-fees/"],["運河燭光活動","https://otaru.gr.jp/event/otaru-canal-candle-night"],["小樽港觀光停車場","https://otaru-kankousen.jp/parking/"],["Sandria本店官方","https://www.s-sandwich.com/"]]
  };
}

function buildMaruyamaDinnerDraft(stops, city) {
  const shop = stops.includes("maruyama-class");
  const ids = ["nakajima-park","unagi-nakajima","hokkaido-university","shiroi-koibito-park","tokuju-n-place"];
  if (shop) ids.push("maruyama-class");
  return {
    ...city,
    intro: "10:00 從 APA 出發，11:30 鰻魚飯、17:30 德壽 N-place 均已訂位。16:40 離開白色戀人，17:20 到圓山商場 3F。" + (shop ? "飯後先逛一般商店，再去超市。" : ""),
    route: "APA → 中島公園／鰻魚飯 → 北海道大學 → 白色戀人 → 円山公園／德壽 N-place" + (shop ? " → 圓山商場／MaxValu" : "") + " → 大通轉南北線 → 薄野 → APA",
    stopGroups: ids.map(id => [id]),
    requiredIds: ids,
    rows: [
      ...city.rows.slice(0,5),
      ["12:45–13:25","南北線：中島公園 → 北12条","搭往麻生方向 4 站至北12条 N05，步行到北13条門。"],
      ["13:25–14:15","北海道大學校園散步","北13条門入校，散步到中央草坪附近。午餐延誤就縮短散步，14:15 往北12条站走。",["hokkaido-university"],"約 50 分鐘"],
      ["14:15–15:30","北12条 → 大通 → 宮の沢","南北線往真駒内到大通，轉東西線往宮の沢至終點。5 號出口步行至白色戀人，雪地留 10–15 分鐘。"],
      ["15:30–16:40","白色戀人公園","先逛商店，16:00 看免費庭院點燈。16:40 離園，搭東西線直達円山公園，保留晚餐報到時間。",["shiroi-koibito-park"],"約 70 分鐘"],
      ["16:40–17:20","東西線：宮の沢 → 円山公園","走回 5 號入口，搭往新さっぽろ方向 5 站至円山公園 T06。從 6 號出口直通商場，上 3F。"],
      ["17:20–17:30","德壽報到","向店員出示 Google 預訂確認信。"],
      ["17:30–19:00","德壽 N-place（圓山店，已訂位）","12/27 日本時間 17:30 已訂位，4 人桌席，MARUYAMA CLASS 3F。結束時間為預估。",["tokuju-n-place"],"約 90 分鐘"],
      ...(shop ? [
        ["19:00–20:00","MARUYAMA CLASS 圓山商場","同棟先逛一般商店，20:00 打烊。再到 1F MaxValu 補貨至 20:40。回程搭東西線到大通，轉南北線往真駒内到薄野 4 號出口。",["maruyama-class"],"一般商店約 1 小時"],
        ["20:00–20:40","MaxValu 超市","可補買隔天早餐和飲料。晚餐若吃得久，優先去超市。"]
      ] : []),
      [shop ? "20:40–21:20" : "19:00–19:40","円山公園 → 大通 → 薄野 → APA","東西線往新さっぽろ 3 站到大通，轉南北線往真駒内 1 站到薄野 N08，4 號出口步行回 APA。"]
    ],
    sources: [...city.sources, ["德壽圓山店","https://www.tokuju.com/shop/n-place/"],["圓山商場","https://maruyama-class.com/facility"],["MaxValu","https://www.aeon-hokkaido.jp/mv/shop/maruyamaclass/"]]
  };
}

function buildDayFiveTimingDraft(stops) {
  const city = dailyTimingDrafts[5];
  if (stops.includes("tokuju-n-place")) return buildMaruyamaDinnerDraft(stops, city);
  const dinners = {
    "totori-honten": {
      restaurant: "トトリ本店",
      station: "薄野／APA",
      trip: "搭地鐵回薄野",
      keepReturnRow: true,
      travelRows: [["19:00–19:30", "回 APA 放東西、步行到餐廳", "從飯店走到南5条西7丁目トトリ本店，雪天與找路留在這段緩衝。"]],
      dinnerTime: "19:30–21:00",
      duration: "約 90 分鐘",
      note: "四人尚未訂位；店內全席禁菸、無吸菸室，桌上自己烤牛肉。",
      shoppingTime: "21:00–22:00",
      shoppingNote: "從餐廳走到狸小路西側，沿商店街散步。吃完較晚或累了就直接回 APA。",
      sources: [["トトリ本店菜單與訂位", "https://tabelog.com/hokkaido/A0101/A010103/1000023/"], ["トトリ本店禁菸資訊", "https://www.hotpepper.jp/strJ000100008/"]]
    },
    "tokuju-k-place": {
      restaurant: "德壽 K-place",
      station: "札幌站",
      trip: "搭地鐵到札幌站",
      travelRows: [
        ["18:00–19:15", "地鐵：宮の沢 → 大通 → 札幌站", "到宮の沢站 5 號入口，搭東西線往新さっぽろ到大通，再轉南北線往麻生，1 站到さっぽろ N06。循 14 號出口到カメイ札幌駅前ビル 10F。"],
        ["19:15–19:30", "到店與晚餐前緩衝", "含找大樓入口、等電梯與集合。"]
      ],
      dinnerTime: "19:30–21:00",
      duration: "約 90 分鐘",
      note: "四人尚未訂位，先查空位。店內全席禁菸、無吸菸室。",
      shoppingTime: "21:00–22:00",
      shoppingNote: "可步行經大通與 Pole Town，或先搭南北線至薄野。吃完也可回 APA 休息。",
      sources: [["德壽 K-place 官方訂位", "https://yoyaku.toreta.in/k-place/"], ["德壽 K-place 禁菸資訊", "https://www.hotpepper.jp/strJ000717246/"]]
    },
    "tamura-odori-bisse": {
      restaurant: "田村 大通BISSE店",
      station: "大通站",
      trip: "搭東西線到大通",
      travelRows: [
        ["18:00–19:05", "地鐵：宮の沢 → 大通", "走到宮の沢站 5 號入口，搭東西線往新さっぽろ，8 站到大通 T09。出閘後循地下通道的 BISSE 指標，上 4F 到田村。"],
        ["19:05–19:30", "休息與到店緩衝", "含地鐵、冬季步行及集合延誤。"]
      ],
      dinnerTime: "19:30–21:30",
      duration: "約 2 小時",
      note: "四人尚未訂位。¥10,000「和」套餐含暢飲，套餐未列羊肉。餐廳全席禁菸，大樓另設吸菸區。",
      shoppingTime: "21:30–22:15",
      shoppingDuration: "含步行約 45 分鐘",
      shoppingNote: "從大通沿 Pole Town 到狸小路出口，視仍有營業的店短逛，也可沿薄野方向步行回 APA。",
      sources: [["田村「和」套餐與空位", "https://tabelog.com/hokkaido/A0101/A010102/1029717/party/285585986/?svd=20261227&svps=4&svt=1930"], ["大通 BISSE 官方交通", "https://www.odori-bisse.com/access/"], ["田村官方營業與禁菸說明", "https://fmc-tamura.co.jp/oodori-bisse/faq/"]]
    },
    "gourmands-ito": {
      restaurant: "グルマンズいとう",
      station: "大通站／Pole Town",
      trip: "搭東西線到大通，再走 Pole Town 到狸小路",
      travelRows: [
        ["18:00–19:05", "地鐵：宮の沢 → 大通", "從宮の沢站 5 號入口搭東西線往新さっぽろ，8 站到大通 T09，含冬季步行與候車。"],
        ["19:05–19:30", "沿 Pole Town 步行到餐廳", "出閘後沿 Pole Town 往薄野走，從狸小路出口上地面到克美ビル 1F。若提早到大通，可在飯前看幾家地下街商店。"]
      ],
      dinnerTime: "19:30–21:00",
      duration: "約 90 分鐘",
      note: "四人尚未訂位，線上申請須等店家確認。食べログ列全席禁菸，店內是否另設吸菸室待確認。",
      shoppingTime: "21:00–22:00",
      shoppingNote: "餐廳在狸小路 3 丁目旁，飯後可沿商店街往西短逛，再步行回 APA。",
      sources: [["グルマンズいとう訂位申請", "https://autoreserve.com/zh-tw/restaurants/N5Sxczf3s7TTRpxHgRQm"], ["食べログ店家資訊", "https://tabelog.com/hokkaido/A0101/A010103/1068431/"], ["Pole Town 官方店鋪地圖", "https://www.sapporo-chikagai.jp/floorguide/pole"]]
    }
  };
  const dinnerId = stops.find(id => Object.hasOwn(dinners, id));
  const dinner = dinners[dinnerId];
  const eveningRoute = dinner ? dinner.station + " → " + dinner.restaurant + " → 狸小路（有空再逛）" : "薄野／APA → 晚餐 → 狸小路";
  const eveningNote = dinner ? "約 18:00 離開白色戀人，" + dinner.trip + "，19:30 暫定" + dinner.restaurant + "晚餐；有空再逛狸小路。" : "約 18:00 搭地鐵回薄野，晚餐後步行逛狸小路。";
  const base = dinner ? {
    ...city,
    intro: city.intro.slice(0, city.intro.indexOf("約 18:00")) + eveningNote,
    route: city.route.replace("薄野／APA → 晚餐 → 狸小路", eveningRoute),
    stopGroups: [...city.stopGroups.slice(0, -1), [dinnerId], city.stopGroups.at(-1)],
    requiredIds: [...city.requiredIds.slice(0, -1), dinnerId, city.requiredIds.at(-1)],
    rows: [
      ...city.rows.slice(0, dinner.keepReturnRow ? -2 : -3),
      ...dinner.travelRows,
      [dinner.dinnerTime, dinner.restaurant + "燒肉（暫定）", dinner.note, [dinnerId], dinner.duration],
      [dinner.shoppingTime, "晚餐後逛狸小路（有空再去）", dinner.shoppingNote, ["tanukikoji-shopping-street"], dinner.shoppingDuration || "含步行約 1 小時"]
    ],
    sources: [...city.sources, ...dinner.sources]
  } : city;
  if (stops.includes("hokkaido-university")) {
    const shoppingIds = new Set(sapporoStationShoppingIds);
    const stopIds = [...base.requiredIds.filter(id => !shoppingIds.has(id))];
    stopIds.splice(2, 0, "hokkaido-university");
    return {
      ...base,
      intro: "中島公園後 11:30 吃已訂位的鰻魚飯，接著逛北大。14:40 離開校園，直接搭地鐵去白色戀人，16:00–18:00 看燈。" + eveningNote,
      route: "APA → 中島公園／鰻魚飯 → 北12条／北海道大學 → 大通轉東西線 → 白色戀人 → " + eveningRoute,
      stopGroups: stopIds.map(id => [id]),
      requiredIds: stopIds,
      rows: [
        ...base.rows.slice(0, 5),
        ["12:45–13:25", "南北線：中島公園 → 北12条", "搭南北線往麻生，4 站到北12条 N05。從北12条站走到北13条門，雪天步行留 10–15 分鐘。"],
        ["13:25–14:40", "北海道大學校園散步", "從北13条門沿主路往南，經古河講堂外觀、克拉克像與中央草坪。14:40 左右離開校園。", ["hokkaido-university"], "約 75 分鐘"],
        ["14:40–16:00", "地鐵：北12条 → 大通 → 宮の沢", "北12条搭南北線往真駒内，2 站到大通，轉東西線往宮の沢至終點。從 5 號出口走到白色戀人，含雪地步行與轉車留 80 分鐘。"],
        ...base.rows.slice(base.rows.findIndex(row => row[3]?.includes("shiroi-koibito-park")))
      ],
      sources: [...base.sources, ["北大校園地圖", "https://www.hokudai.ac.jp/introduction/campus/campusmap/index.html"]]
    };
  }
  if (!stops.includes("stellar-place")) return base;
  const rows = base.rows.map(row => [...row]);
  const departure = rows.findIndex(row => row[1].startsWith("地鐵：さっぽろ"));
  rows.splice(departure, 0, ["14:20–14:45", "Stellar Place 短逛", "與大丸同屬札幌站購物區，步行串接先留25分鐘，只挑想看的店；想久逛就縮短其他採買，預留車程到白色戀人。", ["stellar-place"], "含步行約25分鐘"]);
  const transit = rows.find(row => row[1].startsWith("地鐵：さっぽろ"));
  transit[0] = "14:45–15:55";
  transit[2] = "14:45前離開札幌站購物區，南北線さっぽろ往真駒内至大通，轉東西線往宮の沢至終點，再由5號出口步行到白色戀人；含轉乘與雪地步行留70分鐘。";
  rows.find(row => row[1] === "抵達園區、休息緩衝")[0] = "15:55–16:00";
  rows.find(row => row[3]?.includes("pokemon-center-sapporo"))[2] = "寶可夢優先留45分鐘，14:20離開本店後再短逛Stellar Place；14:45前離開整個購物區，約16:00到白色戀人看燈。排隊久就縮短其他採買。";
  return {...base,
    intro: base.intro.replace("14:20", "14:45").replace("同棟 8F 寶可夢中心", "同棟8F寶可夢中心與Stellar Place短逛"),
    route: base.route.replace("大丸札幌／寶可夢中心", "大丸札幌／寶可夢中心／Stellar Place"),
    stopGroups: base.stopGroups.flatMap(ids => ids.includes("pokemon-center-sapporo") ? [ids, ["stellar-place"]] : [ids]),
    rows,
    notes: ["札幌站三個購物點合計只留約90分鐘，寶可夢優先；Stellar Place不是完整逛街行程，14:45左右離開札幌站即可。", ...base.notes],
    sources: [...base.sources, ["Stellar Place官方營業與交通", "https://www.stellarplace.net/"]]
  };
}

function buildDaySevenTimingDraft(stops) {
  const base = dailyTimingDrafts[7];
  if (!stops.includes("restaurant-boyotei")) return base;
  return {...base,
    route: base.route + " → 望羊蹄（未含飯店晚餐時的外食方案）",
    stopGroups: [...base.stopGroups, ["restaurant-boyotei"]],
    rows: base.rows.map(row => row[1] === "晚餐" ? ["17:30–19:00", "望羊蹄晚餐（若外食）", "先確認湖畔亭訂房是否含晚餐，含餐就留飯店吃，不重複吃兩餐。若外食，17:15左右步行出發，含候位留90分鐘；店家夜間17:00–20:30、L.O.19:30，可能約 19:00 提早結束。店家公告 12/29 營業，12/19 起至 1 月底暫停訂位，當天現場候位。", ["restaurant-boyotei"], "含候位約90分鐘，若外食"] : [...row]),
    notes: [...base.notes, "望羊蹄先列同一餐的外食方案，不代表已預約。飯店晚餐與望羊蹄擇一，仍保留16:00後泡湯休息。"],
    sources: [...base.sources, ["望羊蹄官方營業公告", "https://boyotei.sakura.ne.jp/announce.html"]]
  };
}

function getDaySixBaseTimingDraft(stops) {
  const original = dailyTimingDrafts[6];
  const earlyLunch = stops[0] === "toriton-kita8";
  const stationShopping = sapporoStationShoppingIds.filter(id => stops.includes(id));
  const city = earlyLunch ? {
    timingOverrides: { "toriton-kita8": { time: "10:00–12:00", duration: "候位後用餐 1 小時", note: "10:00–10:15 到店候位，11:00 開門。預留一小時用餐，晚入座改搭 12:39 的東63。" } },
    ...original,
    intro: "09:10 從 APA 出發，10:00–10:15 到 Toriton 候位，入座後留 1 小時。吃完可搭東63到 Ario，先參觀啤酒博物館再逛商場，下午再逛札幌站和地下街。",
    route: `APA → 東豐線（豊水すすきの → 東区役所前） → Toriton → 東63 到 Ario 站 → 啤酒博物館 → Ario → JR（苗穗 → 札幌）${stationShopping.length ? " → 札幌站購物" : ""} → チ・カ・ホ → Pole Town／3COINS → 拉麵悠 → 步行回 APA`,
    stopGroups: [
      ["toriton-kita8"], ["sapporo-beer-museum"], ["ario-sapporo", "rokkatei-ario-sapporo"],
      ...sapporoStationShoppingIds.map(id => [id]), ...original.stopGroups.slice(3)
    ],
    rows: [
      ["09:10–10:00", "東豐線：APA → Toriton", "步行到豊水すすきの H09 的 2 號入口，搭 09:37 往栄町（備用 09:44），東区役所前 H05 下車，從 4 號出口步行到店。"],
      ["10:00–11:00", "Toriton 現場候位", "10:00–10:15 到店，依現場指示排隊，11:00 開門。", ["toriton-kita8"], "開店前候位約 45–60 分鐘，入座後用餐 1 小時"],
      ["11:00–12:00", "Toriton 迴轉壽司午餐", "以首輪入座估算。晚入座就順延用餐，搭下一班公車，先縮短 Stellar Place。"],
      ["12:00–12:25", "東63：Toriton → Ario 站 → 啤酒博物館", "12:04 前到北8条東5丁目，12:09 搭東63 往東営業所，12:12 アリオ札幌下車再步行。備用 12:39 → 12:42。錯過可從餐廳直接步行 20–25 分鐘或搭計程車。"],
      ["12:25–13:00", "札幌啤酒博物館・自行參觀", "12:09 北8条東5丁目搭東63 往東営業所，12:12 アリオ札幌下車（備用 12:39 → 12:42），步行到紅磚館。12/28 週一自行參觀。若遇臨時休館或午餐排太久，可改看紅磚外觀後直接去 Ario。", ["sapporo-beer-museum"], "約 35 分鐘"],
      ["13:00–14:15", "Ario 札幌・Workman", "從博物館走到隔壁 Ario，先上 2F 逛 Workman。若搭第二班公車，13:30 再進商場。", ["ario-sapporo", "rokkatei-ario-sapporo"], "含步行約 75 分鐘"],
      ["14:15–14:55", "JR：苗穗 → 札幌", "從 Ario 走連絡通道到 JR 苗穗站北口，搭往札幌、小樽方向的列車，下一站札幌下車。已留走路、候車與進站時間。"],
      ...(stationShopping.some(id => id !== "stellar-place") ? [
        ["14:55–16:00", "大丸札幌・8F 寶可夢中心", "同一棟一起逛，先去 8F 寶可夢中心，再逛大丸樓層或 B1 食品街。", ["daimaru-sapporo", "pokemon-center-sapporo"], "約 65 分鐘"]
      ] : []),
      ...(stops.includes("stellar-place") ? [
        ["16:00–16:10", "Stellar Place 短逛", "與大丸同在札幌站，午餐候位延誤時可略過。", ["stellar-place"], "約 10 分鐘"]
      ] : []),
      ["16:10–16:30", "地下步行：札幌站 → 大通", "走チ・カ・ホ到大通，接往薄野方向的 Pole Town，沿站內指標走。"],
      ...original.rows.slice(7)
    ],
    notes: ["Toriton 座位採現場候位，10:00–10:15 到店是出發目標，用餐時間依現場排隊調整。", original.notes[2]],
    sources: [
      original.sources[0], ["札幌地下鐵年末班表公告", "https://www.city.sapporo.jp/st/s110/241679.html"],
      ["Toriton 北8条光星店", "https://toriton-kita1.jp/shop/kita8/"],
      ["Toriton 年末營業公告", "https://toriton-kita1.jp/archives/2931"],
      ["啤酒博物館參觀資訊", "https://www.sapporo.travel/spot/facility/sapporo_beer_garden/"],
      ["Ario／苗穗站交通", "https://sapporo.ario.jp/information/access/"],
      ["札幌站到大通地下通道", "https://www.city.sapporo.jp/s362/22277.html"],
      ...original.sources.slice(-2)
    ]
  } : original;
  let base = city;
  if (stops.includes("sapporo-pole-town")) {
    const firstShop = city.rows.findIndex(row => row[3]?.includes("kinotoya-bake-pole-town"));
    base = {
      ...city,
      route: city.route.replace("Pole Town／3COINS", "札幌地下街 → KINOTOYA／3COINS"),
      stopGroups: city.stopGroups.flatMap(ids => ids.includes("kinotoya-bake-pole-town") ? [["sapporo-pole-town"], ids] : [ids]),
      rows: [
        ...city.rows.slice(0, firstShop),
        ["16:30–16:55", "札幌地下街・Pole Town", "從大通沿地下街往薄野走，挑想逛的店。想往電視塔方向逛 Aurora Town，可用晚餐前的自由時間。", ["sapporo-pole-town"], "約 25 分鐘"],
        ["16:55–17:15", "KINOTOYA 甜點", "沿 Pole Town 步行到店，可買起司塔外帶。", ["kinotoya-bake-pole-town"], "約 20 分鐘"],
        ["17:15–17:45", "3COINS Pole Town", "在同一條地下街逛生活雜貨。", ["3coins-pole-town"], "約 30 分鐘"],
        ["17:45–18:30", ...city.rows[firstShop + 2].slice(1)],
        ...city.rows.slice(firstShop + 3)
      ],
      sources: [...city.sources, ["札幌地下街官方地圖", "https://sapporo-chikagai.jp/company/chikagai/index.html"]]
    };
  }
  if (earlyLunch || !stationShopping.length) return base;
  const shoppingRows = [
    ["10:20–10:40", "大丸札幌短逛", "從 JR 札幌站入口進大丸，挑想看的櫃位或地下食品街。", ["daimaru-sapporo"], "約 20 分鐘"],
    ["10:40–11:20", "寶可夢中心札幌・大丸 8F", "搭電梯或手扶梯去同棟 8F。想多逛或候位久，可以縮短 Stellar Place。", ["pokemon-center-sapporo"], "約 40 分鐘"],
    ["11:20–11:35", "Stellar Place 短逛", "在同一個札幌站購物區，挑想逛的一小段。", ["stellar-place"], "約 15 分鐘"]
  ];
  return {
    ...base,
    intro: "10:00 從 APA 出發，先搭南北線去札幌站採買。11:35 左右從札幌站搭東豐線去啤酒博物館，短逛 Ario 後照原案到 Toriton。",
    route: base.route.replace("豊水すすきの H09", "薄野 N08 → 札幌站購物 → さっぽろ H07"),
    stopGroups: [...sapporoStationShoppingIds.map(id => [id]), ...base.stopGroups],
    rows: [
      base.rows[0],
      ["10:00–10:20", "南北線：薄野 → 札幌站", "從 APA 步行到薄野 4 號入口，搭南北線往麻生 2 站到さっぽろ N06，沿 JR 札幌站／大丸指標走。"],
      ...shoppingRows.filter(row => stops.includes(row[3][0])),
      ["11:35–12:15", "東豐線：札幌站 → 啤酒博物館", "沿東豐線指標走到さっぽろ H07，搭往栄町，2 站到東区役所前 H05。從 4 號出口步行約 15–20 分鐘。"],
      ["12:15–13:00", ...base.rows[2].slice(1,4), "約 45 分鐘"],
      ["13:00–13:30", "Ario 札幌・Workman", "從啤酒博物館步行到隔壁 Ario，這 30 分鐘優先去 2F 的 Workman，再前往 Toriton。", ["ario-sapporo"], "約 30 分鐘"],
      ...base.rows.slice(4)
    ],
    notes: ["優先逛寶可夢中心和 Ario 2F 的 Workman。上午若延誤，先縮短 Stellar Place 或 Ario 其他店，保留 Toriton 午餐時間。", ...base.notes.slice(2)]
  };
}

function buildDaySixTimingDraft(stops) {
  const base = getDaySixBaseTimingDraft(stops);
  if (stops.includes("moiwa-yama") && !stops.includes("sapporo-fushimi-inari")) return buildDaySixMountainTimingDraft(stops);
  if (!stops.includes("sapporo-fushimi-inari")) return base;
  const rows = base.rows.slice(0, -1).map(row => [...row]);
  rows.push(
    ["19:45–20:30", "計程車：薄野／APA → 伏見稻荷", "晚餐後再去，夜間以計程車減少雪地轉乘與步行；候車、行車及上下車先留45分鐘，並先確認回程叫車方式。尚未預約車輛。"],
    ["20:30–21:00", "伏見稻荷神社夜間參拜", "依你的偏好排天黑後、當天最後一站。神社官方2026公告明列參拜24小時，授與品窗口另有白天時間；不預設能拿御朱印或買御守。12/28照明、除雪與臨時限制行前確認，僅走當日開放區域。", ["sapporo-fushimi-inari"], "約30分鐘"],
    ["21:00–21:45", "計程車回APA", "回程等車與雪天市區行車先留45分鐘；未預約車輛。回飯店整理行李，D7翌日07:00出發。"]
  );
  return {...base,
    intro: base.intro + " 晚餐後約20:30到伏見稻荷看夜間鳥居、短暫參拜，無車先以計程車往返，約21:45回APA。",
    route: base.route.replace("步行回 APA", "計程車往返伏見稻荷夜間參拜 → APA"),
    stopGroups: [...base.stopGroups, ["sapporo-fushimi-inari"]],
    requiredIds: [...base.requiredIds, "sapporo-fushimi-inari"],
    rows,
    notes: [...base.notes, "伏見稻荷依指示排天黑後，不改到白天。官方參拜24小時與授與所開放分開；冬季照明及當日通行不保證。夜間去回程是計程車規劃估時，非已預訂或即時導航。若與D4藻岩山互換，須重排夜景交通與晚餐，舊時刻不沿用。"],
    sources: [...base.sources, ["伏見稻荷官方24小時參拜說明", "https://fushimiinari.or.jp/hokkaido-kamitama-junpai-2026/"], ["神社官方交通", "https://fushimiinari.or.jp/"]]
  };
}

function buildDaySixMountainTimingDraft(stops) {
  const base = getDaySixBaseTimingDraft(stops);
  const underground = base.rows.find(row => row[3]?.includes("sapporo-pole-town"));
  const firstShop = base.rows.findIndex(row => row === underground || row[3]?.includes("kinotoya-bake-pole-town"));
  const rows = base.rows.slice(0, firstShop).map(row => [...row]);
  if (stops.includes("rokkatei-ario-sapporo")) {
    const ario = rows.find(row => row[3]?.includes("ario-sapporo"));
    ario[2] += " 六花亭在同棟1F，放在這段一起採買。";
    ario[3] = ["ario-sapporo", "rokkatei-ario-sapporo"];
  }
  if (underground) {
    rows.push(["16:30–16:40", underground[1], "從大通進 Pole Town，沿薄野方向走到甜點店。", underground[3], "約 10 分鐘"]);
  }
  rows.push(
    [underground ? "16:40–16:50" : "16:30–16:45", "KINOTOYA短逛／外帶", "夜景換到今天，地下街只短逛；午餐候位延誤就先略過購物，不壓縮上山與回程。", ["kinotoya-bake-pole-town"], underground ? "約 10 分鐘" : "約 15 分鐘"],
    [underground ? "16:50–17:00" : "16:45–17:00", "3COINS短逛", "同一地下街快速買需要的東西，17:00前往晚餐。", ["3coins-pole-town"], underground ? "約 10 分鐘" : "約 15 分鐘"],
    ["17:00–18:00", "提前吃拉麵悠晚餐", "晚餐提前，含步行、候位與用餐先留1小時；排隊太久改附近有位的店，18:00離開薄野。尚未訂位。", ["ramen-haruka"], "含候位約1小時"],
    ["18:00–19:00", "市電＋免費接駁：薄野 → 藻岩山山麓站", "步行到市電すすきのSC23，搭外回り往静修学園前／中央図書館前方向，到ロープウェイ入口SC10；步行約1分鐘至免費接駁處，轉乘到山麓站。全段含步行、候車先留60分鐘；12/28週一接駁一般17:17起約每15分鐘，正式冬季班次仍須確認。"],
    ["19:00–21:30", "藻岩山夜景、纜車往返", "含購票、候車、兩段纜車與觀景留2.5小時，目標21:30前回到山麓。候車長時縮短觀景、提早下山；冬季迷你纜車至21:50，不把上行末班當作到場目標。停駛就取消上山。", ["moiwa-yama"], "含候車約2.5小時"],
    ["21:30–22:30", "接駁＋市電回APA", "山麓轉免費接駁回ロープウェイ入口，搭內回り往電車事業所前／静修学園前方向，到すすきのSC23再步行回APA，含候車先留60分鐘。出門前核對冬季接駁末班與市電，接不上就改計程車回APA。"]
  );
  return {...base, weatherAdjusted: true,
    intro: "天候互換後：D6改看藻岩山夜景。白天市區路線保留，地下街縮短、17:00先吃晚餐，18:00搭市電與免費接駁，19:00上山、約22:30回APA。這是冬季規劃估時，非即時班次或已預約交通。",
    route: base.route.replace("步行回 APA", "市電すすきのSC23 → ロープウェイ入口SC10 → 免費接駁 → 藻岩山夜景 → 接駁／市電或計程車回APA"),
    stopGroups: base.stopGroups.map(ids => ids.includes("ario-sapporo") ? ["ario-sapporo", "rokkatei-ario-sapporo"] : ids).concat([["moiwa-yama"]]),
    requiredIds: [...base.requiredIds, "moiwa-yama"], rows,
    notes: ["優先保留夜景與回程緩衝；Toriton候位延誤先縮短Ario／地下街，不把晚餐推到上山之後。", "市電／接駁全段各留60分鐘，纜車往返留150分鐘，是規劃預留，不是Google即時車程或保證班次。", "約22:30回APA後整理行李，D7翌日07:00出發；疲累可縮短觀景並提早回飯店。"],
    sources: [...base.sources, ["藻岩山市電／免費接駁", "https://mt-moiwa.jp/access/shuttlebus-tram/"], ["藻岩山冬季營業", "https://mt-moiwa.jp/guide/"], ["市電路線與利用方法", "https://www.stsp.or.jp/streetcar/guide/"]]
  };
}

// Google Maps「立即出發」查閱於 2026/11/03；不是 12/26 路況預報。
const dayFourDriveLegs = {
  outbound: { label: "APA → 登別地獄谷停車場", from: "APAホテル札幌すすきの駅西", to: "登別地獄谷駐車場", minutes: 90, km: 109, buffer: 25 },
  toBridge: { label: "登別 → 祝津公園展望台", from: "登別地獄谷駐車場", to: "祝津公園展望台 室蘭", minutes: 33, km: 35.5, buffer: 15 },
  toCape: { label: "登別 → 地球岬停車場", from: "登別地獄谷駐車場", to: "地球岬駐車場", minutes: 38, km: 34, buffer: 15 },
  bridgeCape: { label: "祝津公園 → 地球岬停車場", from: "祝津公園展望台 室蘭", to: "地球岬駐車場", minutes: 14, km: 8.5, buffer: 15 },
  bridgeMoiwa: { label: "祝津公園 → 藻岩山山麓站", from: "祝津公園展望台 室蘭", to: "もいわ山ロープウェイ山麓駅", minutes: 108, km: 132, buffer: 30 },
  capeMoiwa: { label: "地球岬 → 藻岩山山麓站", from: "地球岬駐車場", to: "もいわ山ロープウェイ山麓駅", minutes: 113, km: 129, buffer: 30 },
  directMoiwa: { label: "登別 → 藻岩山山麓站（略過室蘭）", from: "登別地獄谷駐車場", to: "もいわ山ロープウェイ山麓駅", minutes: 90, km: 108, buffer: 30 },
  hotel: { label: "藻岩山山麓站 → APA", from: "もいわ山ロープウェイ山麓駅", to: "APAホテル札幌すすきの駅西", minutes: 9, km: 3.8, buffer: 15 }
};

function dayFourTime(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function dayFourDriveMinutes(leg, factor) {
  return Math.ceil((leg.minutes * factor + leg.buffer) / 5) * 5;
}

function addDayFourShopping(stops, add) {
  if (stops.includes("tanukikoji-shopping-street")) {
    add(60, "晚餐後步行逛狸小路", "車留在 APA，從薄野步行到狸小路。晚到就挑還在營業的店逛，累了可直接回飯店。", ["tanukikoji-shopping-street"], "含步行約 1 小時");
  }
}

function calculateDayFourScenario(stops, factor = 1.5) {
  const bridge = stops.includes("muroran-hakucho-bridge-view");
  const cape = stops.includes("happiness-bell");
  const rows = [["06:30–07:00", "早餐、清車積雪與準備", "前晚準備簡單早餐，07:00 從 APA 出發。"]];
  const legIds = [];
  let clock = 7 * 60;
  let drivingMinutes = 0;
  const add = (duration, title, note, ids, stay) => {
    rows.push([`${dayFourTime(clock)}–${dayFourTime(clock + duration)}`, title, note, ids, stay]);
    clock += duration;
  };
  const drive = key => {
    const leg = dayFourDriveLegs[key];
    const duration = dayFourDriveMinutes(leg, factor);
    legIds.push(key); drivingMinutes += duration;
    add(duration, `開車：${leg.label}`, `Google ${leg.checkedAt || "11/03"} 即時參考 ${leg.minutes} 分、${leg.km} 公里；行車 ×${factor} 後另加 ${leg.buffer} 分取車、短休息／停車步行，再向上取整至 5 分鐘。這是規劃情境，不是當日路況保證。`);
  };
  drive("outbound");
  add(60, "登別地獄谷", "走當日開放的步道，保留雪地步行時間。", ["noboribetsu-valley"], "約 1 小時");
  add(45, "登別溫泉街散步／暖身", "先短逛，不在午餐前吃太飽。", ["noboribetsu-onsen-street"], "約 45 分");
  if (clock < 11 * 60) add(11 * 60 - clock, "午餐前緩衝", "等供餐、暖身與休息。");
  add(60, "溫泉街午餐", "在閻魔堂附近的溫泉街用餐，先以溫泉市場為候選，依當天口味與現場候位決定。", ["noboribetsu-onsen-ichiba"], "含候位約 1 小時");
  if (bridge) {
    drive("toBridge");
    add(25, "白鳥大橋（祝津公園展望台）· 有空再去", "有空再去；藻岩山優先，時間落後就不繞室蘭。", ["muroran-hakucho-bridge-view"], "約 25 分");
  }
  if (cape) {
    drive(bridge ? "bridgeCape" : "toCape");
    add(30, "幸福之鐘／地球岬 · 有空再去", "有空再去，導航地球岬停車場，預留雪地步行；路滑或時間不足就直接往藻岩山。", ["happiness-bell"], "約 30 分");
  }
  drive(cape ? "capeMoiwa" : bridge ? "bridgeMoiwa" : "directMoiwa");
  const moiwaArrival = clock;
  if (clock < 16 * 60) add(16 * 60 - clock, "山麓周邊休息與暖身", "較早抵達就保留休息，16:00 再開始上山；若另回 APA 或繞行，須額外加入移動時間。");
  add(150, "藻岩山夜景、纜車上下山（必去）", "含購票、排隊、轉乘、觀景與下山預留 2.5 小時。冬季纜車至 22:00、上山末班 21:30，迷你纜車至 21:50；停駛仍以官方營運為準。", ["moiwa-yama"], "含候車約 2.5 小時");
  const moiwaFinish = clock;
  drive("hotel");
  const hotelArrival = clock;
  add(60, "下山後晚餐（店家待選）", "暫抓回 APA 停車後，就近在薄野用餐。實際時間依下山與交通調整，出發前看店家最後點餐時間。");
  addDayFourShopping(stops, add);
  return { rows, legIds, drivingMinutes, moiwaArrival, moiwaFinish, hotelArrival, exceedsOperatingWindow: moiwaFinish > 21 * 60 + 50, bridge, cape };
}

function buildDayFourTimingDraft(stops) {
  if (stops.includes("sapporo-fushimi-inari") && !stops.includes("moiwa-yama")) return buildDayFourShrineTimingDraft(stops);
  const normal = calculateDayFourScenario(stops, 1.5);
  const conservative = calculateDayFourScenario(stops, 2);
  const direct = calculateDayFourScenario([], 2);
  const hasDetours = normal.bridge || normal.cape;
  const stopsLabel = normal.bridge && normal.cape ? "白鳥與幸福之鐘有空再去，建議最多挑一處" : normal.bridge ? "白鳥大橋有空再去" : normal.cape ? "幸福之鐘有空再去" : "登別午餐後直接回札幌";
  const rows = normal.rows.map(row => [...row]);
  const streetIndex = rows.findIndex(row => row[3]?.includes("noboribetsu-onsen-street"));
  const lunchIndex = rows.findIndex(row => row[3]?.includes("noboribetsu-onsen-ichiba"));
  if (stops.includes("noboribetsu-onsen-street") && !stops.includes("noboribetsu-onsen-ichiba") && streetIndex >= 0 && lunchIndex >= streetIndex) {
    const start = rows[streetIndex][0].split("–")[0];
    const end = rows[lunchIndex][0].split("–")[1];
    rows.splice(streetIndex, lunchIndex - streetIndex + 1, [`${start}–${end}`, "登別溫泉街散步・午餐自選", "在閻魔堂附近散步，約 11:25 自選午餐，12:25 回程。想吃湯咖哩可看狐温懇，海鮮丼或閻魔炒麵可看溫泉市場。", ["noboribetsu-onsen-street"], "含散步與午餐約 1.5–2 小時"]);
  }
  return { ...dailyTimingDrafts[4],
    intro: `藻岩山夜景必去；${stopsLabel}。${normal.bridge || normal.cape ? "完整規劃包含目前清單中的室蘭備選，略過可提早抵達。" : ""}本表以 Google 11/03參考車程 ×1.5＋各段停車／休息緩衝規劃；×2 情境約 ${dayFourTime(conservative.moiwaArrival)} 抵藻岩山山麓站，詳細依據可展開查看。`,
    route: `APA → 登別地獄谷／溫泉街午餐${normal.bridge ? " → 白鳥大橋（有空再去）" : ""}${normal.cape ? " → 幸福之鐘（有空再去）" : ""} → 藻岩山（必去）→ APA 停車 → 晚餐（店家待選）${stops.includes("tanukikoji-shopping-street") ? " → 步行逛狸小路" : ""}`,
    rows,
    driveReview: { normal, conservative },
    notes: [
      ...(normal.exceedsOperatingWindow ? ["完整路線的 ×1.5 情境也可能超過纜車營運，請縮短室蘭停留。"] : []),
      `×2 是保守試算，不是雪季固定倍率或保證上限。若每段都按 ×2＋緩衝，目前路線約 ${dayFourTime(conservative.moiwaArrival)} 抵山麓，按相同觀景安排約 ${dayFourTime(conservative.moiwaFinish)} 完成下山。${conservative.exceedsOperatingWindow ? "這會超過迷你纜車 21:50 營業時間，不能直接照走；請優先刪減室蘭備選，保留藻岩山。" : "仍需依當天路況、排隊與運行調整。"}`,
      ...(hasDetours ? [`若略過室蘭備選，以 ×2＋緩衝估算，約 ${dayFourTime(direct.moiwaArrival)} 抵山麓、${dayFourTime(direct.hotelArrival)} 回 APA。`] : []),
      "午餐留在登別溫泉街，候位過久就調整附近用餐選擇。封路、暴風雪或纜車停駛不能靠倍率推算，出發前查道路與運行資訊。"
    ]
  };
}

function buildDayFourShrineTimingDraft(stops) {
  const original = buildDayFourTimingDraft(stops.map(id => id === "sapporo-fushimi-inari" ? "moiwa-yama" : id));
  const scenario = factor => {
    const road = calculateDayFourScenario(stops, factor);
    const lastLeg = dayFourDriveLegs[road.legIds.at(-2)];
    const transferIndex = original.rows.findIndex(row => row[1] === `開車：${lastLeg.label}`);
    const roadTransfer = road.rows.find(row => row[1] === `開車：${lastLeg.label}`);
    const rows = factor === 1.5 ? original.rows.slice(0, transferIndex).map(row => [row[0], row[1], row[2].replaceAll("藻岩山", "夜間參拜"), ...row.slice(3)]) : [];
    const parse = value => { const [h,m] = value.split(":").map(Number); return h*60+m; };
    let clock = parse(roadTransfer[0].split("–")[0]);
    const add = (minutes, title, note, ids, stay) => {
      rows.push([`${dayFourTime(clock)}–${dayFourTime(clock+minutes)}`, title, note, ids, stay]); clock += minutes;
    };
    // 新增路段採規劃預留，不冒充查詢過的Google基準。
    const transfer = parse(roadTransfer[0].split("–")[1]) - clock + 20;
    add(transfer, "開車：登別／室蘭 → 伏見稻荷", "以同方向的山麓站參考時間另加 20 分鐘，預留市區交通、停車與步行。地址札幌市中央区伏見2丁目2-17，依當日停車與通行安排。");
    if (clock < 17*60) add(17*60-clock, "暖身與等待天黑", "依偏好保留天黑後參拜；較早抵達先在附近可休息處暖身，不在車道等候。");
    const shrineArrival = clock;
    add(30, "伏見稻荷夜間參拜", "短暫參拜與拍照約30分鐘；官方列參拜24小時，授與所另有時間。冬季照明、除雪與當日限制行前確認。", ["sapporo-fushimi-inari"], "約30分鐘");
    add(factor === 1.5 ? 45 : 60, "開車回APA、停車", "含雪天市區交通與停車的規劃預留；今天有車，不套用D6計程車安排。");
    const hotelArrival = clock;
    add(75, "APA附近晚餐與休息", "先回飯店停車再就近用餐，餐廳當天決定；若時間已晚，改有開的店或便利商店，回飯店休息。");
    addDayFourShopping(stops, add);
    return {rows, shrineArrival, hotelArrival};
  };
  const normal = scenario(1.5), conservative = scenario(2);
  const {driveReview, ...base} = original;
  return {...base, weatherAdjusted:true,
    intro: `天候互換後：D4 從登別回札幌後，天黑再參拜伏見稻荷。預估${dayFourTime(normal.shrineArrival)}參拜、${dayFourTime(normal.hotelArrival)}回APA停車，再就近吃晚餐。`,
    route: original.route.replace("藻岩山（必去）", "伏見稻荷（天黑後）"),
    requiredIds: base.requiredIds.map(id => id === "moiwa-yama" ? "sapporo-fushimi-inari" : id),
    stopGroups: base.stopGroups.map(ids => ids.map(id => id === "moiwa-yama" ? "sapporo-fushimi-inari" : id)),
    rows: normal.rows,
    notes: ["長途路段用既有參考車程 ×1.5 加緩衝估算，最後開往神社與回 APA 的時段另留冬季餘裕。", `保守情境：既有長途路段 ×2 並含市區緩衝，神社至 APA 留 60 分鐘，約${dayFourTime(conservative.shrineArrival)}參拜、${dayFourTime(conservative.hotelArrival)}回APA。這不是雪季保證上限。`],
    sources: base.sources.filter(([label]) => !label.includes("藻岩山")).concat([["伏見稻荷官方參拜說明", "https://fushimiinari.or.jp/hokkaido-kamitama-junpai-2026/"]])
  };
}
dailyTimingDrafts[4] = buildDayFourTimingDraft([]);

const dayTwoBackupTimingDraft = {
  intro: "天候備案獨立規劃：08:30 從旭川退房，走道央道回札幌，下午先在 APA 入住休息，宮之森教會僅在當晚對一般旅客開放時前往。嚴重風雪時以安全抵達札幌為主。",
  route: "旭川 → 砂川休息 → APA 寄行李、入住休息 → 宮之森教會（確認開放才去）→ 薄野 → APA 休息",
  stopGroups: [["sunagawa-highway-oasis"], ["apa-sapporo-susukino-ekinishi"], ["miyanomori-frances-church"], ["sapporo-susukino"]],
  requiredIds: ["apa-sapporo-susukino-ekinishi", "sapporo-susukino"],
  optionalIds: ["miyanomori-frances-church"],
  timingOverrides: {
    "apa-sapporo-susukino-ekinishi": { time: "13:00 寄行李／15:00 入住", duration: "寄放約 30 分＋下午入住休息", note: "一般入住 15:00 起，中午抵達先詢問寄放行李；下午辦理入住與休息，寄放及停車請飯店確認。" }
  },
  rows: [
    ["08:30–10:00", "旭川退房、開車到砂川", "先確認道央道通行，再安排約 1.5 小時含冬季緩衝。"],
    ["10:00–10:30", "砂川 Highway Oasis 休息", "短暫採買、點心與洗手間；不是額外排一份正餐。", ["sunagawa-highway-oasis"], "約 30 分"],
    ["10:30–12:00", "繼續開車回札幌", "含進城先抓 1.5 小時；大雪就直接飯店，下午備案可刪減。"],
    ["12:00–13:00", "札幌市區午餐", "就近找簡單午餐，避免再等熱門餐廳。"],
    ["13:00–13:30", "APA 先寄行李", "15:00 才是一般入住時間；先確認寄放與停車方式。", ["apa-sapporo-susukino-ekinishi"], "約 30 分"],
    ["13:30–15:00", "飯店附近室內休息／等候入住", "留下雪天抵達緩衝，先確認教會當晚是否對一般旅客開放。"],
    ["15:00–16:30", "APA 入住、房內休息", "依飯店實際交房時間辦理，下午不另加景點。"],
    ["16:30–17:15", "從 APA 開車至宮之森教會", "先電話確認 12/24 一般參觀與點燈，未開放就留在市區休息、晚間步行到薄野。"],
    ["17:15–17:45", "宮之森佛朗西斯教會（條件式）", "這是暫抓的夜間參觀時段，不是已確認開放；婚禮、包場或聖誕活動限制時略過。", ["miyanomori-frances-church"], "約 30 分"],
    ["17:45–18:30", "開車回 APA、步行到薄野", "先停好車，再步行用餐。"],
    ["18:30–19:45", "薄野晚餐", "餐廳依現場候位，吃完回 APA 休息。", ["sapporo-susukino"], "約 75 分"],
    ["19:45 之後", "回 APA 休息", "今天不再加大通公園，把雪天長途移動後的時間留給休息。"]
  ],
  notes: ["這份只在 Day 2 已改用天候備案時顯示，並不與富良野主線並行；嚴重風雪也不代表札幌市區一定適合繼續移動。"],
  sources: [["宮之森教會", "https://www.j-mfc.com/"], ["北海道道路資訊", "https://info-road.hdb.hkd.mlit.go.jp/"]]
};
