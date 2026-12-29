// 巨构世界（雾过青堰）二维互动地图数据 + 3D 实机影像档案
// 所有节点坐标均直接由官方 V0.1 矢量图集精确提取（与底图 1:1 对齐）。

window.ATLAS_DATA = {
  shots: [
    { id: "dam-cover", file: "media/shots/dam-cover.jpg", title: "青堰水坝 · 晨雾", tag: "晨雾 · 坝区", region: "dam", sheet: "overview", pin: "dam", desc: "青堰巨型水坝与跨河悬索轨桥，07 号塔楼与泄洪槽耸立于晨雾松林之间。", wide: true },
    { id: "coverB", file: "media/shots/coverB.jpg", title: "环桥塔群 · 晚霞", tag: "晚霞 · 环桥", region: "huanqiao", sheet: "huanqiao", pin: "B2", desc: "环桥下游谷地的超高层塔群与高架连桥，01–10 号塔楼立于晚霞之中。", wide: true },
    { id: "dam-night", file: "media/shots/dam-night.jpg", title: "青堰坝区夜景", tag: "夜间 · 坝区", region: "dam", sheet: "overview", pin: "dam", desc: "夜色中的堰林坝体鸟瞰，工业塔楼与泄水口仍亮着零星工灯。", wide: true },
    { id: "startG", file: "media/shots/startG.jpg", title: "堰林 · 窗边的旧相机", tag: "G1 · 堰林", region: "yanlin", sheet: "yanlin", pin: "G1", desc: "女主合住房屋内的窗边书桌与旧胶片相机，窗外即库岸林地与坝体轮廓。" },
    { id: "walkG", file: "media/shots/walkG.jpg", title: "晾衣绳与库面", tag: "G1 · 堰林", region: "yanlin", sheet: "yanlin", pin: "G1", desc: "高地生活层外廊的日常细节，俯瞰上游静水水库。" },
    { id: "gardenG", file: "media/shots/gardenG.jpg", title: "沿木栈道走向风铃", tag: "G5 · 库岸步道", region: "yanlin", sheet: "yanlin", pin: "G5", desc: "邻近上游静水的库岸步道与学院植物角，远方是连绵的天然林山。" },
    { id: "wind", file: "media/shots/wind.jpg", title: "库岸风铃架", tag: "G5 · 库岸步道", region: "yanlin", sheet: "yanlin", pin: "G5", desc: "临水木栈道尽头的风铃架，可感受库面吹来的微风与寂静水声。" },
    { id: "shaftG", file: "media/shots/shaftG.jpg", title: "工业电梯经过机组层", tag: "A · 垂直交通", region: "dam", sheet: "yanlin", pin: "dam-crest", desc: "连接坝体生活层与高程节点的巨型工业竖井电梯。" },
    { id: "photoG", file: "media/shots/photoG.jpg", title: "站台取景 · 泄水口", tag: "G4 / 坝西", region: "dam", sheet: "yanlin", pin: "G6", desc: "从站台回望青堰水坝泄水口与大跨度桥梁结构。" },
    { id: "rideG", file: "media/shots/rideG.jpg", title: "R2 环线窗景", tag: "01 · 跨区轨交", region: "transit", sheet: "overview", pin: "zhongxia", desc: "乘坐跨区轨道穿行于峡谷与河谷巨构之间的车窗视野。" },
    { id: "arriveG", file: "media/shots/arriveG.jpg", title: "换乘庭的小街", tag: "B4 · 换乘站", region: "huanqiao", sheet: "huanqiao", pin: "B4", desc: "环桥换乘节点周边的生活小街，连接跨区轨交与本地社区。" },
    { id: "startB", file: "media/shots/startB.jpg", title: "环桥 · 初来者的房间", tag: "B1 · 住处", region: "huanqiao", sheet: "huanqiao", pin: "B1", desc: "男主在环桥的初始居住空间，普通人体尺度与窗外庞大巨构形成强烈反差。" },
    { id: "gardenB", file: "media/shots/gardenB.jpg", title: "空中草坪与植物角", tag: "B5 · 高空草坪", region: "huanqiao", sheet: "huanqiao", pin: "B5", desc: "高出周边约 90 米的建筑支承架空绿地平台（300×200 m 级），须经垂直交通与连桥抵达。" },
    { id: "basket", file: "media/shots/basket.jpg", title: "高空旧球场", tag: "B5 · 高空草坪", region: "huanqiao", sheet: "huanqiao", pin: "B5", desc: "位于环桥高空平台西端的露天旧球场，四周矗立着数百米高的巨构塔壁。" },
    { id: "photoB", file: "media/shots/photoB.jpg", title: "站台取景 · 环桥主塔", tag: "B4 · 换乘站", region: "huanqiao", sheet: "huanqiao", pin: "B4", desc: "从环桥交通层仰望 650 米级核心主塔与交错连桥。" },
    { id: "dropB", file: "media/shots/dropB.jpg", title: "共用厨房", tag: "G1 / 公共生活层", region: "transit", sheet: "yanlin", pin: "G1", desc: "旧时代基粮储备与少量温室食材共同流转的日常共享厨房。" },
    { id: "huanqiao-wide", file: "media/shots/huanqiao-wide.jpg", title: "环桥全景鸟瞰", tag: "环桥 · 全景", region: "huanqiao", sheet: "huanqiao", pin: "B2", desc: "俯瞰环桥垂直层城、地面绿地与高架连桥网络。" },
    { id: "duty-room", file: "media/shots/duty-room.jpg", title: "工程值班室", tag: "设备层 · 巡检", region: "dam", sheet: "huanqiao", pin: "B3", desc: "旧文明遗留的工程监控与值班空间，带有年代感的仪器与指示灯。" },
    { id: "album", file: "media/shots/album.jpg", title: "随身相册", tag: "P · 终端记录", region: "transit", sheet: "overview", pin: "yanlin", desc: "记录沿线风物、旧物与日常记忆的随身影像册。" }
  ],

  sheets: [
    {
      id: "overview",
      short: "01 整体平面",
      title: "01｜整体区域平面图（25–30 km 勘景窗口）",
      image: "media/maps/map-01-overview.png",
      width: 1180,
      height: 796,
      measurable: true,
      note: "青堰水坝为坐标原点 (0, 0) km；图幅仅作勘景窗口，绝非世界边界。开启「方位测距」后可任选两点测算直线距离与方位角。",
      pins: [
        {
          id: "reservoir", code: "RES-W", name: "上库水域", tone: "core", x: 16.5, y: 49.0,
          km: [-5.5, 0.5], elev: "+420 m（水面）", status: "暂定",
          summary: "青堰水坝以西的广阔上游静水水库，分布有库岸半岛、连续林地与少量临水设施。",
          wiki: "geo-macro", shots: ["gardenG", "wind", "walkG"]
        },
        {
          id: "yanlin", code: "YL", name: "堰林生活中心（女主初始区）", tone: "yanlin", x: 24.99, y: 60.67,
          km: [-2.8, -1.4], elev: "+445 m（地面）/ 巨构 430 m", status: "暂定",
          summary: "位于库岸高地，由自然森林、连续草坡、常规尺度住宅与分散巨构交织而成；女主已在此生活 1—2 年。",
          wiki: "geo-yanlin", jumpSheet: "yanlin", shots: ["startG", "walkG", "gardenG"]
        },
        {
          id: "dam", code: "DAM-00", name: "青堰水坝", tone: "core", x: 34.70, y: 53.47,
          km: [0.0, 0.0], elev: "坝顶 +455 m / 坝脚 +175 m", status: "已确认原型",
          summary: "世界标志性巨型工程地标，高差约 280 m；既是上游静水与下游峡谷的物理分界，也是「约束与释放」的空间原型。",
          wiki: "geo-dam", jumpSheet: "profile", shots: ["dam-cover", "dam-night", "photoG"]
        },
        {
          id: "zhongxia", code: "ZX", name: "中峡节点", tone: "core", x: 48.57, y: 50.90,
          km: [4.0, 0.5], elev: "河谷 +165 m / 楼体 350–500 m", status: "暂定",
          summary: "深谷、临崖建筑与跨谷桥梁集中的过渡带，拥有强烈高差垂直交通，也是 R2 跨区环线经停节点。",
          wiki: "geo-transit", shots: ["rideG", "shaftG"]
        },
        {
          id: "huigu", code: "HG", name: "汇谷节点", tone: "core", x: 62.45, y: 48.33,
          km: [8.0, 1.0], elev: "谷地 +155 m / 楼体 350–500 m", status: "暂定",
          summary: "下游河谷转向开阔的交通交汇处，南接南原支线、东接环桥，是两地跨区往来与相遇的重要过渡节点。",
          wiki: "geo-transit", shots: ["rideG"]
        },
        {
          id: "huanqiao", code: "HQ", name: "环桥生活中心（男主初始区）", tone: "huanqiao", x: 80.48, y: 40.62,
          km: [13.2, 2.5], elev: "+145 m（地面）/ 主塔 650 m", status: "暂定",
          summary: "下游谷地垂直层城聚居区，多座超高层主塔由高架连桥、架空平台与地面街道串联；男主初抵此地展开探索。",
          wiki: "geo-huanqiao", jumpSheet: "huanqiao", shots: ["coverB", "startB", "gardenB", "huanqiao-wide"]
        },
        {
          id: "nanyuan", code: "NY", name: "南原", tone: "core", x: 72.85, y: 71.46,
          km: [11.0, -3.5], elev: "缓坡草原", status: "暂定",
          summary: "大片开阔草地、缓坡、树林与分散聚落构成的开放自然活动带，体现「自然母体不被人工城市吞没」的核心原则。",
          wiki: "geo-macro", shots: ["album"]
        },
        {
          id: "beiji", code: "BJ", name: "北脊", tone: "core", x: 89.15, y: 37.02,
          km: [15.7, 3.2], elev: "东北山地高处", status: "暂定",
          summary: "环桥东北方向山地高处的相对独立建筑群，位于 R2 宏观大环线北段，作为后续地图拓展区域预留。",
          wiki: "geo-transit", shots: ["huanqiao-wide"]
        }
      ]
    },
    {
      id: "huanqiao",
      short: "04 环桥局部",
      title: "04｜环桥局部地图（男主初始区 · 3.6 × 3.1 km）",
      image: "media/maps/map-04-huanqiao.png",
      width: 944,
      height: 841,
      measurable: false,
      note: "橙色线为示范探索路径，褐色虚线为高架连桥，深色实线为区域轨道。点击 B1–B7 节点查看空间功能与对应 3D 实机图。",
      pins: [
        {
          id: "B1", code: "B1", name: "B1 住处", tone: "huanqiao", x: 36.30, y: 59.52,
          elev: "接近地面 / 住宅层 +340 m 样板", status: "暂定",
          summary: "男主初始生活起点（初分房 → 受邀搬入合住房 → 后期独居），连接公共生活层、共用厨房与外廊电梯核心。",
          wiki: "geo-huanqiao", shots: ["startB", "dropB"]
        },
        {
          id: "B2", code: "B2", name: "B2 学院聚集区", tone: "huanqiao", x: 51.08, y: 48.04,
          elev: "地面入口 + 多层活动平台", status: "暂定",
          summary: "分散在相邻塔楼节点的开放式学院网络，含通识授课区、电子工坊与自习区；从 B1 步行约 0.8 km（12–18 分钟）。",
          wiki: "soc-academy", shots: ["coverB", "huanqiao-wide"]
        },
        {
          id: "B3", code: "B3", name: "B3 商业中庭", tone: "core", x: 62.46, y: 58.25,
          elev: "立体建筑内部中庭", status: "暂定",
          summary: "复杂立体巨构裙房与连廊间的常用公共生活空间，兼具物资领取、小摊与同龄人社交功能。",
          wiki: "geo-huanqiao", shots: ["duty-room"]
        },
        {
          id: "B4", code: "B4", name: "B4 跨区换乘站", tone: "core", x: 80.65, y: 45.49,
          elev: "交通层（参考 +290 m）", status: "暂定",
          summary: "接入 R2 区域轨道交通的关键站台，连接汇谷、中峡、青堰水坝与堰林方向；站外连接换乘庭小街。",
          wiki: "geo-transit", shots: ["arriveG", "photoB", "rideG"]
        },
        {
          id: "B5", code: "B5", name: "B5 高空草坪", tone: "yanlin", x: 69.28, y: 30.18,
          elev: "高出周边约 90 m（建筑支承平台）", status: "暂定",
          summary: "约 300 × 200 米级的架空草坪平台，含学院植物角与西端旧球场；必须经升降设施与连桥抵达，直观呈现「可见不等于可达」。",
          wiki: "geo-huanqiao", shots: ["gardenB", "basket"]
        },
        {
          id: "B6", code: "B6", name: "B6 林间步道", tone: "yanlin", x: 35.16, y: 31.46,
          elev: "天然地表林地", status: "暂定",
          summary: "位于环桥西北侧天然地面上的真实森林与步道，让居民随时可以从厚重工程巨构步入自然环境。",
          wiki: "geo-huanqiao", shots: ["huanqiao-wide"]
        },
        {
          id: "B7", code: "B7", name: "B7 夜间小吃街", tone: "huanqiao", x: 57.91, y: 74.83,
          elev: "地面生活节点", status: "暂定",
          summary: "普通人体尺度的地面日常聚餐与夜摊街区，是青少年下课与结束巡检后的常见落脚点。",
          wiki: "geo-huanqiao", shots: ["arriveG"]
        }
      ]
    },
    {
      id: "yanlin",
      short: "05 堰林局部",
      title: "05｜堰林局部地图（女主初始区 · 6.4 × 5.2 km）",
      image: "media/maps/map-05-yanlin.png",
      width: 988,
      height: 901,
      measurable: false,
      note: "绿色线为女主熟悉的日常路径；水库水面 (+420 m) 与坝顶 (+455 m)、坝脚 (+175 m) 存在巨大高差。点击 G1–G7 与坝顶查看详情。",
      pins: [
        {
          id: "G1", code: "G1", name: "G1 合住房屋", tone: "yanlin", x: 44.72, y: 63.61,
          elev: "库岸高地（住宅参考 +425 m）", status: "暂定",
          summary: "女主与同龄人合住的独立卧室与共享起居空间，顺坝内横廊可达闺蜜处、小街与坝体车站。",
          wiki: "geo-yanlin", shots: ["startG", "walkG", "dropB"]
        },
        {
          id: "G2", code: "G2", name: "G2 学院聚集区", tone: "yanlin", x: 54.37, y: 51.51,
          elev: "库岸高地（+445 m）", status: "暂定",
          summary: "地面建筑与大型坝肩科研/教学建筑混合构成的学院网络，含水文工坊、温室与种源培育点；距 G1 步行约 15–25 分钟。",
          wiki: "soc-academy", shots: ["gardenG"]
        },
        {
          id: "G3", code: "G3", name: "G3 草坡", tone: "yanlin", x: 65.41, y: 65.12,
          elev: "天然连续坡地", status: "暂定",
          summary: "大面积天然草坡，距 G1 步行约 25–35 分钟，承载聚会、独处、摄影与往事记忆。",
          wiki: "geo-yanlin", shots: ["album"]
        },
        {
          id: "G4", code: "G4", name: "G4 自然林地", tone: "yanlin", x: 30.93, y: 72.68,
          elev: "库岸南侧天然森林", status: "暂定",
          summary: "绵延的自然森林区域，提供私密同行或独处空间；植被亦沿边界自然回侵停用的旧设施。",
          wiki: "geo-yanlin", shots: ["photoG"]
        },
        {
          id: "G5", code: "G5", name: "G5 库岸步道", tone: "core", x: 51.61, y: 40.93,
          elev: "邻近上游静水 (+420 m 岸线)", status: "暂定",
          summary: "沿上游水库岸线铺设的木栈道与植物角，尽头设有风铃架，是摄影与散步的常去路线。",
          wiki: "geo-yanlin", shots: ["gardenG", "wind"]
        },
        {
          id: "G6", code: "G6", name: "G6 坝西观景点", tone: "core", x: 75.06, y: 53.02,
          elev: "通往坝顶公共路线附近", status: "暂定",
          summary: "俯瞰上游水库、坝体立面与下游深谷的标志性观景点，也是通往坝肩换乘与坝脚阀室的过渡处。",
          wiki: "geo-dam", shots: ["photoG", "dam-cover"]
        },
        {
          id: "dam-crest", code: "DAM", name: "青堰坝顶与坝体大站", tone: "core", x: 84.16, y: 36.39,
          elev: "坝顶 +455 m / 车站 +445 m", status: "已确认原型",
          summary: "横跨峡谷的巨型坝顶交通廊道与现役大站，内部竖井工业电梯向下连通机组层与坝脚；距 G1 步行约 45–60 分钟。",
          wiki: "geo-dam", shots: ["dam-cover", "dam-night", "shaftG"]
        },
        {
          id: "G7", code: "G7", name: "G7 生活小街", tone: "yanlin", x: 37.82, y: 54.54,
          elev: "库岸社区地面", status: "暂定",
          summary: "日常生活商业节点与医务角所在处，连接居住区与熟人社交网络。",
          wiki: "geo-yanlin", shots: ["walkG"]
        }
      ]
    },
    {
      id: "profile",
      short: "02 地形纵剖",
      title: "02｜主河谷地形纵剖与巨构高度（统一基准高程）",
      image: "media/maps/map-02-profile.png",
      width: 1180,
      height: 597,
      measurable: false,
      note: "沿主河谷东西向投影；堰林楼高 430 m 但地面高 (+445 m)，屋顶高程 (+875 m) 反高于谷地 650 m 高的环桥主塔 (+795 m)。",
      pins: [
        {
          id: "p-water", code: "+420m", name: "上游水库水面", tone: "core", x: 17.5, y: 53.0,
          elev: "+420 m 统一基准", status: "暂定",
          summary: "被青堰水坝拦截形成的广阔静水水库，水面高出下游河谷约 245 米。",
          wiki: "geo-dam", shots: ["gardenG", "wind"]
        },
        {
          id: "p-yanlin", code: "+875m", name: "堰林示例巨构", tone: "yanlin", x: 25.0, y: 38.5,
          elev: "地面 +445 m / 楼高 430 m", status: "暂定",
          summary: "建筑自身高度 430 m，但因建在库岸高地，屋顶绝对高程达 +875 m。",
          wiki: "geo-yanlin", shots: ["dam-cover", "dam-night"]
        },
        {
          id: "p-dam", code: "+455m", name: "青堰水坝剖面", tone: "core", x: 34.9, y: 55.0,
          elev: "坝顶 +455 m / 坝脚 +175 m", status: "暂定",
          summary: "高达约 280 m 的巨型重力/混凝土坝体，承担蓄水、高程落差过渡与跨谷交通功能。",
          wiki: "geo-dam", shots: ["dam-cover", "shaftG"]
        },
        {
          id: "p-zhongxia", code: "x=4km", name: "中峡大型楼体", tone: "core", x: 49.0, y: 54.0,
          elev: "楼高约 350–500 m", status: "暂定",
          summary: "中峡深谷两侧的临崖大型楼体，展示巨构群岛沿河谷分段分布的格局。",
          wiki: "geo-transit", shots: ["rideG"]
        },
        {
          id: "p-huigu", code: "x=8km", name: "汇谷大型楼体", tone: "core", x: 63.1, y: 52.0,
          elev: "楼高约 350–500 m", status: "暂定",
          summary: "汇谷交通交汇处的标志性建筑群。",
          wiki: "geo-transit", shots: ["rideG"]
        },
        {
          id: "p-huanqiao", code: "+795m", name: "环桥主塔", tone: "huanqiao", x: 81.4, y: 46.5,
          elev: "地面 +145 m / 楼高 650 m", status: "暂定",
          summary: "位于下游开阔谷地的 650 m 级主塔，屋顶统一高程 +795 m；再次印证「高度不映射社会阶级」。",
          wiki: "geo-huanqiao", shots: ["coverB", "photoB"]
        }
      ]
    },
    {
      id: "heights",
      short: "03 建筑比例",
      title: "03｜建筑高度比例对照（按各自当地地面起算）",
      image: "media/maps/map-03-heights.png",
      width: 1180,
      height: 659,
      measurable: false,
      note: "主导原则：少量极高塔楼 + 大量正常尺度建筑 + 自然开放空间。巨构是普通超高层的夸张放大，而非人工大陆。",
      pins: [
        {
          id: "h-dam", code: "280m", name: "青堰水坝（坝高）", tone: "core", x: 56.5, y: 65.0,
          elev: "相对坝脚 280 m", status: "暂定",
          summary: "横亘河谷的巨型水利工程结构体。",
          wiki: "geo-dam", shots: ["dam-cover"]
        },
        {
          id: "h-yanlin", code: "430m", name: "堰林示例巨构", tone: "yanlin", x: 70.0, y: 58.0,
          elev: "相对当地地面 430 m", status: "暂定",
          summary: "堰林片区代表性高标准旧工业/科研改造塔楼。",
          wiki: "geo-yanlin", shots: ["dam-night"]
        },
        {
          id: "h-huanqiao", code: "650m", name: "环桥主塔", tone: "huanqiao", x: 84.0, y: 49.0,
          elev: "相对当地地面 650 m", status: "暂定",
          summary: "环桥谷地标志性超高层塔楼，平面典型宽约 100–200 m，内部宿舍与商铺仍维持普通人体尺度。",
          wiki: "geo-huanqiao", shots: ["coverB", "photoB"]
        },
        {
          id: "h-landmark", code: "820m", name: "罕见地标塔", tone: "core", x: 94.5, y: 42.0,
          elev: "罕见极值 ~820 m", status: "暂定",
          summary: "世界范围内极少数达到 800 米级的地标巨构，具体区位暂不预设。",
          wiki: "soc-legacy", shots: ["huanqiao-wide"]
        }
      ]
    }
  ]
};
