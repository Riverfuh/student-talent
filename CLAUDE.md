## 项目定位
面向初高中生（13-18岁）的天赋与兴趣解码工具。基于科学心理学，通过对话式交互帮助学生探索潜能，为学业规划和兴趣发展提供参考。

## 核心文件
- `index.html` — 产品主文件（单文件自包含应用，HTML+CSS+JS）
- `assessment.html` — 与 index.html 保持一致的副本
- `prompt.md` — 天赋解码 Prompt（给 AI 用，对话式）
- `design-spec.md` — **设计与内容规范（所有改动必须遵守）**
- `generate-codes.js` — 访问码生成脚本（Node.js，零依赖）
- `codes.csv` — 生成的明码（导入电商自动发货系统）
- `hashes.js` — 生成的哈希集合（复制到 index.html 的 VALID_HASHES）
- `detail-page-copy.md` — 电商详情页文案

## 设计规范
- `design-spec.md` 是视觉和内容的唯一规范来源，所有改动必须遵守
- 报告结构、语气语调、视觉风格已锁定，新增功能不得破坏一致性
- 改 index.html / assessment.html 前阅读 design-spec.md

## 理论底线
- 所有分析必须基于主流心理学实证研究，标注理论出处
- 禁止使用：玄学、量子物理、家庭系统排列、身心能量、吸引力法则等非科学框架
- 参考来源优先：Big Five (OCEAN)、RIASEC、Multiple Intelligences、Flow Theory、SDT、Growth Mindset、CliftonStrengths
- 理论增删需说明依据
- 语言面向 13-18 岁，不生硬学术也不幼稚化

## 修改纪律
- 改 prompt.md 前确认不破坏 Ping-Pong 对话流程
- 改 index.html / assessment.html 前阅读 design-spec.md，不得偏离已有设计规范
- 两个 HTML 文件必须保持内容一致

## 测试隔离
- localStorage 仅用于：`stt-code`（已验证的访问码）和 `stt-answers`（当前答题进度）
- 「重新测试」清除答题数据（`stt-answers`）并返回欢迎页，但保留访问码（`stt-code`）
- 每次开始新测试是全新的答题会话，上一次的答案不进入新的报告
- 报告底部保留「本次测试数据不会保存」声明

## 访问码系统
- 前缀：`stt-` + 12 位随机小写字母数字（如 `stt-a1b2c3d4e5f6`），共 16 字符
- 验证方式：浏览器 Web Crypto API 做 SHA-256，与嵌入的 `VALID_HASHES` Set 比对
- 三层回退：URL `?code=` 参数 → localStorage 已存码 → 手动输入
- 通过后自动跳转到欢迎页，跨会话免重新输入

### 生成新码
```bash
node generate-codes.js 200        # 生成 200 套
# 将 hashes.js 内容替换 index.html 中的 VALID_HASHES
```

### 电商发货消息模板
```
您的天赋探索测评访问码：{code}
使用方法：打开链接 https://你的域名/?code={code}
```

## 部署流程
1. 运行 `node generate-codes.js 200` 生成码文件
2. 将 `hashes.js` 内容替换 `index.html` 中的 `VALID_HASHES` Set
3. 将 `codes.csv` 导入电商自动发货系统
4. 推送 `index.html` 到 GitHub Pages（或其他静态托管）
5. 验证：浏览器打开部署 URL，确认访问码门控正常、答题和报告生成正常
