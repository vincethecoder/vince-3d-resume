// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const WORKS_EN: WorksLang = {
  title: 'Works',
  closeLabel: 'Back',
  openLabel: 'Explore',
  hint: 'Keep scrolling',
  awardsLabel: 'Awards',
  visitLabel: 'Visit site',
  detailPlaceholder: 'Details coming soon',
  phImageLabel: 'Image / Video',
  phButtonLabel: 'Link button',
  countLabel: (n) => `${n} works`,
  sections: [
    {
      id: 'safety',
      no: '01',
      title: 'Trust & Safety',
      tagline: 'Twitter / X',
      items: [
        { name: 'Freedom of Speech, Not Reach', meta: '81% less reach', slug: 'fosnr' },
        { name: 'Graduated Access', meta: 'Backend + clients', slug: 'graduated-access' },
        { name: 'Content Label Framework', meta: '−2,100 lines', slug: 'content-labels' },
        { name: 'EU “Report Illegal Content” Flow', meta: '67M+ EU users', slug: 'report-illegal-content' },
      ],
    },
    {
      id: 'navigation',
      no: '02',
      title: 'Navigation',
      tagline: 'Mapbox',
      items: [
        { name: 'CarPlay Turn-by-Turn Navigation', meta: '40M+ vehicles', slug: 'carplay-navigation' },
        { name: 'Navigation SDK CarPlay API', meta: '2 weeks → 3 days', slug: 'navigation-sdk' },
      ],
    },
    {
      id: 'banking',
      no: '03',
      title: 'Banking',
      tagline: 'Capital One',
      items: [
        { name: 'ACH & Wire Transfers', meta: '1M+ customers', slug: 'money-movement' },
        { name: 'Shared Banking Components', meta: '20+ engineers', slug: 'shared-components' },
        { name: 'Nessie JavaScript SDK', meta: 'Top contributor', slug: 'nessie-sdk' },
      ],
    },
    {
      id: 'community',
      no: '04',
      title: 'Side Projects',
      tagline: 'Community · Research',
      items: [
        { name: 'Jiu-Jitsu Competition Finder', meta: 'iOS app', slug: 'bjj-finder' },
        { name: '#KeepThemSafe', meta: 'Hack Week award', slug: 'keep-them-safe' },
        { name: 'Temporal Gene Expression Patterns', meta: 'Co-author', slug: 'gene-expression' },
      ],
    },
  ],
}

// 目前只有英文内容；中文切换隐藏，zh 复用英文
export const WORKS: Record<'zh' | 'en', WorksLang> = { en: WORKS_EN, zh: WORKS_EN }

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
export const SECTION_COVERS: Record<string, string> = {
  safety: `${import.meta.env.BASE_URL}works/covers/safety.jpg`,
  navigation: `${import.meta.env.BASE_URL}works/covers/navigation.jpg`,
  banking: `${import.meta.env.BASE_URL}works/covers/banking.jpg`,
  community: `${import.meta.env.BASE_URL}works/covers/community.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
