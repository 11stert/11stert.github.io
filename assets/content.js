// 巨构世界观导航 Wiki 数据框架（公开层）
// 只需在此文件中增删或修改词条，即可直接更新整个站点内容。

window.WIKI_DATA = {
  categories: [
    { id: "guide", code: "00", title: "导览总纲" },
    { id: "structure", code: "01", title: "巨构空间层级" },
    { id: "factions", code: "02", title: "势力与机构" },
    { id: "chronicle", code: "03", title: "纪年与编年史" },
    { id: "tech", code: "04", title: "科技与造物" },
    { id: "entities", code: "05", title: "人物与档案" },
    { id: "glossary", code: "06", title: "术语词典" }
  ],
  entries: [
    {
      id: "overview",
      category: "guide",
      code: "ARC-00",
      title: "世界观导航总览",
      summary: "巨构世界小说世界观的公开设定索引框架，用于按空间层级、势力、纪年与词条快速检索。",
      tags: ["框架", "导览", "索引"],
      callout: "当前为纯静态 Wiki 导航骨架（无个人信息）。后续编写具体设定时，只需编辑 <code>assets/content.js</code> 或接入 Markdown 构建流程即可扩充全部词条。",
      sections: [
        {
          id: "quick-jump",
          heading: "核心模块导览",
          text: "世界观条目按照以下六大主维度组织，点击任意卡片即可进入对应框架页：",
          cards: [
            { target: "layers", code: "SEC-01", title: "巨构空间层级", desc: "上层、中层、深层结构与跨层交通节点的空间拓扑框架。" },
            { target: "factions", code: "FAC-01", title: "势力与机构", desc: "维护体系、治理组织、科研部门与边缘聚落的阵营架构。" },
            { target: "timeline", code: "CHR-01", title: "纪年与编年史", desc: "巨构建造、运行、异变与当前故事时间线的编年坐标。" },
            { target: "tech", code: "TEC-01", title: "科技与造物", desc: "能源循环、结构材料、信息网络与日常/异常装置设定。" },
            { target: "characters", code: "ENT-01", title: "人物与档案", desc: "主要角色、观测者与关键历史人物的档案卡片模板。" },
            { target: "glossary", code: "GLO-01", title: "术语词典", desc: "专有名词、层级代号、计量单位与缩略语速查表。" }
          ]
        },
        {
          id: "domain-split",
          heading: "公开层与私密层分工",
          text: "本域名按子域名实现“对外公开世界观”与“对内私人登录服务”的完全隔离：",
          table: {
            headers: ["区域", "域名规划", "访问策略", "用途"],
            rows: [
              ["公开层", "11stert.cv", "公开可读", "巨构世界观导航 Wiki 主站"],
              ["公开扩展", "map / docs 子域名（可选）", "公开可读", "交互式层级地图或独立阅读器"],
              ["私密层", "独立自定义子域名", "登录门禁拦截", "私人导航、草稿后台、个人自托管入口"]
            ]
          }
        }
      ],
      related: ["layers", "factions", "timeline", "glossary"]
    },
    {
      id: "conventions",
      category: "guide",
      code: "ARC-01",
      title: "编号与编写规范",
      summary: "用于统一小说世界观词条的编号规则、剧透分级与交叉引用格式。",
      tags: ["规范", "编号体系"],
      sections: [
        {
          id: "code-system",
          heading: "建议档案编号体系",
          text: "统一前缀有助于在全局检索（Ctrl + K）中按编号秒速定位条目：",
          table: {
            headers: ["前缀", "对应维度", "示例"],
            rows: [
              ["ARC-", "导览与元规则", "ARC-00 世界观导航总览"],
              ["SEC-", "空间层级 / 区块 / 通道", "SEC-01 空间层级总图"],
              ["FAC-", "势力 / 机构 / 聚落", "FAC-01 势力结构框架"],
              ["CHR-", "纪年 / 历史事件", "CHR-01 纪年编年史"],
              ["TEC-", "科技 / 能源 / 造物", "TEC-01 技术与能源体系"],
              ["ENT-", "人物 / 实体档案", "ENT-01 人物档案索引"],
              ["GLO-", "专有名词与词典", "GLO-01 术语词典"]
            ]
          }
        }
      ],
      related: ["overview", "glossary"]
    },
    {
      id: "layers",
      category: "structure",
      code: "SEC-01",
      title: "巨构空间层级总图",
      summary: "自上而下（或自内而外）划分巨构主体的空间层级、尺度与连通结构。",
      tags: ["空间", "层级", "拓扑"],
      sections: [
        {
          id: "layer-matrix",
          heading: "层级占位框架",
          text: "以下为可替换的空间层级表，待填入具体高度、环境参数与生态特征：",
          table: {
            headers: ["层级代号", "名称（待定）", "空间特征", "典型设施 / 备注"],
            rows: [
              ["L-00", "表层 / 外壳区", "待填写：边界环境、辐射/大气条件", "观测口、接驳港"],
              ["L-01", "上层居住与中枢区", "待填写：重力/光照调节、主要人口带", "核心枢纽、行政节点"],
              ["L-02", "中层工业与循环区", "待填写：管网、生态舱、物流干道", "主干电梯、能量导管"],
              ["L-03", "深层基座与遗留区", "待填写：早期构筑、低维护区域、未知空腔", "封存扇区、旧世代遗迹"]
            ]
          }
        },
        {
          id: "transit",
          heading: "跨层通道与节点",
          items: [
            "<strong>主干竖井 / 轨道体系</strong>：待补充跨层通行方式、通行权限与时间尺度。",
            "<strong>封锁与隔离带</strong>：待补充物理隔断、压力闸门或异常禁区设定。"
          ]
        }
      ],
      related: ["overview", "tech", "factions"]
    },
    {
      id: "factions",
      category: "factions",
      code: "FAC-01",
      title: "势力与机构总览",
      summary: "记录巨构内部各派系、运维机构、学术团体与自治聚落的立场与关系。",
      tags: ["势力", "组织", "阵营"],
      sections: [
        {
          id: "faction-slots",
          heading: "阵营槽位模板",
          items: [
            "<strong>[势力 A · 维护/治理体系]</strong>：控制范围、核心目标、资源来源（待补充）。",
            "<strong>[势力 B · 技术/研究组织]</strong>：研究方向、对外态度、代表人物（待补充）。",
            "<strong>[势力 C · 边缘聚落 / 民间网络]</strong>：分布层级、生存逻辑、冲突焦点（待补充）。"
          ]
        }
      ],
      related: ["layers", "timeline", "characters"]
    },
    {
      id: "timeline",
      category: "chronicle",
      code: "CHR-01",
      title: "纪年与编年史",
      summary: "按时代划分记录巨构起源、关键转折点与小说正篇所处的历史节点。",
      tags: ["时间线", "历史", "编年"],
      sections: [
        {
          id: "eras",
          heading: "纪元框架",
          table: {
            headers: ["纪元", "时间跨度", "核心事件（占位）"],
            rows: [
              ["第一纪元", "待定", "巨构奠基与早期扩张"],
              ["第二纪元", "待定", "稳态运行与内部社会成型"],
              ["第三纪元", "待定", "重大变故 / 结构异变 / 断层期"],
              ["当前纪元", "正篇起点", "小说主线展开时间坐标"]
            ]
          }
        }
      ],
      related: ["overview", "factions", "characters"]
    },
    {
      id: "tech",
      category: "tech",
      code: "TEC-01",
      title: "科技与造物体系",
      summary: "梳理支撑巨构运转的底层物理法则、能源循环、材料工程与信息媒介。",
      tags: ["科技", "能源", "造物"],
      sections: [
        {
          id: "tech-pillars",
          heading: "技术维度占位",
          items: [
            "<strong>能源与热排放</strong>：巨构的能量来源、输配方式与废热处理机制（待补充）。",
            "<strong>结构材料与自维护</strong>：承重体系、维护机械或自修复规则（待补充）。",
            "<strong>计算与信息网络</strong>：跨层通信延迟、档案存储介质与权限系统（待补充）。"
          ]
        }
      ],
      related: ["layers", "glossary"]
    },
    {
      id: "characters",
      category: "entities",
      code: "ENT-01",
      title: "人物档案索引",
      summary: "主要角色与关键历史人物的档案目录，可按所属层级或势力分类检索。",
      tags: ["人物", "角色", "档案"],
      sections: [
        {
          id: "character-template",
          heading: "单人档案字段模板",
          table: {
            headers: ["字段", "说明"],
            rows: [
              ["代号 / 姓名", "角色称呼与别称"],
              ["所属层级 / 阵营", "关联 SEC- / FAC- 编号便于跳转"],
              ["初次登场", "对应卷目或章节"],
              ["核心动机", "无剧透版简介与折叠剧透区"]
            ]
          }
        }
      ],
      related: ["factions", "timeline"]
    },
    {
      id: "glossary",
      category: "glossary",
      code: "GLO-01",
      title: "术语与专有名词词典",
      summary: "按字母或编号汇总世界观内的高频专有名词、度量衡与行业黑话。",
      tags: ["术语", "名词", "速查"],
      sections: [
        {
          id: "terms",
          heading: "词条占位表",
          table: {
            headers: ["术语", "类别", "简要释义（占位）"],
            rows: [
              ["[术语示例 01]", "空间", "待填入巨构空间或方位专有称谓"],
              ["[术语示例 02]", "计量", "待填入时间、长度或能量单位"],
              ["[术语示例 03]", "社会", "待填入身份等级、通行证或通用黑话"]
            ]
          }
        }
      ],
      related: ["overview", "conventions", "tech"]
    }
  ]
};
