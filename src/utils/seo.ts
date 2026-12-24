import { SITE } from '../config';

export const OG_IMAGE = {
  url: new URL('/og.png', SITE.url).href,
  width: 1200,
  height: 630,
  alt: `${SITE.name} — 软件测试知识库与零基础教材`,
};

const SECTION_MAP: Record<string, string> = {
  '/learn/': '教材地图',
  '/tasks/': '按任务找方法',
  '/career/': '岗位与转岗指南',
  '/skills/': '能力矩阵',
  '/tools/': '工具箱',
  '/resources/': '资料下载',
  '/glossary/': '术语表',
  '/examples/': '示例库',
  '/changelog/': '更新记录',
  '/about/': '关于这本手册',
  '/license/': '版权与转载许可',
  '/support/': '联系与支持',
  '/ai-tutor/': 'AI 教学提示词',
  '/cases/': '实战案例',
};

export function breadcrumbJsonLd(pathname: string, pageName: string): Record<string, unknown> | null {
  if (pathname === '/') return null;
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const items: { name: string; item: string }[] = [{ name: '首页', item: new URL('/', SITE.url).href }];

  const section = Object.keys(SECTION_MAP).find((s) => normalized.startsWith(s));
  let leafName = pageName;

  if (section) {
    if (normalized === section) {
      leafName = SECTION_MAP[section]!;
    } else {
      items.push({ name: SECTION_MAP[section]!, item: new URL(section, SITE.url).href });
    }
  }

  if (!section) return null;
  items.push({ name: leafName, item: new URL(normalized, SITE.url).href });

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: it.name,
      item: it.item,
    })),
  };
}

export function organizationRef(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    logo: new URL('/favicon.svg', SITE.url).href,
  };
}

export function copyrightHolderRef(): Record<string, unknown> {
  return {
    '@type': 'Person',
    name: SITE.author,
    alternateName: 'seanwalter',
    url: SITE.blogUrl,
  };
}
