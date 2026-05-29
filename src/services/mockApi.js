export const DUMMY_JOBS = [
  {
    id: 1,
    title: 'Frontend Developer Intern (React/Vue)',
    company: 'ByteDance Local Service Dept.',
    location: 'Beijing',
    salary: '400-500 CNY/day',
    source: 'Boss直聘',
    matchScore: 88,
    matchReason: 'Although there are minor tech stack differences, the role offers good mentorship and is great for gaining practical experience. Watch out for conversion headcount.',
    humanJd: '跟着老大哥打杂，帮忙改改页面的Bug，偶尔写点简单的交互逻辑，俗称前端切图仔。',
    internshipQuality: '正常实习',
    tags: {
      green: ['带教耐心', '下午茶多', 'Tech Stack Match'],
      red: ['试用期淘汰率极高', '偶尔PUA']
    },
    deadline: '2026-04-01',
    analysis: {
      gap_analysis: 'JD明确要求Vue，但你简历全是React。面试官必问两者底层生命周期差异与实际应用，请务必准备好说辞。',
      predicted_questions: [
        {
          question: '你简历上写了独立完成过React后台系统，如果让你用Vue重构，你觉得最大的难点在哪？',
          star_advice: '结合你的后台系统项目，对比说明两种框架在响应式原理、状态管理上的异同，强调你能在短时间内无缝切换。'
        },
        {
          question: '风评说我们部门淘汰率挺高的，你遇到过最大的挫折是什么，怎么挺过来的？',
          star_advice: '举例说明你曾在课业压力极大又要兼顾开发任务时，如何通过时间管理和快速试错按时交付成果，展现抗压韧性。'
        }
      ]
    }
  },
  {
    id: 2,
    title: 'Software Engineer Summer Intern',
    company: 'Tencent WXG',
    location: 'Guangzhou',
    salary: '500-600 CNY/day',
    source: 'LinkedIn (领英)',
    matchScore: 65,
    matchReason: 'High mismatch in language requirements (C++ vs your JS/TS background), but high prestige if you can pass the grueling algos.',
    humanJd: '核心底层架构维护，进去大概率是搬砖写测试或者做外围系统，如果不是C++大佬可能要从头学起，压力极大。',
    internshipQuality: '高转正率但极卷',
    tags: {
      green: ['履历镀金', '全包三餐', '高转正率'],
      red: ['C++硬性要求', '大小周/加班严重']
    },
    deadline: '2026-03-30',
    analysis: {
      gap_analysis: '你缺乏C++和底层系统开发经验，而WXG极度看重基础数据结构与系统能力。',
      predicted_questions: [
        {
          question: '手写一个无锁队列，或者讲讲你对 C++ 内存模型的理解？',
          star_advice: '你需要坦诚你的前端背景，但立刻用你学过的操作系统知识和JS的并发模型（Event Loop）来类比说明你的学习能力。'
        }
      ]
    }
  },
  {
    id: 3,
    title: 'Junior UI/UX Designer',
    company: 'Startup XYZ (Series A)',
    location: 'Shanghai',
    salary: '200-300 CNY/day',
    source: '牛客网',
    matchScore: 40,
    matchReason: 'Complete mismatch with your coding background unless you are pivoting to design.',
    humanJd: '打杂画图，什么都要干。老板可能不懂设计，需要你自己摸索，但自由度高。',
    internshipQuality: '打杂牛马',
    tags: {
      green: ['自由度高', '不打卡'],
      red: ['极大概率PUA', '无转正HC', '单休']
    },
    deadline: '2026-05-15',
    analysis: {
      gap_analysis: '你完全没有设计作品集，面试官只会把你当凑数候选人。',
      predicted_questions: [
        {
          question: '你为什么投设计岗？',
          star_advice: '（建议放弃此岗位，与你的职业规划不符）'
        }
      ]
    }
  }
];

export const searchJobs = (query, locationFilter) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let results = [...DUMMY_JOBS];
      
      if (query) {
        const lowerQuery = query.toLowerCase();
        results = results.filter(job => 
          job.title.toLowerCase().includes(lowerQuery) || 
          job.company.toLowerCase().includes(lowerQuery)
        );
      }
      
      if (locationFilter) {
        results = results.filter(job => job.location.toLowerCase() === locationFilter.toLowerCase());
      }
      
      resolve(results);
    }, 600); // simulate network latency
  });
};

export const reScoreJobs = (jobs, cvPreferencesText) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate AI re-scoring based on preferences
      const lowerPrefs = cvPreferencesText.toLowerCase();
      const updatedJobs = jobs.map(job => {
        let newScore = job.matchScore;
        // Simple heuristic: if user wants 'beijing' and job is 'beijing', boost score
        if (lowerPrefs.includes(job.location.toLowerCase())) {
          newScore = Math.min(100, newScore + 15);
        }
        // If user says "no weekends" and job has "大小周/加班严重", penalize heavily
        if ((lowerPrefs.includes('weekend') || lowerPrefs.includes('双休')) && job.tags.red.some(t => t.includes('大小周'))) {
          newScore = Math.max(0, newScore - 30);
        }
        return { ...job, matchScore: newScore };
      });
      
      // Sort by new match score descending
      resolve(updatedJobs.sort((a, b) => b.matchScore - a.matchScore));
    }, 1500); // simulate AI thinking
  });
};
