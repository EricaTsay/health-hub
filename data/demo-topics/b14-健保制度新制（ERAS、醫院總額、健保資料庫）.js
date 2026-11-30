/* v6 示範主題：健保制度新制（ERAS、醫院總額、健保資料庫）（B14 第五輪新主題）
   查證日期：2026-11-30。數據來源：健保署「114年全民健康保險術後加速康復推廣計畫」公告（114-06-06）、健保署北區業務組115年醫院前瞻式預算分區共管方式、中央社114-02-04報導、憲法法庭111年憲判字第13號、全國法規資料庫「全民健康保險資料管理條例」（114-12-19公布）。
   參考方向：判定清單第269、275、561、609、549列。只取架構，數據重新查證。 */
(function(){
  const REFS = [
    {title:'114年全民健康保險術後加速康復推廣計畫（114年6月6日公告）',source:'衛生福利部中央健康保險署',url:'https://www.nhi.gov.tw/ch/dl-85843-730be6f09a6d4ac69356bfc8edde3c22-1.pdf'},
    {title:'115年醫院前瞻式預算分區共管方式（北區業務組）',source:'衛生福利部中央健康保險署',url:'https://www.nhi.gov.tw/ch/dl-95917-c7abb4128cdf475cb3bf88abf84603f0-1.pdf'},
    {title:'醫院個別總額將上路 健保署3配套避免醫療人球',source:'中央社（2025-02-04）',url:'https://www.cna.com.tw/news/ahel/202502040243.aspx'},
    {title:'111年憲判字第13號判決【健保資料庫案】',source:'憲法法庭（臺北市法規查詢系統轉載全文）',url:'https://www.laws.taipei.gov.tw/law/Judge/ConstitutionalJudgeExport/CJ00000872?type=6'},
    {title:'全民健康保險資料管理條例',source:'全國法規資料庫',url:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0060042'}
  ];
  const TABLE = {headers:['新制','重點（日期）'], rows:[
    ['術後加速康復（ERAS）','70歲以上、麻醉風險高的髖、膝關節置換病人，每案照護費18,000點（114年7月1日起；115年8月4日公告修正）'],
    ['個別醫院總額','每家醫院有自己的預算額度，超額部分分階段打折給付，急重症排除（114年起；臺北區第2季起）'],
    ['健保資料庫釋憲','憲法法庭判定資料庫二次利用欠缺退出與獨立監督機制，限期3年修法（111年8月12日判決）'],
    ['健保資料管理條例','民眾可請求停止健保資料的特定目的外利用（114年12月19日公布，115年8月10日施行）']
  ]};
  const TAGS = ['健保新制','ERAS','醫院總額','健保資料庫','健保制度'];

  const DP_ERAS = {id:'dp-eras-date', type:'data_scope', title:'ERAS 上路日期有兩種說法',
    desc:'媒體在2025年3、4月報導 ERAS「5月上路」，健保署114年6月6日正式公告的計畫，實施期間為114年7月1日起。AI 採用健保署公告日期。',
    current:'114年7月1日起實施（健保署114年6月6日公告）',
    options:[{label:'沿用目前資料', action:'keep'}, {label:'查看資料差異', action:'compare'}],
    compare:[
      {label:'114年7月1日', value:'健保署公告', note:'術後加速康復推廣計畫（目前採用）'},
      {label:'114年5月', value:'媒體報導', note:'計畫公告前的預定時程'}
    ]};

  const PRO = {
    content_type:'健康文章',
    title:'健保新制一次看：ERAS、個別醫院總額與健保資料庫',
    update_date:'2026/11/30',
    intro:'近兩年健保有三項影響民眾就醫的制度變革：一是114年7月起推動的術後加速康復（ERAS）推廣計畫，讓高齡關節置換病人術後恢復更快；二是114年起實施的個別醫院總額，改變醫院的預算分配方式；三是憲法法庭111年判決健保資料庫二次利用部分違憲後，立法院制定「全民健康保險資料管理條例」，賦予民眾請求停止資料利用的權利。',
    sections:[
      {heading:'三項新制與生效日期',format:'table',table:TABLE},
      {heading:'ERAS：術後加速康復',format:'bullets',items:[
        'ERAS（Enhanced Recovery After Surgery）由外科、麻醉科、個管師、營養師、物理治療師組成團隊，從住院前評估、術前縮短禁食、術中控制麻醉與輸液，到術後及早進食與下床，縮短恢復期、減少併發症。',
        '健保署114年計畫對象為70歲以上、美國麻醉醫學會（ASA）分級屬高風險的髖、膝關節置換病人，每案照護費18,000點，預估約2,600人次受惠。',
        '計畫以 DRG 住院天數進步率等指標評核醫院成效；115年8月4日已公告修正，參與前請以醫院說明為準。'
      ]},
      {heading:'個別醫院總額：醫院預算怎麼分',format:'bullets',items:[
        '過去各區醫院共用分區總額，申報點數越多、每點值越容易被稀釋；新制先給每家醫院一定額度，讓點值較穩定。',
        '超過額度的部分分階段打折給付，急重症等剛性需求排除在超額計算之外，以避免醫院拒收重症病人。',
        '對民眾而言，熱門門診可能更需要轉診或預約；分級醫療下，輕症先到診所就醫，可減少等候。'
      ]},
      {heading:'健保資料庫：你的資料可以喊停',format:'bullets',items:[
        '111年憲判字第13號指出，健保資料提供給第三人做研究等目的外利用，欠缺當事人請求停止利用的規定與獨立監督機制，要求3年內修法。',
        '「全民健康保險資料管理條例」於114年12月19日公布、115年8月10日施行：民眾可填申請書，請求健保署停止其健保資料全部或一部的特定目的外利用，健保署應於30日內完成註記並通知。',
        '條例施行起30日內為過渡期，未提出請求者視為同意，但期間屆滿後仍可隨時申請停止；申請者限政府機關、醫療與學術研究機構等，且不得為商業使用。'
      ]}
    ],
    think_tank_view:'三項新制分別從「醫療品質、醫院財務、個資權利」改變健保。ERAS 縮短住院、個別總額穩定醫院預算，民眾可能感受到的是住院天數變短、熱門門診更需轉診；健保資料管理條例則讓每個人對自己的就醫資料多了一份選擇權。',
    hashtags:TAGS,
    references:REFS,
    content_check_note:'各項新制引自健保署公告、憲法法庭判決與全國法規資料庫並標明日期；資料管理條例自115年8月10日施行（行政院令），已標明。未使用療效保證用語。',
    ai_rationale:{basis:['ERAS：健保署114年6月6日公告、114年7月1日起實施、每案18,000點、預估2,600人次','個別醫院總額：114年起實施（中央社、健保署北區115年共管方式）','111年8月12日憲判字第13號；資料管理條例114年12月19日公布、115年8月10日施行'],
      layout_reason:'先用表格列出三項新制與日期，再逐項說明對民眾的影響。',
      tone:'專業易懂', tone_reason:'制度與日期需要精確。',
      to_verify:['ERAS 115年8月4日修正版的細部內容（健保署公告 PDF）']},
    decision_points:[DP_ERAS]
  };

  const FRIENDLY = {
    content_type:'健康文章',
    title:'健保這兩年改了什麼？三個新制白話說',
    update_date:'2026/11/30',
    intro:'健保最近有三個新改變，和你我看病都有關係：長輩換膝蓋、換髖關節，可以走「術後加速康復」讓恢復更快；醫院改成每家各有一份健保預算；還有，健保資料拿去做研究，現在你可以說「不要」。',
    sections:[
      {heading:'三個新制一張表',format:'table',table:TABLE},
      {heading:'ERAS：開完刀早點回家',format:'bullets',items:[
        '醫師、麻醉科、營養師、物理治療師一起照顧，手術前不用餓太久，開完刀早點吃東西、早點下床。',
        '健保從114年7月起，給70歲以上、麻醉風險比較高、要換髖關節或膝關節的長輩使用，每案照護費18,000點。',
        '想知道家人能不能參加，可以直接問開刀的醫院。'
      ]},
      {heading:'個別醫院總額：每家醫院一份預算',format:'bullets',items:[
        '以前同一區的醫院共用一筆錢，大家搶著看診；現在每家醫院先分到自己的額度。',
        '超過額度的部分會打折，但急重症不算在內，避免醫院不收重病的人。',
        '大醫院熱門門診可能更難掛，小病先看診所，需要時再轉診。'
      ]},
      {heading:'健保資料：你可以選擇退出',format:'bullets',items:[
        '憲法法庭在111年8月判決，健保資料拿去做研究，卻沒有讓民眾說不要的機制，要政府3年內修法。',
        '新的「全民健康保險資料管理條例」在114年12月公布、115年8月10日上路，民眾可以申請停止自己的健保資料被拿去做研究等其他用途。',
        '新法開始實施的前30天沒申請，就當作同意，但之後隨時都還可以申請停止。'
      ]}
    ],
    think_tank_view:'健保在變，看病的方式也跟著變。陪長輩開刀前問問有沒有 ERAS，小病先看診所，並記得自己的健保資料也有選擇權。',
    hashtags:TAGS,
    references:REFS,
    content_check_note:'新制內容引自健保署、憲法法庭與全國法規資料庫並標明日期。',
    ai_rationale:{basis:['同專業易懂版的已查證資料'], layout_reason:'以和看病相關的三件事帶出新制。', tone:'生活親切', tone_reason:'一般讀者。', to_verify:[]},
    decision_points:[DP_ERAS]
  };

  const BRIEF = {
    content_type:'健康文章',
    title:'健保新制：ERAS、醫院總額、健保資料庫',
    update_date:'2026/11/30',
    intro:'ERAS 推廣計畫114年7月起實施；個別醫院總額114年起上路；健保資料管理條例115年8月10日施行。',
    sections:[
      {heading:'三項新制',format:'table',table:TABLE},
      {heading:'對民眾的影響',format:'bullets',items:[
        '高齡關節置換病人可接受整合照護，加速術後恢復。',
        '熱門門診更需轉診，輕症先到診所。',
        '可申請停止健保資料的特定目的外利用。'
      ]}
    ],
    think_tank_view:'開刀前問 ERAS、小病看診所、了解自己的資料選擇權。',
    hashtags:TAGS,
    references:REFS,
    content_check_note:'新制內容引自健保署、憲法法庭與全國法規資料庫並標明日期。',
    ai_rationale:{basis:['同專業易懂版的已查證資料'], layout_reason:'精簡為新制與影響兩段。', tone:'簡潔有力', tone_reason:'快速閱讀。', to_verify:[]},
    decision_points:[DP_ERAS]
  };

  const CARD = {
    content_type:'健康圖卡', topic:'健保制度新制（ERAS、醫院總額、健保資料庫）', output_mode:'single', layout_type:'knowledge',
    communication_priority:{primary_message:'健保三項新制影響就醫', primary_visual:'3 項新制', secondary_message:'ERAS 每案 18,000 點', action_priority:'開刀前問 ERAS、小病先看診所'},
    headline_hook:'健保這兩年改了什麼？', headline_main:'三項新制一次看', title_accent:'一次看',
    hero_message:'3 項新制', hero_support:'術後康復、醫院預算、個資權利',
    knowledge_title:'新制重點', knowledge_note:'可申請**停止**健保資料的目的外利用',
    knowledge_cards:[
      {label:'ERAS', icon:'heart', lines:['70 歲以上關節置換','114 年 7 月起']},
      {label:'個別醫院總額', icon:'home', lines:['每家醫院一份預算','114 年起實施']},
      {label:'健保資料條例', icon:'shield', lines:['可請求停止利用','114 年 12 月公布']}
    ],
    primary_stat:{value:'18,000 點', label:'ERAS 每案照護費', note:'健保署 114 年 6 月 6 日公告'},
    action_title:'就醫這樣做',
    action_cards:[
      {key:'問', text:'關節置換前，問醫院有無 ERAS'},
      {key:'轉', text:'小病先看診所，需要時轉診'},
      {key:'查', text:'留意健保署資料利用公告'},
      {key:'選', text:'不想被利用，可申請停止'}
    ],
    carousel_suggestion:{reason:'若想把三項新制分開說明，也可拆成 3 張系列圖卡', slides:[
      {layout_type:'knowledge', headline_hook:'ERAS', headline_main:'開完刀早點回家'},
      {layout_type:'knowledge', headline_hook:'個別醫院總額', headline_main:'每家醫院一份預算'},
      {layout_type:'action', headline_hook:'健保資料', headline_main:'你可以選擇停止'}]},
    hashtags:['健保新制','ERAS','醫院總額','健保資料庫'],
    sources:['衛生福利部中央健康保險署','憲法法庭','全國法規資料庫'],
    illustration_category:'general',
    illustration:{topic:'健保新制', audience:'成年人與長者家屬', scene:'一位長者在病房走廊扶著助行器練習走路，護理師在旁陪同，牆上有健保公告欄',
      emotion:'安心、積極', style:'flat vector, single accent colour, friendly', colorPalette:'deep green #17603f on transparent',
      imagePrompt:'An older adult practising walking with a walker in a hospital corridor accompanied by a nurse, a notice board on the wall, reassuring and positive mood, flat vector illustration, single deep-green accent colour, transparent background'},
    ai_rationale:{basis:['ERAS 每案18,000點（健保署114年6月6日公告）'],
      layout_reason:'三項新制並列，選 knowledge：三張新制卡加生效日期，最後給就醫行動。',
      tone:'專業易懂', tone_reason:'日期需精確。',
      to_verify:[]},
    decision_points:[Object.assign({}, DP_ERAS, {current:'114 年 7 月 1 日起（健保署公告）'})],
    content_check_note:'新制內容引自健保署、憲法法庭與全國法規資料庫並標明日期。'
  };

  const F = (flagged_text, issue_category, sub, explanation, severity, vn, target, ts, action, note, revision, match) =>
    ({passage_id:'P1', flagged_text, issue_category, issue_subcategory:sub, issue_explanation:explanation, severity,
      verification_needed:vn, verification_target:target, time_sensitive:ts, recommended_action:action, uncertainty_note:note,
      suggested_revision:revision || null, match:match || []});

  registerDemoTopic({
    name:'健保制度新制（ERAS、醫院總額、健保資料庫）',
    collect:{
      summary:'健保近年三項制度變革：114年7月起的術後加速康復（ERAS）推廣計畫、114年起實施的個別醫院總額，以及回應111年憲判字第13號、114年12月公布、115年8月10日施行的全民健康保險資料管理條例。三者分別影響住院天數、門診可近性與民眾對健保資料的選擇權。',
      objective_data:[
        {item:'政策動向',desc:'約2600人次預估受惠於 ERAS：健保署114年6月6日公告術後加速康復推廣計畫，114年7月1日起對70歲以上高麻醉風險的髖、膝關節置換病人提供整合照護，每案照護費18,000點。',tag:'官方統計',source:{name:'健保署：114年全民健康保險術後加速康復推廣計畫',url:'https://www.nhi.gov.tw/ch/dl-85843-730be6f09a6d4ac69356bfc8edde3c22-1.pdf'}},
        {item:'政策動向',desc:'個別醫院總額114年起六區實施：臺北區自第2季、其他分區自第1季起，每家醫院先給一定額度，超額部分分階段打折給付，急重症等剛性需求排除。',tag:'市場觀察',source:{name:'中央社：醫院個別總額將上路 健保署3配套避免醫療人球',url:'https://www.cna.com.tw/news/ahel/202502040243.aspx'}},
        {item:'年度趨勢方向',desc:'111年憲判字第13號限期3年修法：憲法法庭111年8月12日判決健保資料庫目的外利用欠缺當事人請求停止利用規定與獨立監督機制，部分違憲。',tag:'官方統計',source:{name:'憲法法庭：111年憲判字第13號判決',url:'https://www.laws.taipei.gov.tw/law/Judge/ConstitutionalJudgeExport/CJ00000872?type=6'}},
        {item:'政策動向',desc:'全民健康保險資料管理條例114年12月19日公布：民眾可請求停止健保資料的特定目的外利用，健保署應於30日內註記，施行起30日內未請求者視為同意，之後仍可申請，自115年8月10日施行（行政院令）。',tag:'官方統計',source:{name:'全國法規資料庫：全民健康保險資料管理條例',url:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0060042'}}
      ],
      product_view:['機會：ERAS 縮短住院天數，可用於說明住院型保障與術後康復的關係。','機會：個別醫院總額下門診與病床可近性的變化，是保戶常問的就醫議題。','風險：不可將制度變化直接連結到特定商品理賠增減；新制細節仍在調整，需標明日期。'],
      marketing_view:['機會：「健保這兩年改了什麼」適合做年度制度回顧。','機會：健保資料選擇權是民眾關心的個資議題，適合中立說明。','風險：資料管理條例115年8月10日才施行，退出申請流程與期限以健保署公告為準。'],
      alert_level:'medium',
      alert_reason:'ERAS 計畫已於115年8月修正、資料管理條例115年8月10日剛施行，內容可能在數月內變動，需定期複查。'
    },
    article_tones:{'專業易懂':PRO, '生活親切':FRIENDLY, '簡潔有力':BRIEF},
    card:CARD,
    review:{
      article:[
        F('讓高齡關節置換病人術後恢復更快','MEDICAL_INTERPRETATION','overgeneralization',
          'ERAS 的效果依個人狀況與醫院執行而不同，導言寫成必然「恢復更快」，宜改為「協助」或「有助於」。','low','no',
          null,'no','clarify','屬療效語氣。',
          '協助高齡關節置換病人加速術後恢復',
          ['讓恢復更快']),
        F('美國麻醉醫學會（ASA）分級屬高風險','DATA_FACTUAL_ACCURACY','scope_condition_missing',
          '未寫出計畫採用的 ASA 分級門檻，讀者無法判斷家人是否符合資格。','low','yes',
          '健保署術後加速康復推廣計畫適用對象','no','verify','媒體報導為 ASA 3 到 4 級，需對照公告原文。',
          '美國麻醉醫學會（ASA）分級屬高風險（依計畫公告之分級門檻）'),
        F('熱門門診可能更需要轉診或預約','SOURCE_EVIDENCE','citation_missing',
          '這是對新制影響的推論，健保署未公布門診量或掛號難度的統計，宜標明為可能影響而非已發生的結果。','low','no',
          null,'no','clarify','屬推論，非統計。',
          '熱門門診可能更需要轉診或預約（屬制度可能影響，尚無官方統計）',
          ['大醫院熱門門診可能更難掛']),
        F('健保署應於30日內完成註記並通知','LEGAL_COMPLIANCE','scope_condition_missing',
          '註記後只對之後的提供生效，不溯及已提供的資料；且有法定提供義務或為免除急迫危險時仍可提供，原文未說明例外。','medium','no',
          null,'no','add_context','依條例第18、19條。',
          '健保署應於30日內完成註記並通知；註記不溯及既往，法定提供義務與急迫危險情形除外')
      ],
      card:[
        F('不想被利用，可申請停止','LEGAL_COMPLIANCE','scope_condition_missing',
          '卡面未說明條例自115年8月10日施行，且停止利用有法定例外。','medium','no',
          null,'yes','clarify','依行政院令自115年8月10日施行。',
          '115年8月10日起，可申請停止目的外利用'),
        F('70 歲以上關節置換','DATA_FACTUAL_ACCURACY','scope_condition_missing',
          'ERAS 計畫另要求麻醉風險分級屬高風險，卡面只寫年齡與術式，可能讓所有70歲以上關節置換者以為都適用。','low','no',
          null,'no','clarify','屬適用條件說明。',
          '70 歲以上高風險關節置換')
      ]
    },
    title_alts:[
      '健保新制一次看：ERAS、個別醫院總額與健保資料庫',
      '健保這兩年改了什麼？三個新制白話說',
      '114年起三項健保新制：術後康復、醫院預算、資料選擇權'
    ],
    card_title_alts:[
      ['健保這兩年改了什麼？','三項新制一次看'],
      ['ERAS 新制','開完刀早點回家'],
      ['健保資料','你可以申請停止利用']
    ],
    data_addon:[
      'ERAS 計畫主責醫院指導費每家15萬點（健保署114年公告）。',
      '健保資料管理條例施行細則於115年8月7日發布（全國法規資料庫）。',
      '115年北區醫院前瞻式預算分區共管方式實施期間為115年1月1日至12月31日。'
    ],
    cta:'家中長輩要做關節置換時，先問醫院是否參加 ERAS 計畫，並了解術前術後的配合事項。'
  });
})();
