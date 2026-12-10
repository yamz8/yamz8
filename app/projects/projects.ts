// The projects shown on /projects. Edit this file to add, remove or reorder.
// Projects named in `featured` also appear at the top of the page, in that order.

export type Project = {
  name: string
  description: string
  /** Where the project name links to. Defaults to the GitHub repo. */
  href?: string
}

export type ProjectGroup = {
  title: string
  projects: Project[]
}

export type ProjectSection = {
  title: string
  description?: string
  groups: ProjectGroup[]
}

const github = 'https://github.com/yamz8'

export function projectHref(project: Project) {
  return project.href ?? `${github}/${project.name}`
}

export const sections: ProjectSection[] = [
  {
    title: 'Omarchy',
    description:
      'Apps, bar plugins and themes for Omarchy, the Linux desktop I live in.',
    groups: [
      {
        title: 'Apps',
        projects: [
          { name: 'omaread', description: 'A reader for PDF, EPUB, comics, Markdown and text.' },
          { name: 'omasheet', description: 'Keyboard-first spreadsheet.' },
          { name: 'scratch', description: 'One note that saves itself and is still there next time.' },
          { name: 'omapi', description: 'Send HTTP requests and read the responses.' },
          { name: 'omadiff', description: 'Show the difference between two files.' },
          { name: 'omathree', description: 'View a 3D model.' },
          { name: 'omacad', description: 'Sketch a 2D drawing in millimeters.' },
          { name: 'omafont', description: 'Design a monospaced pixel font and export one you can install.' },
          { name: 'omalift', description: 'Lift the subject out of a picture onto transparency.' },
          { name: 'omotion', description: 'A motion-film studio: QML scenes rendered to MP4 in every feed format.' },
          { name: 'screenpare', description: 'Compare an image or video across screens, pixel for pixel.' },
          { name: 'buttery', description: "Where your battery's charge went, and how the battery is aging." },
        ],
      },
      {
        title: 'Bar plugins',
        projects: [
          { name: 'newmarchy', description: "A checklist of what's new in each Omarchy release, right in the bar." },
          { name: 'omanki', description: 'Spaced-repetition flashcards, in a bar panel or fullscreen.' },
          { name: 'cloudflarechy', description: 'One Cloudflare zone in the bar: traffic, cache ratio and tunnels.' },
          { name: 'omawish', description: 'A wishlist. Send an idea to your agent now, or schedule it.' },
          { name: 'omarchy-model-benchmarks', description: 'AI model benchmark scores as graphs, with the models you use marked.' },
          { name: 'reported', description: 'Search the Omarchy issue tracker in the words you would actually use.' },
          { name: 'gitcrawlchy', description: "gitcrawl search over a local mirror of a repo's issues and PRs." },
          { name: 'omarchy-resources', description: 'CPU, memory and temperature.' },
          { name: 'pokachy', description: 'A little nudge for your Linux friends, powered by Cloudflare.' },
        ],
      },
      {
        title: 'Themes and motion',
        projects: [
          { name: 'omarchy-flight-15-theme', description: 'A theme from Starship Flight 15, with launch and catch intros.' },
          { name: 'omarchy-grandma-theme', description: 'A warm theme made in loving memory of my grandma.' },
          { name: 'themotion', description: 'Motion for Omarchy themes, made from their wallpapers.' },
          { name: 'omarchy-intros', description: 'Extra background intros for themes, downloaded on demand.' },
          { name: 'omarchy-themethrough', description: 'All 22 theme wallpapers laid on the floor, and a car to drive over them.', href: 'https://yamz8.github.io/omarchy-themethrough/' },
          { name: 'omarchy-on-film', description: 'A 35mm-style match-cut reel of the Omarchy logo on 16 surfaces.' },
        ],
      },
      {
        title: 'Extras',
        projects: [
          { name: 'omarchy-shadcn-registry', description: 'A shadcn registry of Omarchy components, blocks and themes.', href: 'https://omarchy-shadcn-registry.yamz8.com' },
          { name: 'omarchy-touchsynth', description: 'Turn your touchpad into a scale-locked polyphonic instrument.' },
          { name: 'omarchy-snake', description: 'Snake, in a bar panel or fullscreen.' },
          { name: 'rusty-rex', description: 'The offline dinosaur game, rebuilt in Rust.' },
        ],
      },
    ],
  },
  {
    title: 'Construction',
    description:
      'A suite that follows a job from the drawings to getting paid.',
    groups: [
      {
        title: 'Construction',
        projects: [
          { name: 'plumb', description: 'Quantity takeoff on drawings: lengths, areas and counts to CSV.' },
          { name: 'mortar', description: 'Estimating: price book, assemblies, markups and bid PDF.' },
          { name: 'truss', description: 'Scheduling with a drag-to-edit Gantt, critical path and MS Project XML.' },
          { name: 'lintel', description: 'A fast viewer for drawing sets, with revision compare.' },
          { name: 'gable', description: 'A native 3D viewer for IFC/BIM building models.' },
          { name: 'rafter', description: 'A daily site diary.' },
          { name: 'joist', description: 'RFI and submittal logs with a ball-in-court view.' },
          { name: 'corbel', description: 'Punch lists pinned on floor plans.' },
          { name: 'spire', description: 'Progress billing: G702/G703 pay applications, change orders, retainage.' },
        ],
      },
    ],
  },
  {
    title: 'Lab and life sciences',
    groups: [
      {
        title: 'Lab and life sciences',
        projects: [
          { name: 'seq', description: 'Open FASTA and FASTQ files fast and get the stats.' },
          { name: 'sanger', description: 'Sanger traces: chromatograms, trimming, alignment and consensus.' },
          { name: 'primer', description: 'Design and check PCR primers.' },
          { name: 'plate', description: 'Microplate layouts for plate readers and liquid handlers.' },
          { name: 'dilute', description: 'Dilutions, molarity, serial dilutions and buffer recipes.' },
          { name: 'fluor', description: 'Plan fluorophore panels against your lasers and filters.' },
          { name: 'cyto', description: 'Gate flow cytometry FCS files: dot plots, nested gates, compensation.' },
        ],
      },
    ],
  },
  {
    title: 'Health and medical',
    groups: [
      {
        title: 'Apps',
        projects: [
          { name: 'dicolens', description: 'A DICOM viewer: open a hospital CD and look through your scans.' },
          { name: 'fhir', description: 'Check FHIR R4 files and read them as a patient timeline.' },
          { name: 'human-body-simulator', description: 'An interactive 3D anatomy atlas in Three.js.' },
          { name: 'organui', description: 'Open 3D anatomy components and organ assets.' },
        ],
      },
      {
        title: 'Bar plugins',
        projects: [
          { name: 'pubmedchy', description: 'Search PubMed.' },
          { name: 'icd10chy', description: 'Look up ICD-10-CM diagnosis codes.' },
          { name: 'npichy', description: 'Look up providers in the NPI registry.' },
          { name: 'coveragechy', description: 'Search Medicare coverage determinations.' },
          { name: 'clinical-trialchy', description: 'Search and filter ClinicalTrials.gov studies.' },
          { name: 'dicomchy', description: 'Open and view DICOM studies.' },
          { name: 'dicomarchy', description: 'Browse local DICOM studies and open them in Weasis.' },
          { name: 'bioscout', description: 'Privacy-conscious healthcare and life-science discovery.' },
        ],
      },
    ],
  },
  {
    title: 'Claude Code skills',
    groups: [
      {
        title: 'Claude Code skills',
        projects: [
          { name: 'dicom-mri-skill', description: 'Analyze MRI and CT imaging end to end, with plain-language reports.' },
          { name: 'x-thread-skill', description: 'Turn a project into an X thread that sounds human.' },
          { name: 'readme-skill', description: 'Write and improve READMEs after reading the code.' },
          { name: 'repo-secret-scan-skill', description: 'Scan a repo for secrets and personal info before publishing.' },
        ],
      },
    ],
  },
  {
    title: 'Other',
    groups: [
      {
        title: 'Other',
        projects: [
          { name: 'omaforge', description: 'A self-hosted, GitHub-compatible git forge in Rust.' },
          { name: 'forgente', description: 'A small self-hosted git forge in Rust.' },
          { name: 'automountd', description: 'Automount removable drives through UDisks2.' },
          { name: 'tidelight', description: 'A small 3D ocean adventure: sail the Lantern Isles and bring their light home.' },
        ],
      },
    ],
  },
]

export const featured = [
  'newmarchy',
  'omanki',
  'dicom-mri-skill',
  'omarchy-flight-15-theme',
  'x-thread-skill',
  'cloudflarechy',
]

export function getFeaturedProjects(): Project[] {
  const all = sections.flatMap((s) => s.groups.flatMap((g) => g.projects))
  return featured.map((name) => {
    const project = all.find((p) => p.name === name)
    if (!project) throw new Error(`Featured project "${name}" is not listed`)
    return project
  })
}
