// Edit this file to update research areas and publications.
// Only preprints and published work go here; in-progress projects stay off the site.
// themes: research areas plus the Earlier Work archive. Topics describe cross-cutting methods.
// date: optional "YYYY-MM[-DD]" of the conference; orders Selected Work on the home page
// authors may be "" if not yet public; links render in a fixed order: paper, code, website, demo, data, case, award

window.AREAS = {
  "sim": {
    "n": "01",
    "name": "Human and Social Simulation",
    "q": "How well can AI agents model the behavior of individuals and communities?",
    "d": "We compare simulated decisions, personality traits, and political beliefs with observations from real people. We study where these simulations succeed and whose perspectives they miss.",
    "projects": {
      "C11": "HugAgent",
      "WP5": "SocialSim Arena",
      "C4": "CommunityLM",
      "C6": "PersonaLLM"
    }
  },
  "work": {
    "n": "02",
    "name": "AI for Work and Communication",
    "q": "How does delegating tasks to AI change how people work and communicate?",
    "d": "We study how agents influence hiring decisions and how people use AI to practice facilitation, make sense of competing viewpoints, and communicate across political divides.",
    "projects": {
      "W8": "HireAgent",
      "W7": "FaciliTrain",
      "C10": "StoryWeave",
      "W6": "BridgeDict"
    }
  },
  "health": {
    "n": "03",
    "name": "AI for Health",
    "q": "How can AI help people interpret health information and navigate care?",
    "d": "We test how agents handle healthcare workflows and tailor dietary guidance. We also study how models learn from medical images and reports, and how people discuss medications online.",
    "projects": {
      "C12": "χ-Bench",
      "C9": "HealthGenie",
      "J3": "DrugPulse",
      "C3": "ConVIRT"
    }
  },
  "society": {
    "n": "04",
    "name": "AI for Society",
    "q": "How do language and AI shape whose identities are represented and who can access knowledge?",
    "d": "We examine how language models portray communities, how cultural meaning changes across languages, and how storytelling can help people understand complex legal concepts.",
    "projects": {
      "C13": "IdentityLock",
      "WP1": "ACRNames",
      "C8": "LegalStories"
    }
  },
  "earlier": {
    "name": "Earlier Work"
  }
};
window.RESEARCH_KEYS = Object.keys(AREAS).filter(k=>k!=="earlier");

