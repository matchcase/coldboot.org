#import "template.typ": *

#show: resume-init

#resume-header(
  firstname: "Sarthak",
  lastname: "Shah",
  subtitle: "AI Security, Agent Systems & ML Research",
  email: "shahsarthakw@gmail.com",
  website: "coldboot.org",
  linkedin: "sarthak-shah-sos",
  github: "matchcase",
)

= Experience

#resume-entry(
  organization: "Citadel AI",
  title: "Security Engineer",
  date: "May 2026 -- Present",
  location: "Tokyo, Japan",
  description: [
    - Red-team AI applications and evaluate how LLMs respond to adversarial inputs.
    - Use these evaluations to identify gaps in security controls and harden AI systems.
  ],
)

#resume-entry(
  organization: "Japan AI, Inc.",
  title: "Platform Engineer",
  date: "Nov 2025 -- Apr 2026",
  location: "Tokyo, Japan",
  description: [
    - Cut agent tool lookup latency from seconds to milliseconds with a lemmatization-based search tokenizer.
    - Built coding agents and a real-time voice pipeline with sub-second latency.
    - Fixed access control, billing, caching and concurrency bugs across the agent platform.
  ],
)

#resume-entry(
  organization: "Mercari, Inc.",
  title: "Security Engineering Intern",
  date: "May 2024 -- Jul 2024",
  location: "Tokyo, Japan",
  description: [
    - Deployed network scan detection using honeypots and millions of firewall log entries across multiple offices.
    - Built BigQuery views to track devices during incident response and deployed log filters to GKE with Terraform.
  ],
)

#resume-entry(
  organization: "GeneNetwork",
  title: "Software Developer (part-time)",
  date: "Nov 2023 -- Jan 2025",
  location: "Remote",
  description: [
    - Built Manhattan and QTL plots for large genetic association datasets in Python and Scheme compiled to WebAssembly.
  ],
)

#resume-entry(
  organization: "BITS Pilani HPC Lab",
  title: "Teaching Assistant, Systems Administration",
  date: "Jan 2023 -- May 2024",
  location: "Hyderabad, India",
  description: [
    - Administered Sharanga’s 42 compute nodes and 6 GPU nodes. Automated provisioning and recovery with Ansible.
  ],
)

#resume-entry(
  organization: "GNU Guix",
  title: "Google Summer of Code Contributor",
  date: "May 2023 -- Sep 2023",
  location: "Remote",
  description: [
    - Wrote a Scheme library for package maintainers to expose build options without modifying the Guix build system.
  ],
)

= Selected Independent Research & Open-Source Systems

#resume-summary[_All publications and open-source research are independent of Citadel AI._]

#resume-project(
  name: "memlambda",
  url: "https://github.com/matchcase/memlambda",
  detail: "Refinement-typed tool IR with static brand and taint checks at declared SQL sinks, plus ATMS belief revision (OCaml and Python). 1,000+ tests and a claim ledger documenting open proof obligations.",
)

#resume-project(
  name: "nom",
  url: "https://github.com/matchcase/nom",
  detail: "Cache-native coding agent runtime in Chez Scheme. Uses continuation-passing style (CPS), SQLite persistence and a Rust terminal interface built with Ratatui.",
)

#resume-project(
  name: "Agent Tooling Suite",
  url: "https://github.com/matchcase/buildq",
  detail: [Rust CLIs that run without a daemon. #link("https://github.com/matchcase/buildq")[*buildq*] queues builds across coding agents, #link("https://github.com/matchcase/skid")[*skid*] reconciles skills and MCP servers with a declarative configuration, and #link("https://github.com/matchcase/perpetual-stew")[*perpetual-stew*] (stew) updates and tests agent-built tools.],
)

#resume-project(
  name: "Independent ML Theory Preprints",
  detail: [#link("https://coldboot.org/papers/bounded-reweighting.pdf")[*How Much Reweighting Does Attention Compression Need?*] gives tight rates for bounded reweighting and a deterministic polynomial-time reduction to rational signing. #link("https://coldboot.org/papers/one-bit-per-reserved-site.pdf")[*One Bit per Reserved Site*] finds a schedule log-support threshold for parallel sampling after rejection and a reverse-KL transition.],
)

#resume-project(
  name: "plato-oversight",
  url: "https://github.com/matchcase/plato-oversight",
  detail: "Studies adversarial and geometric limits of oversight across models using their internal representations.",
)

#resume-project(
  name: "ToothAche & GNU Guix",
  detail: "Bluetooth L2CAP fuzzer with a Mamba state space model and reinforcement learning (Oxford) and compile-time parameterized packages (GSoC ’23).",
)

#resume-project(
  name: "TileEx",
  url: "https://github.com/matchcase/TileEx",
  detail: [Go tool that extracts tiling patterns by frequency analysis (66 GitHub stars). Also contributed OpenRouter support and custom jailbreak templates to *langcheck*.],
)

= Education & Certifications

#resume-education(
  institution: "University of Oxford",
  degree: "Recognized Student, Department of Computer Science",
  date: "Jan 2025 -- Jul 2025",
  location: "Oxford, UK",
  detail: "Developed ToothAche under Prof. Kasper Rasmussen to study Bluetooth protocol fuzzing.",
)

#resume-education(
  institution: "BITS Pilani",
  degree: "MSc Mathematics (Hons.), Minor in Computing & Intelligence",
  date: "2021 -- 2025",
  location: "Hyderabad, India",
)

#resume-achievement(title: "CompTIA Security+", date: "Oct 2024")

= Skills

#resume-skills(
  ("Languages", "Python, OCaml, Scheme, Rust, Go, C/C++, Bash, CUDA"),
  ("Security & ML", "LLM evaluation, red-teaming, fuzzing, threat detection, incident response, PyTorch, JAX, NumPy"),
  ("Infrastructure", "Linux, GCP, Azure, Terraform, Kubernetes, Ansible, Docker, SQLite"),
  ("Communication", "English (fluent), Japanese (near-native spoken)"),
)

= Selected Awards

#resume-achievement(title: "Winner", detail: "IIT Goa’s Cepheus CTF", date: "2023")
#resume-achievement(title: "Runner-up", detail: "IIT Hyderabad’s Enigma cipher-cracking contest", date: "2023")
