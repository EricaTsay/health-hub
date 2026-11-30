/* v6 示範主題：商業醫療保險與健保的分工（B14 第五輪新主題）
   查證日期：2026-11-30。數據來源：全民健康保險法第51條（全國法規資料庫）、健保署住院部分負擔與核退上限頁、美國 Medicare.gov Medigap 說明。
   參考方向：判定清單第466列（美國補充健康保險 Medigap 制度與風險）。只取架構，數據重新查證；不推薦特定商品、不比較保費，Medigap 只作制度對照。 */
(function(){
  const REFS = [
    {title:'全民健康保險法（第51條不給付項目）',source:'全國法規資料庫',url:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0060001'},
    {title:'住院部分負擔',source:'衛生福利部中央健康保險署',url:'https://www.nhi.gov.tw/ch/cp-5161-28ca5-2737-1.html'},
    {title:'全年及每次住院部分負擔之核退金額上限',source:'衛生福利部中央健康保險署',url:'https://www.nhi.gov.tw/ch/cp-5184-4d67b-2743-1.html'},
    {title:'Medigap basics',source:'Medicare.gov（美國聯邦醫療保險）',url:'https://www.medicare.gov/health-drug-plans/medigap/basics'}
  ];
  const TABLE = {headers:['健保之外的費用','健保怎麼規定'], rows:[
    ['部分負擔','門診依院所層級收固定金額；急性病房住院收10%–30%，115年每次住院上限57,000元'],
    ['自付差額','選用較高價的特殊材料，只自付超出健保給付的差額'],
    ['不給付項目','指定醫師、特別護士、病房費差額、管灌以外膳食、證明文件等（健保法第51條）'],
    ['未收載或不符規定','尚未納入健保或不符給付條件的藥品與醫材，需全額自費']
  ]};
  const TAGS = ['健保','商業醫療保險','健保不給付','自費醫療','補充保險'];

  const DP_MEDIGAP = {id:'dp-medigap-plans', type:'data_scope', title:'Medigap 方案數有新舊說法',
    desc:'部分中文文章寫 Medigap 有「12 種保單」，是較早期的分類；Medicare.gov 目前寫多數州販售 10 種標準化方案（A–D、F、G、K–N），另有 3 州採不同分類。AI 採用 Medicare.gov 現行說明。',
    current:'多數州 10 種標準化方案（Medicare.gov）',
    options:[{label:'沿用目前資料', action:'keep'}, {label:'查看資料差異', action:'compare'}],
    compare:[
      {label:'10 種', value:'Medicare.gov 現行', note:'A–D、F、G、K–N（目前採用）'},
      {label:'12 種', value:'早期分類', note:'含已停止對新加入者販售的方案'}
    ]};

  const PRO = {
    content_type:'健康文章',
    title:'健保給付到哪裡？商業醫療保險與健保的分工',
    update_date:'2026/11/30',
    intro:'全民健保提供的是基本醫療保障，但看病並非完全不用自己付錢。就醫時民眾需負擔部分負擔，選用較高價的特殊材料要付差額，全民健康保險法第51條也列出12款不給付項目，例如指定醫師、病房費差額、管灌以外的膳食與證明文件。商業醫療保險的角色，是在健保這一層之外，依保單約定補足部分自付支出或提供生活費用；兩者是分工，而不是互相取代。',
    sections:[
      {heading:'健保之外，民眾自己要付的錢',format:'table',table:TABLE},
      {heading:'商業醫療保險常見的補充型態',format:'bullets',items:[
        '費用型（實支實付）：在約定額度內，依收據補償健保未給付或自付的醫療費用。',
        '定額型（日額、手術）：依住院天數或手術項目給付固定金額，可用於收入損失、看護或交通等非醫療支出。',
        '疾病型（重大疾病、癌症）：符合約定診斷時一次或分次給付，因應長期治療與生活費用。',
        '各型態保障範圍、除外責任與理賠條件依保單條款而定，規劃前應先了解自己已有的保障。'
      ]},
      {heading:'國外制度對照：美國 Medigap',format:'bullets',items:[
        '美國65歲以上可參加政府的聯邦醫療保險 Medicare，Medigap 是民營保險公司販售、用來支付 Medicare 共付額與自負額的補充保險。',
        'Medicare.gov 說明，多數州販售10種標準化方案（以字母 A–D、F、G、K–N 命名），同一字母方案的保障內容相同，不同公司之間只有價格不同。',
        '年滿65歲並加入 Medicare B 部分起有6個月開放投保期，期間內保險公司不能因既有病史拒保；這是一次性的期間，之後可能無法投保或保費較高。',
        'Medigap 是「政府定標準、民營來承保」的分工模式，與台灣商業保險各自設計條款不同，僅作制度對照。'
      ]}
    ],
    think_tank_view:'健保守住的是「看得起病」，健保之外的自付差額、病房差額、看護與收入中斷，才是家庭真正要面對的缺口。先弄清楚健保給付到哪裡、自己已有哪些保障，再依需要補足缺口，比追求「什麼都保」更務實。',
    hashtags:TAGS,
    references:REFS,
    content_check_note:'健保不給付項目引自全民健康保險法第51條、住院上限引自健保署並標明年份；商業保險僅說明型態概念，未推薦特定商品、未比較保費；Medigap 引自 Medicare.gov，僅作制度對照。',
    ai_rationale:{basis:['全民健康保險法第51條12款不給付項目','115年每次住院上限57,000元（健保署）','Medigap 10種標準化方案、6個月開放投保期（Medicare.gov）'],
      layout_reason:'先列健保之外的自付項目，再說明商業保險的補充型態，最後用 Medigap 作制度對照。',
      tone:'專業易懂', tone_reason:'制度說明需要中立、精確。',
      to_verify:['住院上限每年依國民所得調整','Medigap 方案數新舊說法不同']},
    decision_points:[DP_MEDIGAP]
  };

  const FRIENDLY = {
    content_type:'健康文章',
    title:'有健保還需要醫療險嗎？先看懂兩者怎麼分工',
    update_date:'2026/11/30',
    intro:'很多人以為有健保看病就不用花錢，其實住院除了要付一部分費用，選比較好的醫材要補差價，請看護、住單人房、診斷書這些也都是健保不給付的。全民健康保險法第51條就列了12款不給付的項目。商業醫療保險則是在健保之外，依保單約定幫忙分擔這些自付費用或生活開銷，兩個是互相搭配的關係。',
    sections:[
      {heading:'健保沒給付、要自己付的錢',format:'table',table:TABLE},
      {heading:'商業醫療保險大致分這幾種',format:'bullets',items:[
        '實支實付：拿收據申請，在額度內補貼自己付的醫療費。',
        '日額、手術：住院幾天或開什麼刀，就給固定金額，可以拿來付看護或補貼請假的收入。',
        '重大疾病、癌症：確診符合條件時給一筆錢，用在長期治療和生活費。',
        '每張保單保什麼、不保什麼都寫在條款裡，先看看自己已經有哪些保障。'
      ]},
      {heading:'美國怎麼做？Medigap 制度',format:'bullets',items:[
        '美國65歲以上有政府的 Medicare，Medigap 是民營保險公司賣的補充保險，幫忙付 Medicare 裡要自己出的部分。',
        '大多數州有10種標準方案，用英文字母命名，同一種方案保障一樣，不同公司只差在價格。',
        '剛滿65歲加入 Medicare B 部分後的6個月內投保，保險公司不能因為過去生病而拒保；錯過就可能保不了或比較貴。',
        '這是美國的做法，和台灣的商業保險制度不同，僅供參考。'
      ]}
    ],
    think_tank_view:'健保讓大家看得起病，但看護、病房差額、自費醫材和請假少賺的錢，還是要自己準備。先搞懂健保給到哪裡，再看看自己需要補哪一塊，比什麼都想保更實在。',
    hashtags:TAGS,
    references:REFS,
    content_check_note:'健保規定引自法規與健保署；商業保險僅說明型態概念，未推薦特定商品、未比較保費。',
    ai_rationale:{basis:['同專業易懂版的已查證資料'], layout_reason:'以「有健保還要醫療險嗎」的常見疑問切入。', tone:'生活親切', tone_reason:'一般家庭讀者。', to_verify:['Medigap 方案數新舊說法不同']},
    decision_points:[DP_MEDIGAP]
  };

  const BRIEF = {
    content_type:'健康文章',
    title:'健保與商業醫療保險：分工重點',
    update_date:'2026/11/30',
    intro:'健保提供基本保障，但有部分負擔、自付差額與12款不給付項目（健保法第51條）；商業醫療保險依保單約定補足其中一部分。',
    sections:[
      {heading:'健保之外',format:'table',table:TABLE},
      {heading:'商保補充型態',format:'bullets',items:[
        '費用型補自付醫療費；定額型給固定金額；疾病型確診時給付。',
        '保障範圍依條款而定。'
      ]},
      {heading:'Medigap 對照',format:'bullets',items:[
        '美國 Medicare 的補充保險，多數州10種標準化方案（Medicare.gov）。',
        '65歲加入 B 部分起6個月開放投保，不得因既往病史拒保。'
      ]}
    ],
    think_tank_view:'先看懂健保給付到哪裡，再依缺口規劃，不必追求什麼都保。',
    hashtags:TAGS,
    references:REFS,
    content_check_note:'健保規定引自法規與健保署；未推薦特定商品、未比較保費。',
    ai_rationale:{basis:['同專業易懂版的已查證資料'], layout_reason:'精簡為健保之外、商保型態、Medigap 對照三段。', tone:'簡潔有力', tone_reason:'快速閱讀。', to_verify:['Medigap 方案數新舊說法不同']},
    decision_points:[DP_MEDIGAP]
  };

  const CARD = {
    content_type:'健康圖卡', topic:'商業醫療保險與健保的分工', output_mode:'single', layout_type:'comparison',
    communication_priority:{primary_message:'健保是基本保障，商保補健保之外的缺口', primary_visual:'健保 vs 商業醫療保險', secondary_message:'健保法列 12 款不給付項目', action_priority:'先了解健保給付到哪裡'},
    headline_hook:'有健保還需要醫療險？', headline_main:'看懂健保與商保的分工', title_accent:'分工',
    comparison:{
      a:{title:'全民健保', subtitle:'基本醫療保障', points:['強制納保、依法給付','就醫仍有部分負擔','高價特材需付差額','健保法列 12 款不給付']},
      b:{title:'商業醫療保險', subtitle:'依保單約定補充', points:['自願投保、依條款給付','實支實付補自付費用','日額、手術給固定金額','重大疾病確診時給付']},
      key_diff:'健保依**法律**給付，商保依**保單條款**給付',
      same:'都需要診斷書、收據等醫療文件',
      how_to_choose:'先查健保給付範圍，再看自己的缺口'
    },
    action_cards:[
      {key:'查', text:'先查健保給付與不給付項目'},
      {key:'看', text:'檢視自己已有的保障條款'}
    ],
    carousel_suggestion:{reason:'若想把健保缺口、商保型態與國外制度分開說明，也可拆成 3 張系列圖卡', slides:[
      {layout_type:'knowledge', headline_hook:'健保之外', headline_main:'這些費用要自己付'},
      {layout_type:'comparison', headline_hook:'健保 vs 商保', headline_main:'看懂兩者分工'},
      {layout_type:'knowledge', headline_hook:'美國怎麼做', headline_main:'Medigap 補充保險'}]},
    hashtags:['健保','商業醫療保險','健保不給付','補充保險'],
    sources:['全國法規資料庫','衛生福利部中央健康保險署'],
    illustration_category:'general',
    illustration:{topic:'健保與醫療保險', audience:'成年人與家庭', scene:'一對夫妻在餐桌前看著醫療收據與保單資料，旁邊有計算機與筆記本',
      emotion:'理性、安心', style:'flat vector, single accent colour, friendly', colorPalette:'deep green #17603f on transparent',
      imagePrompt:'A couple at a dining table reviewing medical receipts and insurance documents with a calculator and notebook, rational and reassured mood, flat vector illustration, single deep-green accent colour, transparent background'},
    ai_rationale:{basis:['全民健康保險法第51條'],
      layout_reason:'核心是兩種制度的對照，選 comparison：左右並列健保與商保的給付依據與方式。',
      tone:'專業易懂', tone_reason:'需中立，不推薦商品。',
      to_verify:[]},
    content_check_note:'健保規定引自法規；商業保險僅說明型態概念，未推薦特定商品、未比較保費。'
  };

  const F = (flagged_text, issue_category, sub, explanation, severity, vn, target, ts, action, note, revision, match) =>
    ({passage_id:'P1', flagged_text, issue_category, issue_subcategory:sub, issue_explanation:explanation, severity,
      verification_needed:vn, verification_target:target, time_sensitive:ts, recommended_action:action, uncertainty_note:note,
      suggested_revision:revision || null, match:match || []});

  registerDemoTopic({
    name:'商業醫療保險與健保的分工',
    collect:{
      summary:'全民健保提供基本醫療保障，但民眾就醫仍有部分負擔、自付差額與法定不給付項目。商業醫療保險依保單約定補充健保之外的自付費用與生活開銷，與健保是分工關係。國外如美國 Medigap 由政府訂定標準化方案、民營公司承保，可作為「商保補位健保」討論的制度對照。',
      objective_data:[
        {item:'政策動向',desc:'健保法第51條列12款不給付項目：包含指定醫師與特別護士、病房費差額、管灌飲食以外的膳食、證明文件、成藥與指示藥、義齒與輪椅等非積極治療裝具。',tag:'官方統計',source:{name:'全國法規資料庫：全民健康保險法',url:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0060001'}},
        {item:'年度趨勢方向',desc:'115年每次住院部分負擔上限57000元：全年上限95,000元，適用急性病房30日內與慢性病房180日內，上限只涵蓋部分負擔，不含自費與差額。',tag:'官方統計',source:{name:'健保署：全年及每次住院部分負擔之核退金額上限',url:'https://www.nhi.gov.tw/ch/cp-5184-4d67b-2743-1.html'}},
        {item:'好發族群年齡層',desc:'急性病房住院部分負擔10%到30%：30日內收10%、31到60日20%、61日後30%，住院越久自付比例越高。',tag:'官方統計',source:{name:'健保署：住院部分負擔',url:'https://www.nhi.gov.tw/ch/cp-5161-28ca5-2737-1.html'}},
        {item:'市場觀察',desc:'美國 Medigap 多數州10種標準化方案：同一字母方案保障相同、公司間只有價格不同，65歲加入 Medicare B 部分起有6個月開放投保期，期間內不得因既有病史拒保。',tag:'市場觀察',source:{name:'Medicare.gov：Medigap basics',url:'https://www.medicare.gov/health-drug-plans/medigap/basics'}}
      ],
      product_view:['機會：以「部分負擔、自付差額、不給付」三層說明健保缺口，協助保戶理解費用型、定額型與疾病型保障的定位。','機會：Medigap 的標準化方案與開放投保期，可作為思考保單透明度與核保時點的參考。','風險：不可誇大健保不足、暗示特定商品可涵蓋所有自費支出，或比較保費。'],
      marketing_view:['機會：「有健保還需要醫療險嗎？」是常見搜尋問題，適合做為中立的衛教內容。','機會：每年1月住院上限調整時，可一併說明健保與商保的分工。','風險：國外制度僅作對照，避免暗示台灣將採行相同制度。'],
      alert_level:'low',
      alert_reason:'屬長期制度議題；住院上限每年調整，但健保與商保的分工架構穩定，無急迫時效。'
    },
    article_tones:{'專業易懂':PRO, '生活親切':FRIENDLY, '簡潔有力':BRIEF},
    card:CARD,
    review:{
      article:[
        F('商業醫療保險的角色，是在健保這一層之外，依保單約定補足部分自付支出或提供生活費用','LEGAL_COMPLIANCE','overgeneralization',
          '「補足」容易被理解為能完全填補自付支出；實際給付受保額、除外責任與等待期限制，宜改為較中性的「分擔」。','low','no',
          null,'no','clarify','語氣調整，非事實錯誤。',
          '商業醫療保險的角色，是在健保這一層之外，依保單約定分擔部分自付支出或提供生活費用'),
        F('可用於收入損失、看護或交通等非醫療支出','LEGAL_COMPLIANCE','implied_guarantee',
          '定額給付的用途由保戶自行決定，但不代表足以涵蓋收入損失或看護費用，寫法可能被理解為保障足以支應這些支出。','low','no',
          null,'no','clarify','屬法遵語氣提醒。',
          '保戶可自行運用於收入損失、看護或交通等非醫療支出',
          ['可以拿來付看護或補貼請假的收入']),
        F('急性病房住院收10%–30%，115年每次住院上限57,000元','DATA_FACTUAL_ACCURACY','scope_condition_missing',
          '住院上限只適用急性病房30日內、慢性病房180日內的部分負擔，表格未說明適用範圍，讀者可能以為所有住院費用都有上限。','medium','no',
          null,'yes','clarify','上限金額每年1月調整。',
          '急性病房住院收10%–30%，115年每次住院部分負擔上限57,000元（限急性病房30日內、慢性病房180日內）'),
        F('Medigap 是「政府定標準、民營來承保」的分工模式','CONTEXT_CONSISTENCY','missing_context',
          '美國另有民營的 Medicare Advantage 方案可取代 Original Medicare，而 Medigap 只能搭配 Original Medicare 購買；原文未說明這個前提，制度對照不完整。','low','no',
          null,'no','add_context','Medicare.gov 寫明只有 Original Medicare 才能購買 Medigap。',
          'Medigap 只能搭配 Original Medicare 購買，是「政府定標準、民營來承保」的分工模式')
      ],
      card:[
        F('實支實付補自付費用','LEGAL_COMPLIANCE','implied_guarantee',
          '實支實付有額度上限與除外項目，卡面寫法可能讓人以為所有自付費用都能補償。','low','no',
          null,'no','clarify','卡面字數有限，可加「額度內」。',
          '實支實付在額度內補償'),
        F('健保法列 12 款不給付','SOURCE_EVIDENCE','scope_condition_missing',
          '12 款中包含由政府負擔的預防接種等項目，並非全部由民眾自付；卡面直接並列可能誇大自付範圍。','low','no',
          null,'no','clarify','部分不給付項目由各級政府負擔。',
          '病房差額、看護等不給付')
      ]
    },
    title_alts:[
      '健保給付到哪裡？商業醫療保險與健保的分工',
      '有健保還需要醫療險嗎？先看懂兩者怎麼分工',
      '健保法12款不給付：健保與商保各管哪一塊'
    ],
    card_title_alts:[
      ['有健保還需要醫療險？','看懂健保與商保的分工'],
      ['健保 vs 商保','給付依據大不同'],
      ['健保之外','這些費用要自己付']
    ],
    data_addon:[
      '115年全年住院部分負擔上限95,000元（健保署）。',
      '成藥與指示藥品不屬健保給付範圍（健保法第51條第4款）。',
      '麻州、明尼蘇達州、威斯康辛州的 Medigap 採不同的標準化方式（Medicare.gov）。'
    ],
    cta:'規劃保障前，先列出家人過去住院時健保之外自付了哪些費用，再對照自己保單的條款。'
  });
})();
