// Shared content for all template previews. Edit once, all templates update.
const SITE = {
  name: "Haoyi Duan",
  role: "Ph.D. Student in Computer Science",
  affiliation: "Princeton University",
  email: "haoyiduan [at] princeton [dot] edu",
  photo: "images/profile1.jpg",
  photos: ["images/profile1.jpg", "images/profile2.jpg", "images/profile3.jpg",
           "images/profile4.jpg", "images/profile5.jpg", "images/profile6.jpg"],
  // Placeholder one-liner, inferred from the paper list; rewrite in your own words.
  tagline: "I build generative models of 3D worlds and videos.",
  bio: `I am a Ph.D. student in Computer Science at <a href="https://www.princeton.edu/" target="_blank">Princeton University</a>,
    supported by the <a href="https://gradschool.princeton.edu/financial-support/fellowships/princeton-fellowships/gordon-wu-fellowship" target="_blank">Gordon Wu Fellowship</a>.
    I received my M.S. in Electrical Engineering from <a href="https://www.stanford.edu/" target="_blank">Stanford University</a>, where I was a
    Research Assistant at the <a href="https://svl.stanford.edu/" target="_blank">Stanford Vision and Learning Lab</a> advised by
    <a href="https://jiajunwu.com/" target="_blank">Prof. Jiajun Wu</a>. Previously, I earned my bachelor's degree in Computer Science from
    <a href="https://www.zju.edu.cn/english/" target="_blank">Zhejiang University</a>, with an honors degree from
    <a href="http://ckc.zju.edu.cn/ckcen/wbout/list.htm" target="_blank">Chu Kochen Honors College</a>,
    advised by <a href="https://scholar.google.com.hk/citations?user=IIoFY90AAAAJ" target="_blank">Prof. Zhou Zhao</a>.
    <span style="display:block;margin-top:12px">  <!-- 12px = the 6px+6px row padding between Honors & Awards lines -->
    I am looking for research internship opportunities for Summer 2027.
    Feel free to reach out if you think there is a fit!</span>`,
  links: [
    { label: "Scholar", icon: "ai ai-google-scholar", url: "https://scholar.google.com/citations?user=zGkZW-UAAAAJ" },
    { label: "GitHub", icon: "fa-brands fa-github", url: "https://github.com/haoyi-duan" },
    { label: "LinkedIn", icon: "fa-brands fa-linkedin", url: "https://www.linkedin.com/in/haoyi-duan-a07576291/" },
    { label: "X", icon: "fa-brands fa-x-twitter", url: "https://twitter.com/HaoyiDuan/" },
  ],
};

const A = {
  me: { name: "Haoyi Duan", me: true },
  yzzhang: { name: "Yunzhi Zhang", url: "https://cs.stanford.edu/~yzzhang/" },
  yilun: { name: "Yilun Du", url: "https://yilundu.github.io/" },
  jiajun: { name: "Jiajun Wu", url: "https://jiajunwu.com/" },
  koven: { name: "Hong-Xing Yu", url: "https://kovenyu.com/" },
  sirui: { name: "Sirui Chen", url: "https://www.linkedin.com/in/sirui-c-6492a0232/" },
  feifei: { name: "Li Fei-Fei", url: "https://profiles.stanford.edu/fei-fei-li" },
  charles: { name: "Charles Herrmann", url: "https://scholar.google.com/citations?user=LQvi5XAAAAAJ&hl=en" },
  billf: { name: "William T. Freeman", url: "https://billf.mit.edu/" },
  junhwa: { name: "Junhwa Hur", url: "https://hurjunhwa.github.io/" },
  ksargent: { name: "Kyle Sargent" },
  mrub: { name: "Michael Rubinstein", url: "https://people.csail.mit.edu/mrub/" },
  fcole: { name: "Forrester Cole", url: "https://people.csail.mit.edu/fcole/" },
  deqing: { name: "Deqing Sun", url: "https://deqings.github.io/" },
  snavely: { name: "Noah Snavely", url: "https://www.cs.cornell.edu/~snavely/" },
  yanxia: { name: "Yan Xia", url: "https://scholar.google.com/citations?user=6kEbV3IAAAAJ" },
  mingze: { name: "Mingze Zhou", url: "https://github.com/Themoonlightoflibai" },
  litang: { name: "Li Tang", url: "https://scholar.google.com.hk/citations?user=PsHyxDcAAAAJ" },
  jieming: { name: "Jieming Zhu", url: "https://jiemingzhu.github.io/" },
  zhouzhao: { name: "Zhou Zhao", url: "https://scholar.google.com.hk/citations?user=IIoFY90AAAAJ" },
};
const eq = (a) => ({ ...a, equal: true });