window.PUBS = [
  { id:"WP5", year:2026, type:"Preprint", themes:["sim"], topics:["AI Evaluation & Benchmarks"], authors:"Chance Jiajie Li, Xuan Liu, Haoyang Shang, Xinkai Zou, Zhenze Mo, Cedegao E. Zhang, Hang Jiang", title:"Social Simulation Arena: A Prospective Benchmark for Social Simulation", venue:"Preprint", links:{paper:"https://doi.org/10.5281/zenodo.23140107", website:"https://social-simulation-arena.com", code:"https://github.com/Social-Atoms/social-sim-arena"} },
  { id:"WP1", year:2026, type:"Preprint", themes:["society"], authors:"Hang Jiang, Nanxi Liu, Tiantian Wang, Cassandra Overney, Rukun Zhang, Artemisia Luk, Diyi Yang, Deb Roy, Jad Kabbara", title:"Lost in Translation: Investigating Systematic Discrepancies between Parallel English and Chinese Names of American Chinese Restaurants", venue:"Preprint", links:{paper:"https://arxiv.org/abs/2610.35191"} },

  { id:"C13", year:2027, type:"Conference", themes:["society"], topics:["AI Evaluation & Benchmarks"], authors:"Minglu Sun, Lan Chen, Hang Jiang", title:"Knowing Is Not Telling: Identity Ossification in LLM Representations of Trans-border Communities", venue:"EACL Findings 2027", links:{paper:"https://arxiv.org/abs/2610.12610"} },
  { id:"C12", date:"2026-12", year:2026, type:"Conference", themes:["health","work"], topics:["AI Evaluation & Benchmarks"], featured:true, authors:"Haolin Chen, Deon Metelski, Leon Qi, et al., Hang Jiang, et al., Weiran Yao", title:"χ-Bench: Can AI Agents Automate End-to-End, Long-Horizon, Policy-Rich Healthcare Workflows?", venue:"NeurIPS 2026", links:{paper:"https://neurips.cc/virtual/2026/loc/atlanta/poster/139361", code:"https://github.com/actava-ai/chi-bench"} },
  { id:"C11", date:"2026-10-24", year:2026, type:"Conference", themes:["sim"], featured:true, award:"Oral", authors:"Chance Jiajie Li*, Zhenze Mo*, Yuhan Tang*, Ao Qu, Jiayi Wu, Kaiya Ivy Zhao, Yulu Gan, Jie Fan, Jiangbo Yu, Hang Jiang, Paul Pu Liang, Jinhua Zhao, Luis Alberto Alonso Pastor, Kent Larson", title:"HugAgent: A Human Simulation Benchmark for Individual-Level Reasoning", venue:"EMNLP 2026", links:{paper:"https://aclanthology.org/2026.emnlp-main.706/"} },
  { id:"C10", date:"2026-04", year:2026, type:"Conference", themes:["work","society"], featured:true, authors:"Cassandra Overney, Hang Jiang, Urooj Haider, Cassandra Moe, Jasmine Mangat, Frank Pantano, Effie G. McMillian, Paul Riggins, Nabeel Gillani", title:"Human-AI Narrative Synthesis to Foster Shared Understanding in Civic Decision-Making", venue:"CHI 2026", links:{paper:"https://dl.acm.org/doi/10.1145/3772318.3791570"} },
  { id:"C9", year:2025, type:"Conference", themes:["health"], authors:"Fan Gao, Xinjie Zhao, Ding Xia, Zhongyi Zhou, Rui Yang, Jinghui Lu, Hang Jiang, Chanjun Park, Irene Li", title:"HealthGenie: A Knowledge-Driven LLM Framework for Tailored Dietary Guidance", venue:"CIKM 2025", links:{paper:"https://dl.acm.org/doi/abs/10.1145/3746252.3761479"} },
  { id:"C8", date:"2024-08", year:2024, type:"Conference", featured:true, themes:["society"], topics:["AI Evaluation & Benchmarks"], authors:"Hang Jiang, Xiajie Zhang, Robert Mahari, Daniel Kessler, Eric Ma, Tal August, Irene Li, Alex 'Sandy' Pentland, Yoon Kim, Deb Roy, Jad Kabbara", title:"Leveraging Large Language Models for Learning Complex Legal Concepts through Storytelling", venue:"ACL 2024", links:{paper:"https://aclanthology.org/2024.acl-long.388/", code:"https://github.com/hjian42/legalstories"} },
  { id:"C7", year:2024, type:"Conference", themes:["work"], topics:["AI Evaluation & Benchmarks"], authors:"Fan Gao, Hang Jiang, Moritz Blum, Jinghui Lu, Yuang Jiang, Irene Li", title:"Large Language Models on Wikipedia-Style Survey Generation: an Evaluation in NLP Concepts", venue:"ACL Findings 2024", links:{paper:"https://aclanthology.org/2024.findings-acl.321/"} },
  { id:"C6", date:"2024-06", year:2024, type:"Conference", featured:true, themes:["sim"], topics:["AI Evaluation & Benchmarks"], authors:"Hang Jiang, Xiajie Zhang, Xubo Cao, Cynthia Breazeal, Deb Roy, Jad Kabbara", title:"PersonaLLM: Investigating the Ability of Large Language Models to Express Personality Traits", venue:"NAACL Findings 2024", links:{paper:"https://aclanthology.org/2024.findings-naacl.229/", code:"https://github.com/hjian42/PersonaLLM"} },
  { id:"C5", year:2024, type:"Conference", themes:["earlier"], topics:["Multimodal & Representation Learning"], authors:"Hang Jiang, Doug Beeferman, Weiquan Mao, Deb Roy", title:"Topic Detection and Tracking with Time-aware Document Embeddings", venue:"LREC-COLING 2024", links:{paper:"https://aclanthology.org/2024.lrec-main.1416/"} },
  { id:"C4", year:2022, type:"Conference", themes:["sim","society"], authors:"Hang Jiang, Doug Beeferman, Brandon Roy, Deb Roy", title:"CommunityLM: Probing Partisan Worldviews from Language Models", venue:"COLING 2022", links:{paper:"https://aclanthology.org/2022.coling-1.593/", code:"https://github.com/hjian42/CommunityLM"} },
  { id:"C3", year:2022, type:"Conference", themes:["health","earlier"], topics:["Multimodal & Representation Learning"], authors:"Yuhao Zhang*, Hang Jiang*, Yasuhide Miura, Christopher D. Manning, Curtis P. Langlotz", title:"Contrastive Learning of Medical Visual Representations from Paired Images and Text", venue:"MLHC 2022", links:{paper:"https://proceedings.mlr.press/v182/zhang22a.html", data:"https://github.com/yuhaozhang/convirt"} },
  { id:"C2", year:2022, type:"Conference", themes:["earlier"], topics:["AI Evaluation & Benchmarks"], authors:"Hang Jiang*, Yining Hua*, Doug Beeferman, Deb Roy", title:"Annotating the Tweebank Corpus on Named Entity Recognition and Building NLP Models for Social Media Analysis", venue:"LREC 2022", links:{paper:"http://www.lrec-conf.org/proceedings/lrec2022/pdf/2022.lrec-1.780.pdf", code:"https://github.com/social-machines/TweebankNLP"} },
  { id:"C1", year:2021, type:"Conference", themes:["earlier"], topics:["Multimodal & Representation Learning"], award:"Oral", authors:"Hang Jiang*, Sairam Gurajada*, Qiuhao Lu, Sumit Neelam, Lucian Popa, Prithviraj Sen, Yunyao Li, Alexander Gray", title:"LNN-EL: A Neuro-Symbolic Approach to Short-text Entity Linking", venue:"ACL 2021", links:{paper:"https://aclanthology.org/2021.acl-long.64/", code:"https://github.com/IBM/LNN"} },

  { id:"J3", year:2022, type:"Journal", themes:["health","society","earlier"], authors:"Yining Hua*, Hang Jiang*, Shixu Lin, Jie Yang, Joseph M. Plasek, David W. Bates, Li Zhou", title:"Exploring Time Trends and Public Opinions on COVID-19-related Therapeutics on Twitter", venue:"JAMIA 2022", links:{paper:"https://academic.oup.com/jamia/advance-article-abstract/doi/10.1093/jamia/ocac114/6625661", code:"https://github.com/ningkko/COVID-drug"} },
  { id:"J2", year:2022, type:"Journal", themes:["earlier"], topics:["Language, Cognition & Variation"], authors:"Hang Jiang, Michael C. Frank, Vivek Kulkarni, Abdellah Fourtassi", title:"Exploring Patterns of Stability and Change in Caregivers' Word Usage Across Early Childhood", venue:"Cognitive Science 2022", links:{paper:"https://onlinelibrary.wiley.com/doi/10.1111/cogs.13177", code:"https://github.com/afourtassi/change"} },
  { id:"J1", year:2020, type:"Journal", themes:["earlier"], topics:["Multimodal & Representation Learning"], authors:"Sharon Zhou, Jiequan Zhang, Hang Jiang, Torbjörn Lundh, Andrew Ng", title:"Data Augmentation with Möbius Transformations", venue:"MLST 2020", links:{paper:"https://iopscience.iop.org/article/10.1088/2632-2153/abd615/pdf", code:"https://github.com/stanfordmlgroup/mobius"} },

  { id:"W10", year:2026, type:"Workshop", themes:["sim"], topics:["AI Evaluation & Benchmarks"], authors:"Yibo Zhao, Ao Qu, Xuan Jiang, Jiahao Xu, Keane Ong, Hang Jiang, Zhaofeng Wu, Dingyi Zhuang, Yihong Tang, Kaichen Zhou, Jinhua Zhao, Paul Pu Liang", title:"ReactionBench: A Human-Anchored Benchmark for Modeling Reactions to Video", venue:"Workshop on Evaluation of Interactive Agents @ NeurIPS 2026", links:{paper:"https://openreview.net/pdf?id=c2f8Fyeify", poster:"https://neurips.cc/virtual/2026/loc/atlanta/166898"} },
  { id:"W9", year:2027, type:"Workshop", themes:[], topics:["AI Evaluation & Benchmarks"], authors:"Zhenze Mo, Hang Jiang", title:"Can Self-Improvement Improve Everywhere? What Fails First When Ground Truth Runs Out", venue:"Trust4RSI-Agent Workshop @ AAAI 2027", links:{} },
  { id:"W8", year:2026, type:"Workshop", themes:["work"], topics:["AI Evaluation & Benchmarks"], authors:"Jian Gao, Hang Jiang", title:"When Hiring Becomes Agent-Mediated: Evaluating Access and Recurrence in Two-Agent Résumé Screening", venue:"REALM Workshop @ EMNLP 2026", links:{paper:"https://aclanthology.org/2026.realm-1.44/"} },
  { id:"W7", date:"2026-10-10", year:2026, type:"Workshop", themes:["work"], featured:true, authors:"Hang Jiang, Yuanxin Zhu, Diyi Yang, Yoon Kim, Deb Roy, Jad Kabbara", title:"FaciliTrain: Practicing Facilitation Skills through AI-Simulated Group Dialogue", venue:"CSCW 2026 Companion", links:{paper:"https://dl.acm.org/doi/10.1145/3785651.3831566"} },
  { id:"W6", year:2024, type:"Workshop", themes:["work","society"], authors:"Hang Jiang*, Doug Beeferman*, William Brannon, Andrew Heyward, Deb Roy", title:"Bridging Dictionary: AI-Generated Dictionary of Partisan Language Use", venue:"CSCW 2024 Companion", links:{paper:"https://arxiv.org/abs/2407.09661v1", demo:"https://bridgingdictionary.org/"} },
  { id:"W5", year:2024, type:"Workshop", themes:["work"], authors:"William Brannon, Doug Beeferman, Hang Jiang, Andrew Heyward, Deb Roy", title:"AudienceView: AI-Assisted Interpretation of Audience Feedback in Journalism", venue:"CSCW 2024 Companion", links:{paper:"https://www.arxiv.org/abs/2407.12613", code:"https://github.com/mit-ccc/AudienceView-demo"} },
  { id:"W4", year:2024, type:"Workshop", themes:["earlier"], topics:["Multimodal & Representation Learning"], authors:"William Brannon, Wonjune Kang, Suyash Fulay, Hang Jiang, Brandon Roy, Deb Roy, Jad Kabbara", title:"ConGraT: Self-Supervised Contrastive Pretraining for Joint Graph and Text Embeddings", venue:"TextGraphs-17 @ ACL 2024", links:{paper:"https://aclanthology.org/2024.textgraphs-1.2/", code:"https://github.com/wwbrannon/congrat"} },
  { id:"W3", year:2021, type:"Workshop", themes:["earlier"], topics:["Multimodal & Representation Learning"], authors:"Doug Beeferman, Hang Jiang", title:"Topic-time Heatmaps for Human-in-the-loop Topic Detection and Tracking", venue:"DaSH Workshop @ KDD 2021", links:{paper:"https://arxiv.org/abs/2110.07337"} },
  { id:"W2", year:2020, type:"Workshop", themes:["earlier","sim"], topics:["Language, Cognition & Variation","AI Evaluation & Benchmarks"], award:"Spotlight", authors:"Hang Jiang, Xianzhe Zhang, Jinho D. Choi", title:"Automatic Text-based Personality Recognition on Monologues and Multiparty Dialogues Using Attentive Networks and Contextual Embeddings", venue:"AAAI 2020 (Student Abstract)", links:{paper:"https://cdn.aaai.org/ojs/7182/7182-13-10411-1-10-20200526.pdf", code:"https://github.com/emoryjianghang/automatic-personality-prediction"} },
  { id:"W1", year:2020, type:"Workshop", themes:["earlier"], topics:["Language, Cognition & Variation"], award:"Oral", authors:"Hang Jiang*, Haoshen Hong*, Yuxing Chen*, Vivek Kulkarni", title:"DialectGram: Automatic Detection of Dialectal Changes with Multi-geographic Resolution Analysis", venue:"SCiL 2020", links:{paper:"https://aclanthology.org/2020.scil-1.18/", code:"https://github.com/yuxingch/DialectGram"} },

  { id:"O1", year:2023, type:"Case", themes:["work"], award:"Case Centre Overall Award 2026", authors:"Andy Wu, Matt Higgins, Miaomiao Zhang, Hang Jiang", title:"AI Wars", venue:"Harvard Business School Case", links:{case:"https://hbsp.harvard.edu/product/723434-PDF-ENG", award:"https://www.thecasecentre.org/AwardsComps/winners/2026winners/AIwars"} }
];

window.NEWS = [
  ["Dec 2026", "<em>ReactionBench</em> accepted to the Workshop on Evaluation of Interactive Agents @ NeurIPS 2026."],
  ["Dec 2026", "<em>Can Self-Improvement Improve Everywhere?</em> accepted to the Trust4RSI-Agent Workshop @ AAAI 2027."],
  ["Dec 2026", "<em>Knowing Is Not Telling</em> accepted to EACL Findings 2027."],
  ["Fall 2026", "<em>HugAgent</em> accepted to EMNLP 2026 as an oral presentation."],
  ["Fall 2026", "<em>χ-Bench</em> accepted to NeurIPS 2026; Jian Gao's agent-mediated hiring paper appears at REALM @ EMNLP 2026."],
  ["Fall 2026", "Xinyi Liu joins the group as our first Ph.D. student."],
  ["Aug 2026", "Hang speaks at the Academy of Management PDW <em>Generative AI as a Window into Organizations</em>."],
  ["2026", "<em>AI Wars</em> wins the Overall Award at The Case Centre Awards and Competitions."],
  ["2026", "<em>Human-AI Narrative Synthesis</em> appears at CHI 2026."],
  ["Jan 2026", "The Human-AI Nexus Group launches at Northeastern University."]
];
