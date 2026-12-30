// 巨构世界观导航 · 整合总纲 V1.1 / Q67 · 三种状态分别标注。
window.WIKI_DATA = {
  categories: [
    {
      id: "guide",
      code: "00",
      title: "导览与准则"
    },
    {
      id: "geo",
      code: "01",
      title: "地理与空间拓扑"
    },
    {
      id: "society",
      code: "02",
      title: "文明与青少年社会"
    },
    {
      id: "tech",
      code: "03",
      title: "终端与生体神兵"
    },
    {
      id: "narrative",
      code: "04",
      title: "双主角与生活动线"
    }
  ],
  entries: [
    {
      id: "overview",
      category: "guide",
      code: "ARC-00",
      status: "confirmed",
      statusLabel: "已确认基准",
      title: "巨构世界观总览",
      summary: "有人正跟着舍友认回家的路，有人已经能从窗前的雾看出今天要不要绕行。少年们在旧工业巨构之间上课、修东西、分一顿晚饭。关于这里的秘密，还有很多时间可以等。",
      tags: ["总纲 V1.1", "三层构成", "日常生活", "青堰", "环桥"],
      mapLink: {
        sheet: "overview",
        pin: "dam",
        label: "在二维地图中查看全区平面图"
      },
      callout: "<strong>核心基调（Q1 确认）</strong>：这里并非人人一心逃离的反乌托邦监狱，而是一个<strong>「令人向往却具有束缚性的世界」</strong>——青少年在这里拥有独立生活空间、自由交往与归属感，同时平静日常之下长期存在着巨构尺度、物质限制与未知环境带来的隐性压抑。",
      sections: [
        {
          id: "how-to-read",
          heading: "先到哪一层",
          text: "喜欢从人开始，可以先读两间卧室的故事。想知道窗外那座塔有多远，打开 06 环线图，在堰林·青堰与环桥之间量一次。旧图集保留早期设想，修订数字与实景楼层另见《同一座塔的两种高度》。"
        },
        {
          id: "three-layers",
          heading: "世界的三层构成与自然母体",
          text: "宏观机械工程与微观生体技术形成审美呼应，而真实的森林、草坡、水库与峡谷作为独立母体贯穿始终，不被人工建筑吞没：",
          table: {
            headers: ["层次", "核心特征与美学质感"],
            rows: [
              ["宏观 · 机械巨构与自然地理", "厚重、真实、略带年代感的超高层塔楼群、巨型水坝、轨道交通与旧工业设施；真实森林、草坡、水库与河谷独立共存。"],
              ["中观 · 青少年继承型社会", "相对封闭、整体人口稀疏但局部聚集的开放式学院生活社会；以东亚日常经验为自然底色，不以传统上下城阶级对立为主轴。"],
              ["微观 · 生体神兵与个体认知", "少数人拥有的精密、流畅、甚至略令人不安的有机生体实体；与青少年的情绪、记忆和认知深度相关。"]
            ]
          }
        },
        {
          id: "core-theme",
          heading: "深层主题：约束与抑制 vs 情感喷发与创造",
          items: ["<strong>外部环境的无人格化压抑</strong>：庞大空间边界、重复工程结构、旧制度惯性与有限物资共同形成「约束」与「抑制」，而非极权压迫。", "<strong>青春的情感对冲</strong>：这种静默的外部约束，与青少年高张力的情感喷发、亲密依赖、创造冲动以及生体神兵的诞生形成持续对冲。", "<strong>水坝的视觉原型</strong>：青堰水坝的蓄积、静水与泄洪，在空间与意象上共同映照「约束与释放」的张力。"]
        },
        {
          id: "shots-intro",
          heading: "从两扇窗开始",
          shots: ["bridge-window", "silver-valley", "river-towers", "dam-cover"]
        }
      ],
      related: ["rules", "geo-macro", "soc-legacy", "tec-shenbing", "nar-west", "nar-lake", "geo-scale", "geo-transit"]
    },
    {
      id: "rules",
      category: "guide",
      code: "ARC-01",
      status: "blank",
      statusLabel: "创作铁律 & 留白红线",
      title: "档案分级规范与核心留白清单",
      summary: "严格区分「已确认」「暂定」「留白」三类状态，并明确划定创作与扩展中绝不擅自补全的核心谜题边界。",
      tags: ["三态分级", "十二条守则", "严禁补全"],
      sections: [
        {
          id: "three-states",
          heading: "三种设定状态",
          table: {
            headers: ["状态", "含义与使用原则"],
            rows: [
              ["【已确认】", "已明确确立的世界观基线，后续地理、剧情与美术扩展必须优先遵守。"],
              ["【暂定 / 工作方案】", "用于一致性校核与地图试算的工作地名、坐标、尺度和候选机制（如青堰、堰林、环桥等），可随创作需要迭代。"],
              ["【留白】", "刻意保留未知的终极谜题；角色可以在剧情中猜测，但客观设定库绝不提前揭晓或补全为真相。"]
            ]
          }
        },
        {
          id: "blanks",
          heading: "严禁擅自补全的核心留白项",
          items: ["<strong>进入与年龄机制</strong>：青少年为何在 12—14 岁来到这里？是否自然成长衰老、成年后是否离开及去向？校外成年人年龄断层的成因。", "<strong>世界边界与旧权力</strong>：物理边界与外部世界状态；原先规则制定者与权力统治者是谁、为何及何时突然消失。", "<strong>底层系统与环境成因</strong>：通信网络由谁维护；机器人是否具自主意识；耕地/种子稀缺与局部化学隔离的具体成因。", "<strong>神兵终极起源</strong>：神兵的诞生方式、总量上限、与旧文明/巨构及青少年聚集之间的确切因果。"]
        },
        {
          id: "iron-laws",
          heading: "十二条一致性创作铁律（摘录）",
          items: ["<strong>日常大于谜团</strong>：去往新空间优先出于赴约、寻物、工作、独处或逃避关系等生活动机，而非“推主线关卡”。", "<strong>神秘不等于阴谋</strong>：不默认将旧文明或巨构定性为邪恶实验场、监狱或军事筛选体制。", "<strong>工程可追溯、可见不等于可达</strong>：写过的入口、连桥、标高与换乘后文必须一致；高度绝不映射贫富等级。", "<strong>三套地图分离</strong>：客观世界地图、主角已知地图、读者已知地图互不等同，严格守住双主角第一人称信息差。"]
        }
      ],
      related: ["overview", "nar-duals", "nar-open"]
    },
    {
      id: "geo-macro",
      category: "geo",
      code: "GEO-01",
      status: "tentative",
      statusLabel: "原则已确认 / 坐标暂定",
      title: "宏观地理骨架与聚居格局",
      summary: "水从库区流过青堰，经过中峡、汇谷，下到环桥一带的谷地。居民往往只熟悉其中一小片。堰林是围绕青堰展开的生活区。",
      tags: ["坐标系", "群岛式分布", "地理与化学隔离"],
      mapLink: {
        sheet: "overview",
        pin: "dam",
        label: "打开 01 整体区域平面图"
      },
      sections: [
        {
          id: "coord-table",
          heading: "两地共用的坐标",
          text: "青堰为原点，向东为 X 正向，向北为 Y 正向。两地中心平面相距约 13.43 km。图 01 沿用旧底图的标记，图 06 使用 V1.1 的工作坐标。",
          table: {
            headers: ["工作区名", "试算坐标 (km)", "地貌与空间特征", "定位"],
            rows: [
              ["上库水域", "水坝以西", "广阔静水水库、库岸半岛、林地与少量临水设施", "水域景观与远行空间"],
              ["堰林·青堰", "(0, 0)", "水坝、坝肩建筑、背风住区与库岸林地", "女主的生活区与环线节点"],
              ["中峡", "(4.0, 0.5)", "深谷、临崖大型楼体、跨谷桥梁与强烈高差垂直交通", "过渡带与高差探索区"],
              ["汇谷", "(8.0, 1.0)", "较开阔谷地、交通交汇与公共建筑", "经南原去环桥的换乘节点"],
              ["环桥", "(13.2, 2.5)", "谷地地面 +190 m，高塔之间有连桥和架空平台", "男主角初始生活区"],
              ["南原", "(11.0, -3.5)", "大片开阔草坡、缓坡林地与分散聚落", "自然开放活动带"],
              ["北脊", "(10, 9.6)", "高处山地与相对独立的建筑", "环线北段"],
              ["北侧工程站", "(3, 11.2)", "沿线工程节点", "环线北段"],
              ["西侧接驳", "(−6.4, 3)", "青堰西侧的接驳节点", "回到青堰前的一段"]
            ]
          }
        },
        {
          id: "isolation",
          heading: "人口分布与区域隔离机制（Q4 确认）",
          items: ["<strong>局部聚集 ≠ 现代繁华</strong>：不设世界总人口；相对于巨构容量整体极为稀疏，局部人口集中但受生产力制约，多数人生活并不宽裕舒适。", "<strong>地理与化学隔离</strong>：除峡谷、水库、高差与停用铁道外，区域间还可能存在特殊的地理或化学条件导致难以直通或不宜久居（具体成因留白）。", "<strong>自然丰富 ≠ 农业富足</strong>：世界拥有广阔森林与草坡，但适耕土地与作物种子极度稀缺。"]
        }
      ],
      related: ["geo-dam", "geo-huanqiao", "geo-yanlin", "geo-transit", "geo-scale"]
    },
    {
      id: "geo-dam",
      category: "geo",
      code: "GEO-02",
      status: "tentative",
      statusLabel: "原型已确认 / 高程暂定",
      title: "青堰水坝与高程比例体系",
      summary: "坝顶在 +455 m，水面在 +420 m。两者相差 35 m。从坝脚往上看，整座坝又有约 280 m 高。沿着同一座坝行走，这几个数字要分别使用。",
      tags: ["青堰水坝", "高程纵剖", "建筑尺度"],
      mapLink: {
        sheet: "profile",
        pin: "p-dam",
        label: "打开 02 地形纵剖图"
      },
      sections: [
        {
          id: "elevation-table",
          heading: "关键高程与尺度对照（试算）",
          table: {
            headers: ["对象", "本地地面 / 基准", "建筑自身高度", "统一绝对高程"],
            rows: [
              ["上游水库水面", "—", "—", "+420 m"],
              ["青堰水坝", "坝脚 +175 m", "约 280 m", "坝顶 +455 m"],
              ["堰林·青堰", "坝内人员空间", "按所在层记录", "实景住区 +387 m，轨道节点 +445 m"],
              ["中峡 / 汇谷大建筑", "河谷 +155 ~ +165 m", "350 – 500 m", "+510 ~ +665 m"],
              ["环桥主塔", "地面 +190 m", "650 m", "塔顶 +840 m"],
              ["罕见地标塔", "区位未预设", "可达 ~820 m", "视区位定"]
            ]
          }
        },
        {
          id: "arched-dam",
          heading: "从坝肩望过去",
          text: "坝面沿谷口弯过去。弦长约 1,075 m、拱高约 180 m、顶宽约 35 m 是现阶段的形体参考。承水结构类型、人员空间如何支承仍未定。"
        },
        {
          id: "dam-principles",
          heading: "巨构建筑的核心工程原则",
          items: ["<strong>夸张放大的超高层，而非人工大陆</strong>：典型塔楼平面宽初估 100–200 m，室内宿舍、商铺、楼道保持普通人体尺度。", "<strong>高空绿地必有结构支承</strong>：完整森林与大草坡在天然地表；空中平台草坪（如环桥 B5）必须依托周边塔楼结构支承。", "<strong>坝区安全边界</strong>：上游静水、坝顶公共通道与下游泄洪槽/阀室作业区严格区分，看得到水工设施不代表能随意靠近。"]
        },
        {
          id: "dam-shots",
          heading: "青堰坝区 3D 实机影像",
          shots: ["spillway-walk", "dam-platform", "dam-night", "shaftG"]
        }
      ],
      related: ["geo-macro", "geo-yanlin", "geo-huanqiao", "geo-scale", "geo-weather"]
    },
    {
      id: "geo-huanqiao",
      category: "geo",
      code: "GEO-03",
      status: "tentative",
      statusLabel: "局部节点 V0.1 + Q57",
      title: "环桥区（男主初始生活区 · B1–B7）",
      summary: "下游谷地约 3.6 × 3.1 km 局部窗口，多层塔楼、外廊电梯、高架连桥、架空草坪与地面夜摊叠加出立体垂直生活网。",
      tags: ["环桥", "B1-B7", "高空巡检"],
      mapLink: {
        sheet: "huanqiao",
        pin: "B1",
        label: "从 B1 看西塔住处"
      },
      sections: [
        {
          id: "b-nodes",
          heading: "B1–B7 核心节点一览",
          table: {
            headers: ["代号", "节点名称", "空间特征与生活功能"],
            rows: [
              ["B1", "住处", "先分到独立房间，受邀与舍友同卧，后来留在原房独住。实景合住层 +340 m，南口小站 +290 m。"],
              ["B2", "学院聚集区", "分散于相邻节点的地面入口与多层平台，含通识授课区、电子工坊与自习区；距 B1 约 0.8 km（12–18 分钟）。"],
              ["B3", "商业中庭", "立体巨构内部的常用公共空间、物资领取与社交节点。"],
              ["B4", "跨区换乘站", "接驳 R2 区域轨道交通，通往汇谷、中峡、青堰水坝与堰林。"],
              ["B5", "高空草坪", "草坪有结构支承。旧图用 300 × 200 m、H+90 m 的平台示意植物角与球场，其他平台可以有不同高度。"],
              ["B6", "林间步道", "位于天然地表的自然林地步道，随时脱离巨构回归地面森林。"],
              ["B7", "夜间小吃街", "地面普通尺度的日常饮食与熟人落脚点。"]
            ]
          }
        },
        {
          id: "b-patrol",
          heading: "从记路到高空外桁架巡检（Q57 动线）",
          items: ["<strong>两条出门路线</strong>　过西塔接桥，可以转去相邻楼的阅览室和工坊，也可以下到交通层等车。", "<strong>工程巡检线</strong>：集合 → 工业电梯与工程换乘 → 设备层 → 外桁架入口 → 巡检段与设备接口（普通乘客通道与作业通道严格分清；大风低云时在设备层暂停或改期）。"]
        },
        {
          id: "b-shots",
          heading: "环桥 3D 实机影像",
          shots: ["west-door", "crossing-bridges", "atrium-turn", "exchange-arcade", "south-platform", "gardenB"]
        }
      ],
      related: ["geo-yanlin", "geo-transit", "nar-duals", "nar-west", "soc-study", "nar-walks"]
    },
    {
      id: "geo-yanlin",
      category: "geo",
      code: "GEO-04",
      status: "tentative",
      statusLabel: "局部节点 V0.1 + Q57",
      title: "堰林区（女主初始生活区 · G1–G7）",
      summary: "堰林的住处、坝内横廊和库岸工坊分布在青堰周围。门里留着独处的时间，门外走上几步就能遇见熟悉的人。",
      tags: ["堰林", "G1-G7", "库岸高地"],
      mapLink: {
        sheet: "yanlin",
        pin: "G1",
        label: "切入 05 堰林局部互动地图"
      },
      sections: [
        {
          id: "g-nodes",
          heading: "G1–G7 核心节点一览",
          table: {
            headers: ["代号", "节点名称", "空间特征与生活功能"],
            rows: [
              ["G1", "合住房屋", "女主有一间自己的卧室，与小群住户共用起居。实景住区 +387 m，C 梯可到 +425 m 横廊。"],
              ["G2", "学院聚集区", "坝肩的科研建筑、库岸的独立工程建筑和坝内教学点共同承担学习与实作。"],
              ["G3", "草坡", "连续天然坡地，距 G1 约 25–35 分钟，承载聚会、独处与记忆节点。"],
              ["G4", "自然林地", "自然森林覆盖带，私密散步与摄影取材空间。"],
              ["G5", "库岸步道", "沿上游静水 (+420 m) 修建的木栈道、植物角与风铃架。"],
              ["G6", "坝西观景点", "沿坝顶公共路线看库面与下游。阀室另有工作入口，能望见的地方未必能通行。"],
              ["G7", "生活小街", "日常商业、熟人寒暄与医务角节点。"]
            ]
          }
        },
        {
          id: "g-rhythm",
          heading: "熟人网络与停留空间（Q57 动线）",
          items: ["<strong>横廊凹处的多重价值</strong>：坝顶风大时，坝内横廊的一个内凹处可同时承担等人、避风、翻看胶片照片与短谈。", "<strong>自然与实践并重</strong>：摄影散步（同廊碰面 → 库岸步道 → 草坡）、温室种植（工坊 → 旧温室种源培育）、水文测绘与旧物修补。"]
        },
        {
          id: "g-shots",
          heading: "堰林 3D 实机影像",
          shots: ["lake-door", "film-clips", "charcoal-study", "tape-nook", "small-street", "forest-path"]
        }
      ],
      related: ["geo-huanqiao", "geo-dam", "nar-duals", "nar-lake", "soc-study", "nar-walks"]
    },
    {
      id: "geo-transit",
      category: "geo",
      code: "GEO-05",
      status: "tentative",
      statusLabel: "线路已确认 / 里程与标高试算",
      title: "R2 大环线与天气替代动线",
      summary: "R2 是仍在运行的空中轻轨主干。沿途的小站往往比空着的大站更有用。青堰的大站仍在用，环桥可以从南口的小站上车。",
      tags: ["R2大环线", "64.2 km", "天气动线"],
      mapLink: {
        sheet: "r2",
        pin: "r2-qingyan",
        label: "打开 06 大环线，逐站看坐标和标高"
      },
      sections: [
        {
          id: "r2-loop",
          heading: "R2 宏观环线顺序（8 节点）",
          callout: "<strong>路线顺序</strong>：堰林·青堰 → 中峡 → 汇谷 → 南原 → 环桥 → 北脊 → 北侧工程站 → 西侧接驳 → 堰林·青堰。",
          table: {
            headers: ["路段 / 指标", "试算与校核原则"],
            rows: [
              ["大环线全长", "64.2 km ÷ 38 km/h ≈ 101.4 分钟；按 8 站各停 2 分钟计，整圈约 117.4 分钟（未计小站与候车）。"],
              ["中心、视线与车程", "青堰原点至环桥中心的平面距离约 13.43 km，另有 14.8 km 的观察距离参考。车程还受行车方向、停靠和两端换乘影响。"],
              ["两端换乘", "支线接驳可用升降梯、索道和斜行交通。站房停用时，主线仍可能从旁边通过。"]
            ]
          }
        },
        {
          id: "ring-heights",
          heading: "车站这层有多高",
          text: "下表列出轨道所在高度。大站名也可以指一片地理区域，小站和中间停靠另计。",
          table: {
            headers: ["环行顺序", "工作坐标 (km)", "轨道标高"],
            rows: [
              ["1　堰林·青堰", "(0, 0)", "+445 m"],
              ["2　中峡", "(4, 0.5)", "+355 m"],
              ["3　汇谷", "(8, 1)", "+290 m"],
              ["4　南原", "(11, -3.5)", "+260 m"],
              ["5　环桥", "(13.2, 2.5)", "+290 m"],
              ["6　北脊", "(10, 9.6)", "+540 m"],
              ["7　北侧工程站", "(3, 11.2)", "+490 m"],
              ["8　西侧接驳", "(-6.4, 3)", "+460 m"]
            ]
          }
        },
        {
          id: "weather-alt",
          heading: "天气与时间替代动线矩阵",
          table: {
            headers: ["天气 / 时段", "环桥替代策略", "堰林替代策略"],
            rows: [
              ["高空强风、低云", "外桁架巡检段暂停，改在设备层交接", "由迎风坝顶退回坝内主廊或坝肩室内"],
              ["小雨、晨雾", "经建筑桥与中庭，外廊现干湿边界", "缩短库岸行程，改至近处观察或工坊绘图"],
              ["强雨、水工变动", "走既有室内通道，必要时延后换乘", "远离临水作业段，仅在安全高处观察"],
              ["夜间、末班前后", "台灯、局部夜摊与工程灯；无统一宵禁", "零星住宅灯与水工照明，过晚则不出发"]
            ]
          }
        },
        {
          id: "transit-shots",
          heading: "沿线与站台实景",
          shots: ["south-platform", "south-rain", "dam-platform", "rideG", "arriveG", "photoB"]
        }
      ],
      related: ["geo-macro", "geo-huanqiao", "geo-yanlin", "geo-scale", "geo-weather", "nar-walks"]
    },
    {
      id: "geo-scale",
      category: "geo",
      code: "GEO-06",
      status: "tentative",
      statusLabel: "暂定 · 对照样板",
      title: "同一座塔的两种高度",
      summary: "从西塔出门，门牌写着 +340 m。相对脚下谷地，这间屋子只高出 150 m。先找准从哪里量，才知道下一段路要上楼还是下楼。",
      tags: ["标高", "视距", "塔高", "V1.1", "+340", "+387", "+425"],
      mapLink: {
        sheet: "heights",
        pin: "h-huanqiao",
        label: "在高度图里比较七个轮廓"
      },
      sections: [
        {
          id: "datums",
          heading: "从地面量，还是从统一基准量",
          table: {
            headers: ["位置", "相对高度", "统一标高"],
            rows: [
              ["环桥谷地", "当地地面", "+190 m"],
              ["男主的合住层", "离当地地面 150 m", "+340 m"],
              ["环桥主塔顶", "建筑自身高 650 m", "+840 m"],
              ["青堰坝顶", "高出坝脚约 280 m", "+455 m"],
              ["上游水面", "低于坝顶约 35 m", "+420 m"]
            ]
          }
        },
        {
          id: "old-drawing",
          heading: "五幅旧图怎么读",
          text: "早期纵剖把环桥地面放在 +145 m，因此画出了 +795 m 的塔顶。当前空间方案将地面抬到 +190 m，保留 650 m 的楼高。旧图里另立的堰林示例塔仍可用来比较比例。"
        },
        {
          id: "sightline",
          heading: "从窗前能看多远",
          text: "在图 06 选青堰与环桥，两点相距约 13.43 km。14.8 km 是另一组观察位置的参考。能看清几层楼，还要看窗口、山脊、天气与当日的光。"
        },
        {
          id: "measured-towers",
          heading: "在塔群外和房间里看同一片街区",
          shots: ["river-towers", "bridge-window", "crossing-bridges", "silver-valley"]
        }
      ],
      related: ["geo-dam", "geo-macro", "geo-transit", "nar-walks"]
    },
    {
      id: "geo-weather",
      category: "geo",
      code: "GEO-07",
      status: "confirmed",
      statusLabel: "已确认",
      title: "一条熟路，几种天气",
      summary: "雾把上面的连桥遮住时，下面的中庭还有光。库岸刮风的时候，等人的地方会从坝顶挪到横廊里。",
      tags: ["四季", "晨雾", "坝顶", "风道", "夜间供电"],
      mapLink: {
        sheet: "yanlin",
        pin: "G6",
        label: "去坝西步道"
      },
      sections: [
        {
          id: "microclimate",
          heading: "从卧室向外看",
          text: "四季分明，气候总体温和。谷地的阴影、水库附近的水汽和塔间风道，让相邻楼层也会遇上不同的天气。湿墙拐过去，有时就是晒干的背风面。"
        },
        {
          id: "detours",
          heading: "出门以后再决定",
          table: {
            headers: ["路上看到什么", "环桥", "堰林"],
            rows: [
              ["风起来了", "留在设备层交接，外桁架的事可以改天再做。", "去坝内横廊坐下等人。"],
              ["雨雾没散", "沿建筑内部绕到中庭，在檐下候车。", "把库岸的长路缩短，带记录回工坊画完。"],
              ["日照变短", "趁桥面还有光认清回程。", "离开草坡早些，回到有灯的公共区域。"]
            ]
          }
        },
        {
          id: "waterline",
          heading: "水边的界限",
          text: "亲水木道、观测点、泄流处和停用设施各有边界。能走到一段岸线，不能由此推定整座水库都能自由接近。夜里灯光集中在少数通道和住处，没有统一宵禁的设定。"
        },
        {
          id: "weather-views",
          heading: "屋架下的雨和坝边的水雾",
          shots: ["south-rain", "spillway-walk", "small-street", "dam-night"]
        }
      ],
      related: ["geo-huanqiao", "geo-yanlin", "geo-transit"]
    },
    {
      id: "soc-legacy",
      category: "society",
      code: "SOC-01",
      status: "confirmed",
      statusLabel: "已确认 · Q2 / Q3",
      title: "旧文明遗产、三重断层与生产力边界",
      summary: "巨构最初并非为当前青少年而建，可类比为「上世纪极为发达的高标准研究院与制造厂，直接被青少年入住改作学校与生活区」。",
      tags: ["自然回侵", "三重断层", "技术黑箱"],
      sections: [
        {
          id: "four-states",
          heading: "文明四重并存状态（Q2 确认，以「部分衰退与自然回侵」为核心）",
          items: ["<strong>部分衰退与自然回侵（核心）</strong>：主要生活区正常运转，大量旧建筑、铁道与工业设施停用，植被自然回侵人工结构，但整体并非末世废墟。", "<strong>局部使用与大片闲置</strong>：同一座巨构内，几层是热闹的学院与宿舍，乘电梯穿过连廊后便是寂静无人的空置旧区。", "<strong>双层功能错位</strong>：重要巨构同时拥有「原始功能层（研究院/制造厂/实验大厅）」与「当前生活层（学院/宿舍/工作室/演艺空间）」。", "<strong>年代叠加与生活化改造</strong>：青少年用有限生产力对冷峻工程空间进行装饰、余料利用与小规模改造。"]
        },
        {
          id: "three-gaps",
          heading: "旧文明留下的三重断层",
          table: {
            headers: ["断层类型", "现实表现"],
            rows: [
              ["物质断层", "建筑、工厂与基础设施极其庞大，但原始建造与使用者已不在。"],
              ["知识代差", "可操作并局部理解部分机械型设施，但因人口极少、生产力极低、产业链缺失，无法大规模开发重建。"],
              ["制度断层", "原规则制定者与权力统治者突然消失，遗留秩序混乱与权力真空，但旧底层系统仍凭惯性运行。"]
            ]
          }
        },
        {
          id: "tech-boundary",
          heading: "技术能力分层（Q3 确认）",
          items: ["<strong>既有机械工程设施</strong>：部分青少年研究能力尚可，能弄懂一部分原理并做基础维修，但受限于极低人口与生产力难以大改。", "<strong>当前小规模自主生产</strong>：日用品、简单电子通信、普通零件修补与手工艺可局部运转。", "<strong>新兴技术（生体神兵相关）</strong>：基本处于<strong>黑箱状态</strong>，可观测与尝试研究，无法按需稳定制造。"]
        }
      ],
      related: ["soc-academy", "soc-order", "soc-economy"]
    },
    {
      id: "soc-academy",
      category: "society",
      code: "SOC-02",
      status: "confirmed",
      statusLabel: "已确认 · Q7",
      title: "一所学校与多学院开放式网络",
      summary: "整个世界只有一所总体学园，按地理区域分散为多个与社区开放相连的学院；学院首先是生活共同体，而非现实应试学校。",
      tags: ["开放式学园", "生活共同体", "课程体系"],
      sections: [
        {
          id: "five-roles",
          heading: "学院的五重并存功能（以生活共同体为核心）",
          items: ["<strong>生活共同体（核心）</strong>：提供聚集、居住、交友、归属感与公共生活空间，与周边社区自然嵌入。", "<strong>自主学习空间</strong>：开放图书资料、旧演示终端与可操作设备，按兴趣自主学习。", "<strong>研究与生产实践节点</strong>：青少年自发开展机械维护、生态种植、建筑测绘、艺术与神兵观察等活动。", "<strong>传统校园残留与地域差异</strong>：保留部分社团、集体节日等不完整形式，无统一升学压力与统一作息课表；各学院模式各异。", "<strong>现实参与动力</strong>：获取用于从旧文明储物库兑换物资的「虚拟点数」，叠加友情、住所与兴趣联系。"]
        },
        {
          id: "curriculum",
          heading: "学习与实践内容（Q57 明确补充）",
          table: {
            headers: ["大类", "具体内容", "典型场景"],
            rows: [
              ["通识授课", "语言、旧世界历史、文化、数学、物理、化学、生物", "阅读桌、旧演示屏幕、演示台与基础测量器具"],
              ["世界维护", "机械设施、交通系统、动力系统、种植生态", "电子/水工工坊、小站巡检交接点、旧温室与种源室"]
            ]
          },
          text: "旧演示片有些模糊，机器人讲得又慢。基础模块有要求，余下的时间可以自己安排，借张桌子重看，也可以约人一起做。"
        },
        {
          id: "adults",
          heading: "成年人的定位",
          text: "校园之外的成年人极少且年龄普遍偏大，无需由成年人承担普遍教育或管理职责，仅保留少数成年人作为剧情重大伏笔或局部辅助。"
        }
      ],
      related: ["soc-order", "soc-economy", "geo-huanqiao", "geo-yanlin", "soc-study", "nar-walks"]
    },
    {
      id: "soc-order",
      category: "society",
      code: "SOC-03",
      status: "confirmed",
      statusLabel: "已确认 · Q6 / Q7 / Q8",
      title: "公共秩序与具身智能机器人",
      summary: "原统治者突然消失后，社会以旧文明自动化规则为客观底座，叠加青少年自发自治、学院协调与非人形具身机器人的有限引导。",
      tags: ["旧系统惯性", "非人形机器人", "多元自治"],
      sections: [
        {
          id: "order-forces",
          heading: "五股秩序力量并存（以旧文明规则延续为核心）",
          items: ["<strong>旧文明规则与自动化系统（核心底座）</strong>：终端账户、设施门禁权限、建筑分区、轨交运行与储物库兑换规则仍自动执行，难以修改底层逻辑。", "<strong>青少年自发自治 + 学院区域协调</strong>：依靠日常约定、群体评价、学院维护统筹与纠纷协商运转，不同聚居区秩序差异显著。", "<strong>混乱与缺口并存</strong>：规则断层导致部分区域与边界存在制度模糊与短期混乱。"]
        },
        {
          id: "robots",
          heading: "具身智能机器人的形态与权限边界",
          table: {
            headers: ["维度", "已确认设定"],
            rows: [
              ["外形定位", "外形与运动方式与人类存在明显差异——工业化、非对称、专用设备式结构（机械臂、传感器、屏幕、轨道/专用底盘），而非拟人教师。"],
              ["承担职责", "替代成年人承担部分日常引导与规则约束；在点数体系中负责记录活动与贡献、验证任务完成、发布部分任务。"],
              ["明确边界", "不掌握全部规则制定权，不包办社会秩序，不独自决定所有点数分配；是否具自主意识严格留白。"]
            ]
          }
        }
      ],
      related: ["soc-academy", "soc-economy", "soc-legacy"]
    },
    {
      id: "soc-economy",
      category: "society",
      code: "SOC-04",
      status: "confirmed",
      statusLabel: "已确认 · Q53",
      title: "基粮、劳动与周期清零的积分",
      summary: "初到时有临时配给，此后要在学院或当地登记。积分可以换到所需的东西，但余额会周期性清零。能留得更久的是一件实物、一门手艺，或者肯借你工具的人。",
      tags: ["应急基粮", "积分", "点数", "清零", "旧物循环"],
      sections: [
        {
          id: "food-system",
          heading: "食物来源与微种植",
          items: ["<strong>应急口粮为主</strong>：绝大多数日常口粮来自旧文明留存的标准化储备，保障基本温饱但品种与口感单调。", "<strong>稀缺的新鲜补充</strong>：因适耕土地与作物种子稀缺，仅能依托<strong>旧温室复用</strong>与<strong>巨构阳台既有土层</strong>小规模种植，新鲜蔬果因此带有极高的生活与情感分量。"]
        },
        {
          id: "points",
          heading: "虚拟点数与基础保障机制",
          table: {
            headers: ["机制维度", "已确认规则"],
            rows: [
              ["劳动方式", "「基本公共责任 + 自主选择生产或研究活动」，五种生产供给方式（旧自动化打底、集体分配、个人小团体交换、旧库存回收、跨区协作）并存。"],
              ["最低保障", "初到缓冲期内可领取临时配给，之后须在学院或区域登记。短期没有劳动也有基础生活保障。"],
              ["点数双层属性", "根本用于从旧文明储物库兑换物资；经很小程度异化后，亦在青少年之间用于维修、二手物品、自制品与新鲜蔬果交易。"],
              ["获取渠道（混合核心）", "学院基础参与 + 公共设施维护/种植劳动 + 个人生产维修/研究贡献 + 机器人/旧系统任务委托。"],
              ["积分结算", "余额短周期清零。具体间隔和结算日留待确定。食物、材料、部分通行与跨区交通均可能用到积分。"]
            ]
          }
        }
      ],
      related: ["soc-order", "soc-academy", "tec-terminal", "soc-kitchen", "nar-neighbours"]
    },
    {
      id: "soc-kitchen",
      category: "society",
      code: "SOC-05",
      status: "confirmed",
      statusLabel: "已确认",
      title: "一份基粮怎么变成地方味道",
      summary: "同样一包应急口粮，在不同人的锅里吃起来会很不一样。有些人会记住一碗汤面的味道，后来还想把它做出来。",
      tags: ["配给", "夜摊", "共厨", "汤面", "温室", "积分清零", "修补"],
      mapLink: {
        sheet: "huanqiao",
        pin: "B7",
        label: "看夜间小吃街的位置"
      },
      sections: [
        {
          id: "ration",
          heading: "先解决今天吃什么",
          text: "旧库存承担大部分日常饮食。温室和少量可种植的土层提供补充。森林很广，能用来种作物的土地和种子却难得。"
        },
        {
          id: "counter",
          heading: "长桌、夜摊和一只锅",
          items: ["共享厨房让住户有机会把手里的食材凑到一起。有人忙着赶路，也有人肯多花一点时间做饭。", "环桥的同龄摊主会用储备基粮做热汤面。临近积分清零时，一顿饭能把朋友们聚回来。", "后来两个人会一起找食材，尝试复现女主记得的味道。菜名、配方和共同生活的地点都还空着。"]
        },
        {
          id: "second-use",
          heading: "用旧了以后",
          text: "工业边角料可以焊成训练架，接触不良的旧物可以拿去工坊。会修东西的人和能借到的工具，常常比下一次积分结算更有用。"
        },
        {
          id: "table-views",
          heading: "合住层的共厨",
          shots: ["shared-pot", "shared-table", "welded-frame", "exchange-arcade"]
        }
      ],
      related: ["soc-economy", "nar-neighbours", "nar-open"]
    },
    {
      id: "soc-study",
      category: "society",
      code: "SOC-06",
      status: "confirmed",
      statusLabel: "已确认",
      title: "旧课、借来的桌子和第二遍读数",
      summary: "课可以从一台老设备开始。先把演示看明白，约人借工具，再把没弄准的地方做第二遍。",
      tags: ["通识", "教学机器人", "实作", "工坊", "电子维修", "水文", "任务"],
      mapLink: {
        sheet: "yanlin",
        pin: "G2",
        label: "看坝肩与水样室"
      },
      sections: [
        {
          id: "old-video",
          heading: "屏幕停一下，再看一遍",
          text: "教学机器人和旧时代的演示片承担了不少授课。基础模块有要求，课外可以自己选任务、找人合作或提出小项目。失败以后允许重试，成果和过程记录都算数。"
        },
        {
          id: "fields",
          heading: "两地能练什么",
          table: {
            headers: ["学习方向", "走到哪里", "带回来什么"],
            rows: [
              ["通识", "阅读桌、演示终端", "读懂旧记录的语言和基础知识。"],
              ["电子与设备", "相邻建筑的自习区和工坊", "一些有限的维修经验，知道哪一步还得找人。"],
              ["水文与生态", "坝肩、坝内教学点、库岸工程建筑", "观察记录、图纸和需要再次核对的问题。"]
            ]
          }
        },
        {
          id: "limits",
          heading: "能用到哪一步",
          text: "会操作旧设备、会做简单零件，与独立恢复整条生产链相距很远。高风险工作另有门槛和监督。图中的两组桌子是漫游里的实践样板，学院各处的边界仍有余地。"
        },
        {
          id: "study-views",
          heading: "实景里的两组桌子",
          shots: ["borrowed-screen", "meter-bench", "water-samples", "lakeside-meter"]
        }
      ],
      related: ["soc-academy", "nar-walks", "nar-neighbours"]
    },
    {
      id: "tec-terminal",
      category: "tech",
      code: "TEC-01",
      status: "confirmed",
      statusLabel: "已确认 · 第 06 章",
      title: "个人终端、有限互联与方位导航",
      summary: "参考 2010–2015（iPhone 4 时代）紧凑交互质感与有限互联：导航只给方位角与直线距离，不生成完整路线，迫使角色亲身行走画地图。",
      tags: ["复古终端", "有限互联", "方位导航"],
      mapLink: {
        sheet: "overview",
        pin: "huanqiao",
        label: "前往二维地图体验「方位测距」"
      },
      sections: [
        {
          id: "device-spec",
          heading: "硬件气质与基础功能",
          items: ["<strong>有限互联、线下优先</strong>：保留语音通话、私聊/群聊、相机相册、早期时间线动态、方位导航与点数账户；拒绝算法短视频流与全知型 AI 助手。", "<strong>通信稳定原则</strong>：常规生活区信号稳定，不靠频繁“断网/没信号”强行制造剧情误会，沟通隔阂源自人物心理动机。"]
        },
        {
          id: "bearing-nav",
          heading: "方位导航与「个人认知地图」",
          text: "在多层巨构、连桥与深谷交错的立体空间里，终端只标出目标方位点与直线距离，不自动规划步行与换乘路径。角色必须通过实地问路、试错与记忆逐步拼接自己的地图——这也是「可见不等于可达」的核心体验。"
        }
      ],
      related: ["geo-huanqiao", "nar-duals", "rules"]
    },
    {
      id: "tec-shenbing",
      category: "tech",
      code: "TEC-02",
      status: "confirmed",
      statusLabel: "方向已确认 / 机制候选",
      title: "生体神兵与生物技术",
      summary: "少数青少年拥有的精密有机生体实体——既是黑箱级生物技术，也是情绪、记忆与认知的实体映射，与宏观机械巨构形成冷暖对照。",
      tags: ["生体组织", "适应性进化", "生体侵蚀"],
      sections: [
        {
          id: "sb-core",
          heading: "核心定位与多元形态（不止于武器）",
          items: ["<strong>稀有且不决定地位</strong>：仅少数人持有，持有者仍是普通学院与社交圈一员，不要求全部参与战斗，普通人绝不沦为背景。", "<strong>三类形态并存</strong>：武装型（生体冷兵器及主角关联的<strong>体外生体装甲</strong>，非机械外骨骼）、生活型（特殊生体生活用具）、理论研究/观测型器具。", "<strong>组织自重构</strong>：能力与形态由骨板、肌纤维、可塑性甲壳与生物膜等自身组织演化产生，无游戏化技能树。"]
        },
        {
          id: "sb-mechanisms",
          heading: "已确认机制与候选理论模型",
          table: {
            headers: ["机制", "核心界定"],
            rows: [
              ["适应性进化", "随经历与环境发生连续、渐进的组织适应，需要时间并伴随物质/能量代价。"],
              ["生体侵蚀", "深度共生会模糊神兵与宿主的生理/感知边界；侵蚀未必纯粹有害或怪物化，临界点留白。"],
              ["心理与青春期关联", "与情绪（即时激活）、记忆（长期倾向）、认知（功能组织）深层关联；可作为解释“为何聚集青少年”的潜在线索之一。"],
              ["双人共鸣方向", "保留男女主在独立人格前提下「互为神兵」的探讨方向；共生不自动等于爱情或占有，允许拒绝与误解。"]
            ]
          }
        }
      ],
      related: ["overview", "soc-legacy", "nar-duals"]
    },
    {
      id: "nar-duals",
      category: "narrative",
      code: "NAR-01",
      status: "confirmed",
      statusLabel: "已确认叙事结构",
      title: "双主角视角与生活动线对照",
      summary: "交替第一人称叙事：初来者从陌生与迷路中拼凑世界，先到者在熟悉路径与旧记忆中重新审视生活；前期各具独立生活圈，不强行催促合流。",
      tags: ["双主角", "信息差", "三套地图"],
      sections: [
        {
          id: "dual-compare",
          heading: "双主角初始定位对比",
          table: {
            headers: ["维度", "男主角（初来者）", "女主角（先到者）"],
            rows: [
              ["开篇年龄", "约 14—15 岁，略小，差距不超过一年", "约 14—15 岁，先来约一两年"],
              ["抵达时间【已确认】", "刚刚来到这个世界", "早约 1—2 年来到这里"],
              ["初始生活区【暂定】", "环桥。先认合住层，再找去学院和小站的路。", "堰林·青堰。熟悉坝内横廊与通往库岸的路线。"],
              ["空间与社交状态", "对巨构、终端与路线皆陌生，从零开始记路与建立联系", "熟悉本地路径、熟人圈与停留点，但不必然了解远端陌生区域"],
              ["第一人称重心", "直面巨构尺度困惑、通过问路与试错画地图、误读他人玩笑到逐步独立巡检", "熟悉空间的细微记忆、能发消息却选择沉默、不作“设定导游”也不作陪衬"]
            ]
          }
        },
        {
          id: "dual-shots",
          heading: "双线起点实景对照",
          shots: ["west-door", "lake-door", "bridge-window", "silver-valley"]
        }
      ],
      related: ["geo-huanqiao", "geo-yanlin", "rules", "nar-west", "nar-lake", "nar-growth", "nar-neighbours", "nar-open"]
    },
    {
      id: "nar-west",
      category: "narrative",
      code: "NAR-02",
      status: "confirmed",
      statusLabel: "已确认",
      title: "上铺的人怎么认回家的路",
      summary: "刚来时，他得跟着下铺的舍友走一遍。去哪里吃饭，哪座梯停在自己这层，回程该认哪一头的灯。",
      tags: ["男主", "初分房", "合住", "上下床", "舍友", "龙门架", "26号", "环桥"],
      mapLink: {
        sheet: "huanqiao",
        pin: "B1",
        label: "回到西塔住处"
      },
      sections: [
        {
          id: "two-rooms",
          heading: "先有两间房",
          text: "最初分到的独立房间缺少必要设施，具体少了什么仍未确定。后来，另一名少年邀请他搬进自己的卧室。两个人对彼此有过误会，也慢慢成了死党。"
        },
        {
          id: "one-bedroom",
          heading: "走进同一间卧室",
          text: "左侧上下床，他在上铺，舍友睡下面。右侧的龙门架用工业材料焊出来。透过深窗框，可以看见对楼的人员层和经过的轻轨。吃饭、洗漱和借还东西都要走到门外。"
        },
        {
          id: "west-after",
          heading: "再走一次",
          text: "他偏爱从眼前的问题入手，擅长观察，对电子和信息处理有兴趣。熟悉旧设备和找到正确的入口仍需要时间。后来舍友去别处发展，他留在原来的房间，空出的铺位如何使用尚未确定。"
        },
        {
          id: "west-views",
          heading: "从门口到借还台 · 26 号实景",
          shots: ["west-door", "upper-bunk", "welded-frame", "bridge-window", "probe-tray", "shared-table"]
        }
      ],
      related: ["nar-duals", "nar-neighbours", "nar-walks", "nar-growth"]
    },
    {
      id: "nar-lake",
      category: "narrative",
      code: "NAR-03",
      status: "confirmed",
      statusLabel: "已确认",
      title: "窗前的胶卷与门外的横廊",
      summary: "她熟悉这一层哪儿能坐一会儿，也知道关上门以后，桌上还有一张画等着自己。",
      tags: ["女主", "独卧", "17号", "堰林", "胶卷", "耳机", "MP3", "画板", "旧相机"],
      mapLink: {
        sheet: "yanlin",
        pin: "G1",
        label: "沿横廊看看门外"
      },
      sections: [
        {
          id: "downstream",
          heading: "坐下来，面对下游",
          text: "窗左边是森林，峡谷和邻近坝段的落水在下方，向右远望是环桥方向。画板、书架和旧唱片陪她用过很久。画画时，MP3 的线从发束与衣领间垂下来。"
        },
        {
          id: "given-roll",
          heading: "一卷别人拍的照片",
          text: "窗前有好友拍摄后送给她的胶卷。旧相机另有维修的线索。她会观察也会记录，收到的照片同样可以留在她的生活里。胶卷的内容没有预先指定。"
        },
        {
          id: "shared-corridor",
          heading: "把门打开",
          text: "她独用卧室，与小群住户共用起居。闺蜜住在同一条走廊。熟悉一个地方和喜欢独处可以同时成立，合住人数也不由走廊上有几扇门来推算。"
        },
        {
          id: "lake-views",
          heading: "从桌边到共享起居 · 17 号实景",
          shots: ["lake-door", "wired-player", "film-clips", "charcoal-study", "cutting", "tape-nook"]
        }
      ],
      related: ["nar-duals", "nar-growth", "nar-neighbours", "nar-walks"]
    },
    {
      id: "nar-growth",
      category: "narrative",
      code: "NAR-04",
      status: "confirmed",
      statusLabel: "已确认",
      title: "两人一样高的那一年",
      summary: "开篇两个人都是 165 cm。后来，一个长高了 11 cm，一个长高了 3 cm。第一次见面时，她的头发还在锁骨。",
      tags: ["成长", "初见", "身高", "165", "176", "168", "锁骨发", "短发", "旧外套"],
      sections: [
        {
          id: "height",
          heading: "哪些时点有明确数字",
          table: {
            headers: ["阶段", "男主", "女主", "她的发长"],
            rows: [
              ["开篇", "165 cm", "165 cm", "至锁骨"],
              ["初见", "未单列", "未单列", "仍至锁骨"],
              ["相遇后的身高设定", "176 cm", "168 cm", "相遇后才剪到下巴，具体时点未定"]
            ]
          }
        },
        {
          id: "in-motion",
          heading: "从远处就认得的动作",
          items: ["男主的深炭灰短发有一小束翘起，眼睛偏琥珀色。站着时重心常落在一边，目光却会扫过周围。长高以后肩背更展开，脸颊稍收。", "女主的头发是雾蓝灰色，眼睛偏烟紫。她站得稳，常把目光停在一处。画画时可以扎低马尾，剪短后用素发夹别住侧发。"]
        },
        {
          id: "old-coat",
          heading: "旧衣服留下的刻度",
          text: "袖口与下摆的位置变了，肩带上还留着以前的折痕。两个人都在长大。旧外套归谁、哪里补过、剪发的缘由和成长历时，仍留给故事。"
        }
      ],
      related: ["nar-duals", "nar-west", "nar-lake", "nar-open"]
    },
    {
      id: "nar-neighbours",
      category: "narrative",
      code: "NAR-05",
      status: "confirmed",
      statusLabel: "已确认",
      title: "在同一条走廊反复遇见的人",
      summary: "从借工具、赶车到帮人照看一件旧东西，住在一起的人渐渐知道，遇到什么事可以找谁。",
      tags: ["舍友", "巡检", "旧扳手", "同廊闺蜜", "草莓种子", "夜摊"],
      sections: [
        {
          id: "west-people",
          heading: "西塔和外桁架",
          text: "下铺舍友带他熟悉附近的生活。高处巡检另有带队的学长，还有两名性情不同的同伴。学长失联后，旧扳手和原来的巡检路线留了下来。舍友迁往其他地区是另一件事，两条线没有排定共同日期。"
        },
        {
          id: "lake-people",
          heading: "横廊和温室",
          text: "同廊的闺蜜直爽，曾翻山挖黑土去换草莓种子。两个人会一起走路、拍照，也有需要坐下来慢慢聊的烦恼。熟悉的路往往只延伸到几个常去的地方。"
        },
        {
          id: "shared-people",
          heading: "走回公共生活里",
          text: "会料理的人能把一份基粮做出熟悉的味道，会修东西的人知道哪里还有旧材料。读完一节课，可能只是多认识了一个愿意借桌子的人。"
        },
        {
          id: "people-places",
          heading: "相遇以前就各自熟悉的地方",
          shots: ["probe-tray", "small-street", "tape-nook", "exchange-arcade"]
        }
      ],
      related: ["nar-west", "nar-lake", "soc-kitchen", "nar-open"]
    },
    {
      id: "nar-walks",
      category: "narrative",
      code: "NAR-06",
      status: "tentative",
      statusLabel: "暂定 · 对照样板",
      title: "从两扇门出发，走到工位再回来",
      summary: "两段实景都可以留在本地上课。若想看站台，再从熟悉的升降厅拐出去。下表记录漫游中的可行走法，供对照场景。",
      tags: ["出门以前", "西塔", "26号", "青堰", "17号", "借还台", "校准", "水样室", "观测室"],
      mapLink: {
        sheet: "r2",
        pin: "r2-huanqiao",
        label: "在环线上看两端的站点"
      },
      sections: [
        {
          id: "walk-b",
          heading: "环桥 · 03 西塔的早晨",
          text: "从 26 号床梯旁出门，把表笔放回蓝盘。共厨有电锅和长桌。过西塔接桥，去东塔可经西侧 B 梯升到 +430 m，再沿高空横廊到第七阅览室。实作放在 +340 m 南廊的旧计量间。要去南口小站，改乘 A 梯下到 +290 m。"
        },
        {
          id: "walk-g",
          heading: "堰林 · 青堰的早晨",
          text: "从 17 号走到洗台，接半杯水给共厨窗边的插枝，再把杯子送回去。沿人员廊找 C 梯，去 +425 m 水样室。要复测，转 B 梯到 +455 m 坝顶，沿坡道下到 +421 m 的库岸观测室。去车站则选 +445 m。"
        },
        {
          id: "walk-levels",
          heading: "别把几组数字混在一起",
          table: {
            headers: ["用途", "环桥", "堰林"],
            rows: [
              ["当前实景楼层", "住处 +340 m，车站 +290 m", "住处 +387 m，横廊 +425 m，车站 +445 m"],
              ["早期住宅到站试算", "步行约 330 m，累计升降 50 m", "步行约 280 m，累计升降 20 m"],
              ["本地实作样板", "阅读演示、核对接头和指针", "核对样瓶、带记录到库岸复测"]
            ]
          }
        },
        {
          id: "walk-scope",
          heading: "沿路能看见什么",
          text: "早期试算以另一套住宅标高为起点。实景里的门牌、桌子和停留顺序只展示一种走法。两人何时遇见、在哪里一起生活、每天花多少时间通勤，都没有由此定下。"
        },
        {
          id: "walk-views",
          heading: "两条本地学习线与各自的站台",
          shots: ["borrowed-screen", "meter-bench", "south-platform", "water-samples", "lakeside-meter", "dam-platform"]
        }
      ],
      related: ["geo-scale", "geo-transit", "nar-west", "nar-lake", "soc-study"]
    },
    {
      id: "nar-open",
      category: "narrative",
      code: "NAR-07",
      status: "blank",
      statusLabel: "留白",
      title: "两条生活线之间的留白",
      summary: "有些线索已经出现，前因和时间仍然空着。两张相邻的实景图，也可能隔着很长一段各自的生活。",
      tags: ["留白", "初遇", "时间", "顺序", "地点", "剪发", "胶卷", "食谱"],
      sections: [
        {
          id: "before",
          heading: "初见以前",
          text: "初始身高相同，初见时她仍留着锁骨发。两人的初见日期、地点、经过和当时身高均未另定。"
        },
        {
          id: "traces",
          heading: "从物件看不出的事",
          items: ["窗前那卷胶片的内容、旧外套的归属和修补位置仍未指定。", "巡检学长失联的原因没有揭晓。舍友的迁出不能用来解释失联。", "剪发发生在相遇以后，具体缘由和它与身高变化的先后仍然留白。"]
        },
        {
          id: "later",
          heading: "后来的一顿饭",
          text: "有一起寻找食材、试着做出记忆中味道的线索。具体食谱、第一次同行的车站和此后共同生活的地点都没有锁定。"
        }
      ],
      related: ["rules", "nar-growth", "nar-neighbours", "soc-kitchen"]
    }
  ]
};