const PUBS = [
  {
    id: "ctrlvi", date: "2025-10-20", /* arXiv v1 is 2025-10-09; bumped so it lists before WorldScore (ICCV 2025-10-19) */ selected: true, type: "preprint", year: 2025, tags: ["video"],
    title: "Ctrl-VI: Controllable Video Synthesis via Variational Inference",
    authors: [eq(A.me), eq(A.yzzhang), A.yilun, A.jiajun],
    venue: "arXiv 2025", media: "images/ctrlvi.mp4",
    links: { Paper: "https://arxiv.org/abs/2510.07670", Website: "https://video-synthesis-variational.github.io/",
             Thread: "https://x.com/zhang_yunzhi/status/1978995191718564312" },
    bibtex: `@article{duan2025controllable,
  title={Ctrl-VI: Controllable Video Synthesis via Variational Inference},
  author={Duan, Haoyi and Zhang, Yunzhi and Du, Yilun and Wu, Jiajun},
  journal={arXiv preprint arXiv:2510.07670},
  year={2025}
}`,
  },
  {
    id: "worldscore", date: "2025-10-19", selected: true, type: "conference", year: 2025, tags: ["3d", "benchmark"],
    title: "WorldScore: A Unified Evaluation Benchmark for World Generation",
    authors: [eq(A.me), eq(A.koven), A.sirui, A.feifei, A.jiajun],
    venue: "ICCV 2025", extra: "WorldModelBench @ CVPR 2025", award: "Oral",
    media: "images/worldscore.mp4", repo: "haoyi-duan/WorldScore",
    links: { Paper: "https://arxiv.org/abs/2504.00983", Website: "https://haoyi-duan.github.io/WorldScore/",
             Code: "https://github.com/haoyi-duan/WorldScore", Thread: "https://x.com/Koven_Yu/status/1909313273100710393" },
    bibtex: `@inproceedings{duan2025worldscore,
  title={Worldscore: A unified evaluation benchmark for world generation},
  author={Duan, Haoyi and Yu, Hong-Xing and Chen, Sirui and Fei-Fei, Li and Wu, Jiajun},
  booktitle={Proceedings of the IEEE/CVF International Conference on Computer Vision},
  pages={27713--27724},
  year={2025}
}`,
  },
  {
    id: "wonderworld", date: "2025-06-11", selected: true, type: "conference", year: 2025, tags: ["3d"],
    title: "WonderWorld: Interactive 3D Scene Generation from a Single Image",
    authors: [eq(A.koven), eq(A.me), A.charles, A.billf, A.jiajun],
    venue: "CVPR 2025", award: "Highlight",
    media: "images/wonderworld.mp4", repo: "KovenYu/WonderWorld",
    links: { Paper: "https://arxiv.org/abs/2406.09394", Website: "https://kovenyu.com/wonderworld/",
             Code: "https://github.com/KovenYu/WonderWorld", Thread: "https://x.com/Koven_Yu/status/1835769026934673595" },
    bibtex: `@inproceedings{yu2025wonderworld,
  title={Wonderworld: Interactive 3d scene generation from a single image},
  author={Yu, Hong-Xing and Duan, Haoyi and Herrmann, Charles and Freeman, William T and Wu, Jiajun},
  booktitle={Proceedings of the Computer Vision and Pattern Recognition Conference},
  pages={5916--5926},
  year={2025}
}`,
  },
  {
    id: "wonderjourney", date: "2024-06-17", selected: true, type: "conference", year: 2024, tags: ["3d", "video"], allAuthors: true,
    title: "WonderJourney: Going from Anywhere to Everywhere",
    authors: [A.koven, A.me, A.junhwa, A.ksargent, A.mrub, A.billf, A.fcole, A.deqing, A.snavely, A.jiajun, A.charles],
    venue: "CVPR 2024", media: "images/wonderjourney.mp4", repo: "KovenYu/WonderJourney",
    links: { Paper: "https://arxiv.org/abs/2312.03884",
             Website: "https://kovenyu.com/wonderjourney/", Code: "https://github.com/KovenYu/WonderJourney",
             Thread: "https://x.com/Koven_Yu/status/1733192368508322080" },
    bibtex: `@inproceedings{yu2024wonderjourney,
  title={Wonderjourney: Going from anywhere to everywhere},
  author={Yu, Hong-Xing and Duan, Haoyi and Hur, Junhwa and Sargent, Kyle and Rubinstein, Michael and Freeman, William T and Cole, Forrester and Sun, Deqing and Snavely, Noah and Wu, Jiajun and others},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition},
  pages={6658--6667},
  year={2024}
}`,
  },
  {
    id: "dgsct", date: "2023-12-10", type: "conference", year: 2023, tags: ["multimodal"],
    title: "Cross-modal Prompts: Adapting Large Pre-trained Models for Audio-Visual Downstream Tasks",
    authors: [eq(A.me), eq(A.yanxia), A.mingze, A.litang, A.jieming, A.zhouzhao],
    venue: "NeurIPS 2023", media: "images/dgsct.png", repo: "haoyi-duan/DG-SCT",
    links: { Paper: "https://arxiv.org/abs/2311.05152",
             Code: "https://github.com/haoyi-duan/DG-SCT" },
    bibtex: `@inproceedings{duan2023cross,
  title={Cross-modal Prompts: Adapting Large Pre-trained Models for Audio-Visual Downstream Tasks},
  author={Duan, Haoyi and Xia, Yan and Zhou, Mingze and Tang, Li and Zhu, Jieming and Zhao, Zhou},
  booktitle={Thirty-seventh Conference on Neural Information Processing Systems},
  year={2023}
}`,
  },
];

