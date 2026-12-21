/* ==========================================================================
   GOLD MOUNTAIN (新金山) — Interactive Pitch Logic
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. Bilingual Content Dictionary (EN / 繁體中文)
  // ------------------------------------------------------------------------
  const I18N = {
    en: {
      skip: "Skip to main content",
      nav_themes: "Themes",
      nav_story: "Story",
      nav_characters: "Characters",
      nav_visuals: "Visuals",
      nav_financing: "Financing",
      nav_market: "Market",
      nav_contact: "Contact",
      btn_print: "Print / PDF",
      btn_request: "Request Script",

      hero_badge_1: "Feature Financing Pitch",
      hero_badge_2: "Based on a True Story",
      hero_badge_3: "Taiwan × Australia Co-Production",
      hero_credit: "Written & Directed by Ivan Chiou • © 2027 • Feature Drama (EN / 繁中) • 98 pp. / 68 Scenes • 90 mins • Melbourne & Taipei",
      hero_logline: "<em>“When the dream of a better future demands so much from us, what are we willing to sacrifice?”</em> — Gold Mountain follows Mark, a Taiwanese café owner who, after fifteen years in Melbourne, decides to close his struggling business and return to Taiwan—until a Taiwanese mother, Sophie, with her young daughter, and newly arrived international students begin making the café their home with a new story.",
      hero_cta_finance: "Explore Financing Model",
      hero_cta_story: "Read 3-Act Synopsis",
      hero_cta_script: "Request Script & Pitch Deck",

      kpi_format_label: "Format & Runtime",
      kpi_format_val: "90 min Feature",
      kpi_format_sub: "98-Page Script • 68 Scenes",
      kpi_budget_label: "Illustrative Target Budget",
      kpi_budget_sub: "Tiered Co-Pro Model (US$1.2M–US$2.6M)",
      kpi_footprint_label: "Production Footprint",
      kpi_footprint_val: "70% AU / 30% TW",
      kpi_footprint_sub: "Melbourne • Ballarat • Taipei",
      kpi_stage_label: "Current Stage",
      kpi_stage_val: "Script Complete",
      kpi_stage_sub: "Seeking Equity & Co-Producers",

      themes_eyebrow: "01 / Thematic Core & Urgency",
      themes_heading: "Two “Gold Mountains,” One Fragile Dream",
      themes_lead: "“Some people arrive determined to stay. Some eventually return. Others spend years wondering when a foreign place quietly became home.” When the dream of a better future demands so much from us, what are we willing to sacrifice and what might we lose along the way? Across 1850s Sovereign Hill and 2026’s Taiwan–Australia divide, belonging remains the true Gold Mountain.",
      motif_1_tag: "HISTORICAL PARALLEL • SCENE 33 (SOVEREIGN HILL)",
      motif_1_title: "The 1850s Gold Rush & The White Australia Shadow",
      motif_1_desc: "During a bittersweet family excursion to Ballarat’s Sovereign Hill, a 19th-century miner guide reminds tourists that behind the glittering gold lay entry taxes and policies deciding “who belonged, and who didn’t.” That historical echo mirrors Sophie’s quiet fight through modern bureaucracy, unpaid design internships, and street-level xenophobia.",
      motif_2_tag: "CONTEMPORARY INVERSION • SCENES 11 & 66",
      motif_2_title: "TAIEX 50,000 vs. Silent Domestic Attrition",
      motif_2_desc: "While Taiwanese financial news celebrates AI-driven market highs—from 30,000 to an unprecedented 50,000 points—William quietly liquidates NT$1,000,000 in shares, absorbs a corporate layoff at TGS, and carries the guilt of separation alone. Macroeconomic prosperity cannot insulate a family split across two hemispheres.",
      press_1_title: "Border Scrutiny (Day 102)",
      press_1_desc: "Tightened genuine-student rules, dependent visa stalls, and Tullamarine secondary inspection interrogations.",
      press_2_title: "The Sponsorship Trap",
      press_2_desc: "Post-study work uncertainty turns employer sponsorship from a career lifeline into an emotional entanglement.",
      press_3_title: "The Fifteen-Year Box",
      press_3_desc: "A kraft box of Taiwan hospital records, Working Holiday visas, and a torn-tape Polaroid binds Mark’s past guilt to Sophie’s future.",
      press_4_title: "The Cost of Staying",
      press_4_desc: "Rising anti-immigration protests outside State Library Victoria collide with an irreversible midnight tragedy.",

      story_eyebrow: "02 / Narrative Architecture",
      story_heading: "Three-Act Screenplay Synopsis",
      story_lead: "An intimate chamber drama structured around a mystery framed in the opening dawn: why is Mark packing up Yarra Café, and whose name is written on the sealed brown box?",
      tab_act1: "Act I — The Crossing",
      tab_act2: "Act II — The Fracture",
      tab_act3: "Act III — The Reckoning",

      act1_meta: "Scenes 1–18 • Outback, Melbourne & Taipei • Setup",
      act1_title: "A Closing Café, Folded Soymilk Bags, and NT$1,000,000 Wired Across the Ocean",
      act1_p1: "After laying his sister Ma Rongrong to rest in Taipei, Melbourne café owner Mark (40s) returns to close Yarra Café, carrying a kraft box marked “Chiao-Yun” (巧芸) and propping up a wobbly outdoor table with a blue bottle cap. His exit stalls when Sophie (32)—an RMIT design student raising 6-year-old Qingqing while shedding family pressure back home—walks in with her international student cohort (Jane, Andrew, Raj, Yuki, Ben).",
      act1_p2: "Sophie wows studio director Claire by folding Taiwanese soymilk-shop bags into twin red suns, yet every agency rejects her for lacking PR or local experience—or offers unpaid internships she cannot afford. Taking Mark’s front-desk shift (and handing him husband William’s IT resume) as extremists plaster anti-immigration flyers on his door, Sophie clings on while William liquidates NT$1M (~A$50k) in Taipei just as his handover meeting quietly cancels.",
      act1_b1_t: "Inciting Resonance",
      act1_b1_d: "Mark notices Sophie’s Taiwanese bank card, her uncanny likeness to Chiao-Yun, and husband William Chang’s resume.",
      act1_b2_t: "The Immigrant Microcosm",
      act1_b2_d: "Yarra Café revives around Sophie and her classmates, tearing down its “Last Month Before Closing” sign.",

      act2_meta: "Scenes 19–42 • Six Months Later • Escalation & Tragedy",
      act2_title: "Border Interrogation, a Route 35 Tram Menu, and the Bulletin Board Photo",
      act2_p1: "Six months on, university rules mandate an unpaid internship as Subclass 500/485 visas tighten. Mark converts Sophie’s shifts into a seasonal menu internship (stamped “Design by Sophie Lin” with Qingqing’s Route 35 tram) and floats Subclass 482 sponsorship. Sophie declines out of loyalty to William, unaware Mark has pinned their Sovereign Hill dual Polaroid beside her café portrait.",
      act2_p2: "William flies in for Qingqing’s 7th birthday through Tullamarine secondary questioning—stalled 102 days on his partner visa and secretly laid off by TGS. Having discovered Mark’s Sovereign Hill photo in Sophie’s coat, he visits Yarra Café incognito, spots both photos overlapping on the board, and witnesses street hostility on Swanston Street. Fleeing in shame, he collides with a homeless man whose startled recognition turns fatal outside State Library Victoria at midnight.",
      act2_b1_t: "Unspoken Sacrifice",
      act2_b1_d: "William hides his layoff while auditing automatic tuition and rent transfers in a shared-house bathroom.",
      act2_b2_t: "The Midpoint Mirror",
      act2_b2_d: "At Sovereign Hill’s 1850s Gold Rush show, William remarks: “We used to choose; now policy chooses us.”",

      act3_meta: "Scenes 43–68 • Fifteen Years Ago & Present • Resolution",
      act3_title: "Torn Tape Edges, 120cm Measuring Tape, and Clicking “Withdraw Application”",
      act3_p1: "After William’s funeral—where his grieving mother blames Sophie and reclaims family savings—Sophie reluctantly accepts Mark’s Subclass 482 sponsorship and graduates with her cohort. Months later, when riots shatter Yarra Café’s storefront, Sophie matches the torn double-sided tape edge of the buried Sovereign Hill Polaroid to her own board photo inside Mark’s spilled “Chiao-Yun” box—uncovering Chiao-Yun’s 2011 Taiwan hospital records and the Working Holiday push that cost her life.",
      act3_p2: "Confronting Mark’s fifteen-year projection (“Did you want me to stay, or Chiao-Yun?”), Sophie walks away. Soon after, Claire emails offering a sponsored full-time Graphic Designer role just as Sophie unveils her new tram takeaway bags—yet Qingqing gently offers to fly back alone so her mom can work in design. Choosing clarity, Sophie clicks “Withdraw Application” and flies home to Taoyuan Airport amidst TAIEX 50,000, where Qingqing awaits with a handmade “Sophie Lin” sign while Mark tapes the blue bottle cap to his table and leaves Chiao-Yun’s box behind.",
      act3_b1_t: "The Cathartic Choice",
      act3_b1_d: "Turning down Claire’s belated dream job transforms Sophie’s return from defeat into agency.",
      act3_b2_t: "Full-Circle Bookend",
      act3_b2_d: "Scene 68 returns 15 years back—Chiao-Yun measuring 120cm at Yarra Café’s long table before waking in Mark’s arms as two flat whites arrive.",

      chars_eyebrow: "03 / Character Dossier & Casting",
      chars_heading: "Four Lives Caught Between Two Hemispheres",
      chars_lead: "Written for nuanced bilingual performers capable of conveying code-switching, quiet endurance, and emotional restraint across Mandarin and Australian English.",
      char_sophie_role: "Lead • 32 • Taiwanese Designer & Mother",
      char_sophie_lang: "Mandarin / English",
      char_sophie_arc: "Fine-rimmed glasses, quiet resolve. Left Taipei design work and traditional pressure for a grandson to study with 6-year-old Qingqing, over-carrying work and visa strain until grief and truth force a clear-eyed choice.",
      char_sophie_quote: "“When we first came to Australia, everyone seemed kind. Stay long enough, and you see what sits beneath the surface.”",
      char_william_role: "Co-Lead • 34 • Taiwanese Engineer & Father",
      char_william_lang: "Mandarin / English",
      char_william_arc: "A gentle, devoted father becoming a stranger in his own family. Travels from Taiwan to Melbourne hoping to reconnect with the shared dream of living abroad, silently hiding layoffs, insecurity, and the fear that their imagined future no longer exists.",
      char_william_quote: "“When we were young, it felt like we had choices. Now it feels like policy and reality choose for us.”",
      char_mark_role: "Co-Lead • 40s • Taiwanese Owner of Yarra Café",
      char_mark_lang: "English / Mandarin",
      char_mark_arc: "A 15-year Melbourne migrant and “prisoner of the past” following sister Ma Rongrong’s death and Chiao-Yun’s tragedy. His care for Sophie blends genuine warmth with pathological atonement—until closing Yarra Café finally sets him free.",
      char_mark_quote: "“I know how hard this road is. Everything comes at a price… Sometimes trying once is enough.”",
      char_qing_role: "Supporting Lead • 6–7 • Sophie & William’s Daughter",
      char_qing_lang: "Mandarin / ESL",
      char_qing_arc: "The emotional barometer of the film: mimes a silent “Koala” in ESL charades, whispers “I want to go home” in her sleep, blames herself when Dad leaves, and ultimately names the work her mother truly loves.",
      char_qing_quote: "“Mom… if you don’t want to face Grandma, I can go back alone. I know the job you really want is design.”",
      ensemble_title: "The Yarra Café International Ensemble — A Snapshot of Global Youth in Melbourne",
      ens_jane: "Sophie’s warm flatmate; falls for a local Aussie and chooses to stay.",
      ens_andy: "Upbeat Working Holiday barista; keeps Yarra Café’s pulse alive.",
      ens_andrew: "Lands a $33/hr retail role, then flies home for family duty.",
      ens_raj: "IT Master’s riding Uber Eats nights, priced out yet gambling on a 485 visa.",
      ens_yuki: "Unpaid internships, safety fears, and homesickness pull both back home.",

      visuals_eyebrow: "04 / Visual Tone & Production Footprint",
      visuals_heading: "35mm Anamorphic Intimacy Meets Dual-City Realism",
      visuals_lead: "Warm tungsten interiors inside Yarra Café collide with rain-slicked Melbourne bluestone, dusty 1850s ochre in Ballarat, and crisp Taipei fluorescent interiors.",
      palette_title: "Tone, Palette & Color Script",
      palette_desc: "Muted naturalism in conversation with <em>Past Lives</em>, <em>Minari</em>, and <em>Yi Yi</em>—desaturated slate, warm taupe, and dusty blue anchoring two cities separated by longing and restraint.",
      sw_1: "Café Amber",
      sw_2: "Dusty Slate",
      sw_3: "Warm Taupe",
      sw_4: "Swanston Charcoal",
      footprint_title: "Two-Country Shoot Footprint",
      loc_au: "Victoria, Australia (Melbourne CBD, Carlton, Sovereign Hill, Tullamarine)",
      loc_tw: "Taiwan (Taipei Home, Bank, Tech Office, ICU, Taoyuan Airport)",

      finance_eyebrow: "05 / Financing Plan & Co-Production Structure",
      finance_heading: "Taiwan × Australia Incentive-Leveraged Capital Stack",
      finance_lead: "Designed to pair Australian producer rebates and regional Victoria filming incentives with Taiwan public cultural funding and private equity units.",
      finance_disclaimer: "ILLUSTRATIVE TARGET FINANCING MODEL — Allocations below represent target co-production scenarios for investor discussion; soft-money grants, tax offsets, and pre-sales remain subject to formal application and packaging.",
      ctrl_tier: "Budget Tier:",
      tier_lean: "Lean Indie (US$1.2M)",
      tier_target: "Target Co-Pro (US$1.8M)",
      tier_prestige: "Expanded Slate (US$2.6M)",
      ctrl_curr: "Currency:",
      stack_title: "Target Capital Stack",
      th_source: "Financing Source",
      th_share: "Share",
      th_amount: "Amount",
      src_au: "Australia Offset & Regional Victoria Target",
      src_tw: "Taiwan Cultural / TAICCA Co-Pro Target",
      src_eq: "Private Equity / Investor Tranche (Open)",
      src_mg: "APAC Distribution MG / Gap Financing",
      uof_title: "Allocation of Production Funds",
      uof_sub: "Contained physical footprint (café, shared flat, campus, Sovereign Hill, Taipei interiors) keeps ~75% of spend directly on screen.",
      th_dept: "Department / Phase",
      uof_atl: "Above-the-Line (Cast, Director, Script, Producers)",
      uof_au: "Melbourne & Ballarat Principal Photography (14 Days)",
      uof_tw: "Taipei Principal Photography & Travel (6 Days)",
      uof_post: "Post-Production, Bilingual Subtitling, Score & Deliverables",
      uof_cont: "Insurance, Legal, Bond & 8% Production Contingency",
      sim_title: "Interactive Equity Participation Simulator",
      sim_sub: "Adjust commitment size inside the open Private Equity Tranche to preview illustrative unit ownership and credit positioning (modeling a standard 120% recoupment corridor + 50/50 net backend split).",
      sim_label: "Illustrative Equity Unit:",
      sim_s1_lbl: "Share of Equity Tranche",
      sim_s2_lbl: "120% First-Position Target",
      sim_s3_lbl: "Illustrative Credit Tier",

      market_eyebrow: "06 / Market Positioning & Release Path",
      market_heading: "Proven Diasporic Appetite Across Festival & Streaming Audiences",
      market_lead: "Bilingual Asian-diaspora family dramas enjoy strong theatrical legs in Taiwan and Australia while over-indexing on prestige global streaming platforms.",
      comp_1: "Proved global theatrical appetite for understated bilingual intimacy, unspoken longing, and quiet urban melancholy across continents.",
      comp_2: "Turned specific immigrant pressures—livelihoods, family sacrifice, and chasing a foothold in an unfamiliar land—into universally acclaimed awards-season cinema.",
      comp_3: "Bridges Taipei domestic realism and cross-generational perspective—observing how silent economic strain, love, and unspoken truths pass between parents and children.",
      rm_1_p: "DEVELOPING • SEP 2026 – MAR 2027",
      rm_1_t: "Developing (24 Weeks)",
      rm_1_d: "Script polish, Australian & Taiwanese co-producer attachment, and TAICCA / Screen Australia soft-money packaging.",
      rm_2_p: "PRE-PROD • MAR – AUG 2027",
      rm_2_t: "Pre-Production (12 Weeks)",
      rm_2_d: "Bilingual casting, Melbourne, Ballarat & Taipei location locks, Yarra Café production design, and key HOD prep.",
      rm_3_p: "SHOOT • SEP 2027",
      rm_3_t: "Principal Shoot (20 Days)",
      rm_3_d: "14 days across Melbourne & Sovereign Hill (Ballarat) + 6 days in Taipei across contained interior/street footprints.",
      rm_4_p: "POST-PROD • SEP – DEC 2027",
      rm_4_t: "Post-Production (20 Weeks)",
      rm_4_d: "Picture edit, sound mix, original score, bilingual subtitling, and festival launch readiness for 2028.",

      contact_eyebrow: "07 / Materials & Partner Inquiry",
      contact_heading: "Request the Screenplay & Financing Dossier",
      contact_lead: "Seeking Equity Financiers, Taiwan & Australian Co-Producers, and Festival-Pedigree Producing Partners.",
      creator_title: "Writer-Director — Ivan Chiou",
      creator_bio: "<strong>Ivan Chiou</strong> is a Taiwanese writer-director based in Melbourne, completing his Master of Film and Television at Deakin University. <em>“This project grew out of a question I recognized after moving from Taiwan to Melbourne: When so much of your life is spent trying to stay, when do you get to ask whether you still want to?”</em>",
      deliv_0: "Previous Work:",
      deliv_0_v: "The Last Tenant / Extra Time",
      deliv_1: "Available Now:",
      deliv_treatment: "One-Page Treatment",
      deliv_deck: "Pitch Deck (10-page)",
      deliv_script: "Full 98-page Screenplay (68 Scenes • EN / 繁中)",
      deliv_2: "Upon Request:",
      deliv_2_v: "Scene-by-Scene Breakdown & Director’s Visual Lookbook",
      deliv_3: "Direct Email:",
      form_title: "Partner & Investor Inquiry",
      lbl_name: "Your Name *",
      lbl_org: "Company / Fund",
      lbl_email: "Email Address *",
      lbl_role: "Interest Track",
      opt_eq: "Equity Investor / Financier",
      opt_copro: "Co-Producer (Australia / Taiwan)",
      opt_dist: "Sales Agent / Distributor",
      opt_dir: "Director / Key Cast Attachment",
      lbl_msg: "Notes or Materials Requested",
      btn_submit: "Compose Script & Pitch Inquiry",
      footer_left: "GOLD MOUNTAIN (新金山) • © Ivan Chiou 2027 • Feature Drama (90 mins)",
      footer_right: "Melbourne, Australia & Taipei, Taiwan"
    },

    zh: {
      skip: "跳至主要內容",
      nav_themes: "核心命題",
      nav_story: "三幕故事",
      nav_characters: "角色陣容",
      nav_visuals: "視覺風格",
      nav_financing: "募資架構",
      nav_market: "市場定位",
      nav_contact: "索取劇本",
      btn_print: "列印 / 存為 PDF",
      btn_request: "索取劇本",

      hero_badge_1: "長片電影募資提案",
      hero_badge_2: "真實故事改編",
      hero_badge_3: "台澳跨國合拍企劃",
      hero_credit: "編導：Ivan Chiou（邱） • © 2027 • 雙語劇情長片（華／英） • 98 頁 / 68 場 • 90 分鐘 • 墨爾本與台北",
      hero_logline: "<em>「當追求更美好未來的夢想向我們索求太多時，我們願意犧牲什麼？」</em>——《新金山》跟隨在墨爾本定居十五年的台灣咖啡館老闆 Mark：當他決定收掉苦撐的店面返回台灣時，一位帶著年幼女兒的台灣母親 Sophie 與一群剛抵達的國際學生，悄然將這間咖啡館變成他們寫下新故事的暫時歸宿。",
      hero_cta_finance: "檢視募資財務模型",
      hero_cta_story: "閱讀三幕劇情大綱",
      hero_cta_script: "索取劇本與提案簡報",

      kpi_format_label: "規格與片長",
      kpi_format_val: "90 分鐘劇情長片",
      kpi_format_sub: "98 頁劇本 • 共 68 場戲",
      kpi_budget_label: "試算目標製作預算",
      kpi_budget_sub: "三階段合拍預算模型（US$1.2M–US$2.6M）",
      kpi_footprint_label: "跨國拍攝比例",
      kpi_footprint_val: "澳洲 70% / 台灣 30%",
      kpi_footprint_sub: "墨爾本 • 巴拉瑞特 • 台北",
      kpi_stage_label: "目前開發階段",
      kpi_stage_val: "劇本定稿完成",
      kpi_stage_sub: "徵求股權投資與台澳合拍夥伴",

      themes_eyebrow: "01 / 核心命題與時代迫切性",
      themes_heading: "兩座「新金山」，一場脆弱的海外夢",
      themes_lead: "「有些人帶著留下的決心而來，有些人終究返鄉，而還有些人花了許多年，才驚覺異鄉何時悄悄成了家。」當追求未來的代價高得令人喘不過氣，我們願意付出什麼，又會在途中失去什麼？從 1850 年代疏芬山到 2026 年的台澳彼端，真正的「新金山」始終是歸屬。",
      motif_1_tag: "歷史映照 • 第 33 場（疏芬山淘金小鎮）",
      motif_1_title: "1850 年代淘金熱與「白澳政策」的幽靈",
      motif_1_desc: "在巴拉瑞特疏芬山的一場全家出遊中，十九世紀礦工導覽員提醒遊客：黃金閃耀的背後，是決定「誰能留下、誰該離開」的嚴苛條例。這段歷史與淑芬在設計工作室遭遇的簽證拒門、無薪實習及街頭排外衝突形成強烈對位。",
      motif_2_tag: "當代反轉 • 第 11 與 66 場",
      motif_2_title: "台股五萬點奇蹟 vs. 無聲的家庭耗損",
      motif_2_desc: "當台灣新聞歡呼 AI 供應鏈帶動加權指數突破三萬邁向五萬點時，家偉卻默默賣掉一百萬台幣股票、隱瞞 TGS 公司裁員，獨自承受跨海養家的重擔。總體經濟的繁榮，救不了一個被太平洋拆成兩半的家。",
      press_1_title: "邊境審查（第 102 天）",
      press_1_desc: "真實學生身分審查趨嚴、依親伴侶簽卡關，以及墨爾本機場二次查驗室的壓力盤問。",
      press_2_title: "482 雇主擔保的雙面刃",
      press_2_desc: "485 畢業工簽縮限之際，雇主擔保從職涯救命索變成難以承受的情感虧欠。",
      press_3_title: "寫著「巧芸」的牛皮紙箱",
      press_3_desc: "一箱封存的台大診斷書、2011 簽證紀錄，與背面殘留雙面膠的疏芬山合照，將 Mark 的愧疚綁進淑芬一家的命運。",
      press_4_title: "留下來的代價",
      press_4_desc: "維多利亞州立圖書館前激化的反移民示威，與一場無法挽回的午夜街頭悲劇交錯爆發。",

      story_eyebrow: "02 / 敘事結構",
      story_heading: "三幕劇本大綱",
      story_lead: "全片以晨光中的懸疑開場作為情感引線：為什麼 Mark 要打包收掉經營十五年的 Yarra Café？那個寫著中文名字的牛皮紙箱裡究竟藏著誰？",
      tab_act1: "第一幕 — 渡海而來",
      tab_act2: "第二幕 — 悄然裂解",
      tab_act3: "第三幕 — 歸返與放下",

      act1_meta: "第 1–18 場 • 澳洲荒野、墨爾本與台北 • 建置",
      act1_title: "準備頂讓的咖啡館、豆漿店紅太陽紙袋，與匯出的一百萬台幣",
      act1_p1: "送完胞姊馬蓉蓉骨灰進塔後，旅居墨爾本的台裔老闆 Mark（40 多歲）抱著寫有「巧芸」的牛皮紙箱回到準備頂讓的 Yarra Café，並用一個藍色瓶蓋墊穩晃動的戶外小桌腳。就在掛出歇業告示之際，32 歲 RMIT 設計碩士生淑芬帶著六歲女兒晴晴，與國際學生群（Jane、Andrew、Raj、Yuki、Ben）走進店裡，動搖了他的去意。",
      act1_p2: "淑芬以豆漿店「雙半圓摺成紅太陽」外帶袋驚豔設計總監 Claire，卻仍因缺乏永居或本地經驗而只獲無薪實習提案。面對反移民傳單貼上店門，淑芬接下前台兼職並遞上丈夫家偉的 IT 履歷；同時台北的家偉在台股破三萬聲中匯出一百萬台幣，手機卻收到「週五交接會議已取消」的裁員前兆通知。",
      act1_b1_t: "命運的共振",
      act1_b1_d: "Mark 在刷卡機前看見淑芬的台灣信用卡、神似巧芸的笑容，以及丈夫張家偉的履歷。",
      act1_b2_t: "留學生群像微縮",
      act1_b2_d: "Yarra Café 因這群年輕人的到來重新熱鬧起來，員工 Andy 撕下了「最後一個月營業」告示。",

      act2_meta: "第 19–42 場 • 半年後 • 衝突升級與悲劇",
      act2_title: "海關二次查驗、35 號環市電車菜單，與公布欄上的合照",
      act2_p1: "半年後，學校將實習列為必修而 500/485 簽證趨嚴。Mark 將淑芬的帶薪班表轉為季節菜單實習（印有晴晴欽點的 35 號電車與「Design by Sophie Lin」），並提議 482 雇主擔保。淑芬為顧及丈夫而婉拒，卻不知 Mark 已將兩人在疏芬山的拍立得並排釘在她獨照旁。",
      act2_p2: "家偉飛抵墨爾本替晴晴慶生，不僅在機場因審查第 102 天的依親簽被盤問，更隱瞞遭 TGS 裁員的事實。前晚他在淑芬外套裡翻出疏芬山合照，隔日匿名走進 Yarra Café 點了一杯 $6.75 Flat White，親見公布欄上兩張照片重疊，傍晚又在街頭撞見醉漢挑釁淑芬，慌亂躲避時誤踢街友家當——深夜酒醉倒在州立圖書館前，與認出他的街友拉扯衝突，不幸遭刺殞命。",
      act2_b1_t: "沉默的犧牲",
      act2_b1_d: "家偉在狹窄浴室裡獨自滑著手機上的裁員信與自動扣款明細，對妻女隻字未提。",
      act2_b2_t: "中點歷史隱喻",
      act2_b2_d: "在疏芬山 1850 年代淘金表演現場，家偉苦笑：「以前是我們做選擇，現在是政策選擇我們。」",

      act3_meta: "第 43–68 場 • 十五年前與當下 • 揭曉與抉擇",
      act3_title: "雙面膠缺口、120 公分捲尺，與按下「撤回申請」",
      act3_p1: "家偉葬禮後，婆婆悲憤責怪淑芬並轉走家族投資款；淑芬為了女兒點頭接受 Mark 的 482 擔保並順利與同學畢業。數月後，反移民暴動砸毀 Yarra Café 落地窗，淑芬清理碎玻璃時在摔裂的「巧芸」紙箱翻出 2011 年台大重大傷病診斷書，並將箱底疏芬山雙人照背面的殘留雙面膠，嚴絲合縫對回自己獨照邊緣的缺口，看清 Mark 當年執意在 31 歲前帶病重的巧芸赴澳，以及如今將自己視為替代品的真相。",
      act3_p2: "淑芬痛問「你到底是想讓我留下，還是希望巧芸留下？」後轉身離去。隨後 Claire 來信提供附帶完整簽證的全職設計師職缺，此時晴晴懂事地說願自己搭機回台陪阿嬤，好讓媽媽做設計。看清本心的淑芬收起「電車環繞紙袋」新作，果斷登入移民局按下「Withdraw Application」返抵台股五萬點的桃園機場，迎向舉著「林淑芬 Sophie Lin」牌子的晴晴；而墨爾本的 Mark 將曬白的藍色瓶蓋膠黏上摺好桌腳、把巧芸紙箱留在店內，真正釋懷。",
      act3_b1_t: "主動權的奪回",
      act3_b1_d: "拒絕遲來的夢幻設計工作，讓淑芬的返鄉不是失敗撤退，而是清醒的自我選擇。",
      act3_b2_t: "首尾呼應的餘韻",
      act3_b2_d: "第 68 場終場回到十五年前的 Yarra Café——巧芸拿捲尺量出 120 公分桌邊，病發昏倒後在 Mark 懷裡醒來，兩杯熱氣蒸騰的 Flat White 緩緩上桌。",

      chars_eyebrow: "03 / 角色陣容與選角方向",
      chars_heading: "橫跨南北半球的四段命運交會",
      chars_lead: "全片需要具備自然雙語轉換能力、能精準詮釋壓抑情感與生活質感的實力派台澳演員陣容。",
      char_sophie_role: "女主角 • 32 歲 • 台灣商業設計留學生與母親",
      char_sophie_lang: "華語 / 英語",
      char_sophie_arc: "戴細邊眼鏡、外柔內剛。擺脫傳統催生壓力並為圓年輕夢想帶六歲女兒赴澳，卻因「過度承擔」而在簽證與婚姻間險些失衡，直到真相揭曉才做出清醒抉擇。",
      char_sophie_quote: "「剛來澳洲時覺得這裡的人都很友善。待久了才發現，很多事情只是藏在表面下。」",
      char_william_role: "男主角 • 34 歲 • 台灣軟體工程師與父親",
      char_william_lang: "華語 / 英語",
      char_william_arc: "溫厚務實、深愛妻女的丈夫。獨自在台灣扛下裁員變故與匯款重擔卻報喜不報憂，因女兒口味改變與照片誤會選擇獨自離開住處，當晚於街頭遇襲。",
      char_william_quote: "「那時候我們年輕，好像很多事情都可以選擇。現在……卻好像總是被政策和現實選擇。」",
      char_mark_role: "關鍵共同主角 • 40 多歲 • Yarra Café 老闆",
      char_mark_lang: "英語 / 華語",
      char_mark_arc: "旅居墨爾本十五年的「過去的囚徒」，在胞姊馬蓉蓉離世與巧芸病逝的雙重愧疚下，對淑芬兼具真誠善意與病態補償心理，直到關店告別才真正放下。",
      char_mark_quote: "「這條路真的很難走，一切都要付出代價……但有時候，試過一次或許就夠了。」",
      char_qing_role: "關鍵童星 • 6–7 歲 • 淑芬與家偉的女兒",
      char_qing_lang: "華語 / 基礎英語",
      char_qing_arc: "父母跨國選擇最直接的承受者：在英文課比劃無尾熊動作卻被搶答、父親離開時自責哭問、最後能說出想回台灣並辨認媽媽真正熱愛的工作。",
      char_qing_quote: "「媽媽……如果妳不想回去見阿嬤，我可以自己回去……我知道妳想要的是做設計。」",
      ensemble_title: "Yarra Café 國際學生群像 — 墨爾本全球青年的真實切片",
      ens_jane: "香港室友（23 歲）；開朗時髦，最後因澳洲男友而選擇留下。",
      ens_andy: "樂天打工度假咖啡師；用熱情維繫著 Yarra Café 的日常脈動。",
      ens_andrew: "越南學生；剛拿到高薪零售工作，卻仍決定返鄉接手家族事業。",
      ens_raj: "印度 IT 碩士；深夜跑 Uber Eats 外送，在漲價潮中孤注一擲申請 485。",
      ens_yuki: "日本女孩與德澳雙籍 Ben；無薪實習、安全疑慮與思鄉最終將兩人帶回故鄉。",

      visuals_eyebrow: "04 / 視覺美學與拍攝版圖",
      visuals_heading: "35mm 變形寬銀幕的私密凝視與雙城寫實",
      visuals_lead: "咖啡館內的暖橘鎢絲燈光，對比雨水浸潤的墨爾本青石板街、巴拉瑞特的十九世紀赭黃沙塵，以及台北冷冽的辦公日光燈。",
      palette_title: "影像基調與色彩腳本",
      palette_desc: "承襲《之前的我們》（<em>Past Lives</em>）、《夢想之地》（<em>Minari</em>）與楊德昌《一一》（<em>Yi Yi</em>）的內斂寫實主義——低飽和灰藍、暖灰褐與街燈冷調，勾勒跨海家庭的克制與思念。",
      sw_1: "咖啡館暖琥珀",
      sw_2: "灰藍霧色",
      sw_3: "暖灰褐",
      sw_4: "史旺斯頓夜炭",
      footprint_title: "雙國實景拍攝比例",
      loc_au: "澳洲維多利亞州（墨爾本市中心、Carlton、疏芬山、機場）",
      loc_tw: "台灣（台北居家、銀行、科技辦公室、加護病房、桃園機場）",

      finance_eyebrow: "05 / 募資結構與合拍財務規劃",
      finance_heading: "台澳雙邊影視獎勵槓桿之資金結構",
      finance_lead: "結合澳洲製作退稅（Producer Offset）與維州地區拍攝補助、台灣文策院／文化部合拍資源，以及民間股權投資單位。",
      finance_disclaimer: "試算性募資規劃模型 — 以下金額與比例僅供投資人與合拍夥伴討論參考；實際政府補助、退稅與預售發行仍須視正式申請與陣容包裝而定。",
      ctrl_tier: "預算規模方案：",
      tier_lean: "精實獨立版 (US$1.2M)",
      tier_target: "標準合拍版 (US$1.8M)",
      tier_prestige: "旗艦升級版 (US$2.6M)",
      ctrl_curr: "幣別切換：",
      stack_title: "目標資金來源結構",
      th_source: "資金來源項目",
      th_share: "佔比",
      th_amount: "試算金額",
      src_au: "澳洲製作退稅與維州地區拍攝獎勵（目標）",
      src_tw: "台灣文化輔導金 / 文策院合拍投資（目標）",
      src_eq: "民間股權 / 天使投資份額（開放認購）",
      src_mg: "亞太發行保底預售（MG）/ 過橋融資",
      uof_title: "製作預算分配明細",
      uof_sub: "場景高度集中（咖啡館、公寓、校園、疏芬山、台北室內），讓約 75% 預算直接呈現在銀幕質感上。",
      th_dept: "製作階段與部門",
      uof_atl: "主創費用（主演、導演、劇本、製片團隊）",
      uof_au: "澳洲墨爾本與巴拉瑞特主體拍攝（14 天）",
      uof_tw: "台灣台北拍攝與跨國差旅（6 天）",
      uof_post: "後期剪接、雙語字幕、原創配樂與交片母帶",
      uof_cont: "保險、法務、完片擔保與 8% 預備金",
      sim_title: "投資份額試算模擬器",
      sim_sub: "拖曳下方滑桿以預覽民間股權份額中的認購比例、標準 120% 優先回收門檻（Recoupment Corridor）與對應掛名級別。",
      sim_label: "試算投資單位金額：",
      sim_s1_lbl: "佔民間股權池比例",
      sim_s2_lbl: "120% 優先回收目標",
      sim_s3_lbl: "參考掛名級別",

      market_eyebrow: "06 / 市場定位與發行路徑",
      market_heading: "跨文化離散家庭題材於影展與串流平台的成熟市場",
      market_lead: "兼具雙語真實感與情感厚度的亞洲家庭劇情片，在台灣與澳洲院線皆具長尾口碑，亦高度契合國際高端串流採購偏好。",
      comp_1: "驗證全球觀眾對克制雙語情感、跨國宿命與都市孤寂感的高度共鳴與票房潛力。",
      comp_2: "將生計、家庭犧牲與在異鄉爭取立足之地的移民現實，轉化為橫掃國際獎季的普世動人電影。",
      comp_3: "呼應台北中產家庭的寫實切片與跨世代視角，凝視父母與孩子之間難以言說的經濟壓力與深愛。",
      rm_1_p: "開發階段 • 2026年9月 – 2027年3月",
      rm_1_t: "劇本開發與合拍包裝（24 週）",
      rm_1_d: "劇本精修、確立台澳聯合製片夥伴，並推進文策院、Screen Australia 等跨國軟性資金申請。",
      rm_2_p: "前製階段 • 2027年3月 – 8月",
      rm_2_t: "雙國前製籌備（12 週）",
      rm_2_d: "雙語主要演員選角、墨爾本／巴拉瑞特與台北勘景鎖定、Yarra Café 美術陳設與技術組就位。",
      rm_3_p: "拍攝階段 • 2027年9月",
      rm_3_t: "雙國主體拍攝（20 天）",
      rm_3_d: "澳洲墨爾本與疏芬山實景拍攝 14 天 ＋ 台北室內與街景拍攝 6 天。",
      rm_4_p: "後期階段 • 2027年9月 – 12月",
      rm_4_t: "後期製作與影展交付（20 週）",
      rm_4_d: "剪接、混音、原創配樂、雙語字幕與調光母帶完成，備戰 2028 國際首映與市場發行。",

      contact_eyebrow: "07 / 企劃文件與合作聯繫",
      contact_heading: "索取完整劇本與募資詳細簡報",
      contact_lead: "誠摯邀請股權投資人、台澳聯合製片夥伴，以及具國際影展實績之製作團隊聯繫交流。",
      creator_title: "編劇與導演 — 邱（Ivan Chiou）",
      creator_bio: "<strong>Ivan Chiou</strong> 為旅居墨爾本的台灣編劇與導演，現就讀於迪肯大學（Deakin University）電影與電視碩士班。<em>「這個故事源自我從台灣搬到墨爾本後反覆浮現的一個問題：當你把人生大半力氣都花在『試圖留下來』，你什麼時候才有機會問自己——我真的還想留下嗎？」</em>",
      deliv_0: "過往作品：",
      deliv_0_v: "The Last Tenant / Extra Time",
      deliv_1: "現可提供：",
      deliv_treatment: "一頁式故事大綱（One-Page Treatment）",
      deliv_deck: "企劃提案簡報（10 頁 Pitch Deck）",
      deliv_script: "98 頁完整雙語劇本（共 68 場 • 繁中／英）",
      deliv_2: "洽詢提供：",
      deliv_2_v: "分場大綱、視覺情緒板與詳細預算表",
      deliv_3: "直接聯繫：",
      form_title: "投資與合拍洽詢表單",
      lbl_name: "您的姓名 *",
      lbl_org: "所屬公司 / 基金名稱",
      lbl_email: "電子信箱 *",
      lbl_role: "合作身分 / 興趣方向",
      opt_eq: "股權投資人 / 天使資金",
      opt_copro: "聯合製片夥伴（澳洲 / 台灣）",
      opt_dist: "國際發行 / 代理商",
      opt_dir: "導演 / 關鍵主創合作",
      lbl_msg: "備註或欲索取資料",
      btn_submit: "生成劇本索取與會議聯繫信",
      footer_left: "GOLD MOUNTAIN 新金山 • © Ivan Chiou 2027 • 劇情長片（90 分鐘）",
      footer_right: "澳洲墨爾本 ＆ 台灣台北"
    }
  };

  // ------------------------------------------------------------------------
  // 2. Lookbook Frames Data
  // ------------------------------------------------------------------------
  const FRAMES = [
    {
      src: "assets/hero-cafe.jpg",
      alt: "Concept still inside Yarra Café at dawn with a steaming flat white, sealed brown box, and tram outside.",
      title_en: "Frame 01 — Yarra Café at Dawn (Scene 2 / 67 / 68)",
      title_zh: "畫面 01 — 破曉時分的 Yarra Café（第 2 / 67 / 68 場）",
      desc_en: "Tungsten espresso-bar warmth against rain-streaked glass and passing Swanston Street trams—framing Mark’s fifteen-year sanctuary and unspoken grief.",
      desc_zh: "咖啡館暖黃鎢絲燈對比雨滴縱橫的玻璃窗與窗外緩行電車，勾勒出 Mark 十五年來的避風港與難以言說的執念。"
    },
    {
      src: "assets/sovereign-gold.jpg",
      alt: "Sophie and her young daughter holding hands on a sunlit 1850s gold-rush timber street at Sovereign Hill.",
      title_en: "Frame 02 — Sovereign Hill Goldfields (Scene 33)",
      title_zh: "畫面 02 — 疏芬山淘金古鎮（第 33 場）",
      desc_en: "Golden-hour dust across 1850s timber facades where the White Australia Policy echo collides with modern skilled-migration anxieties.",
      desc_zh: "十九世紀木造街廓灑滿金色斜陽，昔日排華與白澳政策的歷史回音，與當代移民簽證焦慮在此無聲交鋒。"
    },
    {
      src: "assets/swanston-night.jpg",
      alt: "William standing alone with a black suitcase outside State Library Victoria in the rain at night.",
      title_en: "Frame 03 — State Library Victoria, Midnight (Scene 38)",
      title_zh: "畫面 03 — 維多利亞州立圖書館深夜（第 38 場）",
      desc_en: "Sodium-vapor amber over wet Melbourne bluestone on Swanston Street—capturing William’s quiet isolation moments before the irreversible turn.",
      desc_zh: "濕冷的史旺斯頓街石階與橘黃街燈倒影，凝視家偉在異鄉夜雨中最孤絕的瞬間。"
    }
  ];

  // ------------------------------------------------------------------------
  // 3. Budget Tiers & Currencies (Illustrative Target Model)
  // ------------------------------------------------------------------------
  const TIERS = {
    lean: { usd: 1200000, auPct: 0.28, twPct: 0.22, eqPct: 0.38, mgPct: 0.12 },
    target: { usd: 1800000, auPct: 0.28, twPct: 0.22, eqPct: 0.35, mgPct: 0.15 },
    prestige: { usd: 2600000, auPct: 0.30, twPct: 0.20, eqPct: 0.32, mgPct: 0.18 }
  };

  const CURRENCIES = {
    USD: { symbol: "US$", shortSym: "$", code: "USD", rate: 1 },
    AUD: { symbol: "A$", shortSym: "A$", code: "AUD", rate: 1.53 },
    NTD: { symbol: "NT$", shortSym: "NT$", code: "NTD", rate: 32.5 }
  };

  let currentLang = "en";
  let currentFrame = 0;
  let currentTier = "target";
  let currentCurr = "USD";

  // ------------------------------------------------------------------------
  // Helpers
  // ------------------------------------------------------------------------
  function formatMoney(usdAmount, currKey) {
    const c = CURRENCIES[currKey];
    const converted = Math.round((usdAmount * c.rate) / 1000) * 1000;
    return `${c.symbol}${converted.toLocaleString("en-US")}`;
  }

  function formatCompact(usdAmount, currKey) {
    const c = CURRENCIES[currKey];
    const val = usdAmount * c.rate;
    if (val >= 1000000) {
      return `${c.code} ${c.shortSym}${(val / 1000000).toFixed(2)}M`;
    }
    return `${c.code} ${c.shortSym}${Math.round(val).toLocaleString("en-US")}`;
  }

  // ------------------------------------------------------------------------
  // Language Switching
  // ------------------------------------------------------------------------
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    document.title =
      lang === "zh"
        ? "GOLD MOUNTAIN 新金山 — 劇情長片募資提案"
        : "GOLD MOUNTAIN (新金山) — Feature Film Financing Pitch";
    const dict = I18N[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (key === "creator_bio" || key === "hero_logline" || key === "palette_desc") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    const toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.textContent = lang === "en" ? "繁中 / EN" : "EN / 繁中";
    }

    renderFrame(currentFrame);
    updateFinancingUI();
  }

  // ------------------------------------------------------------------------
  // Three-Act Tabs
  // ------------------------------------------------------------------------
  function initTabs() {
    const tabBtns = Array.from(document.querySelectorAll('[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

    function activateTab(btn) {
      tabBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      panels.forEach((p) => {
        p.hidden = p.id !== btn.getAttribute("aria-controls");
      });
    }

    tabBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => activateTab(btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = tabBtns[(idx + 1) % tabBtns.length];
          next.focus();
          activateTab(next);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
          prev.focus();
          activateTab(prev);
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // Visual Lookbook Gallery
  // ------------------------------------------------------------------------
  function renderFrame(index) {
    currentFrame = index;
    const f = FRAMES[index];
    const mainImg = document.getElementById("lookbook-main-img");
    const titleEl = document.getElementById("lookbook-title");
    const descEl = document.getElementById("lookbook-desc");

    if (mainImg) {
      mainImg.src = f.src;
      mainImg.alt = f.alt;
    }
    if (titleEl) {
      titleEl.textContent = currentLang === "zh" ? f.title_zh : f.title_en;
    }
    if (descEl) {
      descEl.textContent = currentLang === "zh" ? f.desc_zh : f.desc_en;
    }

    document.querySelectorAll(".thumb-btn").forEach((btn, idx) => {
      btn.setAttribute("aria-pressed", String(idx === index));
    });
  }

  function initLookbook() {
    document.querySelectorAll(".thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-frame")) || 0;
        renderFrame(idx);
      });
    });
  }

  // ------------------------------------------------------------------------
  // Financing & Equity Simulator
  // ------------------------------------------------------------------------
  function updateFinancingUI() {
    const t = TIERS[currentTier];
    const totalUsd = t.usd;

    const auUsd = totalUsd * t.auPct;
    const twUsd = totalUsd * t.twPct;
    const eqUsd = totalUsd * t.eqPct;
    const mgUsd = totalUsd * t.mgPct;

    // Stacked bar widths
    document.getElementById("seg-au").style.width = `${t.auPct * 100}%`;
    document.getElementById("seg-tw").style.width = `${t.twPct * 100}%`;
    document.getElementById("seg-eq").style.width = `${t.eqPct * 100}%`;
    document.getElementById("seg-mg").style.width = `${t.mgPct * 100}%`;

    // Percentages & amounts
    document.getElementById("pct-au").textContent = `${Math.round(t.auPct * 100)}%`;
    document.getElementById("pct-tw").textContent = `${Math.round(t.twPct * 100)}%`;
    document.getElementById("pct-eq").textContent = `${Math.round(t.eqPct * 100)}%`;
    document.getElementById("pct-mg").textContent = `${Math.round(t.mgPct * 100)}%`;

    document.getElementById("amt-au").textContent = formatMoney(auUsd, currentCurr);
    document.getElementById("amt-tw").textContent = formatMoney(twUsd, currentCurr);
    document.getElementById("amt-eq").textContent = formatMoney(eqUsd, currentCurr);
    document.getElementById("amt-mg").textContent = formatMoney(mgUsd, currentCurr);

    document.getElementById("stack-total-badge").textContent = formatMoney(totalUsd, currentCurr);
    document.getElementById("hero-budget-val").textContent = formatCompact(totalUsd, currentCurr);

    const c = CURRENCIES[currentCurr];
    const minRange = `${c.symbol}${((1200000 * c.rate) / 1000000).toFixed(2).replace(/\.?0+$/, "")}M`;
    const maxRange = `${c.symbol}${((2600000 * c.rate) / 1000000).toFixed(2).replace(/\.?0+$/, "")}M`;
    const heroSubEl = document.getElementById("hero-budget-sub");
    if (heroSubEl) {
      heroSubEl.textContent =
        currentLang === "zh"
          ? `三階段合拍預算模型（${minRange}–${maxRange}）`
          : `Tiered Co-Pro Model (${minRange}–${maxRange})`;
    }

    // Use of funds (20 / 42 / 16 / 14 / 8)
    document.getElementById("uof-atl").textContent = formatMoney(totalUsd * 0.20, currentCurr);
    document.getElementById("uof-au").textContent = formatMoney(totalUsd * 0.42, currentCurr);
    document.getElementById("uof-tw").textContent = formatMoney(totalUsd * 0.16, currentCurr);
    document.getElementById("uof-post").textContent = formatMoney(totalUsd * 0.14, currentCurr);
    document.getElementById("uof-cont").textContent = formatMoney(totalUsd * 0.08, currentCurr);

    // Equity simulator clamp & calc
    const slider = document.getElementById("equity-slider");
    slider.max = String(Math.round(eqUsd));
    if (Number(slider.value) > eqUsd) {
      slider.value = String(Math.round(eqUsd));
    }

    const commitUsd = Number(slider.value);
    const sharePct = (commitUsd / eqUsd) * 100;
    const recoupUsd = commitUsd * 1.2;

    document.getElementById("sim-input-display").textContent = formatMoney(commitUsd, currentCurr);
    document.getElementById("sim-tranche-pct").textContent = `${sharePct.toFixed(1)}%`;
    document.getElementById("sim-recoup-val").textContent = formatMoney(recoupUsd, currentCurr);

    let credit;
    if (currentLang === "zh") {
      credit = sharePct >= 45 ? "聯合監製 / 出品人 (EP)" : sharePct >= 20 ? "聯合製片 (Associate Producer)" : "天使投資特別鳴謝";
    } else {
      credit = sharePct >= 45 ? "Executive Producer" : sharePct >= 20 ? "Associate Producer" : "Production Investor Credit";
    }
    document.getElementById("sim-credit-tier").textContent = credit;
  }

  function initFinancingControls() {
    document.querySelectorAll(".tier-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTier = btn.getAttribute("data-tier") || "target";
        document.querySelectorAll(".tier-btn").forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        updateFinancingUI();
      });
    });

    document.querySelectorAll(".curr-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCurr = btn.getAttribute("data-curr") || "USD";
        document.querySelectorAll(".curr-btn").forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        updateFinancingUI();
      });
    });

    const slider = document.getElementById("equity-slider");
    if (slider) {
      slider.addEventListener("input", updateFinancingUI);
    }
  }

  // ------------------------------------------------------------------------
  // Inquiry Form Handling
  // ------------------------------------------------------------------------
  function initForm() {
    const form = document.getElementById("inquiry-form");
    const feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inq-name").value.trim();
      const org = document.getElementById("inq-org").value.trim();
      const email = document.getElementById("inq-email").value.trim();
      const role = document.getElementById("inq-role").value;
      const msg = document.getElementById("inq-msg").value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailValid) {
        feedback.hidden = false;
        feedback.style.borderColor = "#b5544a";
        feedback.style.background = "rgba(181, 84, 74, 0.16)";
        feedback.style.color = "#f6c8c3";
        feedback.textContent = currentLang === "zh"
          ? "請填寫您的姓名與有效的電子信箱。"
          : "Please enter your name and a valid email address.";
        return;
      }

      const subject = encodeURIComponent(`[Gold Mountain Pitch] ${role} Inquiry — ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nOrganization: ${org || "N/A"}\nEmail: ${email}\nTrack: ${role}\nBudget Tier Modeled: ${currentTier.toUpperCase()} (${currentCurr})\n\nNotes:\n${msg || "Requesting the 98-page screenplay (68 scenes) and pitch call."}`
      );
      const mailtoUrl = `mailto:wyattkidd@gmail.com?subject=${subject}&body=${body}`;

      feedback.hidden = false;
      feedback.style.borderColor = "#4d8b74";
      feedback.style.background = "rgba(77, 139, 116, 0.16)";
      feedback.style.color = "#bce3d3";
      feedback.innerHTML = currentLang === "zh"
        ? `已為您準備好聯繫摘要！請點擊 <a href="${mailtoUrl}" style="text-decoration:underline;color:#ebc87e;font-weight:700;">開啟郵件軟體寄送給 Ivan Chiou (wyattkidd@gmail.com)</a>，或直接複製上方資訊寄出。`
        : `Inquiry summary ready! Click <a href="${mailtoUrl}" style="text-decoration:underline;color:#ebc87e;font-weight:700;">Open Email to Ivan Chiou (wyattkidd@gmail.com)</a> to send directly from your mail client.`;
    });
  }

  // ------------------------------------------------------------------------
  // Scrollspy & Actions
  // ------------------------------------------------------------------------
  function initScrollspy() {
    const links = Array.from(document.querySelectorAll(".nav-links a"));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // ------------------------------------------------------------------------
  // Boot
  // ------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initLookbook();
    initFinancingControls();
    initForm();
    initScrollspy();

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "en" ? "zh" : "en");
      });
    }

    const printBtn = document.getElementById("print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    applyLanguage("en");
  });
})();
