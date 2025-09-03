type Link = { label: string; url: string };
type Education = { school: string; degree: string; start: string; end: string; notes?: string };
type Experience = { company: string; title: string; start: string; end: string; bullets: string[] };
type Project = { name: string; tech: string[]; summary: string; link?: string };
type Publication = { title: string; venue: string; date: string; link?: string };
type SkillGroup = { name: string; items: string[] };

export type Profile = {
  name: string;
  headline: string;
  email: string;
  phone?: string;
  location?: string;
  links: Link[];
  about: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  publications: Publication[];
  skills: SkillGroup[];
};

export const profile: Profile = {
  name: "Archana Bhatia",
  headline: "MS CS at USC. Data systems and ML",
  email: "archanam@usc.edu",
  phone: "+1 213 681 4064",
  location: "Los Angeles, CA",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/archanab7/" },
    { label: "GitHub", url: "https://github.com/Arc-B" },
    { label: "Portfolio", url: "https://arc-b.github.io/my-portfolio/" }
  ],
  about:
    "I build data systems and machine learning projects. I enjoy performance work in databases and applied ML.",
  education: [
    {
      school: "University of Southern California",
      degree: "MS Computer Science",
      start: "Jan 2024",
      end: "Dec 2025",
      notes:
        "Courses: Analysis of Algorithms, Database Systems, Deep Learning, Foundations of Data Management, Advanced Data Stores, Information Retrieval"
    },
    {
      school: "Vivekanand Education Society’s Institute of Technology",
      degree: "BE Computer Science and Engineering",
      start: "Jun 2017",
      end: "May 2021",
      notes:
        "Courses: Operating Systems, Web Technologies, Natural Language Processing, Data Mining"
    }
  ],
  experience: [
    {
      company: "Amazon Web Services Redshift",
      title: "Software Dev Engineer Intern",
      start: "Jun 2025",
      end: "Aug 2025",
      bullets: [
        "Implementing a history based optimizer in Redshift to leverage repetitive queries",
        "Optimizing query plan generation in a large distributed environment"
      ]
    },
    {
      company: "Accenture Solutions",
      title: "Software Engineer",
      start: "Jun 2021",
      end: "Dec 2023",
      bullets: [
        "Built Python and Apps Script automations that reduced manual tasks by 85 percent",
        "Delivered insights with Cloud SQL and BigQuery for a 40 percent improvement in performance",
        "Selected for TechStar 2023 in the 99th percentile",
        "Promoted within one year for delivering innovative solutions"
      ]
    }
  ],
  projects: [
    {
      name: "Redis Trie Module",
      tech: ["Redis", "C", "Python", "Docker"],
      summary:
        "Trie module with add, search, prefix search, wildcard search, and delete. Benchmarked 10 to 15 percent faster than HSet for add and search.",
      link: "https://github.com/Arc-B/Redis_Trie_Module"
    },
    {
      name: "PostgreSQL FIFO Buffer Policy",
      tech: ["PostgreSQL", "C", "Linux", "GDB", "Docker", "SQL"],
      summary:
        "Implemented FIFO with Clock Sweep in PostgreSQL and reduced buffer related query latency by 15 percent in complex workloads."
    },
    {
      name: "GeoAI Ground Level NO2 Estimation",
      tech: ["Python", "TensorFlow", "PyTorch", "XGBoost", "AWS S3", "SQL", "Pandas"],
      summary:
        "CNN LSTM models that improved RMSE over XGBoost for NO2 prediction and shipped with Docker."
    },
    {
      name: "Aerial Object Detection",
      tech: ["TensorFlow", "Keras", "OpenCV", "MATLAB", "Firebase", "Django"],
      summary:
        "MobileNet SSD models with 84 percent precision for differentiating weapons and non weapons in live videos."
    }
  ],
  publications: [
    {
      title: "Smart Drone Imaging Applications",
      venue: "International Research Journal of Engineering and Technology",
      date: "Apr 2021",
      link: "https://www.irjet.net/archives/V8/i4/IRJET-V8I4580.pdf"
    },
    {
      title: "Decentralized Energy Trading",
      venue: "International Journal of Innovative Science and Research Technology",
      date: "May 2020",
      link: "https://www.ijisrt.com/assets/upload/files/IJISRT20MAY185.pdf"
    }
  ],
  skills: [
    {
      name: "Languages",
      items: ["Python","C","C++","C#","R","Java","SQL","JavaScript","TypeScript","Perl","MATLAB","Octave","Kotlin","Swift","Ruby"]
    },
    {
      name: "Web and Databases",
      items: ["Flask","Dash","Svelte","AngularJS","React","Bootstrap","MongoDB","MySQL","NoSQL","PostgreSQL","HTML","CSS","REST API","Amazon Redshift","Redpanda"]
    },
    {
      name: "Data and ML",
      items: ["PyTorch","NumPy","Pandas","Matplotlib","scikit learn","TensorFlow","Keras","OpenCV","Hadoop","Spark","Hive","MapReduce"]
    },
    {
      name: "Cloud and DevOps",
      items: ["Git","GitHub","Bitbucket","Docker","AWS","Azure","GCP","Kubernetes","CI and CD","Unix","LaTeX","Anaconda","MS Office"]
    }
  ]
};