// Remaining papers from Google Scholar (Dec 2026). Not "selected": shown only in the All view.
// Full author lists for the 2026 arXiv papers come from the arXiv API.
const names = (str, eqCount = 0) => str.split(", ").map((n, i) =>
  ({ name: n, me: n === "Haoyi Duan", equal: i < eqCount }));
const arxiv = (id) => ({ Paper: `https://arxiv.org/abs/${id}` });

PUBS.push(
  {
    id: "worldoracle", date: "2026-10-13", year: 2026, selected: true, type: "report", allAuthors: true, tags: ["benchmark"],
    title: "WorldOracle: Benchmarking Action-Conditioned World Models against Real-World Executions",
    authors: names("Haoyi Duan, Liliang Chen, Nan Wang, Yang Zhang, Yuhang Lu, Xiaotong Chen, Wei-Cheng Tseng, Shenyuan Gao, Zhaoshuo Li, Jingyi Jin, Pooya Jannaty, Dhruv Shah, Yuke Zhu, Ming-Yu Liu, Maoqing Yao, Guanghui Ren"),
    venue: "Technical Report 2026",
    links: { Report: "https://arxiv.org/abs/2610.18826", Website: "https://worldoracle-benchmark.github.io/",
             Thread: "https://x.com/HaoyiDuan/status/2112254749034647620",
             Code: "https://github.com/WorldOracle-benchmark/WorldOracle" },
    repo: "WorldOracle-benchmark/WorldOracle",
    bibtex: `@article{duan2026worldoracle,
  title={WorldOracle: Benchmarking Action-Conditioned World Models against Real-World Executions},
  author={Duan, Haoyi and Chen, Liliang and Wang, Nan and Zhang, Yang and Lu, Yuhang and Chen, Xiaotong and Tseng, Wei-Cheng and Gao, Shenyuan and Li, Zhaoshuo and Jin, Jingyi and Jannaty, Pooya and Shah, Dhruv and Zhu, Yuke and Liu, Ming-Yu and Yao, Maoqing and Ren, Guanghui},
  journal={arXiv preprint arXiv:2610.18826},
  year={2026}
}`,
    media: "images/worldoracle.mp4", // teaser cut from the project page's AgiBot / YAM / human-hand evaluation clips
  },
  {
    id: "videogenagent", date: "2026-09-21", year: 2026, selected: true, type: "conference", allAuthors: true, tags: ["video"],
    title: "VideoGen-Agent: Reinforcing Video Generation Agents",
    authors: names("Binxu Li, Haoyi Duan, Yuhui Zhang, Yaohui Zhang, Zihao Lin, Kaituo Feng, Hui Yuan, Suozhi Huang, Xiangyi Li, Yu Li, Chunyuan Li, Mengdi Wang, Shilong Liu"),
    venue: "ICLR 2027",
    links: { Paper: "https://arxiv.org/abs/2609.24997", Website: "https://andyca111.github.io/VideoGen_Agent/",
             Thread: "https://x.com/HuggingPapers/status/2102556409929801872" }, // code: "coming soon"
    media: "images/videogen_agent.mp4", // teaser from the project page demos: Multi-Entity Identity + Physics Simulation (Seedance baselines vs. agent)
    bibtex: `@inproceedings{li2026videogen,
  title={VideoGen-Agent: Reinforcing Video Generation Agents},
  author={Li, Binxu and Duan, Haoyi and Zhang, Yuhui and Zhang, Yaohui and Lin, Zihao and Feng, Kaituo and Yuan, Hui and Huang, Suozhi and Li, Xiangyi and Li, Yu and Li, Chunyuan and Wang, Mengdi and Liu, Shilong},
  booktitle={The Fifteenth International Conference on Learning Representations},
  year={2027}
}`,
  },
  {
    id: "plotground", date: "2026-10-05", year: 2026, type: "conference", tags: ["multimodal"],
    title: "PlotGround: Grounding Plot Digitization in Real Scientific Figures and Their Source Data",
    authors: names("Yaohui Zhang, Binxu Li, Haoyi Duan, Jiacheng Miao, Yixin Wang, Xinran Du, Chenyue Li, Shilong Liu, Kevin Wu, James Zou", 3), // first 3 equal contribution
    venue: "ICLR 2027", links: { Paper: "https://arxiv.org/abs/2610.06825", Website: "https://www.staging.gxl.ai/blog/plotground/",
             Thread: "https://x.com/yaohuiz3/status/2112279624868941831" },
    media: "images/plotground.png", fit: "contain",
    bibtex: `@inproceedings{zhang2026plotground,
  title={PlotGround: Grounding Plot Digitization in Real Scientific Figures and Their Source Data},
  author={Zhang, Yaohui and Li, Binxu and Duan, Haoyi and Miao, Jiacheng and Wang, Yixin and Du, Xinran and Li, Chenyue and Liu, Shilong and Wu, Kevin and Zou, James},
  booktitle={The Fifteenth International Conference on Learning Representations},
  year={2027}
}`,
  },
  {
    id: "hynomas", date: "2026-10-27", year: 2026, selected: true, type: "report", tags: ["3d"],
    title: "Hy-Nomas: Towards Free-form Interactive World Generation",
    authors: names("Qiaoling Chen, Jiaxiang Cheng, Xueqing Deng, Tiankai Hang, Ji Hou, Jiaqi Li, Yifan Liu, Tao Lu, Junshu Tang, Yu Tang, Yao Teng, Yu Tian, Heng Wang, Weizhi Wang, Xiyao Wang, Xilun Wu, Mingyu Yang, Yangbin Yu, Rui Zhao, Longjun Cao, Linghao Chen, Haoyi Duan, Jiaming Han, Mingji Han, Enhua Jiang, Shunkai Li, Yanzhe Liang, Qinwei Ma, Cong Wang, Lei Wang, Bing Wu, Ke Xing, Ray Ying, Zhentao Yu, Key Zhang, Yuan Zhou, Zhengguang Zhou, Kai Zou"),
    venue: "Technical Report 2026",
    links: { Report: "https://arxiv.org/abs/2610.36729", Website: "https://hy-nomas.hy.tencent.com/",
             Thread: "https://x.com/TencentHunyuan/status/2113676827114053892",
             Code: "https://github.com/Tencent-Hunyuan/Hy-Nomas" },
    repo: "Tencent-Hunyuan/Hy-Nomas",
    bibtex: `@article{chen2026hy,
  title={Hy-Nomas: Towards Free-form Interactive World Generation},
  author={Chen, Qiaoling and Cheng, Jiaxiang and Deng, Xueqing and Hang, Tiankai and Hou, Ji and Li, Jiaqi and Liu, Yifan and Lu, Tao and Tang, Junshu and Tang, Yu and Teng, Yao and Tian, Yu and Wang, Heng and Wang, Weizhi and Wang, Xiyao and Wu, Xilun and Yang, Mingyu and Yu, Yangbin and Zhao, Rui and Cao, Longjun and Chen, Linghao and Duan, Haoyi and Han, Jiaming and Han, Mingji and Jiang, Enhua and Li, Shunkai and Liang, Yanzhe and Ma, Qinwei and Wang, Cong and Wang, Lei and Wu, Bing and Xing, Ke and Ying, Ray and Yu, Zhentao and Zhang, Key and Zhou, Yuan and Zhou, Zhengguang and Zou, Kai},
  journal={arXiv preprint arXiv:2610.36729},
  year={2026}
}`,
    media: "images/hynomas.mp4"
  },
  {
    id: "worldarena2", date: "2026-05-18", year: 2026, type: "conference", tags: ["benchmark"],
    title: "WorldArena 2.0: Extending Embodied World Model Benchmarking on Modality, Functionality and Platform",
    authors: names("Zhuohang Li, Yiding Ma, Yu Shang, Lei Jin, Shengyuan Wang, Jianjie Fang, Zhaolu Wang, Xvyuan Liu, Yinzhou Tang, Xin Jin, Ziyou Wang, Weikang Su, Xin Zhang, Haisheng Su, Weizhen He, Wei Wu, Haoyi Duan, Gordon Wetzstein, Xihui Liu, Dhruv Shah, Zhaoxiang Zhang, Zhibo Chen, Jun Zhu, Yonghong Tian, Tat-Seng Chua, Xin Wang, Wenwu Zhu, Chen Gao, Yong Li"),
    venue: "ICLR 2027", links: { Paper: "https://arxiv.org/abs/2605.17912", Website: "https://world-arena.ai/",
             Code: "https://github.com/WorldArena2/WorldArena-2.0" },
    repo: "WorldArena2/WorldArena-2.0",
    media: "images/worldarena2.jpg",
    bibtex: `@inproceedings{li2026worldarena,
  title={WorldArena 2.0: Extending Embodied World Model Benchmarking on Modality, Functionality and Platform},
  author={Li, Zhuohang and Ma, Yiding and Shang, Yu and Jin, Lei and Wang, Shengyuan and Fang, Jianjie and Wang, Zhaolu and Liu, Xvyuan and Tang, Yinzhou and Jin, Xin and Wang, Ziyou and Su, Weikang and Zhang, Xin and Su, Haisheng and He, Weizhen and Wu, Wei and Duan, Haoyi and Wetzstein, Gordon and Liu, Xihui and Shah, Dhruv and Zhang, Zhaoxiang and Chen, Zhibo and Zhu, Jun and Tian, Yonghong and Chua, Tat-Seng and Wang, Xin and Zhu, Wenwu and Gao, Chen and Li, Yong},
  booktitle={The Fifteenth International Conference on Learning Representations},
  year={2027}
}`,
  },
  {
    id: "lape", date: "2023-10-02", year: 2023, type: "conference", tags: ["multimodal"],
    title: "LaPE: Layer-adaptive Position Embedding for Vision Transformers with Independent Layer Normalization",
    authors: names("Runyi Yu, Zhennan Wang, Yinhuai Wang, Kehan Li, Chang Liu, Haoyi Duan, Xiangyang Ji, Jie Chen", 3),
    venue: "ICCV 2023",
    links: { Paper: "https://openaccess.thecvf.com/content/ICCV2023/html/Yu_LaPE_Layer-adaptive_Position_Embedding_for_Vision_Transformers_with_Independent_Layer_ICCV_2023_paper.html",
             Code: "https://github.com/Ingrid725/LaPE" },
    repo: "Ingrid725/LaPE",
    media: "images/lape.png", fit: "contain",
    bibtex: `@inproceedings{yu2023lape,
  title={LaPE: Layer-adaptive Position Embedding for Vision Transformers with Independent Layer Normalization},
  author={Yu, Runyi and Wang, Zhennan and Wang, Yinhuai and Li, Kehan and Liu, Chang and Duan, Haoyi and Ji, Xiangyang and Chen, Jie},
  booktitle={Proceedings of the IEEE/CVF International Conference on Computer Vision},
  pages={5863--5873},
  year={2023}
}`,
  },
  {
    id: "tpg", date: "2023-10-01", /* CIKM is 2023-10-21; set just before LaPE (ICCV 2023-10-02) so it lists after LaPE */ year: 2023, type: "conference", tags: ["multimodal"],
    title: "Timestamps as Prompts for Geography-Aware Location Recommendation",
    authors: names("Yan Luo, Haoyi Duan, Ye Liu, Fu-Lai Chung"),
    venue: "CIKM 2023",
    links: { Paper: "https://arxiv.org/abs/2304.04151", Code: "https://github.com/haoyi-duan/TPG" },
    repo: "haoyi-duan/TPG",
    media: "images/tpg.png", fit: "contain",
    bibtex: `@inproceedings{luo2023timestamps,
  title={Timestamps as Prompts for Geography-Aware Location Recommendation},
  author={Luo, Yan and Duan, Haoyi and Liu, Ye and Chung, Fu-Lai},
  booktitle={Proceedings of the 32nd ACM International Conference on Information and Knowledge Management},
  pages={1697--1706},
  year={2023}
}`,
  },
  {
    id: "beyond", date: "2023-07-23", year: 2023, type: "conference", tags: ["multimodal"],
    title: "Beyond Two-Tower Matching: Learning Sparse Retrievable Cross-Interactions for Recommendation",
    authors: names("Liangcai Su, Fan Yan, Jieming Zhu, Xi Xiao, Haoyi Duan, Zhou Zhao, Zhenhua Dong, Ruiming Tang"),
    venue: "SIGIR 2023", links: { Paper: "https://arxiv.org/abs/2311.18213" },
    media: "images/beyond.png", fit: "contain",
    bibtex: `@inproceedings{su2023beyond,
  title={Beyond Two-Tower Matching: Learning Sparse Retrievable Cross-Interactions for Recommendation},
  author={Su, Liangcai and Yan, Fan and Zhu, Jieming and Xiao, Xi and Duan, Haoyi and Zhao, Zhou and Dong, Zhenhua and Tang, Ruiming},
  booktitle={Proceedings of the 46th International ACM SIGIR Conference on Research and Development in Information Retrieval},
  pages={548--557},
  year={2023}
}`,
  },
);

