// ╔═══════════════════════════════════════════════════════════════╗
// ║  template.typ                                                 ║
// ║  coldboot.org aesthetic — Inter, blue accent, clean & tight   ║
// ╚═══════════════════════════════════════════════════════════════╝

// ── Colors ────────────────────────────────────────────────────────────────
#let black    = rgb("#040404")
#let dark     = rgb("#333333")
#let mid      = rgb("#555555")
#let gray     = rgb("#666666")
#let light    = rgb("#bbbbbb")
#let accent   = rgb("#2076C1")   // coldboot.org link blue
#let rule-clr = rgb("#dddddd")

// ── Page & Typography ─────────────────────────────────────────────────────
#let resume-init(body) = {
  set document(author: "Sarthak Shah", title: "Resume")
  set page(
    paper: "us-letter",
    margin: (left: 0.5in, right: 0.5in, top: 0.45in, bottom: 0.4in),
  )
  set text(
    font: "Inter",
    weight: "regular",
    size: 9.4pt,
    fill: dark,
    lang: "en",
  )
  set par(leading: 0.5em, spacing: 0.4em, justify: false)
  set list(indent: 0.3em, body-indent: 0.3em, marker: text(size: 6pt, fill: accent)[●], spacing: 4pt)

  // Section headings — accent-colored, all-caps, tracked
  show heading.where(level: 1): it => {
    block(width: 100%, above: 14pt, below: 8pt, inset: (bottom: 3pt),
          stroke: (bottom: 0.5pt + accent))[
      #text(size: 8.6pt, weight: "bold", fill: accent, tracking: 1.5pt)[#upper(it.body)]
    ]
  }

  // Links
  show link: it => text(fill: accent)[#it]

  body
}

// ── Header ────────────────────────────────────────────────────────────────
#let resume-header(
  firstname: "",
  lastname: "",
  subtitle: "",
  email: "",
  website: "",
  linkedin: "",
  github: "",
  x: "matchescase",
) = {
  block(width: 100%, inset: (bottom: 7pt), stroke: (bottom: 1.2pt + black))[
    #text(size: 23pt, fill: black, weight: "bold")[#firstname #lastname]
    #h(1fr)
    #text(size: 11pt, fill: mid)[#subtitle]
    #v(6pt)
    #set text(size: 9pt)
    #let items = ()
    #if email != "" { items.push(link("mailto:" + email)[#email]) }
    #if website != "" { items.push(link("https://" + website)[#website]) }
    #if linkedin != "" { items.push(link("https://linkedin.com/in/" + linkedin)[in/#linkedin]) }
    #if github != "" { items.push(link("https://github.com/" + github)[github.com/#github]) }
    #if x != "" { items.push(link("https://x.com/" + x)[x.com/#x]) }
    #items.join[#h(1fr) · #h(1fr)]
  ]
}

// ── Summary ───────────────────────────────────────────────────────────────
#let resume-summary(body) = {
  v(0.1em)
  set text(size: 9.4pt, fill: mid)
  body
}

// ── Experience Entry ──────────────────────────────────────────────────────
#let resume-entry(
  title: "",
  organization: "",
  date: "",
  location: "",
  key-skills: "",
  description: [],
) = {
  block(above: 9pt, below: 5pt)[
    #grid(
      columns: (1fr, auto),
      text(weight: "bold", size: 10pt, fill: black)[#organization #h(0.4em) #text(weight: "regular", size: 9.3pt, fill: mid)[#title]],
      text(size: 8.4pt, fill: gray)[#location #h(0.3em) #text(fill: dark, weight: "medium")[#date.replace("--", "–")]],
    )
  ]
  if description != [] {
    description
  }
}

// ── Project Entry ─────────────────────────────────────────────────────────
#let resume-project(
  name: "",
  detail: "",
  url: "",
) = {
  block(above: 8pt, below: 3pt)[
    #text(weight: "semibold", size: 9.4pt, fill: black)[
      #if url != "" { link(url)[#name] } else { name }
    ]
    #if detail != "" {
      text(size: 9.2pt, fill: mid)[ — #detail]
    }
  ]
}

// ── Skills Grid ───────────────────────────────────────────────────────────
#let resume-skills(..pairs) = {
  let items = pairs.pos()
  grid(
    columns: (auto, 1fr),
    column-gutter: 0.6em,
    row-gutter: 4pt,
    ..items.map(pair => (
      text(weight: "semibold", size: 8.4pt, fill: accent, tracking: 0.3pt)[#upper[#pair.at(0)]],
      text(size: 9.2pt, fill: dark)[#pair.at(1)],
    )).flatten()
  )
}

// ── Achievement Line ──────────────────────────────────────────────────────
#let resume-achievement(title: "", detail: "", date: "") = {
  block(above: 8pt, below: 3pt)[
    #text(weight: "semibold", size: 9.3pt, fill: black)[#title]
    #if detail != "" {
      text(size: 9.2pt, fill: mid)[ — #detail]
    }
    #box(width: 1fr)
    #text(size: 8.4pt, fill: gray)[#date.replace("--", "–")]
  ]
}

// ── Education Entry ───────────────────────────────────────────────────────
#let resume-education(
  institution: "",
  degree: "",
  date: "",
  location: "",
  detail: "",
) = {
  block(above: 9pt, below: 5pt)[
    #grid(
      columns: (1fr, auto),
      text(weight: "bold", size: 10pt, fill: black)[#institution],
      text(size: 8.4pt, fill: gray)[#location #h(0.3em) #text(fill: dark, weight: "medium")[#date.replace("--", "–")]],
    )
    #text(size: 9.3pt, fill: mid)[#degree]
    #if detail != "" {
      linebreak()
      text(size: 9.2pt, fill: mid)[#detail]
    }
  ]
}

// ── Extracurricular Entry ─────────────────────────────────────────────────
#let resume-extra(
  title: "",
  role: "",
  date: "",
  description: [],
) = {
  block(above: 9pt, below: 5pt)[
    #grid(
      columns: (1fr, auto),
      text(weight: "bold", size: 10pt, fill: black)[#title],
      text(size: 8.4pt, fill: gray)[#date.replace("--", "–")],
    )
    #if role != "" {
      text(size: 9.3pt, fill: mid)[#role]
    }
  ]
  if description != [] {
    description
  }
}
