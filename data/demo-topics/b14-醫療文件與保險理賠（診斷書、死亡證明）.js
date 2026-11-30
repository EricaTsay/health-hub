/* v6 示範主題：醫療文件與保險理賠（診斷書、死亡證明）（B14 第五輪新主題）
   查證日期：2026-11-30。數據來源：醫療法第70、76條（全國法規資料庫，115-09-23修正版）、全民健康保險法第51條、臺中市衛生局行政相驗服務說明、內政部戶政司死亡登記說明、衛福部死因統計。
   參考方向：判定清單第500列（最後的診斷文件－死亡證明書）。只取架構，條文重新查證；不寫特定公司的理賠流程或承諾。 */
(function(){
  const REFS = [
    {title:'醫療法（第70條、第76條）',source:'全國法規資料庫',url:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020021'},
    {title:'全民健康保險法（第51條）',source:'全國法規資料庫',url:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0060001'},
    {title:'衛生所行政相驗服務',source:'臺中市政府衛生局',url:'https://www.rdec.taichung.gov.tw/media/660720/479th_0323_%E8%A1%9B%E7%94%9F%E5%B1%80-%E8%A1%9B%E7%94%9F%E6%89%80%E8%A1%8C%E6%94%BF%E7%9B%B8%E9%A9%97%E6%9C%8D%E5%8B%99.pdf'},
    {title:'死亡登記',source:'內政部戶政司',url:'https://www.ris.gov.tw/documents/html/2/3/1/386.html'},
    {title:'死因統計',source:'衛生福利部統計處',url:'https://dep.mohw.gov.tw/DOS/lp-5069-113.html'}
  ];
  const TABLE = {headers:['情境','死亡證明書怎麼取得'], rows:[
    ['在醫院、診所因病過世','由診治的醫院或診所開立死亡證明書（醫療法第76條）'],
    ['在家或機構因病過世','向遺體所在地衛生所申請行政相驗，由醫師確認後開立'],
    ['意外、自殺、他殺或死因可疑','醫院或家屬須報請檢察機關司法相驗，由檢察官開立相驗屍體證明書'],
    ['取得之後','死亡事實發生後30日內向戶政事務所辦理死亡登記']
  ]};
  const TAGS = ['診斷書','死亡證明書','保險理賠','醫療文件','醫療法'];

  const DP_FEE = {id:'dp-fee', type:'data_scope', title:'行政相驗費用各縣市不同',
    desc:'行政相驗與證明書費用由各縣市自訂，文中「每案1000元、含10份以下證明書」是臺中市的收費；其他縣市請以當地衛生局公告為準。',
    current:'以臺中市為例：每案1000元（含10份以下死亡證明書），低收入戶免費',
    options:[{label:'沿用目前資料', action:'keep'}, {label:'查看資料差異', action:'compare'}],
    compare:[
      {label:'1000元／案', value:'臺中市', note:'臺中市衛生局行政相驗服務（目前採用）'},
      {label:'依各縣市公告', value:'其他縣市', note:'需向當地衛生所確認'}
    ]};

  const PRO = {
    content_type:'健康文章',
    title:'理賠要準備什麼？看懂診斷書與死亡證明書',
    update_date:'2026/11/30',
    intro:'診斷書與死亡證明書是申請保險理賠、請假、辦理繼承與戶政登記時最常用的醫療文件。醫療法第76條規定，醫院、診所沒有法令理由不得拒絕開給診斷書、死亡證明書；若診斷書是用來申請保險理賠，應以中文記載，病名和保險契約用語不一致時，以加註方式說明。了解文件怎麼申請、欄位怎麼看，能減少往返補件。',
    sections:[
      {heading:'死亡證明書怎麼取得',format:'table',table:TABLE},
      {heading:'死亡證明書的欄位怎麼看',format:'bullets',items:[
        '基本資料：姓名、死亡時間、死亡地點（醫院、診所、住家、長照機構等）。',
        '死亡方式：自然死、意外死、自殺、他殺或不詳，會影響後續是否需要司法相驗，以及保單中「疾病身故」與「意外身故」的認定。',
        '死亡原因分甲、乙、丙、丁欄：甲欄是直接引起死亡的疾病或傷害，乙到丁欄依序往前追溯先行原因；衛福部死因統計依國際規則選出「起始病因」歸類。'
      ]},
      {heading:'診斷書：申請與內容',format:'bullets',items:[
        '向就診的醫院、診所申請，通常需本人身分證件；家屬代辦依院所規定準備委託書與雙方證件。',
        '內容包含病名、就診或住院起訖日期、手術名稱與日期、醫囑；理賠用途可主動告知院所，請醫師以中文記載。',
        '診斷書等證明文件不屬於健保給付範圍（全民健康保險法第51條），費用依各院所收費標準自付。',
        '病歷依醫療法至少保存7年，日後補申請理賠時，可再向院所申請病歷摘要或檢查報告。'
      ]},
      {heading:'申請理賠常見的醫療文件',format:'bullets',items:[
        '住院或手術：診斷書、醫療費用收據（必要時含費用明細）。',
        '重大疾病或癌症：診斷書，部分保單另需病理報告或檢查報告。',
        '身故：死亡證明書或相驗屍體證明書、除戶後的戶籍資料、受益人身分證明。',
        '實際需要的文件依各保單條款而定，送件前先向保險公司確認，避免重複申請。'
      ]}
    ],
    think_tank_view:'理賠卡關最常見的原因不是不符合條件，而是文件不齊或病名寫法不一致。就醫時多問一句「這份診斷書是理賠要用的」，請醫師以中文記載並寫清楚日期與手術名稱，能省下許多補件時間；家人過世時，先確認是在醫院內或院外、是否為病死，就知道該找醫院、衛生所還是檢察機關。',
    hashtags:TAGS,
    references:REFS,
    content_check_note:'條文引自全國法規資料庫現行版本，行政相驗費用標明為臺中市規定；未涉及特定公司的理賠流程或理賠承諾。',
    ai_rationale:{basis:['醫療法第76條（不得拒絕開給、理賠用中文記載、非病死報請相驗）','全民健康保險法第51條第10款（證明文件不給付）','醫療法第70條（病歷保存7年）'],
      layout_reason:'先用表格分三種死亡情境說明證明書怎麼取得，再拆解欄位，最後整理理賠常見文件。',
      tone:'專業易懂', tone_reason:'法規與流程需要精確。',
      to_verify:['行政相驗費用各縣市不同','戶政死亡登記應備文件依戶政事務所規定']},
    decision_points:[DP_FEE]
  };

  const FRIENDLY = {
    content_type:'健康文章',
    title:'家人住院、過世時，要跟醫院拿哪些文件？',
    update_date:'2026/11/30',
    intro:'家人住院、開刀，或是走到人生最後一段時，除了照顧與悲傷，還有一堆文件要辦。診斷書和死亡證明書是最常用到的兩份：辦理賠、請假、繼承和除戶都需要。法律規定醫院、診所不能無故拒絕開給；如果是要拿去申請理賠，醫院要用中文寫，病名和保單用語不一樣時，可以另外加註說明。',
    sections:[
      {heading:'死亡證明書去哪裡拿？',format:'table',table:TABLE},
      {heading:'死亡證明書上寫了什麼',format:'bullets',items:[
        '姓名、過世的時間和地點。',
        '死亡方式：自然死、意外死、自殺、他殺或不詳。這一欄會影響要不要請檢察官相驗，也和保單是「疾病」還是「意外」身故有關。',
        '死亡原因有甲、乙、丙、丁四欄：甲是最後直接造成死亡的原因，往下是更早的病因。'
      ]},
      {heading:'診斷書怎麼申請',format:'bullets',items:[
        '到看診的醫院或診所申請，帶身分證；家人代辦要看醫院規定準備委託書。',
        '跟櫃檯或醫師說「這是要申請理賠用的」，請醫師用中文寫清楚病名、住院日期和手術名稱。',
        '診斷書是自費的，健保不給付，價錢每家醫院不同。',
        '病歷至少保存7年，以後要補件，還可以回醫院申請病歷摘要。'
      ]},
      {heading:'申請理賠常要準備',format:'bullets',items:[
        '住院、開刀：診斷書、醫療收據。',
        '重大疾病、癌症：診斷書，有些保單還要病理報告。',
        '身故：死亡證明書、除戶後的戶籍資料、受益人身分證明。',
        '每張保單要的文件不同，送件前先打電話問清楚。'
      ]}
    ],
    think_tank_view:'文件準備齊全，理賠就能少跑好幾趟。下次陪家人看病，記得多說一句「診斷書是理賠要用的」；若家人在家中安詳離世，先聯絡當地衛生所，就能一步步把後續手續辦好。',
    hashtags:TAGS,
    references:REFS,
    content_check_note:'條文引自全國法規資料庫，未涉及特定公司的理賠流程或理賠承諾。',
    ai_rationale:{basis:['同專業易懂版的已查證條文'], layout_reason:'以陪家人就醫、處理後事的情境，依「去哪拿、寫什麼、怎麼申請、要準備什麼」排列。', tone:'生活親切', tone_reason:'讀者多在家人生病或過世時查詢，語氣要溫和。', to_verify:['行政相驗費用各縣市不同']},
    decision_points:[DP_FEE]
  };

  const BRIEF = {
    content_type:'健康文章',
    title:'診斷書與死亡證明書：理賠文件重點',
    update_date:'2026/11/30',
    intro:'醫院、診所不得無故拒開診斷書與死亡證明書；理賠用診斷書應以中文記載（醫療法第76條）。',
    sections:[
      {heading:'死亡證明書',format:'table',table:TABLE},
      {heading:'欄位重點',format:'bullets',items:[
        '死亡方式：自然、意外、自殺、他殺、不詳。',
        '死因甲欄為直接死因，乙至丁欄為先行原因。'
      ]},
      {heading:'診斷書',format:'bullets',items:[
        '向就診院所申請，告知理賠用途，請以中文記載。',
        '證明文件健保不給付，費用自付；病歷至少保存7年。'
      ]},
      {heading:'理賠常見文件',format:'bullets',items:[
        '住院手術：診斷書、收據；身故：死亡證明書、除戶資料。',
        '實際文件依保單條款而定，送件前先確認。'
      ]}
    ],
    think_tank_view:'理賠卡關多半是文件不齊；就醫時先告知診斷書用途，可少跑補件。',
    hashtags:TAGS,
    references:REFS,
    content_check_note:'條文引自全國法規資料庫，未涉及特定公司的理賠流程或理賠承諾。',
    ai_rationale:{basis:['同專業易懂版的已查證條文'], layout_reason:'精簡為死亡證明書、欄位、診斷書、理賠文件四段。', tone:'簡潔有力', tone_reason:'社群短文與快速閱讀。', to_verify:['行政相驗費用各縣市不同']},
    decision_points:[DP_FEE]
  };

  const CARD = {
    content_type:'健康圖卡', topic:'醫療文件與保險理賠（診斷書、死亡證明）', output_mode:'single', layout_type:'knowledge',
    communication_priority:{primary_message:'依死亡情境找對單位開立死亡證明', primary_visual:'3 種情境', secondary_message:'理賠用診斷書應以中文記載', action_priority:'就醫時告知診斷書用途'},
    headline_hook:'理賠要準備什麼？', headline_main:'看懂診斷書與死亡證明', title_accent:'死亡證明',
    hero_message:'醫院不得無故拒開', hero_support:'診斷書、死亡證明書（醫療法第 76 條）',
    knowledge_title:'死亡證明書去哪裡開', knowledge_note:'死亡事實發生後 **30 日內**辦理死亡登記',
    knowledge_cards:[
      {label:'醫院內病逝', icon:'heart', lines:['由診治的醫院','或診所開立']},
      {label:'在家病逝', icon:'home', lines:['向當地衛生所','申請行政相驗']},
      {label:'意外或死因可疑', icon:'shield', lines:['報請檢察機關','司法相驗']}
    ],
    primary_stat:{value:'30 日內', label:'向戶政事務所辦理死亡登記', note:'內政部戶政司'},
    action_title:'申請文件這樣做',
    action_cards:[
      {key:'告', text:'告知院所診斷書是理賠用途'},
      {key:'中', text:'請醫師以中文記載病名與日期'},
      {key:'留', text:'收據、報告正本妥善保存'},
      {key:'問', text:'送件前先確認保單所需文件'}
    ],
    carousel_suggestion:{reason:'若想把診斷書、死亡證明書與理賠文件分開說明，也可拆成 3 張系列圖卡', slides:[
      {layout_type:'knowledge', headline_hook:'死亡證明書', headline_main:'依情境找對單位'},
      {layout_type:'knowledge', headline_hook:'欄位怎麼看', headline_main:'死亡方式與甲乙丙丁死因'},
      {layout_type:'action', headline_hook:'理賠前準備', headline_main:'診斷書這樣申請'}]},
    hashtags:['診斷書','死亡證明書','保險理賠','醫療文件'],
    sources:['全國法規資料庫','內政部戶政司'],
    illustration_category:'general',
    illustration:{topic:'醫療文件申請', audience:'病人家屬', scene:'一位家屬在醫院服務櫃檯遞出申請單，櫃檯人員遞回一份文件，桌上有資料夾與收據',
      emotion:'清楚、安定', style:'flat vector, single accent colour, friendly', colorPalette:'deep green #17603f on transparent',
      imagePrompt:'A family member at a hospital service counter handing over an application form while a staff member returns a document, a folder and receipts on the desk, calm and clear mood, flat vector illustration, single deep-green accent colour, transparent background'},
    ai_rationale:{basis:['醫療法第76條','戶政死亡登記30日內'],
      layout_reason:'核心是「依情境找對單位」，選 knowledge：三種死亡情境當主卡，再給申請診斷書的行動。',
      tone:'專業易懂', tone_reason:'流程需要清楚。',
      to_verify:['行政相驗費用各縣市不同']},
    decision_points:[Object.assign({}, DP_FEE, {current:'以臺中市為例：每案 1000 元'})],
    content_check_note:'條文引自全國法規資料庫，未涉及特定公司的理賠流程或理賠承諾。'
  };

  const F = (flagged_text, issue_category, sub, explanation, severity, vn, target, ts, action, note, revision, match) =>
    ({passage_id:'P1', flagged_text, issue_category, issue_subcategory:sub, issue_explanation:explanation, severity,
      verification_needed:vn, verification_target:target, time_sensitive:ts, recommended_action:action, uncertainty_note:note,
      suggested_revision:revision || null, match:match || []});

  registerDemoTopic({
    name:'醫療文件與保險理賠（診斷書、死亡證明）',
    collect:{
      summary:'診斷書與死亡證明書是保險理賠、繼承與戶政登記的基礎文件。醫療法明定院所不得無故拒開，理賠用診斷書應以中文記載；在家病逝需向衛生所申請行政相驗，非病死則由檢察機關相驗。民眾常因不清楚流程與欄位而反覆補件。',
      objective_data:[
        {item:'政策動向',desc:'醫療法第76條規定院所不得無故拒開診斷書與死亡證明書：理賠用診斷書應以中文記載，病名與保險契約不一致時以加註方式說明，非病死或可疑非病死應報請檢察機關相驗。',tag:'官方統計',source:{name:'全國法規資料庫：醫療法',url:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020021'}},
        {item:'政策動向',desc:'病歷至少保存7年：醫療法第70條規定醫療機構病歷至少保存7年，未成年者保存至成年後7年，日後補申請理賠可再調閱。',tag:'官方統計',source:{name:'全國法規資料庫：醫療法',url:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020021'}},
        {item:'好發族群年齡層',desc:'在家病逝者向衛生所申請行政相驗：以臺中市為例每案1000元、含10份以下死亡證明書，低收入戶免費，需備死者身分證明與醫師診斷證明書或病歷摘要。',tag:'官方統計',source:{name:'臺中市政府衛生局：衛生所行政相驗服務',url:'https://www.rdec.taichung.gov.tw/media/660720/479th_0323_%E8%A1%9B%E7%94%9F%E5%B1%80-%E8%A1%9B%E7%94%9F%E6%89%80%E8%A1%8C%E6%94%BF%E7%9B%B8%E9%A9%97%E6%9C%8D%E5%8B%99.pdf'}},
        {item:'政策動向',desc:'死亡登記應於30日內申請：死亡事件發生或死亡事實確定後30日內，可向全國任一戶政事務所辦理，逾期經催告仍未申請由戶政事務所逕為登記。',tag:'官方統計',source:{name:'內政部戶政司：死亡登記',url:'https://www.ris.gov.tw/documents/html/2/3/1/386.html'}}
      ],
      product_view:['機會：整理「理賠常見文件清單」並說明診斷書病名加註規定，可降低補件率與客訴。','機會：說明死亡方式欄位與疾病身故、意外身故的關係，協助受益人理解理賠程序。','風險：不可承諾理賠結果或時效；文件需求依各保單條款而定，需提醒以條款為準。'],
      marketing_view:['機會：以「陪家人住院前先問這幾件事」切入，搭配診斷書申請提醒。','機會：身故文件屬敏感情境，適合以溫和、步驟化的衛教內容呈現。','風險：避免在喪親情境使用促銷語氣；各縣市相驗費用不同，需標明地區。'],
      alert_level:'low',
      alert_reason:'屬長期適用的法規與行政流程，條文少有變動；無急迫時效，可作為理賠服務的常備衛教內容。'
    },
    article_tones:{'專業易懂':PRO, '生活親切':FRIENDLY, '簡潔有力':BRIEF},
    card:CARD,
    review:{
      article:[
        F('會影響後續是否需要司法相驗，以及保單中「疾病身故」與「意外身故」的認定','LEGAL_COMPLIANCE','overgeneralization',
          '死亡證明書的「死亡方式」是醫師或檢察官的判定，保單是否屬意外身故仍依條款定義與理賠審查，原文寫成由欄位直接「認定」，可能讓受益人誤以為勾選結果即決定理賠。','medium','no',
          null,'no','clarify','屬用語精確度與法遵提醒。',
          '會影響後續是否需要司法相驗；保單屬疾病或意外身故，仍依條款定義與理賠審查認定',
          ['也和保單是「疾病」還是「意外」身故有關']),
        F('通常需本人身分證件；家屬代辦依院所規定準備委託書與雙方證件','DATA_FACTUAL_ACCURACY','scope_condition_missing',
          '病人過世後由家屬申請診斷書或病歷，院所多要求繼承人或親屬關係證明（如戶籍謄本），原文只寫委託書，未涵蓋身故情境。','low','no',
          null,'no','clarify','各院所規定不同。',
          '通常需本人身分證件；家屬代辦依院所規定準備委託書與雙方證件，病人已過世時另需親屬關係證明'),
        F('由檢察官開立相驗屍體證明書','SOURCE_EVIDENCE','citation_missing',
          '表格中只有這一列沒有標示依據，前兩列分別引醫療法與衛生所流程；司法相驗的依據為醫療法第76條第3項與刑事訴訟法相驗規定，宜補上條文出處。','low','no',
          null,'no','add_citation','條文出處可在全國法規資料庫查得。',
          '由檢察官開立相驗屍體證明書（醫療法第76條第3項）'),
        F('費用依各院所收費標準自付','LEGAL_COMPLIANCE','consumer_information',
          '證明文件收費須依地方衛生局核定的醫療費用標準，院所不能任意訂價；原文未說明可向院所或衛生局查詢收費依據。','low','no',
          null,'no','clarify','各縣市收費標準不同。',
          '費用依各縣市衛生局核定的收費標準自付',
          ['價錢每家醫院不同'])
      ],
      card:[
        F('請醫師以中文記載病名與日期','LEGAL_COMPLIANCE','scope_condition_missing',
          '醫療法要求的是「申請保險理賠之用」的診斷書以中文記載，卡面未說明此規定的適用前提，可能讓人以為所有診斷書都應以中文記載。','low','no',
          null,'no','clarify','前一張行動卡已提到理賠用途。',
          '理賠用診斷書，請醫師以中文記載'),
        F('向當地衛生所','DATA_FACTUAL_ACCURACY','scope_condition_missing',
          '衛生所行政相驗只適用「因病」在家過世；若在家中意外過世，仍需司法相驗，卡面未區分。','medium','no',
          null,'no','clarify','表格與文章有區分，卡面簡化後容易誤解。',
          '在家因病過世，向當地衛生所')
      ]
    },
    title_alts:[
      '理賠要準備什麼？看懂診斷書與死亡證明書',
      '家人住院、過世時，要跟醫院拿哪些文件？',
      '醫院不得無故拒開：診斷書與死亡證明書申請一次看'
    ],
    card_title_alts:[
      ['理賠要準備什麼？','看懂診斷書與死亡證明'],
      ['死亡證明書','依情境找對單位開立'],
      ['診斷書申請','理賠用請以中文記載']
    ],
    data_addon:[
      '診斷書等證明文件不屬健保給付範圍（全民健康保險法第51條第10款）。',
      '未成年者病歷至少保存至成年後7年（醫療法第70條）。',
      '在國內死亡且有通報者，可線上申辦死亡登記（內政部戶政司）。'
    ],
    cta:'下次陪家人看病時，記得告知診斷書是理賠用途，並把收據與報告正本收在同一個資料夾。'
  });
})();