// RoboAgentLab (arXiv 2611.39431). First four authors are co-first (arXiv comment). Thumbnail from the first author's site.
PUBS.push({
  id: "roboagentlab", date: "2026-11-29", year: 2026, type: "preprint", tags: ["robotics"],
  title: "RoboAgentLab: A Taxonomy and Open Research Platform for Agentic Robotics Across Acting, Building, and Evolving",
  authors: names("Jingxiang Guo, Jiaqi Bai, Weize Li, Yujie Zang, Haoyuan Deng, Haichao Liu, Puming Jiang, Huang Huang, Peiqi Yu, Zihan Ding, Quanyi Li, Zeyi Li, Jiayi Li, Yanzhe Chen, Yiyuan Pan, Shangtao Li, Siyuan Cen, Haoyi Duan, Chen Gao, Jindou Jia, Jiachen Li, Zhigen Zhao, Kaixin Li, Kevin Qinghong Lin, Kevin Yuchen Ma, Anxing Xiao, Cunjun Yu, Kaiyuan Chen, Yongxi Lai, Shuangyu Xie, Xiaopan Zhang, Haoyu Zhao, Uksang Yoo, Zehao Wang, Yuhang Zheng, Xinyue Zhu, Kaichen Zhou, Zhenyu Wei, Mike Zheng Shou, Ziwei Wang, Yan Wu, Mingyu Ding, Zhuo Xu, Jiachen Li, Yilun Du, Yuke Zhu, Jiajun Wu, David Hsu, Ken Goldberg, Jianfei Yang, Shuicheng Yan", 4),
  venue: "arXiv 2026",
  links: { Paper: "https://arxiv.org/abs/2611.39431", Website: "https://roboagentlab.github.io/",
           Code: "https://github.com/RoboAgentLab/RoboAgentLab" },
  repo: "RoboAgentLab/RoboAgentLab",
  media: "images/roboagentlab.jpg",
  bibtex: `@article{guo2026roboagentlab,
  title={RoboAgentLab: A Taxonomy and Open Research Platform for Agentic Robotics Across Acting, Building, and Evolving},
  author={Guo, Jingxiang and Bai, Jiaqi and Li, Weize and Zang, Yujie and Deng, Haoyuan and Liu, Haichao and Jiang, Puming and Huang, Huang and Yu, Peiqi and Ding, Zihan and Li, Quanyi and Li, Zeyi and Li, Jiayi and Chen, Yanzhe and Pan, Yiyuan and Li, Shangtao and Cen, Siyuan and Duan, Haoyi and Gao, Chen and Jia, Jindou and Li, Jiachen and Zhao, Zhigen and Li, Kaixin and Lin, Kevin Qinghong and Ma, Kevin Yuchen and Xiao, Anxing and Yu, Cunjun and Chen, Kaiyuan and Lai, Yongxi and Xie, Shuangyu and Zhang, Xiaopan and Zhao, Haoyu and Yoo, Uksang and Wang, Zehao and Zheng, Yuhang and Zhu, Xinyue and Zhou, Kaichen and Wei, Zhenyu and Shou, Mike Zheng and Wang, Ziwei and Wu, Yan and Ding, Mingyu and Xu, Zhuo and Li, Jiachen and Du, Yilun and Zhu, Yuke and Wu, Jiajun and Hsu, David and Goldberg, Ken and Yang, Jianfei and Yan, Shuicheng},
  journal={arXiv preprint arXiv:2611.39431},
  year={2026}
}`,
});

