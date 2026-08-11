// MBTI 测试题库数据（每维度12题，共48题）
const questionBank = [
    // E/I 维度 (12题)
    {
        id: 1,
        text: "在聚会中，你通常会：",
        optionA: "和很多人交谈，包括陌生人",
        optionB: "只和少数认识的人深入交流",
        dimension: "EI"
    },
    {
        id: 5,
        text: "当你需要充电时，你会选择：",
        optionA: "参加社交活动",
        optionB: "独处或与少数好友相处",
        dimension: "EI"
    },
    {
        id: 9,
        text: "你更容易被以下哪种活动吸引：",
        optionA: "热闹的户外活动",
        optionB: "安静的室内活动",
        dimension: "EI"
    },
    {
        id: 13,
        text: "周末你更喜欢：",
        optionA: "和朋友一起出去玩",
        optionB: "在家看书或看电影",
        dimension: "EI"
    },
    {
        id: 17,
        text: "在新环境中：",
        optionA: "很快和大家打成一片",
        optionB: "需要时间观察和适应",
        dimension: "EI"
    },
    {
        id: 21,
        text: "参加派对时你通常：",
        optionA: "主动认识新朋友",
        optionB: "找熟悉的人聊天",
        dimension: "EI"
    },
    {
        id: 22,
        text: "你更喜欢的工作方式：",
        optionA: "团队协作",
        optionB: "独立完成",
        dimension: "EI"
    },
    {
        id: 23,
        text: "电话响了你会：",
        optionA: "立刻接听",
        optionB: "看看是谁再决定",
        dimension: "EI"
    },
    {
        id: 24,
        text: "你更享受：",
        optionA: "大型聚会",
        optionB: "小型聚餐",
        dimension: "EI"
    },
    {
        id: 25,
        text: "无聊时你倾向于：",
        optionA: "找人聊天",
        optionB: "自己待着",
        dimension: "EI"
    },
    {
        id: 26,
        text: "你更容易记住：",
        optionA: "见过的人",
        optionB: "看过的书",
        dimension: "EI"
    },
    {
        id: 27,
        text: "你更喜欢的社交方式：",
        optionA: "线下见面",
        optionB: "线上聊天",
        dimension: "EI"
    },

    // S/N 维度 (12题)
    {
        id: 2,
        text: "你更倾向于关注：",
        optionA: "具体的事实和细节",
        optionB: "整体的概念和可能性",
        dimension: "SN"
    },
    {
        id: 6,
        text: "你更喜欢描述事物的方式是：",
        optionA: "具体、详细地描述",
        optionB: "用比喻和联想来表达",
        dimension: "SN"
    },
    {
        id: 10,
        text: "你更信任：",
        optionA: "亲身经历和实际验证",
        optionB: "直觉和第六感",
        dimension: "SN"
    },
    {
        id: 14,
        text: "你更擅长：",
        optionA: "关注眼前的实际问题",
        optionB: "想象未来的可能性",
        dimension: "SN"
    },
    {
        id: 18,
        text: "你更喜欢的老师风格是：",
        optionA: "讲解具体案例和步骤",
        optionB: "启发思考和讨论",
        dimension: "SN"
    },
    {
        id: 28,
        text: "你更关注：",
        optionA: "当下的现实",
        optionB: "未来的可能",
        dimension: "SN"
    },
    {
        id: 29,
        text: "学习新东西时你更喜欢：",
        optionA: "按步骤学习",
        optionB: "先了解整体框架",
        dimension: "SN"
    },
    {
        id: 30,
        text: "你更相信：",
        optionA: "实际经验",
        optionB: "理论推导",
        dimension: "SN"
    },
    {
        id: 31,
        text: "描述一件事时你更倾向于：",
        optionA: "按时间顺序讲",
        optionB: "讲重点和结论",
        dimension: "SN"
    },
    {
        id: 32,
        text: "你更喜欢的电影类型：",
        optionA: "现实题材",
        optionB: "科幻奇幻",
        dimension: "SN"
    },
    {
        id: 33,
        text: "解决问题时你更依赖：",
        optionA: "已有方法",
        optionB: "创新思路",
        dimension: "SN"
    },
    {
        id: 34,
        text: "你更喜欢的阅读内容：",
        optionA: "新闻事实",
        optionB: "观点评论",
        dimension: "SN"
    },

    // T/F 维度 (12题)
    {
        id: 3,
        text: "做决定时，你更看重：",
        optionA: "逻辑分析和客观标准",
        optionB: "个人价值观和他人感受",
        dimension: "TF"
    },
    {
        id: 7,
        text: "在团队中，你更倾向于：",
        optionA: "提出客观的批评和建议",
        optionB: "关注团队成员的感受和和谐",
        dimension: "TF"
    },
    {
        id: 11,
        text: "当朋友遇到困难时，你更倾向于：",
        optionA: "帮助分析问题，提供解决方案",
        optionB: "给予情感支持和安慰",
        dimension: "TF"
    },
    {
        id: 15,
        text: "评价他人时，你看重：",
        optionA: "能力和成就",
        optionB: "善良和真诚",
        dimension: "TF"
    },
    {
        id: 19,
        text: "做重要决定时：",
        optionA: "列出利弊清单",
        optionB: "听从内心感觉",
        dimension: "TF"
    },
    {
        id: 35,
        text: "争论中你更看重：",
        optionA: "谁对谁错",
        optionB: "大家的感受",
        dimension: "TF"
    },
    {
        id: 36,
        text: "你更难接受：",
        optionA: "不公平",
        optionB: "伤害他人",
        dimension: "TF"
    },
    {
        id: 37,
        text: "给建议时你更倾向于：",
        optionA: "分析利弊",
        optionB: "表达支持",
        dimension: "TF"
    },
    {
        id: 38,
        text: "你更欣赏的人：",
        optionA: "聪明理性",
        optionB: "善良温暖",
        dimension: "TF"
    },
    {
        id: 39,
        text: "看电影时你更关注：",
        optionA: "剧情逻辑",
        optionB: "情感表达",
        dimension: "TF"
    },
    {
        id: 40,
        text: "你更愿意被形容为：",
        optionA: "公正客观",
        optionB: "善解人意",
        dimension: "TF"
    },
    {
        id: 41,
        text: "做选择时你更依赖：",
        optionA: "数据分析",
        optionB: "直觉感受",
        dimension: "TF"
    },

    // J/P 维度 (12题)
    {
        id: 4,
        text: "你更喜欢的生活方式是：",
        optionA: "有计划、有条理地安排事情",
        optionB: "灵活应变，随机应变",
        dimension: "JP"
    },
    {
        id: 8,
        text: "对于截止日期，你通常会：",
        optionA: "提前完成任务",
        optionB: "临近截止日期才完成",
        dimension: "JP"
    },
    {
        id: 12,
        text: "你的工作空间通常是：",
        optionA: "整洁有序，物品摆放整齐",
        optionB: "有些杂乱，但你知道东西在哪",
        dimension: "JP"
    },
    {
        id: 16,
        text: "旅行时你更喜欢：",
        optionA: "提前规划好行程",
        optionB: "随性探索",
        dimension: "JP"
    },
    {
        id: 20,
        text: "你的桌面通常是：",
        optionA: "整洁有序",
        optionB: "有创意的混乱",
        dimension: "JP"
    },
    {
        id: 42,
        text: "你更喜欢：",
        optionA: "按计划行事",
        optionB: "随机应变",
        dimension: "JP"
    },
    {
        id: 43,
        text: "约会时你倾向于：",
        optionA: "提前规划",
        optionB: "到时候再说",
        dimension: "JP"
    },
    {
        id: 44,
        text: "你更难忍受：",
        optionA: "没有计划",
        optionB: "计划太多",
        dimension: "JP"
    },
    {
        id: 45,
        text: "买东西时你通常：",
        optionA: "列好清单",
        optionB: "随便逛逛",
        dimension: "JP"
    },
    {
        id: 46,
        text: "你更喜欢的假期：",
        optionA: "安排好行程",
        optionB: "说走就走",
        dimension: "JP"
    },
    {
        id: 47,
        text: "你的手机相册：",
        optionA: "分类整理",
        optionB: "比较随意",
        dimension: "JP"
    },
    {
        id: 48,
        text: "你更习惯：",
        optionA: "提前准备",
        optionB: "临时发挥",
        dimension: "JP"
    }
];

// 每维度抽取的题目数
const QUESTIONS_PER_DIMENSION = 4;

// 随机抽取题目
function getRandomQuestions() {
    const dimensions = ['EI', 'SN', 'TF', 'JP'];
    let selected = [];

    dimensions.forEach(dim => {
        const dimQuestions = questionBank.filter(q => q.dimension === dim);
        const shuffled = dimQuestions.sort(() => Math.random() - 0.5);
        selected = selected.concat(shuffled.slice(0, QUESTIONS_PER_DIMENSION));
    });

    // 打乱顺序
    return selected.sort(() => Math.random() - 0.5);
}
