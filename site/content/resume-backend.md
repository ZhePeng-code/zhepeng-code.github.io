---
title: Backend Resume
type: cv
status: public
category: CV
tags: [CV]
description: Peng Zhe 路 resume-backend
date: 2026-07-19
---

<div class="resume-tabs">
  <a class="resume-tab" href="/resume-algo/">Robotics & AI</a>
  <a class="resume-tab active" href="/resume-backend/">Backend</a>
  <span class="resume-lang-switch" onclick="toggleLang()">
    <span data-lang="en" class="lang-label active">EN</span>
    <span class="lang-divider">/</span>
    <span data-lang="zh" class="lang-label">中文</span>
  </span>
</div>

## <span data-lang="en">Peng Zhe</span><span data-lang="zh">彭哲</span>

**<span data-lang="en">Backend Developer</span><span data-lang="zh">后端开发工程师</span>** | [GitHub](https://github.com/ZhePeng-code) | [Email](mailto:2549775896@qq.com) | <span data-lang="en">17373210036</span><span data-lang="zh">17373210036</span>

---

### <span data-lang="en">Personal Highlights</span><span data-lang="zh">个人优势</span>

- <span data-lang="en">**High-Concurrency Engineering:** Independently built a decryption scheduling system handling 3M+ daily requests (FastAPI + Redis), achieving 99.9% core availability and peak QPS 150+</span><span data-lang="zh">**高并发工程：** 独立开发日请求量 300万+ 的解密调度系统（FastAPI + Redis），核心链路可用性 99.9%，峰值 QPS 150+</span>
- <span data-lang="en">**Full-Stack Delivery:** Solid Java (SpringBoot) and Python (FastAPI) skills, experienced in MySQL optimization, Redis caching/queue, and WebSocket real-time communication</span><span data-lang="zh">**全栈交付：** 扎实掌握 Java（SpringBoot）与 Python（FastAPI）技术栈，熟悉 MySQL 优化、Redis 缓存/队列及 WebSocket 实时通信</span>
- <span data-lang="en">**Academic Strength:** First author of SCI paper; Provincial Challenge Cup Second Prize; Admitted to Shenzhen University M.S. in AI</span><span data-lang="zh">**学术实力：** SCI 期刊第一作者；挑战杯省级二等奖；保研深圳大学人工智能硕士</span>

---

### <span data-lang="en">Education</span><span data-lang="zh">教育背景</span>

**<span data-lang="en">Shenzhen University</span><span data-lang="zh">深圳大学</span>** — <span data-lang="en">M.S. in Artificial Intelligence</span><span data-lang="zh">人工智能硕士</span>
*<span data-lang="en">2026 - 2029</span><span data-lang="zh">2026 - 2029</span>*

**<span data-lang="en">Jishou University</span><span data-lang="zh">吉首大学</span>** — <span data-lang="en">B.S. in Software Engineering</span><span data-lang="zh">软件工程本科</span>
*<span data-lang="en">2022 - 2026</span><span data-lang="zh">2022 - 2026</span>*

- <span data-lang="en">**Ranking:** Top 10% | **Role:** Study Commissioner | **English:** CET-6</span><span data-lang="zh">**排名：** 前10% | **职务：** 学习委员 | **英语：** CET-6</span>

---

### <span data-lang="en">Technical Skills</span><span data-lang="zh">技术技能</span>

<div class="skills-grid">
  <div class="skill-category">
    <h4><span data-lang="en">Backend Stack</span><span data-lang="zh">后端技术栈</span></h4>
    <p><span data-lang="en">Java (SpringBoot, MyBatis-Plus), Python (FastAPI, Flask), SpringCloud (familiar)</span><span data-lang="zh">Java（SpringBoot、MyBatis-Plus）、Python（FastAPI、Flask）、了解 SpringCloud</span></p>
  </div>
  <div class="skill-category">
    <h4><span data-lang="en">Database & Cache</span><span data-lang="zh">数据库与缓存</span></h4>
    <p><span data-lang="en">MySQL (index optimization, SQL tuning), Redis (cache, queue), SQLite</span><span data-lang="zh">MySQL（索引优化、SQL 调优）、Redis（缓存、队列）、SQLite</span></p>
  </div>
  <div class="skill-category">
    <h4><span data-lang="en">Communication</span><span data-lang="zh">通信协议</span></h4>
    <p><span data-lang="en">WebSocket, UDP/TCP, RESTful API, gRPC (familiar)</span><span data-lang="zh">WebSocket、UDP/TCP、RESTful API、了解 gRPC</span></p>
  </div>
  <div class="skill-category">
    <h4><span data-lang="en">Dev Tools</span><span data-lang="zh">开发工具</span></h4>
    <p>Git, Docker, Linux, Apifox, Copilot/Cursor</p>
  </div>
</div>

---

### <span data-lang="en">Work Experience</span><span data-lang="zh">实习经历</span>

#### <span data-lang="en">Hunan Xingxun Technology — Backend Developer</span><span data-lang="zh">湖南星巡科技有限公司 — 后端开发工程师</span>
*<span data-lang="en">2025.12 - 2026.05</span><span data-lang="zh">2025.12 - 2026.05</span>*

**<span data-lang="en">Project 1: Anti-Drone Platform (Backend Core)</span><span data-lang="zh">项目一：反无人机平台（后端核心）</span>**

- <span data-lang="en">Built UDP communication module in SpringBoot for real-time data exchange with drone spectrum detection</span><span data-lang="zh">基于 SpringBoot 实现 UDP 通信模块，与无人机频谱侦测模块实时通信</span>
- <span data-lang="en">Designed protocol forwarding mechanism, routing encrypted data to Alibaba Cloud ECS decryption system</span><span data-lang="zh">设计 04 协议转发机制，将加密数据转发至阿里云 ECS 解密调度系统</span>
- <span data-lang="en">Developed WebSocket interface for real-time drone data push to frontend dashboard</span><span data-lang="zh">开发 WebSocket 接口，实时推送解密后无人机数据至前端大屏</span>
- <span data-lang="en">Implemented auto-update interface supporting RK3588 board software upgrade</span><span data-lang="zh">实现检查更新与一键更新接口，支持 RK3588 开发板软件自动升级</span>

**<span data-lang="en">Project 2: Decryption Scheduling & Load Balancing System (FastAPI + Redis)</span><span data-lang="zh">项目二：解密调度与负载均衡系统（FastAPI + Redis）</span>**

- <span data-lang="en">**Independently developed** FastAPI-based decryption scheduling system with Redis caching & FIFO queue</span><span data-lang="zh">**独立开发**基于 FastAPI 的解密调度系统，采用 Redis 实现请求缓存与 FIFO 队列</span>
- <span data-lang="en">Designed round-robin load balancing, reducing CPU utilization variance from 40% to under 5%, **cluster throughput +200%**</span><span data-lang="zh">设计轮询负载均衡策略，CPU 利用率差异从 40% 缩小至 5% 以内，**集群吞吐量提升 200%**</span>
- <span data-lang="en">**3M+ daily requests**, peak QPS 150+, avg task latency <80ms, **99.9% core availability**</span><span data-lang="zh">**日均 300万+ 请求**，峰值 QPS 150+，平均耗时 80ms 内，**核心链路可用性 99.9%**</span>
- <span data-lang="en">Built auto-detection & SMS alerting, reducing fault discovery time to under 1 minute</span><span data-lang="zh">通过自动检测与短信告警将故障发现时间缩短至 1 分钟内</span>

**<span data-lang="en">Project 3: Admin Management System (RuoYi Framework)</span><span data-lang="zh">项目三：后台管理系统（若依框架）</span>**

- <span data-lang="en">Implemented user management, permission levels, and decryption balance management</span><span data-lang="zh">实现用户管理、权限等级调整、解密余额管理</span>
- <span data-lang="en">Developed user behavior analytics module (daily/monthly tracking)</span><span data-lang="zh">开发用户行为统计模块（日/月维度追踪）</span>
- <span data-lang="en">Designed data visualization dashboard for server status monitoring</span><span data-lang="zh">设计数据可视化面板，展示各服务器运行状态</span>

#### <span data-lang="en">Aerospace Xingyun Technology — Frontend Developer</span><span data-lang="zh">航天行云科技有限公司 — 前端开发工程师</span>
*<span data-lang="en">2025.10 - 2025.11</span><span data-lang="zh">2025.10 - 2025.11</span>*

- <span data-lang="en">Fixed 10+ frontend bugs (data rendering, component communication issues)</span><span data-lang="zh">修复 10 余个前端 Bug（数据渲染、组件通信）</span>
- <span data-lang="en">Built WebSocket-based frontend map page displaying real-time drone data</span><span data-lang="zh">基于 WebSocket 设计实现前端地图页面，展示无人机动态数据</span>
- <span data-lang="en">Refactored page styles and optimized user interaction experience</span><span data-lang="zh">重构部分页面样式，优化用户交互体验</span>

---

### <span data-lang="en">Projects</span><span data-lang="zh">项目经历</span>

#### <span data-lang="en">Lab Management System (Full-Stack)</span><span data-lang="zh">实验室管理系统（全栈）</span>
*<span data-lang="en">Independent Developer | 2025.03 - 2026.03</span><span data-lang="zh">独立开发者 | 2025.03 - 2026.03</span>*

- <span data-lang="en">Tech stack: Vue3 + ElementPlus (frontend), SpringBoot + MyBatis-Plus + MySQL (backend)</span><span data-lang="zh">技术栈：Vue3 + ElementPlus（前端），SpringBoot + MyBatis-Plus + MySQL（后端）</span>
- <span data-lang="en">Implemented equipment reservation, usage tracking, and tiered permissions</span><span data-lang="zh">实现实验室设备预约、使用记录管理、权限分级等功能</span>
- <span data-lang="en">Designed RBAC permission model (admin/teacher/student three-level access)</span><span data-lang="zh">设计 RBAC 权限模型（管理员/教师/学生三级权限）</span>
- <span data-lang="en">Optimized equipment query API, reducing response time by 40%</span><span data-lang="zh">优化设备查询接口，响应时间减少 40%</span>

#### <span data-lang="en">Zeroing Neural Network Research</span><span data-lang="zh">零化神经网络研究</span>
*<span data-lang="en">Project Lead | 2025.04 - 2025.06</span><span data-lang="zh">项目负责人 | 2025.04 - 2025.06</span>*

- <span data-lang="en">Published as first author in SCI journal *Mathematics*</span><span data-lang="zh">以第一作者在 SCI 期刊《Mathematics》发表论文</span>
- <span data-lang="en">Won Challenge Cup Provincial Second Prize as project lead</span><span data-lang="zh">以项目负责人获挑战杯省级二等奖</span>

---

### <span data-lang="en">Honors & Certifications</span><span data-lang="zh">荣誉 & 证书</span>

- <span data-lang="en">SCI Paper (First Author) — *Mathematics* journal</span><span data-lang="zh">SCI 论文（第一作者）—《Mathematics》期刊</span>
- <span data-lang="en">Challenge Cup Provincial Second Prize (Project Lead)</span><span data-lang="zh">挑战杯省级二等奖（项目负责人）</span>
- <span data-lang="en">Recommended for Postgraduate Admission — Shenzhen University, AI</span><span data-lang="zh">保研至深圳大学人工智能专业</span>
- <span data-lang="en">CET-6 Certified</span><span data-lang="zh">大学英语六级 (CET-6)</span>

---

> <span data-lang="en">"Make it work, make it right, make it fast." — Kent Beck</span><span data-lang="zh">"先让它能跑，再让它正确，最后让它快。" — Kent Beck</span>

<script>
function toggleLang() {
  var current = document.querySelector('.lang-label.active').getAttribute('data-lang');
  var next = current === 'en' ? 'zh' : 'en';
  document.querySelectorAll('[data-lang]').forEach(function(el) {
    if (el.classList.contains('lang-label')) {
      el.classList.toggle('active', el.getAttribute('data-lang') === next);
    } else {
      el.style.display = el.getAttribute('data-lang') === next ? '' : 'none';
    }
  });
}
document.querySelectorAll('[data-lang="zh"]').forEach(function(el) {
  if (!el.classList.contains('lang-label')) el.style.display = 'none';
});
</script>