// Publications include technical reports. Selected view: tech reports first (newest first), then selected papers.
const REPORTS = PUBS.filter((p) => p.type === "report").sort((a, b) => b.date.localeCompare(a.date));
const PAPERS = PUBS.filter((p) => p.type !== "report");
const SELECTED_ORDER = ["hynomas", "worldoracle", "videogenagent", "ctrlvi", "worldscore", "wonderworld", "wonderjourney"];
const SELECTED = SELECTED_ORDER.map((id) => PUBS.find((p) => p.id === id)).filter((p) => p && p.selected);
// Topic view: one research story — generate, control, evaluate world models — plus earlier work.
// A paper may appear under more than one topic; within a topic, papers follow PUBS_BY_DATE order.
const TOPICS = [
  { key: "generation", label: "World Generation",
    desc: "From a single image to explorable, interactive 3D and video worlds.",
    ids: ["hynomas", "wonderworld", "wonderjourney"] },
  { key: "control", label: "Controllable & Agentic Video Generation",
    desc: "Making video generators follow precise instructions, through probabilistic inference and tool-using agents.",
    ids: ["videogenagent", "ctrlvi"] },
  { key: "evaluation", label: "Evaluating World Models",
    desc: "Benchmarks grounded in real-world executions and source data, not just visual quality.",
    ids: ["worldoracle", "plotground", "worldarena2", "worldscore"] },
  { key: "robotics", label: "Robotics & Embodied AI",
    desc: "World models and agents for robots, evaluated against real-world executions.",
    ids: ["roboagentlab", "worldoracle", "worldarena2"] },
  { key: "multimodal", label: "Multimodal Learning",
    desc: "Earlier work on multimodal adaptation, vision transformers, and recommender systems.",
    ids: ["dgsct", "lape", "tpg", "beyond"] },
];
const LINK_ORDER = ["Report", "Paper", "Website", "Thread", "Code", "Dataset", "Demo"];
// All view: newest first. `date` = arXiv v1 for preprints / tech reports, conference start date otherwise.
const PUBS_BY_DATE = [...PUBS].sort((a, b) => b.date.localeCompare(a.date));
SITE.scholar = "https://scholar.google.com/citations?user=zGkZW-UAAAAJ";

