import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/vincethecoder' },
]

// 履历数据。目前只有英文；中文切换隐藏，zh 复用英文内容。
// 条数必须与 data/focusPoints.ts 的锚点数一致（当前 6），所以早期经历合并为一条。
interface ResumeGroup {
  heading?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME_EN: { title: string; entries: ResumeEntry[] } = {
  title: 'Résumé',
  entries: [
    {
      period: '2008 – 2014',
      place: 'Early Career',
      groups: [
        {
          heading: 'Compuware',
          sub: 'Systems Designer / Developer · 2013 – 2014',
          items: ['Moved 20+ BlackBerry apps to mobile web for NetJets pilots and crew, halving load times'],
        },
        {
          heading: 'Grand Valley State University',
          sub: 'Research Assistant · 2011 – 2013',
          items: ['Built a gene-expression analysis platform and co-authored the resulting paper'],
        },
        { heading: 'corePHP', sub: 'Web Applications Developer · 2008 – 2010' },
        {
          heading: 'Education',
          items: [
            'MS, Computer Information Systems · Grand Valley State University',
            'BS, Computer Information Systems · Davenport University',
          ],
        },
      ],
    },
    {
      period: '2014 – 2018',
      place: 'Capital One',
      role: 'Tech Lead, iOS Developer',
      points: [
        'Led ACH and wire transfers for 1M+ customers, improving throughput by 40%',
        'Built shared iOS components adopted by every banking feature team (20+ engineers)',
        'Designed the Nessie JavaScript SDK for the hackathon banking API',
      ],
    },
    {
      period: '2018 – 2019',
      place: 'Mapbox',
      role: 'Sr. iOS Developer, Navigation SDK',
      points: [
        'Led CarPlay turn-by-turn navigation across 40M+ vehicles and 50 OEM brands',
        'Re-engineered the CarPlay API, cutting partner integration from 2 weeks to 3 days',
        'Reduced memory use by ~25% in long navigation sessions',
      ],
    },
    {
      period: '2019 – 2025',
      place: 'Twitter / X',
      role: 'Sr. Software Developer',
      points: [
        'Led Freedom of Speech, Not Reach from concept to launch: 81% less reach on labeled posts, zero rollbacks',
        'Set technical direction for 12 engineers on content moderation for 500M+ monthly users',
        'Pioneered an accessibility-first standard that cut audit findings by 70%',
        'Mentored 4 engineers, all promoted within 18 months',
      ],
    },
    {
      period: '2024 – 2025',
      place: 'iOS Lead Essentials',
      role: 'Essential Developer Academy · Blue Belt',
      points: [
        'Completed a program in technical leadership and software architecture',
        'Built a Brazilian Jiu-Jitsu competition finder, test-first with Clean Architecture',
      ],
    },
    {
      period: '2026 – Present',
      place: 'Keep Dreams Alive',
      role: 'Independent Consultant',
      points: [
        'Led efforts to reduce critical-incident recovery time (MTTR) by 20% within 6 months, resolving data corruption in concurrent offline-to-online sync',
        "Authored a modular iOS architecture pivotal to a fintech startup's Series A due diligence, estimated to deliver features 30% faster",
        'Coached 5 underrepresented-minority-founded startups on mobile architecture, payment solutions and strategic hiring',
      ],
      groups: [{ heading: 'GitHub', sub: 'vincethecoder', links: SOCIAL_LINKS }],
    },
  ],
}
const RESUME = { en: RESUME_EN, zh: RESUME_EN }

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
