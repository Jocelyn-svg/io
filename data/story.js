/* 由 tools/build_data.py 从 data/raw 自动生成，请勿手工修改；文案草稿也在该脚本里。*/
window.STORY_DATA = {
 "meta": {
  "draft": true,
  "brand": "刊名占位",
  "title": "第三条路\n（暂定名）",
  "dek": "药企和国家之外，患者自己推动的罕见病科研（暂定副题）",
  "byline": "数据：A1 A2 A3　文案：B2　网页与可视化：B1",
  "prompt": "这是一个关于**罕见病科研里的民间力量**的交互式报道：它既能催生突破，也可能酿成悲剧。",
  "selectHint": "开始阅读",
  "chapters": [
   {
    "id": "open",
    "label": "开篇",
    "title": "罕见病的现实"
   },
   {
    "id": "c1",
    "label": "01",
    "title": "目录里的希望",
    "sub": "医保的缓慢推进"
   },
   {
    "id": "c2",
    "label": "02",
    "title": "一个人点亮的黑暗",
    "sub": "蔡磊模式"
   },
   {
    "id": "c3",
    "label": "03",
    "title": "582万与7天",
    "sub": "监管缝隙"
   },
   {
    "id": "c4",
    "label": "04",
    "title": "散落的灯",
    "sub": "患者组织生态"
   },
   {
    "id": "c5",
    "label": "05",
    "title": "边界",
    "sub": "边界与追问"
   }
  ]
 },
 "perspectives": [
  {
   "id": "reader",
   "label": "读者"
  }
 ],
 "steps": [
  {
   "id": "reality",
   "chapter": "open",
   "title": "罕见病，并不罕见",
   "lead": "全球已知罕见病 7400 余种，影响超 4.2 亿人；在中国，这一群体不少于 2000 万，每年还新增超 20 万。",
   "blocks": [
    {
     "type": "numbers",
     "items": [
      {
       "prefix": "",
       "value": "7400",
       "unit": "余种",
       "label": "全球已知罕见病病种",
       "sub": "全球"
      },
      {
       "prefix": "超",
       "value": "4.2",
       "unit": "亿人",
       "label": "全球罕见病患者",
       "sub": "全球"
      },
      {
       "prefix": "约",
       "value": "2000",
       "unit": "万人",
       "label": "中国罕见病患者",
       "sub": "中国"
      },
      {
       "prefix": "超",
       "value": "20",
       "unit": "万人",
       "label": "中国每年新增患者",
       "sub": "中国"
      }
     ]
    },
    {
     "type": "numbers",
     "items": [
      {
       "prefix": "",
       "value": "207",
       "unit": "种",
       "label": "《罕见病目录》已收录病种",
       "sub": "第一批 121 种 + 第二批 86 种"
      },
      {
       "prefix": "",
       "value": "121",
       "unit": "种",
       "label": "已纳入国家医保的罕见病治疗药物",
       "sub": "2025 版 · 医保数智库口径"
      },
      {
       "prefix": "",
       "value": "13",
       "unit": "种",
       "label": "2025 年新版目录新增罕见病用药",
       "sub": "中国"
      }
     ]
    },
    {
     "type": "note",
     "text": "「已纳入医保的罕见病用药」有两种常见口径，不可混用：数智库口径为 **121种**，媒体口径为「90余种（覆盖约42个病种）」。本页统一采用可溯源的数智库口径。"
    }
   ],
   "sources": [
    {
     "label": "新华网",
     "url": "https://www.news.cn/politics/20260227/73172672bc9b424b9300ef7fdc717b6b/c.html"
    },
    {
     "label": "国家卫生健康委",
     "url": "https://www.gov.cn/lianbo/bumen/202507/content_7031427.htm"
    },
    {
     "label": "国家医保局医保数智库",
     "url": "https://www.nhsa.gov.cn/art/2026/8/8/art_14_21697.html"
    },
    {
     "label": "新华社",
     "url": "https://www.gov.cn/lianbo/bumen/202412/content_6991514.htm"
    }
   ],
   "notes": [
    "“已纳入医保罕见病用药”存在两种常见口径，不可混用：① 数智库官方口径（2025版）为121种——按国家卫健委两批《罕见病目录》的治疗药品，不含支持性用药，自2018年起逐年可溯源；② 媒体口径“90余种”为截至2024年底的报道数（覆盖约42个病种），2025年底新版目录后媒体更新为“超100种、覆盖超50病种”。"
   ],
   "scene": {
    "props": [
     "dna",
     "heart"
    ]
   },
   "kind": "panel",
   "n": 1
  },
  {
   "id": "stars",
   "chapter": "open",
   "title": "一盏一盏熄灭的星",
   "lead": "每一颗星，是一种罕见病。确诊之后，它能亮多久？按下播放，或拖动时间轴：有特效药且进了医保的，常亮；有特效药但没进医保的，时断时续，最终熄灭；无特效药的，按存活期熄灭。",
   "blocks": [
    {
     "type": "starfield",
     "axisMax": 80,
     "items": [
      {
       "name": "脊髓性肌萎缩症Ⅰ型（SMAⅠ型）",
       "short": "SMAⅠ型",
       "untreated": 0.5,
       "treated": 18,
       "rule": "steady",
       "drug": "是（诺西那生钠、利司扑兰、索伐瑞韦）",
       "insurance": "是（2021年诺西那生钠纳入）",
       "type": "自然病史 vs 治疗后（中位生存）",
       "note": "最常见的婴儿型SMA；治疗越早效果越好",
       "flag": "",
       "untreatedText": "多数2岁内死亡；死亡或永久通气中位约7.3个月",
       "treatedText": "多数可存活至成年，部分可独走；ENDEAR研究死亡风险较未治疗降63%（HR 0.37）",
       "source": "Orphanet https://www.orpha.net/en/disease/detail/83330 ；OJRD 2022 https://ojrd.biomedcentral.com/articles/10.1186/s13023-022-02455-x ；ENDEAR https://discovery.ucl.ac.uk/id/eprint/10046147/1/nejmoa1702752.pdf"
      },
      {
       "name": "肌萎缩侧索硬化（渐冻症/ALS）",
       "short": "渐冻症",
       "untreated": 4,
       "treated": 4.5,
       "rule": "fade",
       "drug": "有（利鲁唑、依达拉奉，仅延缓）",
       "insurance": "部分（利鲁唑已入医保）",
       "type": "中位生存期",
       "note": "约10%患者存活超10年；治疗仅延缓",
       "flag": "",
       "untreatedText": "发病后中位生存3-5年（约36-60个月）",
       "treatedText": "利鲁唑/依达拉奉仅延长数月至半年，无法治愈",
       "source": "NIH https://www.ninds.nih.gov/sites/default/files/migrate-documents/ALS_FactSheet-E_508C.pdf ；PMC https://pmc.ncbi.nlm.nih.gov/articles/PMC12180952/"
      },
      {
       "name": "血友病",
       "short": "血友病",
       "untreated": 30,
       "treated": 77,
       "rule": "steady",
       "drug": "是（凝血因子Ⅷ/Ⅸ、艾美赛珠单抗）",
       "insurance": "是",
       "type": "预期寿命",
       "note": "A/B型；治疗前后差异极大",
       "flag": "",
       "untreatedText": "无替代治疗历史上预期寿命约30岁",
       "treatedText": "规范凝血因子替代/艾美赛珠单抗治疗，预期寿命接近正常人群（高收入国家中位约77岁）",
       "source": "NCBI StatPearls https://www.ncbi.nlm.nih.gov/sites/books/NBK470265/"
      },
      {
       "name": "法布雷病",
       "short": "法布雷病",
       "untreated": 60,
       "treated": 77.5,
       "rule": "steady",
       "drug": "是（阿加糖酶α/β、pegunigalsidase alfa、米加司他）",
       "insurance": "是（阿加糖酶α 2022年1月起纳入）",
       "type": "中位生存/预期寿命",
       "note": "X连锁遗传；酶替代或伴侣治疗可延缓靶器官损伤",
       "flag": "",
       "untreatedText": "男性中位约58岁、女性约75岁（vs 一般人群74.7/80.0）；ERT前男性减少约20-25年，少有活过60岁",
       "treatedText": "ERT治疗5年男性中位生存升至77.5岁，接近一般人群",
       "source": "GeneReviews https://www.ncbi.nlm.nih.gov/books/NBK1292/ ；FOS注册研究 https://pmc.ncbi.nlm.nih.gov/articles/PMC9208147/ ；医保 https://www.nhsa.gov.cn/art/2024/4/12/art_14_12357.html"
      },
      {
       "name": "庞贝病",
       "short": "庞贝病",
       "untreated": 1,
       "treated": 4,
       "rule": "flicker",
       "drug": "是（阿糖苷酶α，ERT）",
       "insurance": "否（国家目录未纳入；江苏等地方保障）",
       "type": "自然病史 vs 治疗后",
       "note": "糖原贮积病Ⅱ型；婴儿型最重",
       "flag": "",
       "untreatedText": "婴儿型不治疗多在2岁内死亡（常1岁内，确诊后3-6个月）；晚发型进展较慢",
       "treatedText": "6月龄前、需通气前启动ERT，多数可改善生存；24月龄生存率约94%、36月龄约72%",
       "source": "GeneReviews https://www.ncbi.nlm.nih.gov/books/NBK1261/ ；PMC https://pmc.ncbi.nlm.nih.gov/articles/PMC9957634/ ；生存率 https://pmc.ncbi.nlm.nih.gov/articles/PMC10903525/ ；地方保障 https://app.xinhuanet.com/news/article.html?articleId=45514c2511be0b82ede0b1252a5e3455"
      },
      {
       "name": "戈谢病",
       "short": "戈谢病",
       "untreated": 5,
       "treated": null,
       "rule": "steady",
       "drug": "是（伊米苷酶/维拉苷酶α等ERT；酒石酸艾格司他SRT）",
       "insurance": "是（2023年酒石酸艾格司他入基本医保；ERT类未纳入；2025年维拉苷酶β入商保）",
       "type": "预期寿命（分型差异大）",
       "note": "1型非神经型最常见；3型累及神经",
       "flag": "",
       "untreatedText": "1型可长期生存但生活质量差；3型神经型多在儿童期死亡",
       "treatedText": "1型ERT/SRT治疗后接近正常寿命（巴西队列5年生存93%、10年89%）；3型20年生存约71%",
       "source": "StatPearls https://www.ncbi.nlm.nih.gov/books/NBK448080/ ；巴西队列 https://pmc.ncbi.nlm.nih.gov/articles/PMC11472179/ ；医保 https://www.news.cn/20231224/a87d9f93f2e04b1eb754945f68684e0b/c.html ；商保 https://www.gov.cn/lianbo/bumen/202512/content_7050535.htm"
      },
      {
       "name": "黏多糖贮积症（MPS）",
       "short": "MPS",
       "untreated": 9,
       "treated": 14,
       "rule": "flicker",
       "drug": "有（ERT、HSCT；但依洛硫酸酯酶α 2024年退出中国）",
       "insurance": "否（唯铭赞2024年退出中国；部分省市地方保障）",
       "type": "中位生存（重型）",
       "note": "分Ⅰ/Ⅱ/Ⅳ/Ⅵ等多型，重型预后差",
       "flag": "",
       "untreatedText": "重型Hurler（MPSⅠ）中位约8.7岁，多数10岁前死亡（不超过11-12岁）",
       "treatedText": "HSCT后5年生存率约64%（Hurler全组），成功移植者随访中位21岁仍存活；ERT可延缓",
       "source": "StatPearls https://www.ncbi.nlm.nih.gov/books/NBK532261/ ；MPS Society https://mpssociety.org.uk ；HSCT https://pmc.ncbi.nlm.nih.gov/articles/PMC7847591/ ；退市 https://www.news.cn/politics/2023-06/07/c_1129674728.htm"
      },
      {
       "name": "天使综合征",
       "short": "天使综合征",
       "untreated": null,
       "treated": null,
       "rule": "fade",
       "drug": "无",
       "insurance": "无",
       "type": "预期寿命",
       "note": "非退行性、非终末期疾病",
       "flag": "",
       "untreatedText": "预期寿命接近正常，多数活至成年乃至老年（最长记录83岁）",
       "treatedText": "无特效药，仅对症支持，寿命不受本质影响",
       "source": "StatPearls https://www.ncbi.nlm.nih.gov/books/NBK560870/ ；GeneReviews https://www.ncbi.nlm.nih.gov/books/NBK1144/"
      },
      {
       "name": "雷特综合征",
       "short": "雷特综合征",
       "untreated": 40,
       "treated": 40,
       "rule": "fade",
       "drug": "无（中国）",
       "insurance": "无",
       "type": "预期寿命",
       "note": "多为女性；呼吸并发症/猝死为主要死因",
       "flag": "",
       "untreatedText": "多数存活至中年（平均约40岁），>70%可活过45岁",
       "treatedText": "无特效药（trofinetide 2023美国获批，中国未上市）；仅对症",
       "source": "NINDS https://www.ninds.nih.gov/sites/default/files/2025-05/rett-syndrome.pdf ；StatPearls https://www.ncbi.nlm.nih.gov/sites/books/NBK482252/"
      },
      {
       "name": "尼曼-匹克病",
       "short": "尼曼-匹克病",
       "untreated": 3,
       "treated": 3,
       "rule": "fade",
       "drug": "部分（C型麦格司他；A/B型中国无）",
       "insurance": "是（C型麦格司他2020年1月起纳入，限C型）",
       "type": "自然病史（分型差异极大）",
       "note": "A/B型为酸性鞘磷脂酶缺乏，C型为脂质转运障碍",
       "flag": "",
       "untreatedText": "A型2-3岁死亡；B型可活至成年；C型婴幼儿发病多活不到学龄、晚发可至青少年或20多岁",
       "treatedText": "C型可用麦格司他延缓；A/B型中国无酶替代（国外olipudase alfa）",
       "source": "StatPearls https://www.ncbi.nlm.nih.gov/books/NBK556129/ ；MedlinePlus https://medlineplus.gov/ency/article/001207.htm ；医保 https://www.nhsa.gov.cn/art/2020/12/10/art_110_6950.html"
      },
      {
       "name": "大疱性表皮松解症",
       "short": "大疱性表皮松解症",
       "untreated": 0.5,
       "treated": 0.5,
       "rule": "fade",
       "drug": "无（中国）",
       "insurance": "无",
       "type": "预期寿命（分型差异极大）",
       "note": "分单纯型/交界型/营养不良型，轻重悬殊",
       "flag": "",
       "untreatedText": "重型交界型（JEB）平均预期寿命约6个月，极少活过1-2岁；重型隐性营养不良型（RDEB）多在30-50岁因鳞癌死亡；轻型接近正常",
       "treatedText": "无根治药，仅伤口护理；2023美国批准局部基因治疗（中国未上市）",
       "source": "StatPearls https://www.ncbi.nlm.nih.gov/books/NBK599531/ ；Pediatric Dermatology 2026 https://onlinelibrary.wiley.com/doi/10.1111/pde.70104"
      },
      {
       "name": "亨廷顿舞蹈症",
       "short": "亨廷顿舞蹈症",
       "untreated": 18,
       "treated": 18,
       "rule": "fade",
       "drug": "无（仅对症）",
       "insurance": "无（对症药部分入医保）",
       "type": "发病后中位生存期",
       "note": "常染色体显性遗传；多在35-40岁发病",
       "flag": "表中数值列为 55（平均死亡年龄），此处按同行文字的 15–18 年取 18 年",
       "untreatedText": "发病后中位生存15-18年（范围5->25年），平均死亡年龄约54-55岁",
       "treatedText": "无疾病修饰药物，仅对症；不改变病程",
       "source": "GeneReviews https://www.ncbi.nlm.nih.gov/books/NBK1305/ ；MSD手册 https://www.msdmanuals.cn/professional/neurologic-disorders/movement-and-cerebellar-disorders/huntington-disease"
      },
      {
       "name": "威尔逊病",
       "short": "威尔逊病",
       "untreated": 40,
       "treated": null,
       "rule": "steady",
       "drug": "是（青霉胺、曲恩汀、锌剂）",
       "insurance": "是",
       "type": "预期寿命",
       "note": "铜代谢障碍；早诊早治关键",
       "flag": "",
       "untreatedText": "不治疗致死，多在30-40岁前死亡（中位预期寿命约40岁，部分资料称30岁前）",
       "treatedText": "青霉胺/曲恩汀螯合+锌剂规范治疗，预后良好，接近正常寿命",
       "source": "StatPearls https://ncbi.nlm.nih.gov/books/NBK441990/ ；MSD手册 https://www.merckmanuals.com/en-gb/professional/nutritional-disorders/mineral-deficiency-and-toxicity/wilson-disease"
      }
     ]
    },
    {
     "type": "note",
     "text": "13 种病取自数据组整理的存活期表。「不治疗」是自然病史，「治疗」是当前标准治疗；不同病种分别以中位生存期或预期寿命表述，取的是代表性重型或经典型，分型之间差异极大。「正常」指预期寿命接近一般人群，星不会熄灭。有特效药但未入医保的两种（庞贝病、黏多糖贮积症），从不治疗存活期起开始闪烁，到治疗存活期熄灭。"
    }
   ],
   "sources": [
    {
     "label": "SMAⅠ型：Orphanet",
     "url": "https://www.orpha.net/en/disease/detail/83330"
    },
    {
     "label": "渐冻症：NIH",
     "url": "https://www.ninds.nih.gov/sites/default/files/migrate-documents/ALS_FactSheet-E_508C.pdf"
    },
    {
     "label": "血友病：NCBI StatPearls",
     "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK470265/"
    },
    {
     "label": "法布雷病：GeneReviews",
     "url": "https://www.ncbi.nlm.nih.gov/books/NBK1292/"
    },
    {
     "label": "庞贝病：GeneReviews",
     "url": "https://www.ncbi.nlm.nih.gov/books/NBK1261/"
    },
    {
     "label": "戈谢病：StatPearls",
     "url": "https://www.ncbi.nlm.nih.gov/books/NBK448080/"
    },
    {
     "label": "MPS：StatPearls",
     "url": "https://www.ncbi.nlm.nih.gov/books/NBK532261/"
    },
    {
     "label": "天使综合征：StatPearls",
     "url": "https://www.ncbi.nlm.nih.gov/books/NBK560870/"
    },
    {
     "label": "雷特综合征：NINDS",
     "url": "https://www.ninds.nih.gov/sites/default/files/2025-05/rett-syndrome.pdf"
    },
    {
     "label": "尼曼-匹克病：StatPearls",
     "url": "https://www.ncbi.nlm.nih.gov/books/NBK556129/"
    },
    {
     "label": "大疱性表皮松解症：StatPearls",
     "url": "https://www.ncbi.nlm.nih.gov/books/NBK599531/"
    },
    {
     "label": "亨廷顿舞蹈症：GeneReviews",
     "url": "https://www.ncbi.nlm.nih.gov/books/NBK1305/"
    },
    {
     "label": "威尔逊病：StatPearls",
     "url": "https://ncbi.nlm.nih.gov/books/NBK441990/"
    }
   ],
   "notes": [
    "存活期由数据组逐病种整理自 Orphanet、GeneReviews、StatPearls、NINDS 及各项注册研究，每一项的出处见上方来源列表。星何时熄灭按“有特效药”“是否入医保”两列判定：「有特效药」指能改变病程，仅对症延缓的（如渐冻症）按无特效药处理。"
   ],
   "scene": {
    "props": [
     "lamp"
    ],
    "fx": "light"
   },
   "kind": "panel",
   "n": 2
  },
  {
   "id": "insurance-drugs",
   "chapter": "c1",
   "title": "目录在变长",
   "lead": "从2018年到2025年，纳入国家医保的罕见病治疗药物从39种增加到121种，7年间增长了2倍多。",
   "blocks": [
    {
     "type": "combo",
     "years": [
      2018,
      2019,
      2020,
      2021,
      2022,
      2023,
      2024,
      2025
     ],
     "total": [
      39,
      48,
      61,
      69,
      83,
      98,
      111,
      121
     ],
     "added": [
      39,
      9,
      13,
      8,
      14,
      15,
      13,
      10
     ],
     "unit": "种",
     "caption": "柱高是当年医保目录里的罕见病治疗药物总数；深色是此前已有的，亮色是当年新增。"
    }
   ],
   "sources": [
    {
     "label": "国家医保局医保数智库专栏",
     "url": "https://www.nhsa.gov.cn/art/2026/8/8/art_14_21697.html"
    }
   ],
   "notes": [
    "药品数来自国家医保局「医保数智库」的逐年口径：按两批《罕见病目录》（207 种）的治疗药品统计，不含支持性用药，2018 年起逐年可溯源。覆盖病种数与药品数是两种口径；2018 年第一批目录 5 月才印发，当年没有公开的权威病种数。"
   ],
   "scene": {
    "props": [
     "shield",
     "hospital"
    ]
   },
   "kind": "panel",
   "n": 3
  },
  {
   "id": "insurance-diseases",
   "chapter": "c1",
   "title": "被覆盖的病种，和一道口径的断层",
   "lead": "有医保用药覆盖的病种也在增加。但这条曲线在 2023 年有一处必须说明的断点：那年 9 月第二批《罕见病目录》印发，统计范围从第一批的 121 种扩大到两批 207 种。2022 到 2023 的跃升，含有口径扩大的因素，并非纯新增。",
   "blocks": [
    {
     "type": "line",
     "data": [
      {
       "x": "2019",
       "y": 19,
       "mark": ""
      },
      {
       "x": "2020",
       "y": 23,
       "mark": ""
      },
      {
       "x": "2021",
       "y": 26,
       "mark": ""
      },
      {
       "x": "2022",
       "y": 27,
       "mark": ""
      },
      {
       "x": "2023",
       "y": 56,
       "mark": ""
      },
      {
       "x": "2024",
       "y": 50,
       "mark": "~"
      },
      {
       "x": "2025",
       "y": 50,
       "mark": "+"
      }
     ],
     "breakBefore": 4,
     "breakNote": "口径切换：第一批目录 121 种 → 两批目录 207 种",
     "max": 60,
     "unit": "种",
     "caption": "医保目录涉及的罕见病病种数。2024 年为「50 余个」（约数），2025 年为「超 50 种」（下限），均按 50 绘制。"
    },
    {
     "type": "dotgrid",
     "cols": 23,
     "groups": [
      {
       "count": 50,
       "color": "#f3d7a1",
       "label": "有医保用药覆盖的病种（超 50 种，按下限绘制）"
      },
      {
       "count": 157,
       "color": "#4c5c8f",
       "label": "《目录》内其余病种"
      }
     ],
     "caption": "《罕见病目录》的 207 种病里，有医保用药覆盖的只有 50 余种；其余 150 余种，在目录里，却还没有药能报销。"
    }
   ],
   "sources": [
    {
     "label": "陈畅《我国罕见病药物保障政策及医保目录收载情况分析》，《中国药业》2023 年第 10 期",
     "url": ""
    },
    {
     "label": "2023 年病种数「56」的出处",
     "url": "https://www.nhc.gov.cn/wjw/tia/202408/8a23101e4feb486bbbc03776560d844c.shtml"
    },
    {
     "label": "2024 年病种数「~50」的出处",
     "url": "https://www.nhsa.gov.cn/art/2025/12/24/art_14_19118.html"
    },
    {
     "label": "2025 年病种数「50+」的出处",
     "url": "https://www.news.cn/politics/20251216/b1b1a214e94c42d0a1ab03dfed3656b1/c.html"
    }
   ],
   "notes": [
    "覆盖病种数的口径在 2023 年切换：2019–2022 年按第一批目录 121 种统计，2023 年 9 月第二批目录印发后按两批 207 种统计，所以 2022 到 2023 的跃升不是纯新增。各年出处不同（见上方来源），2024 与 2025 两年只有约数。"
   ],
   "scene": {
    "props": [
     "bill",
     "calendar"
    ]
   },
   "kind": "panel",
   "n": 4
  },
  {
   "id": "catalog",
   "chapter": "c1",
   "title": "207 种，全篇的分母",
   "lead": "我国先后于2018年、2023年公布两批罕见病目录，共纳入207种罕见病。这是“罕见病在中国不再罕见”的制度起点，也是全篇统计的分母。",
   "blocks": [
    {
     "type": "catalog",
     "cols": 23,
     "groups": [
      {
       "label": "第一批（2018 年）",
       "count": 121,
       "color": "#d1c3e3"
      },
      {
       "label": "第二批（2023 年）",
       "count": 86,
       "color": "#f0b49d"
      }
     ],
     "items": [
      {
       "g": 0,
       "name": "21-羟化酶缺乏症",
       "en": "21-Hydroxylase Deficiency",
       "n": 1
      },
      {
       "g": 0,
       "name": "白化病",
       "en": "Albinism",
       "n": 2
      },
      {
       "g": 0,
       "name": "Alport 综合征",
       "en": "Alport Syndrome",
       "n": 3
      },
      {
       "g": 0,
       "name": "肌萎缩侧索硬化",
       "en": "Amyotrophic Lateral Sclerosis",
       "n": 4
      },
      {
       "g": 0,
       "name": "Angelman 氏症候群（天使综合征）",
       "en": "Angelman Syndrome",
       "n": 5
      },
      {
       "g": 0,
       "name": "精氨酸酶缺乏症",
       "en": "Arginase Deficiency",
       "n": 6
      },
      {
       "g": 0,
       "name": "热纳综合征（窒息性胸腔失养症）",
       "en": "Asphyxiating Thoracic Dystrophy (Jeune Syndrome)",
       "n": 7
      },
      {
       "g": 0,
       "name": "非典型溶血性尿毒症",
       "en": "Atypical Hemolytic Uremic Syndrome",
       "n": 8
      },
      {
       "g": 0,
       "name": "自身免疫性脑炎",
       "en": "Autoimmune Encephalitis",
       "n": 9
      },
      {
       "g": 0,
       "name": "自身免疫性垂体炎",
       "en": "Autoimmune Hypophysitis",
       "n": 10
      },
      {
       "g": 0,
       "name": "自身免疫性胰岛素受体病",
       "en": "Autoimmune Insulin Receptopathy (Type B insulin resistance)",
       "n": 11
      },
      {
       "g": 0,
       "name": "β-酮硫解酶缺乏症",
       "en": "Beta-ketothiolase Deficiency",
       "n": 12
      },
      {
       "g": 0,
       "name": "生物素酶缺乏症",
       "en": "Biotinidase Deficiency",
       "n": 13
      },
      {
       "g": 0,
       "name": "心脏离子通道病",
       "en": "Cardic Ion Channelopathies",
       "n": 14
      },
      {
       "g": 0,
       "name": "原发性肉碱缺乏症",
       "en": "Carnitine Deficiency",
       "n": 15
      },
      {
       "g": 0,
       "name": "Castleman病",
       "en": "Castleman Disease",
       "n": 16
      },
      {
       "g": 0,
       "name": "腓骨肌萎缩症",
       "en": "Charcot-Marie-Tooth Disease",
       "n": 17
      },
      {
       "g": 0,
       "name": "瓜氨酸血症",
       "en": "Citrullinemia",
       "n": 18
      },
      {
       "g": 0,
       "name": "先天性肾上腺发育不良",
       "en": "Congenital Adrenal Hypoplasia",
       "n": 19
      },
      {
       "g": 0,
       "name": "先天性高胰岛素性低血糖血症",
       "en": "Congenital Hyperinsulinemic Hypoglycemia",
       "n": 20
      },
      {
       "g": 0,
       "name": "先天性肌无力综合征",
       "en": "Congenital Myasthenic Syndrome",
       "n": 21
      },
      {
       "g": 0,
       "name": "先天性肌强直（非营养不良性肌强直综合征）",
       "en": "Congenital Myotonia Syndrome (Non-Dystrophic Myotonia, NDM)",
       "n": 22
      },
      {
       "g": 0,
       "name": "先天性脊柱侧弯",
       "en": "Congenital Scoliosis",
       "n": 23
      },
      {
       "g": 0,
       "name": "冠状动脉扩张病",
       "en": "Coronary Artery Ectasia",
       "n": 24
      },
      {
       "g": 0,
       "name": "先天性纯红细胞再生障碍性贫血",
       "en": "Diamond-Blackfan Anemia",
       "n": 25
      },
      {
       "g": 0,
       "name": "Erdheim-Chester病",
       "en": "Erdheim-Chester Disease",
       "n": 26
      },
      {
       "g": 0,
       "name": "法布雷病",
       "en": "Fabry Disease",
       "n": 27
      },
      {
       "g": 0,
       "name": "家族性地中海热",
       "en": "Familial Mediterranean Fever",
       "n": 28
      },
      {
       "g": 0,
       "name": "范可尼贫血",
       "en": "Fanconi Anemia",
       "n": 29
      },
      {
       "g": 0,
       "name": "半乳糖血症",
       "en": "Galactosemia",
       "n": 30
      },
      {
       "g": 0,
       "name": "戈谢病",
       "en": "Gaucher's Disease",
       "n": 31
      },
      {
       "g": 0,
       "name": "全身型重症肌无力",
       "en": "Generalized Myasthenia Gravis",
       "n": 32
      },
      {
       "g": 0,
       "name": "Gitelman 综合征",
       "en": "Gitelman Syndrome",
       "n": 33
      },
      {
       "g": 0,
       "name": "戊二酸血症I型",
       "en": "Glutaric Acidemia Type I",
       "n": 34
      },
      {
       "g": 0,
       "name": "糖原累积病（I型、Ⅱ型）",
       "en": "Glycogen Storage Disease (Type I、II)",
       "n": 35
      },
      {
       "g": 0,
       "name": "血友病",
       "en": "Hemophilia",
       "n": 36
      },
      {
       "g": 0,
       "name": "肝豆状核变性",
       "en": "Hepatolenticular Degeneration(Wilson Disease)",
       "n": 37
      },
      {
       "g": 0,
       "name": "遗传性血管性水肿",
       "en": "Hereditary Angioedema (HAE)",
       "n": 38
      },
      {
       "g": 0,
       "name": "遗传性大疱性表皮松解症",
       "en": "Hereditary Epidermolysis Bullosa",
       "n": 39
      },
      {
       "g": 0,
       "name": "遗传性果糖不耐受症",
       "en": "Hereditary Fructose Intolerance",
       "n": 40
      },
      {
       "g": 0,
       "name": "遗传性低镁血症",
       "en": "Hereditary Hypomagnesemia",
       "n": 41
      },
      {
       "g": 0,
       "name": "遗传性多发脑梗死性痴呆",
       "en": "Hereditary Multi-infarct Dementia (CADASIL)",
       "n": 42
      },
      {
       "g": 0,
       "name": "遗传性痉挛性截瘫",
       "en": "Hereditary Spastic Paraplegia",
       "n": 43
      },
      {
       "g": 0,
       "name": "全羧化酶合成酶缺乏症",
       "en": "Holocarboxylase Synthetase Deficiency",
       "n": 44
      },
      {
       "g": 0,
       "name": "同型半胱氨酸血症",
       "en": "Homocysteinemia",
       "n": 45
      },
      {
       "g": 0,
       "name": "纯合子家族性高胆固醇血症",
       "en": "Homozygous Hypercholesterolemia",
       "n": 46
      },
      {
       "g": 0,
       "name": "亨廷顿舞蹈病",
       "en": "Huntington Disease",
       "n": 47
      },
      {
       "g": 0,
       "name": "HHH综合征",
       "en": "Hyperornithinaemia-Hyperammonaemia-Homocitrullinuria Syndrome",
       "n": 48
      },
      {
       "g": 0,
       "name": "高苯丙氨酸血症",
       "en": "Hyperphenylalaninemia",
       "n": 49
      },
      {
       "g": 0,
       "name": "低碱性磷酸酶血症",
       "en": "Hypophosphatasia",
       "n": 50
      },
      {
       "g": 0,
       "name": "低磷性佝偻病",
       "en": "Hypophosphatemic Rickets",
       "n": 51
      },
      {
       "g": 0,
       "name": "特发性心肌病",
       "en": "Idiopathic Cardiomyopathy",
       "n": 52
      },
      {
       "g": 0,
       "name": "特发性低促性腺激素性性腺功能减退症",
       "en": "Idiopathic Hypogonadotropic Hypogonadism",
       "n": 53
      },
      {
       "g": 0,
       "name": "特发性肺动脉高压",
       "en": "Idiopathic Pulmonary Arterial Hypertension",
       "n": 54
      },
      {
       "g": 0,
       "name": "特发性肺纤维化",
       "en": "Idiopathic Pulmonary Fibrosis",
       "n": 55
      },
      {
       "g": 0,
       "name": "IgG4相关性疾病",
       "en": "IgG4 related Disease",
       "n": 56
      },
      {
       "g": 0,
       "name": "先天性胆汁酸合成障碍",
       "en": "Inborn Errors of Bile Acid Synthesis",
       "n": 57
      },
      {
       "g": 0,
       "name": "异戊酸血症",
       "en": "Isovaleric Acidemia",
       "n": 58
      },
      {
       "g": 0,
       "name": "卡尔曼综合征",
       "en": "Kallmann Syndrome",
       "n": 59
      },
      {
       "g": 0,
       "name": "朗格汉斯组织细胞增生症",
       "en": "Langerhans Cell Histiocytosis",
       "n": 60
      },
      {
       "g": 0,
       "name": "莱伦氏综合征",
       "en": "Laron Syndrome",
       "n": 61
      },
      {
       "g": 0,
       "name": "Leber遗传性视神经病变",
       "en": "Leber Hereditary Optic Neuropathy",
       "n": 62
      },
      {
       "g": 0,
       "name": "长链3-羟酰基辅酶A脱氢酶缺乏症",
       "en": "Long Chain 3-hydroxyacyl-CoA Dehydrogenase Deficiency",
       "n": 63
      },
      {
       "g": 0,
       "name": "淋巴管肌瘤病",
       "en": "Lymphangioleiomyomatosis (LAM)",
       "n": 64
      },
      {
       "g": 0,
       "name": "赖氨酸尿蛋白不耐受症",
       "en": "Lysinuric Protein Intolerance",
       "n": 65
      },
      {
       "g": 0,
       "name": "溶酶体酸性脂肪酶缺乏症",
       "en": "Lysosomal Acid Lipase Deficiency",
       "n": 66
      },
      {
       "g": 0,
       "name": "枫糖尿症",
       "en": "Maple Syrup Urine Disease",
       "n": 67
      },
      {
       "g": 0,
       "name": "马凡综合征",
       "en": "Marfan Syndrome",
       "n": 68
      },
      {
       "g": 0,
       "name": "McCune-Albrigh综合征",
       "en": "McCune-Albright Syndrome",
       "n": 69
      },
      {
       "g": 0,
       "name": "中链酰基辅酶A脱氢酶缺乏症",
       "en": "Medium Chain Acyl-CoA Dehydrogenase Deficiency",
       "n": 70
      },
      {
       "g": 0,
       "name": "甲基丙二酸血症",
       "en": "Methylmalonic Academia",
       "n": 71
      },
      {
       "g": 0,
       "name": "线粒体脑肌病",
       "en": "Mitochodrial Encephalomyopathy",
       "n": 72
      },
      {
       "g": 0,
       "name": "黏多糖贮积症",
       "en": "Mucopolysaccharidosis",
       "n": 73
      },
      {
       "g": 0,
       "name": "多灶性运动神经病",
       "en": "Multifocal Motor Neuropathy",
       "n": 74
      },
      {
       "g": 0,
       "name": "多种酰基辅酶A脱氢酶缺乏症",
       "en": "Multiple Acyl-CoA Dehydrogenase Deficiency",
       "n": 75
      },
      {
       "g": 0,
       "name": "多发性硬化",
       "en": "Multiple Sclerosis",
       "n": 76
      },
      {
       "g": 0,
       "name": "多系统萎缩",
       "en": "Multiple System Atrophy",
       "n": 77
      },
      {
       "g": 0,
       "name": "肌强直性营养不良",
       "en": "Myotonic Dystrophy",
       "n": 78
      },
      {
       "g": 0,
       "name": "N-乙酰谷氨酸合成酶缺乏症",
       "en": "N-acetylglutamate Synthase Deficiency",
       "n": 79
      },
      {
       "g": 0,
       "name": "新生儿糖尿病",
       "en": "Neonatal Diabetes Mellitus",
       "n": 80
      },
      {
       "g": 0,
       "name": "视神经脊髓炎",
       "en": "Neuromyelitis Optica",
       "n": 81
      },
      {
       "g": 0,
       "name": "尼曼匹克病",
       "en": "Niemann-Pick Disease",
       "n": 82
      },
      {
       "g": 0,
       "name": "非综合征性耳聋",
       "en": "Non-Syndromic Deafness",
       "n": 83
      },
      {
       "g": 0,
       "name": "Noonan综合征",
       "en": "Noonan Syndrome",
       "n": 84
      },
      {
       "g": 0,
       "name": "鸟氨酸氨甲酰基转移酶缺乏症",
       "en": "Ornithine Transcarbamylase Deficiency",
       "n": 85
      },
      {
       "g": 0,
       "name": "成骨不全症（脆骨病）",
       "en": "Osteogenesis Imperfecta (Brittle Bone Disease)",
       "n": 86
      },
      {
       "g": 0,
       "name": "帕金森病（青年型、早发型）",
       "en": "Parkinson Disease (Young-onset, Early-onset)",
       "n": 87
      },
      {
       "g": 0,
       "name": "阵发性睡眠性血红蛋白尿",
       "en": "Paroxysmal Nocturnal Hemoglobinuria",
       "n": 88
      },
      {
       "g": 0,
       "name": "黑斑息肉综合征",
       "en": "Peutz-Jeghers Syndrome",
       "n": 89
      },
      {
       "g": 0,
       "name": "苯丙酮尿症",
       "en": "Phenylketonuria",
       "n": 90
      },
      {
       "g": 0,
       "name": "POEMS综合征",
       "en": "POEMS Syndrome",
       "n": 91
      },
      {
       "g": 0,
       "name": "卟啉病",
       "en": "Porphyria",
       "n": 92
      },
      {
       "g": 0,
       "name": "Prader-Willi综合征",
       "en": "Prader-Willi Syndrome",
       "n": 93
      },
      {
       "g": 0,
       "name": "原发性联合免疫缺陷",
       "en": "Primary Combined Immune Deficiency",
       "n": 94
      },
      {
       "g": 0,
       "name": "原发性遗传性肌张力不全",
       "en": "Primary Hereditary Dystonia",
       "n": 95
      },
      {
       "g": 0,
       "name": "原发性轻链型淀粉样变",
       "en": "Primary Light Chain Amyloidosis",
       "n": 96
      },
      {
       "g": 0,
       "name": "进行性家族性肝内胆汁淤积症",
       "en": "Progressive Familial Intrahepatic Cholestasis",
       "n": 97
      },
      {
       "g": 0,
       "name": "进行性肌营养不良",
       "en": "Progressive Muscular Dystrophy",
       "n": 98
      },
      {
       "g": 0,
       "name": "丙酸血症",
       "en": "Propionic Acidemia",
       "n": 99
      },
      {
       "g": 0,
       "name": "肺泡蛋白沉积症",
       "en": "Pulmonary Alveolar Proteinosis",
       "n": 100
      },
      {
       "g": 0,
       "name": "肺囊性纤维化",
       "en": "Pulmonary Cystic Fibrosis",
       "n": 101
      },
      {
       "g": 0,
       "name": "视网膜色素变性",
       "en": "Retinitis Pigmentosa",
       "n": 102
      },
      {
       "g": 0,
       "name": "视网膜母细胞瘤",
       "en": "Retinoblastoma",
       "n": 103
      },
      {
       "g": 0,
       "name": "重症先天性粒细胞缺乏症",
       "en": "Severe Congenital Neutropenia",
       "n": 104
      },
      {
       "g": 0,
       "name": "婴儿严重肌阵挛性癫痫(Dravet综合征)",
       "en": "Severe Myoclonic Epilepsy in Infancy (Dravet Syndrome)",
       "n": 105
      },
      {
       "g": 0,
       "name": "镰刀型细胞贫血病",
       "en": "Sickle Cell Disease",
       "n": 106
      },
      {
       "g": 0,
       "name": "Silver-Russell综合征",
       "en": "Silver-Russell Syndrome",
       "n": 107
      },
      {
       "g": 0,
       "name": "谷固醇血症",
       "en": "Sitosterolemia",
       "n": 108
      },
      {
       "g": 0,
       "name": "脊髓延髓肌萎缩症（肯尼迪病）",
       "en": "Spinal and Bulbar Muscular Atrophy (Kennedy Disease)",
       "n": 109
      },
      {
       "g": 0,
       "name": "脊髓性肌萎缩症",
       "en": "Spinal Muscular Atrophy",
       "n": 110
      },
      {
       "g": 0,
       "name": "脊髓小脑性共济失调",
       "en": "Spinocerebellar Ataxia",
       "n": 111
      },
      {
       "g": 0,
       "name": "系统性硬化症",
       "en": "Systemic Sclerosis",
       "n": 112
      },
      {
       "g": 0,
       "name": "四氢生物蝶呤缺乏症",
       "en": "Tetrahydrobiopterin Deficiency",
       "n": 113
      },
      {
       "g": 0,
       "name": "结节性硬化症",
       "en": "Tuberous Sclerosis Complex",
       "n": 114
      },
      {
       "g": 0,
       "name": "原发性酪氨酸血症",
       "en": "Tyrosinemia",
       "n": 115
      },
      {
       "g": 0,
       "name": "极长链酰基辅酶A脱氢酶缺乏症",
       "en": "Very Long Chain Acyl-CoA Dehydrogenase Deficiency",
       "n": 116
      },
      {
       "g": 0,
       "name": "威廉姆斯综合征",
       "en": "Williams Syndrome",
       "n": 117
      },
      {
       "g": 0,
       "name": "湿疹血小板减少伴免疫缺陷综合征",
       "en": "Wiskott-Aldrich Syndrome",
       "n": 118
      },
      {
       "g": 0,
       "name": "X-连锁无丙种球蛋白血症",
       "en": "X-linked Agammaglobulinemia",
       "n": 119
      },
      {
       "g": 0,
       "name": "X-连锁肾上腺脑白质营养不良",
       "en": "X-linked Adrenoleukodystrophy",
       "n": 120
      },
      {
       "g": 0,
       "name": "X-连锁淋巴增生症",
       "en": "X-linked Lymphoproliferative Disease",
       "n": 121
      },
      {
       "g": 1,
       "name": "软骨发育不全",
       "en": "Achondroplasia",
       "n": 1
      },
      {
       "g": 1,
       "name": "获得性血友病",
       "en": "Acquired hemophilia",
       "n": 2
      },
      {
       "g": 1,
       "name": "肢端肥大症",
       "en": "Acromegaly",
       "n": 3
      },
      {
       "g": 1,
       "name": "成人斯蒂尔病",
       "en": "Adult-onset Still disease",
       "n": 4
      },
      {
       "g": 1,
       "name": "Alagille综合征",
       "en": "Alagille syndrome",
       "n": 5
      },
      {
       "g": 1,
       "name": "α-1-抗胰蛋白酶缺乏症",
       "en": "Alpha-1-antitrypsin deficiency",
       "n": 6
      },
      {
       "g": 1,
       "name": "ANCA相关性血管炎",
       "en": "ANCA-associated vasculitis",
       "n": 7
      },
      {
       "g": 1,
       "name": "Bardet-Biedl 综合征",
       "en": "Bardet-Biedl syndrome",
       "n": 8
      },
      {
       "g": 1,
       "name": "白塞病/贝赫切特综合征",
       "en": "Behçet's disease",
       "n": 9
      },
      {
       "g": 1,
       "name": "蓝色橡皮疱样痣",
       "en": "Blue rubber bleb nevus",
       "n": 10
      },
      {
       "g": 1,
       "name": "CDKL5缺乏症",
       "en": "CDKL5-deficiency disorder",
       "n": 11
      },
      {
       "g": 1,
       "name": "无脉络膜症",
       "en": "Choroideremia",
       "n": 12
      },
      {
       "g": 1,
       "name": "慢性炎性脱髓鞘性多发性神经根神经病",
       "en": "Chronic inflammatory demyelinating polyneuropathy",
       "n": 13
      },
      {
       "g": 1,
       "name": "肾透明细胞肉瘤",
       "en": "Clear cell sarcoma of kidney",
       "n": 14
      },
      {
       "g": 1,
       "name": "冷凝集素病",
       "en": "Cold agglutinin disease",
       "n": 15
      },
      {
       "g": 1,
       "name": "先天性胆道闭锁",
       "en": "Congenital biliary atresia",
       "n": 16
      },
      {
       "g": 1,
       "name": "先天性凝血因子VII缺乏症",
       "en": "Congenital factor VII deficiency",
       "n": 17
      },
      {
       "g": 1,
       "name": "冷吡啉（冷炎素）相关周期性综合征/NLRP3相关自身炎症性疾病",
       "en": "Cryopyrin associated periodic syndrome/ NLRP3-associated systemic autoinflammatory disease",
       "n": 18
      },
      {
       "g": 1,
       "name": "皮肤神经内分泌癌（梅克尔细胞癌）",
       "en": "Cutaneous neuroendocrine carcinoma(Merkel cell carcinoma)",
       "n": 19
      },
      {
       "g": 1,
       "name": "皮肤T细胞淋巴瘤",
       "en": "Cutaneous T-cell lymphomas",
       "n": 20
      },
      {
       "g": 1,
       "name": "胱氨酸贮积症",
       "en": "Cystinosis",
       "n": 21
      },
      {
       "g": 1,
       "name": "隆突性皮肤纤维肉瘤",
       "en": "Dermatofibrosarcoma protuberans",
       "n": 22
      },
      {
       "g": 1,
       "name": "嗜酸性粒细胞性胃肠炎",
       "en": "Eosinophilic gastroenteritis",
       "n": 23
      },
      {
       "g": 1,
       "name": "上皮样肉瘤",
       "en": "Epithelioid sarcoma",
       "n": 24
      },
      {
       "g": 1,
       "name": "面肩肱型肌营养不良症",
       "en": "Facioscapulohumeral muscular dystrophy",
       "n": 25
      },
      {
       "g": 1,
       "name": "家族性噬血细胞淋巴组织细胞增生症",
       "en": "Familial hemophagocytic lymphohistiocytosis",
       "n": 26
      },
      {
       "g": 1,
       "name": "家族性腺瘤性息肉病",
       "en": "Familial adenomatous polyposis",
       "n": 27
      },
      {
       "g": 1,
       "name": "进行性骨化性纤维发育不良",
       "en": "Fibrodysplasia ossificans progressiva",
       "n": 28
      },
      {
       "g": 1,
       "name": "脆性X综合征",
       "en": "Fragile X syndrome",
       "n": 29
      },
      {
       "g": 1,
       "name": "神经节苷脂贮积症",
       "en": "Gangliosidosis",
       "n": 30
      },
      {
       "g": 1,
       "name": "胃肠胰神经内分泌肿瘤",
       "en": "Gastroenteropancreatic neuroendocrine neoplasm",
       "n": 31
      },
      {
       "g": 1,
       "name": "胃肠间质瘤",
       "en": "Gastrointestinal stromal tumor",
       "n": 32
      },
      {
       "g": 1,
       "name": "泛发性脓疱型银屑病",
       "en": "Generalized pustular psoriasis",
       "n": 33
      },
      {
       "g": 1,
       "name": "遗传性甲状旁腺功能减退症",
       "en": "Genetic hypoparathyroidism",
       "n": 34
      },
      {
       "g": 1,
       "name": "巨细胞动脉炎",
       "en": "Giant cell arteritis",
       "n": 35
      },
      {
       "g": 1,
       "name": "骨巨细胞瘤",
       "en": "Giant cell tumor of bone",
       "n": 36
      },
      {
       "g": 1,
       "name": "血小板无力症",
       "en": "Glanzmann thrombasthenia",
       "n": 37
      },
      {
       "g": 1,
       "name": "胶质母细胞瘤",
       "en": "Glioblastoma",
       "n": 38
      },
      {
       "g": 1,
       "name": "高林综合征",
       "en": "Gorlin syndrome",
       "n": 39
      },
      {
       "g": 1,
       "name": "化脓性汗腺炎",
       "en": "Hidradenitis suppurativa",
       "n": 40
      },
      {
       "g": 1,
       "name": "早老症",
       "en": "Hutchinson-Gilford progeria syndrome",
       "n": 41
      },
      {
       "g": 1,
       "name": "炎性肌纤维母细胞瘤",
       "en": "Inflammatory myofibroblastic tumor",
       "n": 42
      },
      {
       "g": 1,
       "name": "Leber先天性黑矇",
       "en": "Leber congenital amaurosis",
       "n": 43
      },
      {
       "g": 1,
       "name": "Lennox-Gastaut 综合征",
       "en": "Lennox-Gastaut syndrome",
       "n": 44
      },
      {
       "g": 1,
       "name": "角膜缘干细胞缺乏症",
       "en": "Limbal stem cell deficiency",
       "n": 45
      },
      {
       "g": 1,
       "name": "恶性高热",
       "en": "Malignant hyperthermia",
       "n": 46
      },
      {
       "g": 1,
       "name": "恶性胸膜间皮瘤",
       "en": "Malignant pleural mesothelioma",
       "n": 47
      },
      {
       "g": 1,
       "name": "黑色素瘤",
       "en": "Melanoma",
       "n": 48
      },
      {
       "g": 1,
       "name": "异染性脑白质营养不良",
       "en": "Metachromatic leukodystrophy",
       "n": 49
      },
      {
       "g": 1,
       "name": "单基因非综合征性肥胖",
       "en": "Monogenic non-syndromic obesity",
       "n": 50
      },
      {
       "g": 1,
       "name": "多发性内分泌腺瘤病",
       "en": "Multiple endocrine neoplasia",
       "n": 51
      },
      {
       "g": 1,
       "name": "发作性睡病",
       "en": "Narcolepsy",
       "n": 52
      },
      {
       "g": 1,
       "name": "神经母细胞瘤",
       "en": "Neuroblastoma",
       "n": 53
      },
      {
       "g": 1,
       "name": "神经纤维瘤病",
       "en": "Neurofibromatosis",
       "n": 54
      },
      {
       "g": 1,
       "name": "神经元蜡样脂褐质沉积症",
       "en": "Neuronal ceroid lipofuscinosis",
       "n": 55
      },
      {
       "g": 1,
       "name": "神经营养性角膜炎",
       "en": "Neurotrophic keratitis",
       "n": 56
      },
      {
       "g": 1,
       "name": "骨肉瘤",
       "en": "Osteosarcoma",
       "n": 57
      },
      {
       "g": 1,
       "name": "天疱疮",
       "en": "Pemphigus",
       "n": 58
      },
      {
       "g": 1,
       "name": "新生儿持续肺动脉高压",
       "en": "Persistent pulmonary hypertension of the newborn",
       "n": 59
      },
      {
       "g": 1,
       "name": "嗜铬细胞瘤",
       "en": "Pheochromocytoma",
       "n": 60
      },
      {
       "g": 1,
       "name": "PIK3CA相关过度生长综合征",
       "en": "PIK3CA related overgrowth syndrome",
       "n": 61
      },
      {
       "g": 1,
       "name": "真性红细胞增多症",
       "en": "Polycythaemia vera",
       "n": 62
      },
      {
       "g": 1,
       "name": "原发性胆汁性胆管炎",
       "en": "Primary biliary cholangitis",
       "n": 63
      },
      {
       "g": 1,
       "name": "原发性生长激素缺乏症",
       "en": "Primary growth hormone deficiency",
       "n": 64
      },
      {
       "g": 1,
       "name": "原发性胰岛素样生长因子-1缺乏症",
       "en": "Primary IGF1 deficiency",
       "n": 65
      },
      {
       "g": 1,
       "name": "原发性免疫缺陷",
       "en": "Primary immunodeficiency",
       "n": 66
      },
      {
       "g": 1,
       "name": "原发性骨髓纤维化",
       "en": "Primary myelofibrosis",
       "n": 67
      },
      {
       "g": 1,
       "name": "原发性硬化性胆管炎",
       "en": "Primary sclerosing cholangitis",
       "n": 68
      },
      {
       "g": 1,
       "name": "进行性纤维化性间质性肺疾病",
       "en": "Progressive fibrosing interstitial lung disease",
       "n": 69
      },
      {
       "g": 1,
       "name": "复发性心包炎",
       "en": "Recurrent pericarditis",
       "n": 70
      },
      {
       "g": 1,
       "name": "早产儿视网膜病",
       "en": "Retinopathy of prematurity",
       "n": 71
      },
      {
       "g": 1,
       "name": "Rett综合征",
       "en": "Rett syndrome",
       "n": 72
      },
      {
       "g": 1,
       "name": "短肠综合征",
       "en": "Short bowel syndrome",
       "n": 73
      },
      {
       "g": 1,
       "name": "全身型幼年特发性关节炎",
       "en": "Systemic juvenile idiopathic arthritis",
       "n": 74
      },
      {
       "g": 1,
       "name": "系统性肥大细胞增多症",
       "en": "Systemic mastocytosis",
       "n": 75
      },
      {
       "g": 1,
       "name": "大动脉炎/多发性大动脉炎",
       "en": "Takayasu arteritis",
       "n": 76
      },
      {
       "g": 1,
       "name": "腱鞘巨细胞瘤/色素沉着绒毛结节性滑膜炎",
       "en": "Tenosynovial giant cell tumor/Pigmented villonodular synovitis",
       "n": 77
      },
      {
       "g": 1,
       "name": "地中海贫血（重型）",
       "en": "Thalassemia major",
       "n": 78
      },
      {
       "g": 1,
       "name": "血栓性血小板减少性紫癜",
       "en": "Thrombotic thrombocytopenic purpura",
       "n": 79
      },
      {
       "g": 1,
       "name": "转甲状腺素蛋白淀粉样变性",
       "en": "Transthyretin amyloidosis",
       "n": 80
      },
      {
       "g": 1,
       "name": "肿瘤坏死因子受体相关周期性综合征",
       "en": "Tumor necrosis factor receptor associated periodic syndrome",
       "n": 81
      },
      {
       "g": 1,
       "name": "肿瘤相关骨软化症",
       "en": "Tumor-induced osteomalacia",
       "n": 82
      },
      {
       "g": 1,
       "name": "Von Hippel-Lindau综合征",
       "en": "Von Hippel-Lindau syndrome",
       "n": 83
      },
      {
       "g": 1,
       "name": "血管性血友病Ⅲ型",
       "en": "Von Willebrand disease type3",
       "n": 84
      },
      {
       "g": 1,
       "name": "华氏巨球蛋白血症/淋巴浆细胞淋巴瘤",
       "en": "Waldenström macroglobulinemia/ Lymphoplasmacytic lymphoma",
       "n": 85
      },
      {
       "g": 1,
       "name": "West综合征/婴儿痉挛综合征",
       "en": "West syndrome/Infantile spasms syndrome",
       "n": 86
      }
     ]
    }
   ],
   "sources": [
    {
     "label": "国家卫生健康委：中国已收录罕见病病种",
     "url": "http://www.nhc.gov.cn/wjw/c100175/201806/049e945e6c8044c5b4cb6b4aa19ad98e.shtml"
    }
   ],
   "scene": {
    "props": [
     "calendar",
     "dna"
    ]
   },
   "kind": "panel",
   "n": 5
  },
  {
   "id": "network",
   "chapter": "c1",
   "title": "一张覆盖所有省份的诊疗协作网",
   "lead": "2019年我国建立全国罕见病诊疗协作网，首批324家医院；2024年调整后增至419家，覆盖全国所有省份。本表收录调整后全部419家医院名单。",
   "blocks": [
    {
     "type": "numbers",
     "items": [
      {
       "value": "419",
       "unit": "家",
       "label": "协作网医院",
       "sub": "2019 年首批 324 家"
      },
      {
       "value": "32",
       "unit": "个",
       "label": "省级行政单元",
       "sub": "含新疆生产建设兵团"
      },
      {
       "value": "1",
       "unit": "家",
       "label": "国家级牵头医院",
       "sub": "中国医学科学院北京协和医院"
      },
      {
       "value": "32",
       "unit": "家",
       "label": "省级牵头医院",
       "sub": "成员医院 384 家"
      }
     ]
    },
    {
     "type": "bars",
     "categories": [
      "河北省",
      "江西省",
      "广东省",
      "北京市",
      "内蒙古自治区",
      "辽宁省",
      "黑龙江省",
      "上海市",
      "浙江省",
      "安徽省",
      "福建省",
      "山东省",
      "河南省",
      "湖南省",
      "广西壮族自治区",
      "四川省",
      "贵州省",
      "云南省",
      "甘肃省",
      "吉林省",
      "新疆维吾尔自治区",
      "江苏省",
      "湖北省",
      "山西省",
      "重庆市",
      "新疆生产建设兵团",
      "天津市",
      "宁夏回族自治区",
      "陕西省",
      "海南省",
      "青海省",
      "西藏自治区"
     ],
     "series": [
      {
       "name": "医院数",
       "values": [
        16,
        16,
        16,
        15,
        15,
        15,
        15,
        15,
        15,
        15,
        15,
        15,
        15,
        15,
        15,
        15,
        15,
        15,
        15,
        14,
        14,
        13,
        12,
        11,
        11,
        11,
        10,
        10,
        8,
        7,
        7,
        3
       ],
       "color": "#d1c3e3"
      }
     ],
     "dense": true,
     "unit": "家",
     "max": 16
    }
   ],
   "sources": [
    {
     "label": "国家卫健委 2024.2.28 通知（419 家全名单）",
     "url": "https://hjb.bjyxh.org.cn/News/Detail/2139"
    },
    {
     "label": "新华网（另源）",
     "url": "https://www.news.cn/government/20241021/1a9cd523e4e40fba15ac6998187ef9d/c.html"
    }
   ],
   "notes": [
    "2019年首批324家（1家国家级+32家省级牵头+291家成员）；2024年2月国家卫健委调整为419家（新增110家、退出15家），覆盖全国所有省份。本表为调整后419家全名单。"
   ],
   "scene": {
    "props": [
     "hospital",
     "shield"
    ]
   },
   "kind": "panel",
   "n": 6
  },
  {
   "id": "cai-numbers",
   "chapter": "c2",
   "title": "一个人，和一张两万人的病友网络",
   "lead": "蔡磊发起的“渐愈互助之家”，如今是一组可以被核实的数字。下图为数据组逐条核实后的最新可查明数据，括号里是此前流传的旧数：",
   "blocks": [
    {
     "type": "numbers",
     "items": [
      {
       "value": "2.2",
       "unit": "万",
       "prefix": "超",
       "label": "平台汇聚的渐冻症患者",
       "sub": "原数据 1.8 万"
      },
      {
       "value": "300",
       "unit": "个",
       "prefix": "超",
       "label": "推动的药物管线与治疗路径",
       "sub": "原数据「近 300」"
      },
      {
       "value": "30",
       "unit": "余条",
       "label": "实现临床转化的管线及技术",
       "sub": "原数据「30+」"
      },
      {
       "value": "1",
       "unit": "亿元",
       "prefix": "超",
       "label": "六年累计科研投入",
       "sub": "其中 2024–2025 年超 8000 万元"
      }
     ]
    },
    {
     "type": "text",
     "text": "2019年，确诊渐冻症后的蔡磊开始以患者身份介入药物研发，尝试连接分散的患者、科研机构、医院和医药企业。据国家神经疾病医学中心2026年11月20日发布的信息，蔡磊发起成立的“渐愈互助之家”已汇聚超过2.2万名渐冻症患者，累计推动超过300个药物管线与治疗路径，其中30余条管线及技术实现临床转化。患者组织参与药物研发的背后，是持续的资金投入。蔡磊在2026年初披露，六年来为攻克渐冻症累计投入超过1亿元，仅2024年至2025年，他与团队的科研投入就超过8000万元。值得注意的是，支撑这一科研体系的重要资金来源，并非传统的社会公益捐赠，而是直播电商。根据蔡磊团队2025年公开财务审计报告，2024年至2025年，“破冰驿站”直播间累计提供科研资金10889.83万元。蔡磊在2026年接受央视采访时表示，近三年的团队运营及科研资金主要由直播间提供，社会爱心捐款约为500万元。"
    }
   ],
   "sources": [
    {
     "label": "国家神经疾病医学中心——《关爱渐冻，携手破冰：华山医院联合渐愈互助之家举办渐冻症病友交流会》（2026-11-20）",
     "url": "https://ncnd.huashan.org.cn/cv/news/detail/4094.html"
    },
    {
     "label": "《每日经济新闻》——蔡磊独家专访（2026-01-01）",
     "url": "https://www.nbd.com.cn/articles/2026-01-01/4204641.html"
    }
   ],
   "scene": {
    "props": [
     "microscope",
     "dna"
    ]
   },
   "kind": "panel",
   "n": 7
  },
  {
   "id": "cai-money",
   "chapter": "c2",
   "title": "钱从哪里来",
   "lead": "支撑这套科研体系的资金，主要不是社会公益捐赠，而是直播间。根据蔡磊团队 2025 年公开财务审计报告，2024 年 1 月至 2025 年底，“破冰驿站”直播间累计提供科研资金 10,889.83 万元；蔡磊在接受央视采访时表示，社会爱心捐款约为 500 万元。",
   "blocks": [
    {
     "type": "split",
     "parts": [
      {
       "value": 10889.83,
       "label": "直播间提供的科研资金",
       "color": "#f3d7a1",
       "note": "2024.1.1 – 2025.12.31"
      },
      {
       "value": 500,
       "label": "社会爱心捐款",
       "color": "#f0b49d",
       "note": "约"
      }
     ],
     "unit": "万元",
     "caption": "两段按同一比例绘制，直播间资金约为社会捐赠的 21.8 倍。"
    }
   ],
   "sources": [
    {
     "label": "蔡磊团队2025年公开财务审计报告。2026年6月，澎湃新闻发布《再访蔡磊：每天工作12小时，只有死亡才能让我停下》，转引了该财务审计报告的数据。（2025）",
     "url": "https://m.thepaper.cn/newsDetail_forward_33387857"
    },
    {
     "label": "央视新闻《相对论》栏目采访（2026年11月）",
     "url": "https://www.sina.cn/news/detail/5368387229974693.html"
    }
   ],
   "scene": {
    "props": [
     "bill"
    ],
    "fx": "coin"
   },
   "kind": "panel",
   "n": 8
  },
  {
   "id": "rag-timeline",
   "chapter": "c2",
   "title": "RAG-17：从 6 个人开始",
   "lead": "RAG-17 是蔡磊团队参与推动的在研药物之一：一款小干扰 RNA（siRNA）药物，针对由 SOD1 基因突变引起的渐冻症。三年半里，它走过了这些节点：",
   "blocks": [
    {
     "type": "timeline",
     "items": [
      {
       "date": "2023.3",
       "short": "获得孤儿药\n资格认定",
       "label": "获得孤儿药资格认定",
       "detail": "获得美国FDA孤儿药资格认定。孤儿药是用于预防、诊断或治疗罕见病的药物，资格认定并不等于批准上市。"
      },
      {
       "date": "2024.4",
       "short": "成立\n联合实验室",
       "label": "成立联合实验室",
       "detail": "蔡磊与中美瑞康成立渐冻症药物开发联合实验室，开展药物研发合作。"
      },
      {
       "date": "2024.5",
       "short": "获得临床\n试验许可",
       "label": "获得临床试验许可",
       "detail": "获得中国国家药品监督管理局药品审评中心的临床试验许可。"
      },
      {
       "date": "2025.3",
       "short": "进入Ⅰ期\n临床试验",
       "label": "进入Ⅰ期临床试验",
       "detail": "完成Ⅰ期临床试验首例患者给药，蔡磊团队为项目提供资金、患者招募及临床资源支持。"
      },
      {
       "date": "2026.1",
       "short": "进入Ⅱ期\n临床试验",
       "label": "进入Ⅱ期临床试验",
       "detail": "开始进一步评估药物的安全性和有效性。"
      },
      {
       "date": "2026.7.15",
       "short": "成果发表于\n《Nature Medicine》",
       "label": "研究成果发表于国际顶级医学期刊",
       "detail": "《Nature Medicine》发表RAG-17首次人体Ⅰ期临床试验研究，涉及6名SOD1型渐冻症患者。"
      },
      {
       "date": "2026.8.6",
       "short": "Ⅱ期临床\n取得新进展",
       "label": "Ⅱ期临床试验取得新进展",
       "detail": "中美瑞康宣布完成Ⅱ期临床试验各组患者入组及首次给药。"
      }
     ]
    }
   ],
   "sources": [
    {
     "label": "Nature Medicine原始论文",
     "url": "https://www.nature.com/articles/s41591-026-04491-7"
    },
    {
     "label": "中美瑞康2026年4月21日官方公告",
     "url": "https://www.ractigen.com/ractigen-therapeutics-presents-positive-phase-i-data-for-rag-17-in-sod1-als-at-the-2026-aan-annual-meeting-demonstrating-81-reduction-in-neurofilament-light-chain/"
    },
    {
     "label": "中美瑞康2026年8月6日官方公告",
     "url": "https://www.prnewswire.com/news-releases/ractigen-therapeutics-announces-completion-of-enrollment-and-first-dosing-in-phase-ii-clinical-trial-of-rag-17-for-sod1-als-302844916.html"
    },
    {
     "label": "ClinicalTrials.gov NCT05903690",
     "url": "https://clinicaltrials.gov/study/NCT05903690"
    },
    {
     "label": "ClinicalTrials.gov NCT06556394",
     "url": "https://clinicaltrials.gov/study/NCT06556394"
    }
   ],
   "scene": {
    "props": [
     "pill",
     "microscope"
    ]
   },
   "kind": "panel",
   "n": 9
  },
  {
   "id": "rag-trials",
   "chapter": "c2",
   "title": "三项临床试验，三种证据分量",
   "lead": "从 6 名患者参与的探索性临床研究，到随机对照试验和多中心临床验证。但生物标志物水平下降并不等于疾病治愈，药物的长期安全性和临床疗效仍有待进一步验证。",
   "blocks": [
    {
     "type": "bars",
     "categories": [
      "脑脊液 SOD1 蛋白降幅",
      "血浆 NfL 降幅"
     ],
     "series": [
      {
       "name": "首次人体Ⅰ期",
       "values": [
        62.5,
        57.0
       ],
       "displays": [
        "56%—69%",
        "52%—62%"
       ],
       "color": "#f3d7a1"
      },
      {
       "name": "注册性Ⅰ期",
       "values": [
        58.1,
        81.2
       ],
       "displays": [
        "最大降幅58.1%",
        "最大降幅81.2%"
       ],
       "color": "#f0b49d"
      }
     ],
     "unit": "%",
     "max": 100,
     "caption": "首次人体Ⅰ期是两个队列的区间，条形按区间中点绘制，标注的是原始区间；注册性Ⅰ期是初步盲态分析的最大降幅。两项试验设计不同，不能直接比较疗效。"
    },
    {
     "type": "table",
     "head": [
      "对比维度",
      "首次人体Ⅰ期临床试验",
      "注册性Ⅰ期临床试验",
      "Ⅱ期临床试验"
     ],
     "rows": [
      {
       "cells": [
        "启动时间",
        "2023年6月",
        "2024年12月",
        "2026年1月13日"
       ]
      },
      {
       "cells": [
        "试验性质",
        "研究者发起的探索性临床研究（IIT）",
        "药企发起的注册临床试验",
        "药企发起的注册临床试验"
       ]
      },
      {
       "cells": [
        "发起主体",
        "北京天坛医院",
        "中美瑞康",
        "中美瑞康"
       ]
      },
      {
       "cells": [
        "受试者类型",
        "SOD1基因突变型渐冻症患者",
        "SOD1基因突变型渐冻症患者",
        "SOD1基因突变型渐冻症患者"
       ]
      },
      {
       "cells": [
        "受试者人数",
        "6人",
        "20人",
        "暂未披露实际入组总人数"
       ]
      },
      {
       "cells": [
        "研究中心",
        "单中心",
        "多中心",
        "多中心（5家医院）"
       ]
      },
      {
       "cells": [
        "是否设置安慰剂组",
        "否",
        "是",
        "是"
       ]
      },
      {
       "cells": [
        "研究设计",
        "开放标签、剂量递增",
        "随机、双盲、安慰剂对照",
        "随机、双盲、安慰剂对照"
       ]
      },
      {
       "cells": [
        "剂量设计",
        "多次递增剂量",
        "单次递增剂量（SAD）",
        "多次递增剂量（MAD）"
       ]
      },
      {
       "cells": [
        "给药方式",
        "多次鞘内注射",
        "单次鞘内注射",
        "多次鞘内注射"
       ]
      },
      {
       "cells": [
        "研究目的",
        "初步探索人体安全性、耐受性及治疗效果",
        "进一步评估安全性、耐受性及药物作用，为注册开发积累证据",
        "评估重复给药的安全性、耐受性及初步疗效"
       ]
      },
      {
       "cells": [
        "脑脊液SOD1蛋白降幅",
        "56%—69%",
        "最大降幅58.1%",
        "暂未公布"
       ]
      },
      {
       "cells": [
        "血浆NfL降幅",
        "52%—62%",
        "最大降幅81.2%",
        "暂未公布"
       ]
      },
      {
       "cells": [
        "严重不良事件",
        "0例",
        "初步披露为0例",
        "暂未公布"
       ]
      },
      {
       "cells": [
        "最新研究进展",
        "2026年7月15日，完整研究成果发表于《Nature Medicine》",
        "2026年4月21日，企业公布初步盲态分析结果",
        "2026年8月6日，完成全部队列患者入组及首次给药"
       ]
      },
      {
       "cells": [
        "临床试验登记编号",
        "NCT05903690",
        "NCT06556394",
        "NCT06556394"
       ]
      },
      {
       "cells": [
        "数据备注",
        "样本量较小，无安慰剂对照，不能据此确认临床疗效",
        "数据为初步盲态分析结果，不能与首次人体试验直接比较疗效",
        "与注册性Ⅰ期属于同一个Ⅰ/Ⅱ期临床研发项目，尚未公布完整研究结果"
       ]
      }
     ]
    }
   ],
   "sources": [
    {
     "label": "Nature Medicine原始论文",
     "url": "https://www.nature.com/articles/s41591-026-04491-7"
    },
    {
     "label": "中美瑞康2026年4月21日官方公告",
     "url": "https://www.ractigen.com/ractigen-therapeutics-presents-positive-phase-i-data-for-rag-17-in-sod1-als-at-the-2026-aan-annual-meeting-demonstrating-81-reduction-in-neurofilament-light-chain/"
    },
    {
     "label": "中美瑞康2026年8月6日官方公告",
     "url": "https://www.prnewswire.com/news-releases/ractigen-therapeutics-announces-completion-of-enrollment-and-first-dosing-in-phase-ii-clinical-trial-of-rag-17-for-sod1-als-302844916.html"
    }
   ],
   "notes": [
    "由蔡磊团队参与推动的国产渐冻症在研药物RAG-17，正在从探索性临床研究走向更大规模的临床验证。",
    "2026年7月15日，国际医学期刊《Nature Medicine》发表了RAG-17首次人体临床试验的研究成果。研究纳入6名SOD1基因突变型渐冻症患者，分为两个队列开展最长240天的临床研究。与治疗前相比，两个队列患者的脑脊液SOD1蛋白水平分别下降69%和56%，反映神经轴突损伤的血浆神经丝轻链水平分别下降62%和52%。研究期间未报告严重不良事件。",
    "另一项纳入20名受试者的随机、双盲、安慰剂对照Ⅰ期临床试验也公布了初步结果。其中，150mg剂量队列的脑脊液SOD1蛋白水平最大降幅达到58.1%，180mg剂量队列的血浆神经丝轻链水平下降81.2%。相关数据仍为盲态分析结果。",
    "2026年8月6日，药物研发企业中美瑞康宣布，RAG-17已完成Ⅱ期临床试验各队列患者入组及首次给药，进入进一步评估阶段。",
    "从6名患者参与的探索性临床研究，到随机对照试验和多中心临床验证，RAG-17为罕见病创新药研发提供了一个观察样本。但生物标志物水平下降并不等于疾病治愈，药物的长期安全性和临床疗效仍有待进一步验证。"
   ],
   "scene": {
    "props": [
     "dna",
     "calendar"
    ]
   },
   "kind": "panel",
   "n": 10
  },
  {
   "id": "modes",
   "chapter": "c2",
   "title": "三种力量，三条研发路径",
   "lead": "推动一款罕见病药物问世，至少有三种组织方式：药企主导、国家主导，以及患者主导。它们的资金来源、驱动力和局限都不一样。点击一种模式，看它的十一个维度。",
   "blocks": [
    {
     "type": "modes",
     "names": [
      "药企主导型",
      "国家主导型",
      "患者主导型"
     ],
     "drive": [
      "临床需求与商业回报",
      "公共健康与社会利益",
      "未被满足的治疗需求"
     ],
     "case": [
      "Spinraza",
      "MMA-101",
      "RAG-17患者参与推动案例"
     ],
     "dims": [
      {
       "name": "资源配置机制",
       "values": [
        "市场机制",
        "公共投入",
        "患者及社会力量"
       ]
      },
      {
       "name": "发起主体",
       "values": [
        "制药企业",
        "政府、国家科研资助机构",
        "患者、患者家庭、患者组织"
       ]
      },
      {
       "name": "核心驱动力",
       "values": [
        "临床需求与商业回报",
        "公共健康与社会利益",
        "未被满足的治疗需求"
       ]
      },
      {
       "name": "项目启动依据",
       "values": [
        "市场规模、研发成本、预期收益",
        "医学价值、公共需求、国家科研方向",
        "患者生存需求及技术可行性"
       ]
      },
      {
       "name": "主要资金来源",
       "values": [
        "企业资本、风险投资",
        "财政投入、国家科研基金",
        "个人资金、社会捐赠、自主筹资"
       ]
      },
      {
       "name": "研发执行主体",
       "values": [
        "药企及合作机构",
        "高校、医院、科研院所及药企",
        "合作药企、医院及科研机构"
       ]
      },
      {
       "name": "资金持续机制",
       "values": [
        "药品销售、技术授权",
        "财政预算、科研项目持续资助",
        "公益筹资、商业筹资、风险公益"
       ]
      },
      {
       "name": "主要优势",
       "values": [
        "完整的药物开发与商业化能力",
        "可以支持市场吸引力不足的研究",
        "能主动推动被忽视的疾病研发"
       ]
      },
      {
       "name": "主要局限",
       "values": [
        "部分罕见病难以获得立项",
        "公共资源有限、成果转化存在难度",
        "依赖患者资源与组织能力"
       ]
      },
      {
       "name": "典型药物或项目",
       "values": [
        "Spinraza",
        "MMA-101",
        "RAG-17患者参与推动案例"
       ]
      },
      {
       "name": "其他代表案例",
       "values": [
        "企业自主研发的孤儿药",
        "国家自然科学基金罕见病专项、Vamorolone",
        "GM2患者家庭、囊性纤维化基金会"
       ]
      }
     ],
     "notes": [
      "2024年8月1日，《中国医药报》刊发的《合力打通罕见病药品自主研发之路》明确指出，国内部分药企倾向于选择患者群体较大、存在适应证拓展机会的罕见病药物。",
      "根据国家药监局药审中心《中国新药注册临床试验进展年度报告（2023年）》数据，2023年中国罕见病药物注册临床试验集中于五大治疗领域（75.6%），其他领域仅24.4%，这五大治疗领域包括抗肿瘤药物、血液系统疾病、神经系统疾病、呼吸系统疾病及抗过敏药物、风湿性疾病及免疫药物。",
      "美国1983年出台《孤儿药法案》（Orphan Drug Act），通过政策激励提高制药企业研发罕见病药物的积极性。\n美国FDA现行孤儿药资格认定对应的激励措施包括临床试验税收优惠、部分申请费用减免，以及药物获批后可能获得的七年市场独占期。",
      "2024年9月12日，国家自然科学基金委员会发布了《2024年度国家自然科学基金指南引导类原创探索计划项目——“罕见病诊疗新策略及新机制”项目指南》。\n这是中国国家力量直接支持罕见病研究的重要官方依据。",
      "展示设计"
     ]
    }
   ],
   "sources": [
    {
     "label": "国家药监局药审中心《中国新药注册临床试验进展年度报告（2023年）》",
     "url": ""
    },
    {
     "label": "《中国医药报》2024 年 8 月 1 日《合力打通罕见病药品自主研发之路》",
     "url": ""
    },
    {
     "label": "美国 1983 年《孤儿药法案》（Orphan Drug Act）",
     "url": ""
    },
    {
     "label": "国家自然科学基金委员会 2024 年度项目指南（2024 年 9 月 12 日发布）",
     "url": ""
    }
   ],
   "scene": {
    "props": [
     "dna",
     "shield"
    ]
   },
   "kind": "panel",
   "n": 11
  },
  {
   "id": "event",
   "chapter": "c3",
   "title": "仇子龙事件：一条时间线",
   "lead": "一个患儿家庭主动找到科学家，希望为女儿开发个体化基因编辑疗法，并表示愿意承担研发费用。2025 年 3 月 24 日，6 岁的小美接受了针对其特定基因变异的个体化基因编辑治疗；3 月 31 日，她经抢救无效死亡，距离治疗仅 7 天。以下是数据组整理的全部 31 个节点，每一条都标注了信息来源。",
   "blocks": [
    {
     "type": "stages",
     "person": "人物介绍",
     "intro": "上海交通大学医学院松江研究院原资深研究员，长期从事孤独症、神经发育障碍及基因治疗研究。2016年，其团队的转基因猴研究入选当年中国科学十大进展。2026年11月，因涉事基因编辑研究中的违规问题受到开除处分。",
     "stages": [
      {
       "title": "第一阶段：确诊与患者家庭主动推动研发",
       "nodes": [
        {
         "date": "2023年3月",
         "title": "小美被诊断为全面发育迟缓",
         "detail": "幼儿园老师发现小美的语言及其他能力发展落后于同龄儿童，建议父母带她就医。随后，基因检测发现其CHD3基因存在致病性变异，指向斯奈德斯·布洛克-坎波综合征。当时小美约4岁。",
         "source": "Science与Retraction Watch联合调查、中国科学报",
         "hot": false
        },
        {
         "date": "2023年7月",
         "title": "患儿父母主动联系仇子龙",
         "detail": "小美父母通过病友交流群了解到仇子龙的研究，主动与其取得联系，希望为女儿开发个体化基因编辑疗法，并表示愿意承担相应的研发费用。双方随后进行线下沟通，讨论研发可能性、费用及安全风险。",
         "source": "上海市调查处置工作组通报、Science",
         "hot": false
        },
        {
         "date": "2023年7月26日",
         "title": "启动个体化药物设计，家庭开始提供研发资金",
         "detail": "据《南方周末》获得的聊天记录及转账资料，仇子龙与家属沟通基因编辑药物设计事宜。家属随后向复旦大学教育发展基金会定向捐赠50万元。该笔捐赠金额后来得到官方调查确认。",
         "source": "南方周末、上海市调查处置工作组通报",
         "hot": false
        },
        {
         "date": "2023年8月",
         "title": "进一步确定动物实验验证需求",
         "detail": "据家属提供的沟通记录，研发团队向其说明，相关基因编辑技术需要通过动物实验进一步验证其可行性。",
         "source": "南方周末",
         "hot": false
        },
        {
         "date": "2023年11月",
         "title": "杨侃参与项目，承担具体实验工作",
         "detail": "仇子龙推荐杨侃参与相关实验研究。据《南方周末》获得的聊天记录，仇子龙还提出由患者家庭承担部分科研人员费用。",
         "source": "南方周末",
         "hot": false
        }
       ]
      },
      {
       "title": "第二阶段：临床前研究与人体试验筹备",
       "nodes": [
        {
         "date": "2024年4月",
         "title": "研发费用增加，家庭面临资金压力",
         "detail": "据《Science》与Retraction Watch查阅的录音和转账资料，小美父亲与杨侃进一步商谈项目费用，并表达了对不断增加的研发支出的担忧。",
         "source": "Science与Retraction Watch联合调查",
         "hot": false
        },
        {
         "date": "2024年11月",
         "title": "家属关注其他基因治疗研究的死亡风险",
         "detail": "据《南方周末》获得的微信聊天记录，仇子龙曾向小美父母转发国外一项雷特综合征基因治疗临床试验中患者死亡的消息，家属对此表示担忧。",
         "source": "南方周末",
         "hot": false
        },
        {
         "date": "2024年12月21日",
         "title": "研究团队向Nature投稿",
         "detail": "仇子龙团队将相关临床前研究成果提交《Nature》。仇子龙为末位通讯作者，杨侃为第一作者。该投稿日期由2026年11月官方调查通报确认。",
         "source": "上海市调查处置工作组通报",
         "hot": false
        },
        {
         "date": "2025年1月2日",
         "title": "新华医院伦理委员会批准开展临床研究",
         "detail": "医院伦理委员会同意开展该项基因编辑临床研究。后续官方调查认定，伦理委员会在前期毒理学、安全性证据不足且要求补充的资料尚未补齐的情况下，仍批准开展研究，未充分履行伦理审查职责。",
         "source": "上海市调查处置工作组通报",
         "hot": false
        },
        {
         "date": "2025年1月",
         "title": "研究团队向家属展示已投稿的动物研究论文",
         "detail": "据《Science》查阅的微信记录，仇子龙将已经投稿的论文稿件发送给小美父母，介绍此前的动物实验研究进展。",
         "source": "Science与Retraction Watch联合调查",
         "hot": false
        },
        {
         "date": "2025年2月17日",
         "title": "动物毒理研究报告出现重要安全性信号",
         "detail": "据《Science》获得的毒理研究报告，接受相关试验的4只猴子均出现中度至重度肝损伤，其中1只还出现肾损伤。后续官方调查确认，仇子龙团队未及时将2025年2月完成的动物安全性报告结果告知新华医院临床研究负责人，导致相关预警信号未得到充分重视。",
         "source": "Science与Retraction Watch联合调查、上海市调查处置工作组通报",
         "hot": false
        },
        {
         "date": "2025年2月20日",
         "title": "患儿家属签署知情同意书",
         "detail": "官方调查确认，知情同意书披露了可能出现的严重并发症和不良事件，但没有重点告知死亡风险，知情同意存在缺陷。",
         "source": "上海市调查处置工作组通报",
         "hot": false
        }
       ]
      },
      {
       "title": "第三阶段：人体试验、患儿死亡与研究终止",
       "nodes": [
        {
         "date": "2025年3月23日",
         "title": "患儿入住新华医院",
         "detail": "据《Science》调查报道，小美及其父母在人体试验前一天入住医院，为接受实验性基因编辑治疗做准备。",
         "source": "Science与Retraction Watch联合调查",
         "hot": false
        },
        {
         "date": "2025年3月24日",
         "title": "小美接受实验性基因编辑治疗",
         "detail": "6岁的小美在上海交通大学医学院附属新华医院接受针对其特定CHD3基因变异的个体化基因编辑治疗。",
         "source": "上海市调查处置工作组通报",
         "hot": false
        },
        {
         "date": "2025年3月下旬",
         "title": "治疗后出现严重不良反应",
         "detail": "患儿治疗后出现发热、肾功能损害等异常，病情随后恶化，被转入重症监护室接受抢救。不同报道对部分症状的具体出现日期存在差异。",
         "source": "Science、南方周末",
         "hot": false
        },
        {
         "date": "2025年3月31日",
         "title": "患儿经抢救无效死亡",
         "detail": "小美经抢救无效死亡，距离接受实验性基因编辑治疗仅7天。",
         "source": "上海市调查处置工作组通报",
         "hot": true
        },
        {
         "date": "2025年4月2日",
         "title": "医院认定死亡与治疗有关，要求终止研究",
         "detail": "新华医院伦理委员会召开严重不良事件紧急审查会议，认定患儿死亡由基因治疗并发症血栓性微血管病所致，并要求终止研究。",
         "source": "上海市调查处置工作组通报",
         "hot": false
        },
        {
         "date": "2025年4月之后",
         "title": "家属要求研究团队撤回论文",
         "detail": "据《Science》对家属的采访，小美父母担心相关研究论文可能误导其他患者家庭及科研人员，要求仇子龙撤回论文。家属称，仇子龙最初表示同意，但论文最终没有撤回。此项为媒体调查披露的家属陈述。",
         "source": "Science与Retraction Watch联合调查",
         "hot": false
        },
        {
         "date": "2025年9月",
         "title": "地方卫生主管部门据报道曾对医院作出处罚",
         "detail": "据《Science》后来取得的相关资料，地方卫生主管部门曾就研究监管问题对医院作出罚款等处理。该报道所述处罚与《南方周末》查到的2026年1月2日行政处罚在日期、金额上存在差别，目前无法确认是否为同一处罚。",
         "source": "Science与Retraction Watch联合调查",
         "hot": false
        }
       ]
      },
      {
       "title": "第四阶段：论文发表、家属申诉与事件公开",
       "nodes": [
        {
         "date": "2026年1月2日",
         "title": "新华医院受到行政处罚",
         "detail": "据《南方周末》查阅的官方公开文件，上海市杨浦区卫生健康委因医院医疗质量管理、医疗技术管理制度及安全措施不健全，对新华医院给予警告并罚款2.5万元。",
         "source": "南方周末援引行政处罚文件",
         "hot": false
        },
        {
         "date": "2026年2月18日",
         "title": "相关动物研究成果发表于Nature",
         "detail": "论文题为《In vivo base editing of Chd3 rescues behavioural abnormalities in mice》，介绍了相关基因编辑技术在动物研究中的进展，但未披露患儿死亡这一负面临床研究结果，也未如实披露相关利益冲突。相关问题后来得到官方调查确认。",
         "source": "Nature原始论文、上海市调查处置工作组通报",
         "hot": false
        },
        {
         "date": "2026年4月30日",
         "title": "家属收到校方对投诉的回复",
         "detail": "据《Science》查阅的邮件，家属收到校方回复，当时校方未决定对仇子龙采取处理措施，并对杨侃收取的款项及论文与家属资助实验之间的关系作出解释。",
         "source": "Science与Retraction Watch联合调查",
         "hot": false
        },
        {
         "date": "2026年6月",
         "title": "患儿家属向Nature编辑部反映情况",
         "detail": "家属向期刊编辑部反映患儿死亡及论文相关问题，提出撤稿诉求。据《Science》报道，期刊编辑最初回复称，部分伦理问题应当由研究机构处理。",
         "source": "Science与Retraction Watch联合调查",
         "hot": false
        },
        {
         "date": "2026年7月23日",
         "title": "Science与Retraction Watch联合曝光事件",
         "detail": "两家媒体发表调查报道，披露患儿接受实验性治疗后死亡、家庭承担大量研发费用以及相关信息未在后来发表的论文中披露等情况。此时距离患儿死亡已经过去479天。",
         "source": "Science与Retraction Watch联合调查",
         "hot": false
        },
        {
         "date": "2026年7月24日",
         "title": "其他罕见病患儿家庭联名发声",
         "detail": "据《南方周末》采访，6个罕见病基因患儿家庭发布联名内容，表达对相关科研项目可能受到影响的担忧，反映罕见病患者群体对实验性治疗、风险监管及研发机会存在不同诉求。",
         "source": "南方周末",
         "hot": false
        },
        {
         "date": "2026年7月26日",
         "title": "上海交通大学医学院宣布成立专项工作组",
         "detail": "上海交通大学医学院发布情况说明，宣布对相关医学研究论文及新华医院开展的临床研究进行全面调查。",
         "source": "上海交通大学医学院情况说明、南方周末、联合早报",
         "hot": false
        },
        {
         "date": "2026年7月29日",
         "title": "Nature在涉事论文页面添加编辑提示",
         "detail": "期刊表示已收到关于论文的质疑，将根据进一步调查结果决定是否采取编辑措施。添加编辑提示并不等于已经撤稿。",
         "source": "Nature论文编辑提示、Retraction Watch",
         "hot": false
        },
        {
         "date": "2026年7月30日",
         "title": "临床试验公开登记状态更新",
         "detail": "据《南方周末》报道，相关试验此前长期显示为招募状态，此时更新为终止状态，并披露患儿死亡及严重不良事件与试验用药的关联。试验登记编号为NCT06860672。",
         "source": "ClinicalTrials.gov临床试验登记信息、南方周末",
         "hot": false
        },
        {
         "date": "2026年8月9日",
         "title": "南方周末发布深度调查报道",
         "detail": "《致命的希望：基因治疗女童死亡事件关键细节》进一步披露研发资金流向、研究过程、家属与科研人员的沟通记录，以及其他罕见病患者家庭的不同态度。",
         "source": "南方周末、南方+",
         "hot": false
        }
       ]
      },
      {
       "title": "第五阶段：官方调查结论及问责",
       "nodes": [
        {
         "date": "2026年11月13日",
         "title": "上海市调查处置工作组公布正式调查结果",
         "detail": "调查涉及现场核查、科研诚信、医学伦理、数据核查四个专家组，认定临床前研究、临床研究、论文发表及利益冲突披露等环节存在问题。未发现涉事论文存在数据造假，但认定存在学术不规范问题。仇子龙、杨侃受到开除处分，并被取消相关科技项目及评奖评优资格5年。",
         "source": "上海市调查处置工作组通报、新华社",
         "hot": false
        },
        {
         "date": "2026年11月16日",
         "title": "Nature报道官方调查及处理结果",
         "detail": "Nature新闻栏目发表报道，介绍上海方面的调查结论及对仇子龙的处理决定。该新闻报道并不等于期刊编辑部正式对原论文作出撤稿决定。",
         "source": "Nature新闻报道",
         "hot": false
        }
       ]
      }
     ]
    }
   ],
   "sources": [
    {
     "label": "Science与Retraction Watch联合调查",
     "url": ""
    },
    {
     "label": "中国科学报",
     "url": ""
    },
    {
     "label": "上海市调查处置工作组通报",
     "url": ""
    },
    {
     "label": "Science",
     "url": ""
    },
    {
     "label": "南方周末",
     "url": ""
    },
    {
     "label": "南方周末援引行政处罚文件",
     "url": ""
    },
    {
     "label": "Nature原始论文",
     "url": ""
    },
    {
     "label": "上海交通大学医学院情况说明",
     "url": ""
    },
    {
     "label": "联合早报",
     "url": ""
    },
    {
     "label": "Nature论文编辑提示",
     "url": ""
    },
    {
     "label": "Retraction Watch",
     "url": ""
    },
    {
     "label": "ClinicalTrials.gov临床试验登记信息",
     "url": ""
    },
    {
     "label": "南方+",
     "url": ""
    },
    {
     "label": "新华社",
     "url": ""
    },
    {
     "label": "Nature新闻报道",
     "url": ""
    }
   ],
   "scene": {
    "props": [
     "signpost"
    ],
    "fx": "question"
   },
   "wide": true,
   "kind": "panel",
   "n": 12
  },
  {
   "id": "gate",
   "chapter": "c3",
   "title": "那道闸门，何时关上",
   "lead": "把事件和监管放在同一条时间轴上：人体试验发生在 2025 年 3 月，而 818 号令要到 2026 年 5 月 1 日才施行。",
   "blocks": [
    {
     "type": "track",
     "from": 2023.0,
     "to": 2027.0,
     "shade": {
      "from": 2023.0,
      "to": 2026.3333,
      "label": "818 号令施行前"
     },
     "span": {
      "from": 2025.2306,
      "to": 2025.25,
      "label": "从接受治疗到死亡：7 天"
     },
     "lanes": [
      {
       "name": "事件",
       "color": "#f0b49d",
       "events": [
        {
         "t": 2023.1667,
         "date": "2023年3月",
         "label": "确诊",
         "level": 1,
         "hot": false,
         "detail": "小美被诊断为全面发育迟缓"
        },
        {
         "t": 2023.5694,
         "date": "2023年7月26日",
         "label": "家庭开始提供研发资金",
         "level": -1,
         "hot": false,
         "detail": "启动个体化药物设计，家庭开始提供研发资金"
        },
        {
         "t": 2025.0028,
         "date": "2025年1月2日",
         "label": "伦理委员会批准",
         "level": -1,
         "hot": false,
         "detail": "新华医院伦理委员会批准开展临床研究"
        },
        {
         "t": 2025.1278,
         "date": "2025年2月17日",
         "label": "毒理报告出现安全性信号",
         "level": -2,
         "hot": false,
         "detail": "动物毒理研究报告出现重要安全性信号"
        },
        {
         "t": 2025.2306,
         "date": "2025年3月24日",
         "label": "",
         "level": 0,
         "hot": true,
         "detail": "小美接受实验性基因编辑治疗"
        },
        {
         "t": 2025.25,
         "date": "2025年3月31日",
         "label": "",
         "level": 0,
         "hot": true,
         "detail": "患儿经抢救无效死亡"
        },
        {
         "t": 2026.1306,
         "date": "2026年2月18日",
         "label": "论文发表于 Nature",
         "level": -1,
         "hot": false,
         "detail": "相关动物研究成果发表于Nature"
        },
        {
         "t": 2026.5611,
         "date": "2026年7月23日",
         "label": "Science 联合曝光",
         "level": -2,
         "hot": false,
         "detail": "Science与Retraction Watch联合曝光事件"
        },
        {
         "t": 2026.8667,
         "date": "2026年11月13日",
         "label": "官方调查结果",
         "level": -1,
         "hot": false,
         "detail": "上海市调查处置工作组公布正式调查结果"
        }
       ]
      },
      {
       "name": "监管",
       "color": "#d1c3e3",
       "events": [
        {
         "t": 2025.6972,
         "date": "2025.9.12",
         "label": "9.12 通过",
         "detail": "制度进入落地前阶段，适合作为政策变化的起点。",
         "level": 1
        },
        {
         "t": 2025.7417,
         "date": "2025.9.28",
         "label": "9.28 公布",
         "detail": "监管要求正式公开，临床研究治理成为可追问对象。",
         "level": 2
        },
        {
         "t": 2025.775,
         "date": "2025.10.10",
         "label": "10.10 中国政府网发布",
         "detail": "适合作为报道中的政策文本来源。",
         "level": -1
        },
        {
         "t": 2026.3333,
         "date": "2026.5.1",
         "label": "2026.5.1 施行",
         "detail": "IIT 与临床研究进入新规周期，后续采访可围绕执行变化展开。",
         "level": -2
        }
       ]
      }
     ],
     "caption": "818 号令四个节点：2025.9.12 通过、2025.9.28 公布、2025.10.10 中国政府网发布、2026.5.1 施行。"
    }
   ],
   "sources": [
    {
     "label": "中国政府网：国务院关于修改和废止部分行政法规的决定",
     "url": "https://www.gov.cn/zhengce/content/202510/content_7043790.htm"
    }
   ],
   "scene": {
    "props": [
     "shield",
     "signpost"
    ]
   },
   "kind": "panel",
   "n": 13
  },
  {
   "id": "registry-gap",
   "chapter": "c3",
   "title": "两张登记表之间的落差",
   "lead": "同是罕见病，研究生态完全不同。药企发起的注册试验，登记在国家药监局的药物临床试验登记平台（CDE）；医院和研究者发起的研究，多登记在 ChiCTR。数据组选取 24 种代表性罕见病，在两个平台逐一检索：",
   "blocks": [
    {
     "type": "numbers",
     "items": [
      {
       "value": "24",
       "unit": "种",
       "label": "代表性罕见病"
      },
      {
       "value": "272",
       "unit": "项",
       "label": "CDE 登记合计",
       "sub": "国家药监局药物临床试验登记平台"
      },
      {
       "value": "50",
       "unit": "项",
       "label": "ChiCTR 登记合计",
       "sub": "可核验项目样本下限"
      }
     ]
    },
    {
     "type": "scatter",
     "items": [
      {
       "name": "肌萎缩侧索硬化",
       "abbr": "ALS",
       "cde": 19,
       "chictr": 7,
       "cover": "≥5项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "脊髓性肌萎缩症",
       "abbr": "SMA",
       "cde": 4,
       "chictr": 5,
       "cover": "≥5项",
       "group": "IIT / 探索可见"
      },
      {
       "name": "血友病",
       "abbr": "血友病",
       "cde": 40,
       "chictr": 3,
       "cover": "2–4项",
       "group": "企业 / 注册热"
      },
      {
       "name": "肺动脉高压",
       "abbr": "PAH",
       "cde": 20,
       "chictr": 5,
       "cover": "≥5项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "地中海贫血",
       "abbr": "地贫",
       "cde": 14,
       "chictr": 2,
       "cover": "2–4项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "多发性硬化",
       "abbr": "MS",
       "cde": 13,
       "chictr": 2,
       "cover": "2–4项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "视神经脊髓炎",
       "abbr": "NMOSD",
       "cde": 5,
       "chictr": 4,
       "cover": "2–4项",
       "group": "IIT / 探索可见"
      },
      {
       "name": "戈谢病",
       "abbr": "戈谢病",
       "cde": 3,
       "chictr": 1,
       "cover": "1项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "庞贝病",
       "abbr": "庞贝病",
       "cde": 2,
       "chictr": 1,
       "cover": "1项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "法布雷病",
       "abbr": "法布雷病",
       "cde": 3,
       "chictr": 1,
       "cover": "1项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "黏多糖贮积症",
       "abbr": "MPS",
       "cde": 1,
       "chictr": 4,
       "cover": "2–4项",
       "group": "IIT / 探索可见"
      },
      {
       "name": "杜氏肌营养不良",
       "abbr": "DMD",
       "cde": 3,
       "chictr": 1,
       "cover": "1项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "特发性肺纤维化",
       "abbr": "IPF",
       "cde": 33,
       "chictr": 2,
       "cover": "2–4项",
       "group": "企业 / 注册热"
      },
      {
       "name": "亨廷顿舞蹈病",
       "abbr": "HD",
       "cde": 8,
       "chictr": 0,
       "cover": "0项",
       "group": "低可见 / ChiCTR空白"
      },
      {
       "name": "重症肌无力",
       "abbr": "MG",
       "cde": 22,
       "chictr": 5,
       "cover": "≥5项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "系统性硬化症",
       "abbr": "SSc",
       "cde": 16,
       "chictr": 3,
       "cover": "2–4项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "阵发性睡眠性血红蛋白尿",
       "abbr": "PNH",
       "cde": 45,
       "chictr": 0,
       "cover": "0项",
       "group": "企业 / 注册热"
      },
      {
       "name": "遗传性血管性水肿",
       "abbr": "HAE",
       "cde": 9,
       "chictr": 1,
       "cover": "1项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "结节性硬化症",
       "abbr": "TSC",
       "cde": 3,
       "chictr": 0,
       "cover": "0项",
       "group": "低可见 / ChiCTR空白"
      },
      {
       "name": "Prader-Willi 综合征",
       "abbr": "PWS",
       "cde": 0,
       "chictr": 0,
       "cover": "0项",
       "group": "低可见 / ChiCTR空白"
      },
      {
       "name": "成骨不全症",
       "abbr": "OI",
       "cde": 3,
       "chictr": 0,
       "cover": "0项",
       "group": "低可见 / ChiCTR空白"
      },
      {
       "name": "苯丙酮尿症",
       "abbr": "PKU",
       "cde": 2,
       "chictr": 1,
       "cover": "1项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "威尔逊病",
       "abbr": "威尔逊病",
       "cde": 3,
       "chictr": 1,
       "cover": "1项",
       "group": "双侧活跃 / 混合"
      },
      {
       "name": "先天性肾上腺皮质增生症",
       "abbr": "CAH",
       "cde": 1,
       "chictr": 1,
       "cover": "1项",
       "group": "双侧活跃 / 混合"
      }
     ],
     "groups": [
      {
       "id": "双侧活跃 / 混合",
       "label": "双侧活跃 / 混合",
       "color": "#d1c3e3"
      },
      {
       "id": "IIT / 探索可见",
       "label": "IIT / 探索可见",
       "color": "#f0b49d"
      },
      {
       "id": "企业 / 注册热",
       "label": "企业 / 注册热",
       "color": "#f3d7a1"
      },
      {
       "id": "低可见 / ChiCTR空白",
       "label": "低可见 / ChiCTR空白",
       "color": "#6f83c9"
      }
     ],
     "label": [
      "PNH",
      "血友病",
      "IPF",
      "MG",
      "PAH",
      "ALS",
      "SSc",
      "HD",
      "SMA",
      "NMOSD",
      "MPS",
      "PWS"
     ],
     "left": [
      "PAH",
      "PNH"
     ],
     "maxX": 48,
     "maxY": 8,
     "caption": "虚线上的点表示两个平台的登记数相同；离虚线越远，落差越大。标出的是部分病种，其余悬停可见。"
    }
   ],
   "sources": [
    {
     "label": "CDE 数据：公开衍生数据集 hutianle/cde-clinical-trials 的关键词整理",
     "url": ""
    },
    {
     "label": "ChiCTR",
     "url": "https://www.chictr.org.cn"
    },
    {
     "label": "国家药监局药物临床试验登记与信息公示平台",
     "url": "http://www.chinadrugtrials.org.cn"
    }
   ],
   "notes": [
    "这张表显示“罕见病”不是一个均质整体：有些病种在药物注册侧非常显眼，有些在医院探索和队列研究中更可见，还有一些在公开登记系统中接近沉默。CDE 数据来自公开衍生数据集 [hutianle/cde-clinical-trials] 的关键词整理；ChiCTR 数据为当前阶段可核验项目样本下限。"
   ],
   "scene": {
    "props": [
     "microscope",
     "signpost"
    ]
   },
   "wide": true,
   "kind": "panel",
   "n": 14
  },
  {
   "id": "ecology",
   "chapter": "c3",
   "title": "四种研究生态",
   "lead": "同是罕见病，研究生态完全不同：有的病种在药企的注册试验里非常显眼，有的只在医院发起的探索性研究里可见，还有 5 种病在 ChiCTR 上没有任何登记。",
   "blocks": [
    {
     "type": "bars",
     "categories": [
      "企业 / 注册热",
      "IIT / 探索可见",
      "双侧活跃 / 混合",
      "低可见 / ChiCTR空白"
     ],
     "series": [
      {
       "name": "CDE 合计",
       "values": [
        118,
        10,
        130,
        14
       ],
       "color": "#d1c3e3"
      },
      {
       "name": "ChiCTR 合计",
       "values": [
        5,
        13,
        32,
        0
       ],
       "color": "#f0b49d"
      }
     ],
     "max": 130,
     "unit": "项",
     "caption": "四类各含病种数：企业 / 注册热 3 种、IIT / 探索可见 3 种、双侧活跃 / 混合 14 种、低可见 / ChiCTR空白 4 种。"
    },
    {
     "type": "table",
     "head": [
      "ChiCTR 覆盖",
      "病种数",
      "CDE 合计",
      "ChiCTR 合计",
      "病种"
     ],
     "rows": [
      {
       "cells": [
        "≥5项",
        "4",
        "65",
        "22",
        "ALS、SMA、肺动脉高压、重症肌无力"
       ]
      },
      {
       "cells": [
        "2–4项",
        "7",
        "122",
        "20",
        "血友病、地中海贫血、多发性硬化、NMOSD、黏多糖贮积症、IPF、系统性硬化症"
       ]
      },
      {
       "cells": [
        "1项",
        "8",
        "26",
        "8",
        "戈谢病、庞贝病、法布雷病、DMD、HAE、PKU、威尔逊病、CAH"
       ]
      },
      {
       "cells": [
        "0项",
        "5",
        "59",
        "0",
        "亨廷顿舞蹈病、PNH、结节性硬化症、Prader-Willi 综合征、成骨不全症"
       ]
      }
     ]
    }
   ],
   "sources": [
    {
     "label": "按「24 种代表性罕见病」表汇总",
     "url": ""
    }
   ],
   "scene": {
    "props": [
     "hospital",
     "dna"
    ]
   },
   "kind": "panel",
   "n": 15
  },
  {
   "id": "community-map",
   "chapter": "c4",
   "title": "散落的灯",
   "lead": "患者社群，指的是围绕某一种或某一类罕见病，由患者家庭主导，基于共享疾病经验、共同问题意识和持续互动而存在的患者共同体。在中国，已有 111 个罕见病独立条目被患者社群实质性覆盖。",
   "blocks": [
    {
     "type": "numbers",
     "items": [
      {
       "value": "207",
       "unit": "家",
       "label": "患者社群"
      },
      {
       "value": "168",
       "unit": "类",
       "label": "涉及的病种及疾病分类",
       "sub": "共 242 条社群与疾病对应关系"
      },
      {
       "value": "122",
       "unit": "个",
       "label": "《目录》内已有社群的病种",
       "sub": "覆盖率 58.94%"
      },
      {
       "value": "39",
       "unit": "个",
       "label": "《目录》外已有社群的病种",
       "sub": "政策盲区"
      }
     ]
    },
    {
     "type": "dotgrid",
     "cols": 23,
     "groups": [
      {
       "count": 122,
       "color": "#f3d7a1",
       "label": "《目录》内已有社群（122）"
      },
      {
       "count": 85,
       "color": "#4c5c8f",
       "label": "《目录》内尚无社群（85）"
      },
      {
       "count": 39,
       "color": "#f0b49d",
       "label": "《目录》外已有社群（39）"
      }
     ],
     "caption": "《罕见病目录》207 个政策条目中有 122 个已建立患者社群；此外还有 39 个《目录》外的独立条目已被社群覆盖，高度集中于发育异常、内分泌代谢及神经系统三大领域。"
    }
   ],
   "sources": [
    {
     "label": "豌豆Sir《2026中国罕见病患者社群全景洞察》",
     "url": "https://mp.weixin.qq.com/s/BZVbSh2RSiLG1dW9WRrmaw"
    }
   ],
   "notes": [
    "在中国，111个罕见病独立条目已被患者社群实质性覆盖，罕见病条目参考国际罕见病数据库Orphanet。其中，在两批中国国家卫生健康委员会等多部门联合发布的《国家罕见病目录》收录的207个政策条目中，已有122个建立了患者社群，覆盖率达58.94%；但仍有85个《目录》内的政策条目尚无社群，亟需生态孵化；在政策空白区，仍有39个《目录》外的独立条目已被患者社群覆盖，高度集中于发育异常、内分泌代谢及神经系统三大领域，可称为下批《目录》扩容的重点疾病。"
   ],
   "scene": {
    "props": [
     "lamp",
     "heart"
    ]
   },
   "kind": "panel",
   "n": 16
  },
  {
   "id": "community-tail",
   "chapter": "c4",
   "title": "谁更有组织",
   "lead": "242 条社群与疾病的对应关系里，血友病一家独大，其余是一条很长的尾巴：168 类病种及疾病分类中，有 144 类只收录到 1 家社群，占 85.71%。",
   "blocks": [
    {
     "type": "bars",
     "categories": [
      "血友病",
      "多发性硬化",
      "视神经脊髓炎",
      "Duchenne肌营养不良（杜氏肌营养不良）",
      "肌萎缩侧索硬化（渐冻症）",
      "MOG抗体相关疾病",
      "Becker肌营养不良",
      "进行性肌营养不良（未分型）",
      "雷特综合征（Rett综合征）",
      "肺动脉高压",
      "先天性肾上腺皮质增生症",
      "X连锁先天性肾上腺发育不良",
      "面肩肱型肌营养不良",
      "原发性免疫缺陷",
      "Stargardt病",
      "重症肌无力",
      "苯丙酮尿症",
      "慢性炎性脱髓鞘性多发性神经根神经病",
      "原发性肥大性骨关节病（含骨膜增生厚皮症）",
      "脊髓性肌萎缩症（SMA）",
      "佩梅病",
      "腓骨肌萎缩症（CMT）",
      "线粒体病",
      "肝豆状核变性（Wilson病）",
      "其余 144 类各 1 家"
     ],
     "series": [
      {
       "name": "患者社群数量",
       "values": [
        25,
        8,
        8,
        6,
        5,
        4,
        4,
        4,
        3,
        3,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        1
       ],
       "color": "#f3d7a1"
      }
     ],
     "dense": true,
     "max": 25,
     "unit": "家"
    },
    {
     "type": "reasons",
     "title": "这些病种为什么组织化程度高",
     "sub": "原报告的分析，不覆盖所有高组织化病种",
     "items": [
      "患者组织起步较早：早在2000年9月，4名血友病患者便自发成立“血友之家”。截至2020年，该组织已经发展至覆盖全国26个省、自治区和直辖市，在册患者超过1万人。",
      "地方性医保政策支持：血友之家官网记录显示，早在2004年，全国组织便联合地方组织负责人开展医保政策倡导。",
      "不同病种关联性较强，资源共享：多发性硬化（MS）与视神经脊髓炎谱系疾病（NMOSD）均属于中枢神经系统炎性脱髓鞘疾病。尽管它们是不同疾病，但在临床表现、鉴别诊断、就诊科室及部分照护需求方面存在关联，患者也更容易建立联系，降低这些病种各自建立组织的成本。",
      "社会关注度：冰桶挑战和媒体对蔡磊事件的报道让渐冻症（肌萎缩侧索硬化）的社会关注度越来越高，也会辐射到该病种的组织化程度。",
      "科研与药物研发需求：患者群体为促进临床试验或新药引进，有组成社群交换信息、共同行动的需求，并逐渐分化出针对特定区域或以新药研发为重心的垂直社群。"
     ]
    }
   ],
   "sources": [
    {
     "label": "豌豆Sir《2026中国罕见病患者社群全景洞察》",
     "url": "https://mp.weixin.qq.com/s/BZVbSh2RSiLG1dW9WRrmaw"
    }
   ],
   "notes": [
    "数据来源：豌豆Sir《2026中国罕见病患者社群全景洞察》公布的207家患者社群名录。对原始名录中的服务疾病名称进行标准化处理，合并同义病名及不同语言译名；对于同时服务多个独立病种的患者社群，分别计入对应病种，同一社群在同一病种下不重复计数。经整理，共形成242条社群与疾病对应关系，涉及168类病种及疾病分类。其中，144类仅收录1家患者社群，占85.71%。主要医学分类参考来源：国家卫健委罕见病诊疗指南、NCBI GeneReviews、Orphanet罕见病数据库。"
   ],
   "scene": {
    "props": [
     "heart",
     "calendar"
    ]
   },
   "kind": "panel",
   "n": 17
  },
  {
   "id": "community-list",
   "chapter": "c4",
   "title": "207 家社群，各亮各的",
   "lead": "把光标移到任意一盏灯上，看它服务于哪种病。名录里标注了民政注册状态的有 68 家：社会服务机构 57 家，社会团体 6 家，未披露 5 家；其余 139 家未标注。",
   "blocks": [
    {
     "type": "lamps",
     "cols": 23,
     "items": [
      {
       "n": 1,
       "name": "3HIBCH病友群",
       "disease": "3-羟基异丁酰-辅酶A水解酶缺乏症",
       "status": "",
       "contact": "公众号：3HIBCH"
      },
      {
       "n": 2,
       "name": "AL淀粉战友联盟",
       "disease": "原发性轻链型淀粉样变",
       "status": "",
       "contact": "公众号：AL淀粉战友联盟"
      },
      {
       "n": 3,
       "name": "Alstrom综合征大中华协会",
       "disease": "Alström综合征",
       "status": "",
       "contact": "公众号：Alstrom综合征-ASGCA"
      },
      {
       "n": 4,
       "name": "Bardet-Biedl综合征 心若向阳",
       "disease": "Bardet-Biedl综合征",
       "status": "",
       "contact": "公众号：小梁BBS科普"
      },
      {
       "n": 5,
       "name": "CACNA1F患者组织",
       "disease": "CACNA1F相关视网膜病",
       "status": "",
       "contact": "公众号：cacna1f基因之家"
      },
      {
       "n": 6,
       "name": "CAH互助之家",
       "disease": "先天性肾上腺皮质增生症；X连锁先天性肾上腺发育不良",
       "status": "",
       "contact": "公众号：CAH互助之家"
      },
      {
       "n": 7,
       "name": "CAH和AHC互助交流中心",
       "disease": "先天性肾上腺皮质增生症；X连锁先天性肾上腺发育不良",
       "status": "",
       "contact": "公众号：CAH和AHC互助交流中心"
      },
      {
       "n": 8,
       "name": "CHARGE综合征交流群",
       "disease": "CHARGE综合征",
       "status": "",
       "contact": "加入方式：联系豌豆Sir"
      },
      {
       "n": 9,
       "name": "Danon病之家",
       "disease": "Danon病",
       "status": "",
       "contact": "公众号：Danon病之家"
      },
      {
       "n": 10,
       "name": "dup15q家长互助联盟",
       "disease": "母源性15q重复综合征",
       "status": "",
       "contact": "公众号：Dup15q家长互助联盟"
      },
      {
       "n": 11,
       "name": "EDMD病友群-灯塔",
       "disease": "Emery-Dreifuss型肌营养不良",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 12,
       "name": "EDS之家",
       "disease": "Ehlers-Danlos综合征",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 13,
       "name": "FSHD青年路社区",
       "disease": "面肩肱型肌营养不良",
       "status": "",
       "contact": "公众号：FSHD青年路社区"
      },
      {
       "n": 14,
       "name": "GNAO1关爱家园",
       "disease": "GNAO1相关疾病",
       "status": "",
       "contact": "公众号：GNAO1关爱家园"
      },
      {
       "n": 15,
       "name": "HNRNPH2基因突变病友群",
       "disease": "神经发育迟缓-智力障碍-骨骼缺陷综合征｜Bain型X连锁智力障碍",
       "status": "",
       "contact": "小红书：HNRNPH2基因突变小团体"
      },
      {
       "n": 16,
       "name": "HNRNPU基因变异引起的发育性癫痫性脑病54型病友群",
       "disease": "HNRNPU相关神经发育障碍｜发育性癫痫性脑病54型",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 17,
       "name": "IQSEC2罕见病家长群体",
       "disease": "IQSEC2X连锁智力发育障碍1型",
       "status": "",
       "contact": ""
      },
      {
       "n": 18,
       "name": "ITP家园血小板病友之家",
       "disease": "血小板异常性疾病",
       "status": "未披露",
       "contact": "公众号：血小板家园PLTHOME"
      },
      {
       "n": 19,
       "name": "KCNV2基因突变病友群",
       "disease": "视锥细胞营养不良伴超常视杆反应",
       "status": "",
       "contact": ""
      },
      {
       "n": 20,
       "name": "LGS关爱中心",
       "disease": "Lennox-Gastaut综合征",
       "status": "",
       "contact": "公众号：LGS关爱中心"
      },
      {
       "n": 21,
       "name": "LSM互助会",
       "disease": "脂质沉积性肌病",
       "status": "",
       "contact": "公众号：脂质沉积性肌病科普"
      },
      {
       "n": 22,
       "name": "LYGL激动超人关爱家园",
       "disease": "颅咽管瘤",
       "status": "",
       "contact": "公众号：LYGL激动超人关爱家园"
      },
      {
       "n": 23,
       "name": "MMA希望之家《甲基丙二酸血症协会》",
       "disease": "甲基丙二酸血症合并同型半胱氨酸血症",
       "status": "",
       "contact": "公众号：MMA希望之家"
      },
      {
       "n": 24,
       "name": "MRKH关爱组织",
       "disease": "MRKH综合征；宫颈闭锁；阴道闭锁",
       "status": "",
       "contact": "公众号：潘宏信医生"
      },
      {
       "n": 25,
       "name": "MS广东之家",
       "disease": "多发性硬化；视神经脊髓炎",
       "status": "",
       "contact": "公众号：一名广东MS患者的碎碎念"
      },
      {
       "n": 26,
       "name": "MS成都之家",
       "disease": "多发性硬化",
       "status": "",
       "contact": "公众号：MS成都之家"
      },
      {
       "n": 27,
       "name": "NMO上海之家",
       "disease": "视神经脊髓炎；多发性硬化；MOG抗体阳性相关疾病",
       "status": "",
       "contact": "公众号：NMO上海之家"
      },
      {
       "n": 28,
       "name": "NMO成都之家",
       "disease": "视神经脊髓炎",
       "status": "",
       "contact": "公众号：NMO成都之家"
      },
      {
       "n": 29,
       "name": "NS患者组织",
       "disease": "Noonan综合征",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 30,
       "name": "PID加油宝贝关爱中心",
       "disease": "原发性免疫缺陷",
       "status": "社会服务机构",
       "contact": "公众号：PID加油宝贝关爱中心"
      },
      {
       "n": 31,
       "name": "PKD之家",
       "disease": "发作性运动诱发性运动障碍",
       "status": "",
       "contact": "加入QQ群：1053671462"
      },
      {
       "n": 32,
       "name": "PNH病友之家",
       "disease": "阵发性睡眠性血红蛋白尿症",
       "status": "",
       "contact": "公众号：PNH病友之家"
      },
      {
       "n": 33,
       "name": "Rett家庭关爱中心",
       "disease": "Rett综合征",
       "status": "",
       "contact": "公众号：Rett家庭关爱中心"
      },
      {
       "n": 34,
       "name": "Rett综合征之家",
       "disease": "Rett综合征",
       "status": "",
       "contact": "公众号：Rett综合征之家Rett Syndrome"
      },
      {
       "n": 35,
       "name": "RP之光爱心家园",
       "disease": "Leber先天性黑矇；视网膜色素变性；Stargardt病",
       "status": "社会服务机构",
       "contact": "公众号：rp之光爱心家园"
      },
      {
       "n": 36,
       "name": "SATB2相关综合征交流群",
       "disease": "SATB2相关综合征",
       "status": "",
       "contact": "加入方式：联系豌豆Sir"
      },
      {
       "n": 37,
       "name": "SCN8A关爱之家",
       "disease": "SCN8A发育性癫痫性脑病",
       "status": "",
       "contact": "公众号：SCN8A在路上"
      },
      {
       "n": 38,
       "name": "SF罕见病基金项目",
       "disease": "黏多糖贮积症3型｜Sanfilippo综合征",
       "status": "",
       "contact": "公众号：HopeForYoyo"
      },
      {
       "n": 39,
       "name": "sJIA守护者联盟",
       "disease": "斯蒂尔病",
       "status": "",
       "contact": "公众号：sJIA守护者"
      },
      {
       "n": 40,
       "name": "sotos综合征病友群",
       "disease": "Sotos综合征",
       "status": "",
       "contact": ""
      },
      {
       "n": 41,
       "name": "Stickler综合征病友群",
       "disease": "Stickler综合征",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 42,
       "name": "syngap1基因互助小组",
       "disease": "SYNGAP1相关智力障碍",
       "status": "",
       "contact": "公众号：syngap1基因互助小组"
      },
      {
       "n": 43,
       "name": "Temple综合征病友群",
       "disease": "Temple综合征",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 44,
       "name": "Usher kids青少年成长联盟",
       "disease": "Usher综合征",
       "status": "",
       "contact": "公众号：Usher kids青少年"
      },
      {
       "n": 45,
       "name": "VHL综合征交流群",
       "disease": "Von Hippel-Lindau综合征",
       "status": "",
       "contact": ""
      },
      {
       "n": 46,
       "name": "Vulto-van Silfhout-de Vries综合征病友群",
       "disease": "Vulto-van Silfhout-de Vries综合征",
       "status": "",
       "contact": "小红书：DEAF1"
      },
      {
       "n": 47,
       "name": "Wiedemann-Steiner综合征病友群",
       "disease": "Wiedemann-Steiner综合征",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 48,
       "name": "阿拉杰里互助关爱之家",
       "disease": "Alagille综合征",
       "status": "",
       "contact": "公众号：我是阿拉杰里"
      },
      {
       "n": 49,
       "name": "爱和适之家",
       "disease": "非典型溶血尿毒综合征",
       "status": "",
       "contact": "公众号：aHUS焦点"
      },
      {
       "n": 50,
       "name": "爱沙患者之家",
       "disease": "SAPHO综合征",
       "status": "",
       "contact": "公众号：爱沙患者之家"
      },
      {
       "n": 51,
       "name": "安徽省血友病联谊会",
       "disease": "血友病",
       "status": "",
       "contact": ""
      },
      {
       "n": 52,
       "name": "白质消融性脑白质病家庭互助会",
       "disease": "白质消融性脑白质病",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 53,
       "name": "北京爱力重症肌无力罕见病关爱中心",
       "disease": "重症肌无力",
       "status": "社会服务机构",
       "contact": "公众号：爱力重症肌无力关爱中心"
      },
      {
       "n": 54,
       "name": "北京爱稀客肺动脉高压罕见病关爱中心",
       "disease": "肺动脉高压",
       "status": "社会服务机构",
       "contact": "公众号：爱稀客"
      },
      {
       "n": 55,
       "name": "北京白兰鸽白塞病罕见病关爱中心",
       "disease": "白塞病",
       "status": "社会服务机构",
       "contact": "公众号：白塞联盟"
      },
      {
       "n": 56,
       "name": "北京大爱天使苯丙酮尿症罕见病关爱中心",
       "disease": "苯丙酮尿症",
       "status": "社会服务机构",
       "contact": "公众号：PKU联盟"
      },
      {
       "n": 57,
       "name": "北京东方丝雨渐冻人罕见病关爱中心",
       "disease": "肌萎缩侧索硬化",
       "status": "社会服务机构",
       "contact": "公众号：渐冻人"
      },
      {
       "n": 58,
       "name": "北京蝴蝶结结节性硬化症罕见病关爱中心",
       "disease": "结节性硬化症",
       "status": "社会服务机构",
       "contact": "公众号：蝴蝶结结节性硬化症关爱中心"
      },
      {
       "n": 59,
       "name": "北京康心马凡综合征关爱中心",
       "disease": "马凡综合征",
       "status": "社会服务机构",
       "contact": "公众号：康心马凡"
      },
      {
       "n": 60,
       "name": "北京企鹅之家小脑萎缩症病患关爱中心",
       "disease": "脊髓小脑性共济失调",
       "status": "社会服务机构",
       "contact": "公众号：企鹅之家脊髓小脑关爱中心"
      },
      {
       "n": 61,
       "name": "北京市东城区袖珍人之家",
       "disease": "生长发育障碍",
       "status": "社会服务机构",
       "contact": "公众号：袖珍人之家"
      },
      {
       "n": 62,
       "name": "北京血友之家罕见病关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：血友之家"
      },
      {
       "n": 63,
       "name": "北京正宇粘多糖罕见病关爱中心",
       "disease": "黏多糖贮积症",
       "status": "社会服务机构",
       "contact": "公众号：正宇粘多糖罕见病关爱中心"
      },
      {
       "n": 64,
       "name": "北京至爱杜氏肌营养不良关爱中心",
       "disease": "进行性肌营养不良",
       "status": "社会服务机构",
       "contact": "公众号：DMD前沿观察"
      },
      {
       "n": 65,
       "name": "并蒂莲高林综合征联盟",
       "disease": "痣样基底细胞癌综合征｜高林综合征",
       "status": "",
       "contact": "微博：@隆冬奇蕾"
      },
      {
       "n": 66,
       "name": "丙酮酸激酶缺乏症PKD之家",
       "disease": "丙酮酸激酶缺乏症",
       "status": "",
       "contact": "公众号：丙酮酸激酶缺乏症PKD之家"
      },
      {
       "n": 67,
       "name": "卟啉关爱中心",
       "disease": "卟啉病",
       "status": "",
       "contact": "公众号：卟啉关爱中心1"
      },
      {
       "n": 68,
       "name": "布鲁顿友之家",
       "disease": "免疫出生缺陷",
       "status": "",
       "contact": "公众号：布鲁顿友之家"
      },
      {
       "n": 69,
       "name": "蚕宝儿LNS罕见病关爱之家",
       "disease": "Lesch-Nyhan综合征",
       "status": "社会服务机构",
       "contact": "公众号：蚕宝儿LNS罕见病关爱之家"
      },
      {
       "n": 70,
       "name": "肠康荟SBS患者关爱中心",
       "disease": "短肠综合征",
       "status": "",
       "contact": "公众号：肠康荟SBS患者关爱中心"
      },
      {
       "n": 71,
       "name": "常州市新北区希望之星罕见病儿童关爱中心",
       "disease": "Becker肌营养不良；Duchenne肌营养不良",
       "status": "社会服务机构",
       "contact": "公众号：DMD希望之星"
      },
      {
       "n": 72,
       "name": "成都紫贝壳公益服务中心",
       "disease": "硬皮病",
       "status": "社会服务机构",
       "contact": "公众号：紫贝壳公益订阅号"
      },
      {
       "n": 73,
       "name": "充电宝宝关爱中心",
       "disease": "儿童交替性偏瘫",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 74,
       "name": "重庆DMD宝贝之家",
       "disease": "进行性肌营养不良",
       "status": "",
       "contact": "公众号：重庆DMD宝贝"
      },
      {
       "n": 75,
       "name": "重庆市血友病康复协会",
       "disease": "血友病",
       "status": "社会团体",
       "contact": "微博：@重庆市血友病康复协会"
      },
      {
       "n": 76,
       "name": "重庆友凝血友病关爱之家",
       "disease": "血友病",
       "status": "",
       "contact": "公众号：重庆友凝血友病关爱之家"
      },
      {
       "n": 77,
       "name": "垂帘听政病友群",
       "disease": "自身免疫性垂体炎",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 78,
       "name": "垂体瘤GH病友会",
       "disease": "肢端肥大症；巨人症",
       "status": "",
       "contact": "公众号：垂体GH病友会"
      },
      {
       "n": 79,
       "name": "瓷娃娃罕见病关爱中心",
       "disease": "成骨不全",
       "status": "社会服务机构",
       "contact": "公众号：瓷娃娃"
      },
      {
       "n": 80,
       "name": "脆性X关爱之家",
       "disease": "脆性X综合征",
       "status": "",
       "contact": "公众号：脆性X关爱之家"
      },
      {
       "n": 81,
       "name": "措步者遗传性痉挛性截瘫关爱中心",
       "disease": "遗传性痉挛性截瘫",
       "status": "",
       "contact": "公众号：措步者 痉挛性截瘫关爱中心"
      },
      {
       "n": 82,
       "name": "低磷性佝偻病患者关爱之家",
       "disease": "低磷性佝偻病",
       "status": "",
       "contact": "公众号：磷聚力量"
      },
      {
       "n": 83,
       "name": "低视力联盟",
       "disease": "所有致低视力的罕见病",
       "status": "",
       "contact": "公众号：低视力联盟"
      },
      {
       "n": 84,
       "name": "多神家园",
       "disease": "多发性硬化；视神经脊髓炎；MOG抗体阳性相关疾病",
       "status": "未披露",
       "contact": "公众号：多发性硬化之家"
      },
      {
       "n": 85,
       "name": "多省市血友病工作委员会",
       "disease": "血友病",
       "status": "",
       "contact": "公众号：血友新声"
      },
      {
       "n": 86,
       "name": "法布雷病病友会",
       "disease": "法布雷病",
       "status": "",
       "contact": "公众号：法布雷病病友会"
      },
      {
       "n": 87,
       "name": "肺动脉高压病友联盟",
       "disease": "肺动脉高压",
       "status": "",
       "contact": "公众号：肺动脉高压病友联盟"
      },
      {
       "n": 88,
       "name": "风信子亨廷顿舞蹈症关爱中心",
       "disease": "亨廷顿病",
       "status": "社会服务机构",
       "contact": "公众号：风信子亨廷顿舞蹈症"
      },
      {
       "n": 89,
       "name": "腹膜假性黏液瘤互助联盟",
       "disease": "腹膜假性黏液瘤",
       "status": "",
       "contact": "官网：www.china-pmp.com"
      },
      {
       "n": 90,
       "name": "甘肃血友之家",
       "disease": "血友病",
       "status": "",
       "contact": "公众号：甘肃血友之家"
      },
      {
       "n": 91,
       "name": "高苯丙氨酸血症爱心传递联盟",
       "disease": "苯丙酮尿症",
       "status": "",
       "contact": "公众号：PKU爱心传递部落"
      },
      {
       "n": 92,
       "name": "歌舞伎面谱综合征关爱中心",
       "disease": "Kabuki综合征",
       "status": "",
       "contact": "公众号：歌舞伎面谱综合征"
      },
      {
       "n": 93,
       "name": "戈谢病病友会",
       "disease": "戈谢病",
       "status": "社会服务机构",
       "contact": "公众号：戈谢病关爱中心"
      },
      {
       "n": 94,
       "name": "格林巴利患者公益社群",
       "disease": "慢性炎性脱髓鞘性多发性神经根神经病；格林巴利综合征",
       "status": "",
       "contact": "公众号：格林巴利"
      },
      {
       "n": 95,
       "name": "共济失调毛细血管扩张症患者之家",
       "disease": "共济失调毛细血管扩张症",
       "status": "",
       "contact": "公众号：共济失调毛细血管扩张症患者之家"
      },
      {
       "n": 96,
       "name": "骨力（FD/MAS）关爱中心",
       "disease": "骨纤维异常增殖症/McCune-Albright综合征",
       "status": "",
       "contact": "公众号：骨力关爱中心"
      },
      {
       "n": 97,
       "name": "骨膜增生厚皮症罕见病互助群",
       "disease": "骨膜增生厚皮症",
       "status": "",
       "contact": ""
      },
      {
       "n": 98,
       "name": "广西天使血友病关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": ""
      },
      {
       "n": 99,
       "name": "广州市荔湾区阳光血友病关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：广东血友之家"
      },
      {
       "n": 100,
       "name": "贵州聚爱罕见病关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": ""
      },
      {
       "n": 101,
       "name": "海安血友之家罕见病关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": ""
      },
      {
       "n": 102,
       "name": "海东市罕见病助残关爱协会",
       "disease": "血友病",
       "status": "社会团体",
       "contact": "公众号：海东市罕见病助残关爱协会"
      },
      {
       "n": 103,
       "name": "海豚湾肥大细胞增多症关爱中心",
       "disease": "系统性肥大细胞增多症",
       "status": "社会服务机构",
       "contact": "公众号：肥大细胞增多症关爱中心"
      },
      {
       "n": 104,
       "name": "杭州市拱墅区银色之梦罕见病关爱中心",
       "disease": "Silver-Russell综合征；小于胎龄儿",
       "status": "社会服务机构",
       "contact": "公众号：SRS罕见亦强大"
      },
      {
       "n": 105,
       "name": "杭州市逐梦天使助医公益服务中心",
       "disease": "进行性肌营养不良",
       "status": "社会服务机构",
       "contact": "公众号：浙江MD罕见病关爱中心"
      },
      {
       "n": 106,
       "name": "河南友联会",
       "disease": "血友病",
       "status": "",
       "contact": "公众号：河南血友资讯"
      },
      {
       "n": 107,
       "name": "菏泽市罕见病工作者协会",
       "disease": "血友病",
       "status": "社会团体",
       "contact": ""
      },
      {
       "n": 108,
       "name": "黑斑息肉综合征关爱中心",
       "disease": "黑斑息肉综合征",
       "status": "",
       "contact": "公众号：黑斑息肉PJS患者组织"
      },
      {
       "n": 109,
       "name": "黑龙江曙光DMD罕见病关爱中心",
       "disease": "Becker肌营养不良；Duchenne肌营养不良",
       "status": "",
       "contact": "公众号：黑龙江曙光DMD罕见病关爱中心"
      },
      {
       "n": 110,
       "name": "红米粒互助之家",
       "disease": "杂合子家族性高胆固醇血症；纯合子家族性高胆固醇血症",
       "status": "未披露",
       "contact": "公众号：红米粒互助之家"
      },
      {
       "n": 111,
       "name": "济南市同沐阳光血友病关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：济南血友之家"
      },
      {
       "n": 112,
       "name": "腱鞘巨细胞瘤TGCT关爱之家",
       "disease": "腱鞘巨细胞瘤｜色素沉着绒毛结节性滑膜炎",
       "status": "",
       "contact": "公众号：腱鞘巨细胞瘤TGCT关爱之家"
      },
      {
       "n": 113,
       "name": "渐愈互助之家",
       "disease": "肌萎缩侧索硬化",
       "status": "",
       "contact": "公众号：渐愈互助之家"
      },
      {
       "n": 114,
       "name": "江苏MS和NMOSD俱乐部",
       "disease": "多发性硬化；视神经脊髓炎",
       "status": "",
       "contact": "公众号：江苏MS和NMOSD俱乐部"
      },
      {
       "n": 115,
       "name": "江苏血友之家",
       "disease": "血友病",
       "status": "",
       "contact": "公众号：江苏血友之家"
      },
      {
       "n": 116,
       "name": "觉主家发作性睡病关爱中心",
       "disease": "发作性睡病",
       "status": "",
       "contact": "公众号：觉主之家"
      },
      {
       "n": 117,
       "name": "卡斯特曼之家",
       "disease": "Castleman病",
       "status": "",
       "contact": "公众号：卡斯特曼之家"
      },
      {
       "n": 118,
       "name": "科科宝贝关爱之家",
       "disease": "Coffin-Siris综合征",
       "status": "",
       "contact": "公众号：科科宝贝关爱之家"
      },
      {
       "n": 119,
       "name": "肯尼迪罕见病关爱中心",
       "disease": "X-连锁脊髓延髓肌萎缩症｜肯尼迪病",
       "status": "",
       "contact": "公众号：肯尼迪罕见病关爱中心"
      },
      {
       "n": 120,
       "name": "蓝梅公益（蓝梅淋巴管肌瘤罕见病关爱中心）",
       "disease": "淋巴管肌瘤病",
       "status": "社会服务机构",
       "contact": "公众号：蓝梅公益"
      },
      {
       "n": 121,
       "name": "朗格罕天使之家",
       "disease": "朗格汉斯组织细胞增生症",
       "status": "",
       "contact": "公众号：LCH天使之家"
      },
      {
       "n": 122,
       "name": "老K之家",
       "disease": "性腺疾病",
       "status": "",
       "contact": "公众号：老K之家"
      },
      {
       "n": 123,
       "name": "亮点连接罕见病关爱之家",
       "disease": "脑白质营养不良",
       "status": "",
       "contact": "公众号：亮点连接关爱之家"
      },
      {
       "n": 124,
       "name": "临沂市同沐阳光血友病关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：临沂市同沐阳光血友病关爱中心"
      },
      {
       "n": 125,
       "name": "零壹罕见骨病关爱中心",
       "disease": "罕见骨病",
       "status": "未披露",
       "contact": "公众号：骨的NEWS"
      },
      {
       "n": 126,
       "name": "美儿SMA关爱中心",
       "disease": "脊髓性肌萎缩症",
       "status": "社会服务机构",
       "contact": "公众号：美儿SMA关爱中心"
      },
      {
       "n": 127,
       "name": "南昌市血之友公益协会",
       "disease": "血友病",
       "status": "社会团体",
       "contact": "公众号：南昌血之友"
      },
      {
       "n": 128,
       "name": "南京挚爱罕见病儿童关爱中心",
       "disease": "Becker肌营养不良；Duchenne肌营养不良",
       "status": "社会服务机构",
       "contact": "公众号：南京挚爱罕见病儿童关爱中心"
      },
      {
       "n": 129,
       "name": "南通市阳光血友之家关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：南通市阳光血友之家关爱中心"
      },
      {
       "n": 130,
       "name": "你并不孤单FSHD患者关爱组织",
       "disease": "面肩肱型肌营养不良",
       "status": "",
       "contact": "公众号：你并不孤单FSHD"
      },
      {
       "n": 131,
       "name": "尿素循环障碍之家",
       "disease": "尿素循环障碍",
       "status": "",
       "contact": "公众号：尿素循环障碍之家"
      },
      {
       "n": 132,
       "name": "柠檬宝宝关爱中心",
       "disease": "单纯型甲基丙二酸血症；丙酸血症",
       "status": "",
       "contact": "公众号：专注关爱柠檬宝宝"
      },
      {
       "n": 133,
       "name": "庞贝氏罕见病关爱中心",
       "disease": "糖原累积病II型｜庞贝病",
       "status": "",
       "contact": "公众号：庞贝互助之家"
      },
      {
       "n": 134,
       "name": "疱病之家",
       "disease": "类天疱疮；天疱疮",
       "status": "",
       "contact": "公众号：疱病之家天疱疮"
      },
      {
       "n": 135,
       "name": "泡泡家园神经纤维瘤病关爱中心",
       "disease": "神经纤维瘤病",
       "status": "社会服务机构",
       "contact": "公众号：泡泡家园订阅号"
      },
      {
       "n": 136,
       "name": "佩梅病关爱中心",
       "disease": "佩梅病",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 137,
       "name": "佩梅病之家",
       "disease": "佩梅病；佩梅样病",
       "status": "",
       "contact": "公众号：Pelizaeus-Merzbacher佩梅病之家"
      },
      {
       "n": 138,
       "name": "皮宝罕见病关爱中心",
       "disease": "Pitt-Hopkins综合征",
       "status": "",
       "contact": "公众号：皮宝关爱中心"
      },
      {
       "n": 139,
       "name": "皮质醇增多症联盟",
       "disease": "肾上腺皮质癌；皮质醇增多症；多发性内分泌腺瘤病",
       "status": "",
       "contact": "公众号：皮质醇增多症联盟"
      },
      {
       "n": 140,
       "name": "葡萄糖转运蛋白1缺乏综合征患者之家",
       "disease": "葡萄糖转运蛋白1缺乏综合征",
       "status": "",
       "contact": "公众号：GLUT1-DS之家"
      },
      {
       "n": 141,
       "name": "千里行CMT互助之家",
       "disease": "腓骨肌萎缩症",
       "status": "",
       "contact": "公众号：千里行CMT互助之家"
      },
      {
       "n": 142,
       "name": "青海血友之家罕见病关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：青海血友之家"
      },
      {
       "n": 143,
       "name": "青年帕金森之家",
       "disease": "青年型帕金森病",
       "status": "",
       "contact": "公众号：青帕之家"
      },
      {
       "n": 144,
       "name": "全国DMD患者家庭联盟",
       "disease": "Duchenne肌营养不良",
       "status": "",
       "contact": ""
      },
      {
       "n": 145,
       "name": "全色盲之家",
       "disease": "全色盲",
       "status": "",
       "contact": "公众号：Achromatopsia基因之家"
      },
      {
       "n": 146,
       "name": "山西博爱血友病关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：山西博爱血友病关爱中心"
      },
      {
       "n": 147,
       "name": "山西大美蛋DMD病友会",
       "disease": "Becker肌营养不良；Duchenne肌营养不良",
       "status": "",
       "contact": "公众号：山西大美蛋DMD病友会"
      },
      {
       "n": 148,
       "name": "陕西省渐冻人关爱互助协会",
       "disease": "肌萎缩侧索硬化",
       "status": "社会团体",
       "contact": "公众号：陕西省渐冻人关爱互助协会"
      },
      {
       "n": 149,
       "name": "陕西血友之家",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：四叶草公益中心"
      },
      {
       "n": 150,
       "name": "上海德博蝴蝶宝贝关爱中心",
       "disease": "遗传性大疱性表皮松解症",
       "status": "社会服务机构",
       "contact": "公众号：蝴蝶宝贝关爱中心"
      },
      {
       "n": 151,
       "name": "上海集爱肌病关爱中心",
       "disease": "慢性炎性脱髓鞘性多发性神经根神经病；Duchenne肌营养不良；重症肌无力；脊髓性肌萎缩症",
       "status": "社会服务机构",
       "contact": "公众号：集爱肌病关爱中心"
      },
      {
       "n": 152,
       "name": "上海浦东新区蒲公英渐冻人罕见病关爱中心",
       "disease": "肌萎缩侧索硬化",
       "status": "社会服务机构",
       "contact": "公众号：蒲公英渐冻人罕见病关爱中心"
      },
      {
       "n": 153,
       "name": "上海青浦区阳光渐冻人罕见病关爱中心",
       "disease": "肌萎缩侧索硬化",
       "status": "社会服务机构",
       "contact": "公众号：全生阳光"
      },
      {
       "n": 154,
       "name": "肾范可尼关爱之家",
       "disease": "肾范可尼综合征",
       "status": "",
       "contact": "公众号：肾范可尼关爱之家"
      },
      {
       "n": 155,
       "name": "神母阳光家园",
       "disease": "神经母细胞瘤",
       "status": "",
       "contact": "公众号：神母阳光家园"
      },
      {
       "n": 156,
       "name": "深圳市安安雷特综合症罕见病研究所",
       "disease": "Rett综合征",
       "status": "社会服务机构",
       "contact": "公众号：安安雷特罕见病研究所"
      },
      {
       "n": 157,
       "name": "深圳市安好腓骨肌萎缩症罕见病关爱中心",
       "disease": "腓骨肌萎缩症",
       "status": "社会服务机构",
       "contact": "公众号：CMT关爱中心"
      },
      {
       "n": 158,
       "name": "深圳市冻力宝贝进行性肌营养不良症关爱中心",
       "disease": "进行性肌营养不良",
       "status": "社会服务机构",
       "contact": "公众号：MDbaby关爱中心"
      },
      {
       "n": 159,
       "name": "深圳市如贝朱伯特综合征关爱中心",
       "disease": "Joubert综合征",
       "status": "社会服务机构",
       "contact": "公众号：J伯特屋"
      },
      {
       "n": 160,
       "name": "石骨宝贝罕见病关爱之家",
       "disease": "石骨症",
       "status": "",
       "contact": "公众号：石骨宝贝罕见病关爱之家"
      },
      {
       "n": 161,
       "name": "失焦部落 青少年黄斑变性关爱中心",
       "disease": "Stargardt病",
       "status": "",
       "contact": "公众号：青少年黄斑变性关爱中心"
      },
      {
       "n": 162,
       "name": "视网膜母细胞瘤关爱联盟",
       "disease": "视网膜母细胞瘤",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 163,
       "name": "拾光早衰症关爱之家",
       "disease": "早老症",
       "status": "",
       "contact": "公众号：拾光早衰症关爱之家"
      },
      {
       "n": 164,
       "name": "台州市血友病关爱协会",
       "disease": "血友病",
       "status": "社会团体",
       "contact": ""
      },
      {
       "n": 165,
       "name": "糖原累积症关爱中心",
       "disease": "糖原累积症",
       "status": "",
       "contact": "公众号：糖原累积症关爱中心"
      },
      {
       "n": 166,
       "name": "特纳之家",
       "disease": "特纳综合征",
       "status": "",
       "contact": "公众号：特纳之家"
      },
      {
       "n": 167,
       "name": "天津合众罕见病关爱帮扶中心",
       "disease": "涉及性腺发育异常的罕见病",
       "status": "社会服务机构",
       "contact": "公众号：换个方式做公益"
      },
      {
       "n": 168,
       "name": "天津市友爱罕见病关爱服务中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：天津友爱罕见病关爱中心"
      },
      {
       "n": 169,
       "name": "天使的珊瑚-FOP关爱之家",
       "disease": "进行性骨化性纤维发育不良",
       "status": "",
       "contact": "公众号：天使的珊瑚FOP关爱之家"
      },
      {
       "n": 170,
       "name": "天使综合征之家",
       "disease": "Angelman综合征",
       "status": "",
       "contact": "公众号：AngelmanSyndrome天使综合征之家"
      },
      {
       "n": 171,
       "name": "天线宝贝-线粒体关爱中心",
       "disease": "线粒体病",
       "status": "",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 172,
       "name": "同呼吸罕见病患者帮扶中心",
       "disease": "肺动脉高压",
       "status": "社会服务机构",
       "contact": "公众号：同呼吸肺动脉高压联盟"
      },
      {
       "n": 173,
       "name": "铜娃娃罕见病关爱中心",
       "disease": "肝豆状核变性｜Wilson病",
       "status": "",
       "contact": "公众号：铜娃娃"
      },
      {
       "n": 174,
       "name": "同馨肝豆信息服务中心",
       "disease": "肝豆状核变性｜Wilson病",
       "status": "社会服务机构",
       "contact": "公众号：同馨肝豆"
      },
      {
       "n": 175,
       "name": "脱髓鞘病友家园",
       "disease": "多发性硬化；视神经脊髓炎；MOG抗体阳性相关疾病",
       "status": "",
       "contact": "公众号：脱髓鞘碎碎念"
      },
      {
       "n": 176,
       "name": "为爱深呼吸IPF关爱中心",
       "disease": "特发性肺纤维化；进行性纤维化性间质性肺疾病",
       "status": "",
       "contact": "公众号：PPF资讯驿站"
      },
      {
       "n": 177,
       "name": "威廉家庭互助会",
       "disease": "威廉姆斯综合征",
       "status": "",
       "contact": "公众号：威廉姆斯综合征罕见病关爱"
      },
      {
       "n": 178,
       "name": "武汉市东西湖区罕见友你关爱服务中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：罕见友你"
      },
      {
       "n": 179,
       "name": "希舞CDKL5宝贝关爱之家",
       "disease": "CDKL5缺乏症",
       "status": "",
       "contact": "公众号：希舞CDKL5宝贝关爱之家"
      },
      {
       "n": 180,
       "name": "希有引力罕见病关爱服务中心",
       "disease": "多发性硬化；视神经脊髓炎；MOG抗体阳性相关疾病",
       "status": "社会服务机构",
       "contact": "公众号：希有引力"
      },
      {
       "n": 181,
       "name": "向氧而生呼吸罕见病中心",
       "disease": "肺部罕见病",
       "status": "",
       "contact": "公众号：向氧而生"
      },
      {
       "n": 182,
       "name": "线粒体病家庭联盟",
       "disease": "线粒体病",
       "status": "",
       "contact": "公众号：线粒体病家庭联盟"
      },
      {
       "n": 183,
       "name": "小企鹅关爱中心",
       "disease": "假性软骨发育不全",
       "status": "",
       "contact": "公众号：假性软骨发育不全症关爱中心"
      },
      {
       "n": 184,
       "name": "雪莲花罕见病关爱之家",
       "disease": "CSF1R相关性白质脑病",
       "status": "",
       "contact": "公众号：雪莲花罕见病关爱之家"
      },
      {
       "n": 185,
       "name": "炎性肌纤维母细胞瘤之家",
       "disease": "炎性肌纤维母细胞瘤",
       "status": "",
       "contact": "公众号：炎性肌纤维母细胞瘤之家"
      },
      {
       "n": 186,
       "name": "一米三的视界",
       "disease": "软骨发育不全；软骨发育低下",
       "status": "",
       "contact": "公众号：130的视界"
      },
      {
       "n": 187,
       "name": "银屑病病友互助网",
       "disease": "银屑病",
       "status": "",
       "contact": "公众号：银屑病病友互助网"
      },
      {
       "n": 188,
       "name": "银杏罕见皮肤病GPP患者关爱中心",
       "disease": "泛发性脓疱型银屑病",
       "status": "",
       "contact": "公众号：GPP患者关爱中心"
      },
      {
       "n": 189,
       "name": "婴儿神经轴索营养不良关爱中心",
       "disease": "婴儿神经轴索营养不良",
       "status": "",
       "contact": "公众号：婴儿神经轴索营养不良关爱中心"
      },
      {
       "n": 190,
       "name": "萤火虫MSA之家",
       "disease": "多系统萎缩",
       "status": "",
       "contact": "公众号：萤火虫MSA之家"
      },
      {
       "n": 191,
       "name": "盈康公益",
       "disease": "多发性硬化；视神经脊髓炎",
       "status": "社会服务机构",
       "contact": "添加微信号（号码见原报告）"
      },
      {
       "n": 192,
       "name": "愈健中线",
       "disease": "弥漫性中线胶质瘤",
       "status": "",
       "contact": "公众号：愈健中线"
      },
      {
       "n": 193,
       "name": "鱼鳞病患者交流群",
       "disease": "遗传性鱼鳞病",
       "status": "",
       "contact": ""
      },
      {
       "n": 194,
       "name": "雨燕血管性水肿关爱中心",
       "disease": "遗传性血管性水肿",
       "status": "",
       "contact": "公众号：遗传性血管性水肿"
      },
      {
       "n": 195,
       "name": "原发性肥大性骨关节病患者社群",
       "disease": "原发性肥大性骨关节病",
       "status": "",
       "contact": "小红书：原发性肥大性骨关节病PHO"
      },
      {
       "n": 196,
       "name": "月亮孩子之家",
       "disease": "白化病",
       "status": "社会服务机构",
       "contact": "公众号：月亮孩子之家"
      },
      {
       "n": 197,
       "name": "月亮家庭XP罕见病关爱中心",
       "disease": "着色性干皮病",
       "status": "",
       "contact": "公众号：月亮家庭着色性干皮病"
      },
      {
       "n": 198,
       "name": "云南博爱血友病关爱中心",
       "disease": "血友病",
       "status": "社会服务机构",
       "contact": "公众号：云南血友之家"
      },
      {
       "n": 199,
       "name": "浙江小胖威利罕见病关爱中心",
       "disease": "Prader-Willi综合征",
       "status": "社会服务机构",
       "contact": "公众号：普拉德威利信息网"
      },
      {
       "n": 200,
       "name": "真爱DBA之家",
       "disease": "先天性纯红细胞再生障碍性贫血",
       "status": "",
       "contact": ""
      },
      {
       "n": 201,
       "name": "肢带型肌营养不良患者服务中心",
       "disease": "肢带型肌营养不良",
       "status": "",
       "contact": "公众号：肢带型肌营养不良"
      },
      {
       "n": 202,
       "name": "中国Alport综合征家长协会",
       "disease": "Alport综合征",
       "status": "社会服务机构",
       "contact": "公众号：Alport家园"
      },
      {
       "n": 203,
       "name": "中国尼曼匹克患者社群",
       "disease": "尼曼匹克病",
       "status": "社会服务机构",
       "contact": "公众号：NPD公益组织"
      },
      {
       "n": 204,
       "name": "中国黏多糖I型患者联盟",
       "disease": "黏多糖贮积症1型",
       "status": "",
       "contact": "公众号：黏多糖贮积症一型"
      },
      {
       "n": 205,
       "name": "中国ZTTK综合征SON-Shine互助之家",
       "disease": "ZTTK综合征",
       "status": "",
       "contact": "公众号：ZTTK老母亲"
      },
      {
       "n": 206,
       "name": "追光少年Leber关爱中心",
       "disease": "Leber遗传性视神经病变",
       "status": "",
       "contact": "公众号：追光少年Leber"
      },
      {
       "n": 207,
       "name": "卓蔚宝贝志愿者小组",
       "disease": "婴儿严重肌阵挛性癫痫｜Dravet综合征",
       "status": "未披露",
       "contact": "公众号：卓蔚宝贝ForDravet"
      }
     ]
    }
   ],
   "sources": [
    {
     "label": "豌豆Sir《2026中国罕见病患者社群全景洞察》",
     "url": "https://mp.weixin.qq.com/s/BZVbSh2RSiLG1dW9WRrmaw"
    }
   ],
   "notes": [
    "「公开联系入口」一栏只展示面向公众的账号名（公众号、小红书、微博、官网、QQ 群）；名录里以私人微信号或手机号作为联系方式的 14 家，网页上不显示号码。"
   ],
   "scene": {
    "props": [
     "lamp",
     "lamp"
    ],
    "fx": "light"
   },
   "wide": true,
   "kind": "panel",
   "n": 18
  },
  {
   "id": "boundary",
   "chapter": "c5",
   "kind": "text",
   "title": "边界",
   "text": [
    "药企不经济，国家排队慢，患者和家庭于是自己上了路。",
    "药企（不经济）+ 国家（排队慢）之外，民间力量正成为罕见病科研的“第三条路”；它既能催生蔡磊式突破，也能滑向仇子龙事件式悲剧——区别在一道监管闸门，而那道闸门 2026.5.1 才刚关上。",
    "民间力量能走多远？制度该如何接住它？"
   ],
   "scene": {
    "props": [
     "lamp",
     "heart"
    ],
    "fx": "light"
   },
   "sources": [],
   "n": 19
  }
 ],
 "deep": {},
 "outro": {
  "title": "方法论与数据来源",
  "summary": [
   "本页所有图表的数值，由脚本直接读取团队的《罕见病-数据整合表》生成，没有手工转录。",
   "文案为草稿，待审定；标题、副题与各处文案为初稿。"
  ],
  "methodology": [
   "这张表显示“罕见病”不是一个均质整体：有些病种在药物注册侧非常显眼，有些在医院探索和队列研究中更可见，还有一些在公开登记系统中接近沉默。CDE 数据来自公开衍生数据集 [hutianle/cde-clinical-trials] 的关键词整理；ChiCTR 数据为当前阶段可核验项目样本下限。",
   "数据来源：豌豆Sir《2026中国罕见病患者社群全景洞察》公布的207家患者社群名录。对原始名录中的服务疾病名称进行标准化处理，合并同义病名及不同语言译名；对于同时服务多个独立病种的患者社群，分别计入对应病种，同一社群在同一病种下不重复计数。经整理，共形成242条社群与疾病对应关系，涉及168类病种及疾病分类。其中，144类仅收录1家患者社群，占85.71%。主要医学分类参考来源：国家卫健委罕见病诊疗指南、NCBI GeneReviews、Orphanet罕见病数据库。"
  ],
  "sources": [
   {
    "label": "豌豆Sir《2026中国罕见病患者社群全景洞察》",
    "url": "https://mp.weixin.qq.com/s/BZVbSh2RSiLG1dW9WRrmaw"
   },
   {
    "label": "国家医保局医保数智库专栏",
    "url": "https://www.nhsa.gov.cn/art/2026/8/8/art_14_21697.html"
   },
   {
    "label": "国家卫生健康委：中国已收录罕见病病种",
    "url": "http://www.nhc.gov.cn/wjw/c100175/201806/049e945e6c8044c5b4cb6b4aa19ad98e.shtml"
   },
   {
    "label": "中国政府网：国务院关于修改和废止部分行政法规的决定",
    "url": "https://www.gov.cn/zhengce/content/202510/content_7043790.htm"
   },
   {
    "label": "国家神经疾病医学中心：华山医院联合渐愈互助之家举办渐冻症病友交流会",
    "url": "https://ncnd.huashan.org.cn/cv/news/detail/4094.html"
   },
   {
    "label": "澎湃新闻：再访蔡磊",
    "url": "https://m.thepaper.cn/newsDetail_forward_33387857"
   },
   {
    "label": "Nature Medicine原始论文",
    "url": "https://www.nature.com/articles/s41591-026-04491-7"
   },
   {
    "label": "ChiCTR",
    "url": "https://www.chictr.org.cn"
   },
   {
    "label": "国家药监局药物临床试验登记与信息公示平台",
    "url": "http://www.chinadrugtrials.org.cn"
   },
   {
    "label": "Science与Retraction Watch联合调查",
    "url": ""
   },
   {
    "label": "中国科学报",
    "url": ""
   },
   {
    "label": "上海市调查处置工作组通报",
    "url": ""
   }
  ],
  "credits": [
   "数据：A1、A2、A3　文案：B2　网页与可视化：B1",
   "插画为程序化生成的原创 SVG。交互与视觉形式参考 [The Pudding《A Journey Through Infertility》](https://pudding.cool/2026/03/ivf/)。"
  ]
 }
};