const TAGS = { "3d": "3D World Generation", video: "Video Synthesis", benchmark: "Evaluation", multimodal: "Multimodal Learning" };

const EXPERIENCE = [
  { org: "AgiBot", role: "Research Intern", place: "Shanghai", time: "2026.5 – 2026.9",
    focus: "World Model Benchmark",
    logo: "images/logos/agibot-icon.png" }, // icon cropped from the official logo
  { org: "Tencent Hunyuan", role: "Research Intern", place: "California", time: "2026.1 – 2026.5",
    focus: "World Models and Video Generation",
    logo: "images/logos/hunyuan.png" },
];

const TEACHING = [
  { course: "CS224R: Deep Reinforcement Learning", term: "Spring 2025", school: "Stanford University",
    url: "https://cs224r.stanford.edu/spring_2025/", img: "images/cs224r.png" },
  { course: "CS248A: Computer Graphics: Rendering, Geometry, and Image Manipulation", term: "Winter 2025",
    school: "Stanford University", url: "https://gfxcourses.stanford.edu/cs248a/winter25/courseinfo", img: "images/cs248a.png" },
];

const SERVICE = "ICLR (2025, 2026, 2027), NeurIPS (2026), NeurIPS D&B (2025), ICCV (2025), CVPR (2027), CVPR Workshop VisCon (2025), ICML (2027), RSS (2027)";

const EDUCATION = [
  { school: "Princeton University", degree: "Ph.D. in Computer Science", years: "2026 –", logo: null },
  { school: "Stanford University", degree: "M.S. in Electrical Engineering", years: "2023 – 2025", logo: "images/SU_Seal_Red.png" },
  { school: "Zhejiang University", degree: "B.Eng. in Computer Science, Chu Kochen Honors College", years: "2019 – 2023", logo: "images/zju.png" },
];

const AWARDS = [
  { name: "Gordon Wu Fellowship, Princeton University", year: 2026 },
  { name: "National Scholarship, Ministry of Education of P.R. China (top 0.2% nationwide)", year: 2022 },
];

// ---------- helpers shared by templates ----------
function renderAuthors(authors) {
  return authors.map((a) => {
    const star = a.equal ? "*" : "";
    if (a.me) return `<strong class="me">${a.name}${star}</strong>`;
    return `${a.name}${star}`; // co-authors shown as plain text (urls kept in A above, unused)
  }).join(", ");
}
// Long author lists (tech reports): first 3, …, me, …, last, "(N authors)" toggle to expand.
function renderAuthorsCompact(authors, max = 10) {
  if (authors.length <= max) return renderAuthors(authors);
  const i = authors.findIndex((a) => a.me), n = authors.length;
  const pick = [0, 1, 2, i, n - 1].filter((v, k, arr) => v >= 0 && arr.indexOf(v) === k).sort((a, b) => a - b);
  const short = pick.map((v, k) => (k && v - pick[k - 1] > 1 ? "…, " : "") + renderAuthors([authors[v]])).join(", ");
  return `<span class="au-short">${short} <button class="au-more" onclick="this.parentNode.hidden=true;this.parentNode.nextElementSibling.hidden=false">(${n} authors)</button></span><span hidden>${renderAuthors(authors)}</span>`;
}
function renderMedia(p, cls = "") {
  return p.media.endsWith(".mp4")
    ? `<video class="${cls}" src="${p.media}" muted autoplay loop playsinline preload="metadata"></video>`
    : `<img class="${cls}" src="${p.media}" alt="${p.title}" loading="lazy">`;  // natural aspect ratio, like the original site
}
function copyBibtex(id, btn) {
  const p = PUBS.find((x) => x.id === id);
  navigator.clipboard.writeText(p.bibtex).then(() => {
    const t = btn.textContent; btn.textContent = "Copied!";
    setTimeout(() => (btn.textContent = t), 1200);
  });
}
