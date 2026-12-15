import { cp, mkdir, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, posix, resolve, sep } from 'node:path';
import { profile, experience, education, skills } from '../content/profile.mjs';
import { projects } from '../content/projects.mjs';
import { french } from '../content/fr.mjs';
import { labels } from './labels.mjs';

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const paragraphs = (items) => items.map((item) => `<p>${escape(item)}</p>`).join('');
const tags = (items) => items.length
  ? `<ul class="tags" role="list">${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>`
  : '';
const projectPath = (project) => `projects/${project.slug}/`;
const localizedPath = (lang, path = '') => lang === 'fr' ? 'fr/' + path : path;
const localHref = (from, to) => posix.relative(posix.dirname(from + 'index.html'), to);
const languageNames = { en: 'English', fr: 'Français' };
const base = new URL(process.env.SITE_URL || profile.siteUrl);
if (!base.pathname.endsWith('/')) base.pathname += '/';
const absolute = (path) => new URL(path, base).href;
const analyticsToken = process.env.CLOUDFLARE_WEB_ANALYTICS_TOKEN?.trim();
const analyticsScript = analyticsToken
  ? `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon="${escape(JSON.stringify({ token: analyticsToken }))}"></script>`
  : '';

const nav = [['about', 'about'], ['projects', 'projects'], ['experience', 'experience'], ['education', 'educationSkills'], ['hobbies', 'hobbies'], ['contact', 'contact']];

function page({ lang, title, description, route = '', body, type = 'website' }) {
  const text = labels[lang];
  const otherLang = lang === 'en' ? 'fr' : 'en';
  const path = localizedPath(lang, route);
  const href = (dest) => localHref(path, dest);
  const homeHref = href(localizedPath(lang, 'index.html'));
  const sectionHref = route ? homeHref : '';
  const links = nav.map(([id, label]) => `<a href="${sectionHref}#${id}">${escape(text[label])}</a>`).join('');
  const languageLinks = Object.entries(languageNames).map(([code, name]) =>
    `<a href="${href(localizedPath(code, route + 'index.html'))}" lang="${code}" hreflang="${code}" aria-label="${name}"${lang === code ? ' aria-current="page"' : ''}>${code.toUpperCase()}</a>`
  ).join('');
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#f5f5ee">
  <title>${escape(title)}</title>
  <link rel="canonical" href="${escape(absolute(path))}">
  <link rel="alternate" hreflang="en" href="${escape(absolute(localizedPath('en', route)))}">
  <link rel="alternate" hreflang="fr" href="${escape(absolute(localizedPath('fr', route)))}">
  <link rel="alternate" hreflang="x-default" href="${escape(absolute(route))}">
  <link rel="icon" href="${href('favicon.svg')}" type="image/svg+xml">
  <link rel="stylesheet" href="${href('styles.css')}">
  ${route ? '' : `<script defer src="${href('sections.js')}"></script>`}
  <meta property="og:type" content="${type}">
  <meta property="og:locale" content="${text.locale}">
  <meta property="og:locale:alternate" content="${labels[otherLang].locale}">
  <meta property="og:site_name" content="${escape(profile.name)}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${escape(absolute(path))}">
  <meta property="og:image" content="${escape(absolute('social.png'))}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escape(profile.name)} · ${escape(labels.en.discipline)}">
  <meta name="twitter:card" content="summary_large_image">
</head>
<body>
  <a class="skip" href="#main">${escape(text.skip)}</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="${homeHref}" aria-label="${escape(text.home)} · ${escape(profile.name)}"><span class="monogram" aria-hidden="true">LF</span><span>${escape(profile.name)}</span></a>
      <nav class="main-nav" aria-label="${escape(text.mainNav)}">${links}</nav>
      <nav class="language-switch" aria-label="${escape(text.switchLanguage)}">${languageLinks}</nav>
    </div>
  </header>
  ${body}
  <footer class="footer"><div class="shell footer-inner"><span>${escape(profile.name)} <span aria-hidden="true">/</span> ${escape(text.portfolio)}</span><a href="${sectionHref}#contact">${escape(text.contact)}</a></div></footer>
${analyticsScript ? `  ${analyticsScript}\n` : ''}</body>
</html>
`;
}

function mediaItem(item, href, lang) {
  const localized = lang === 'fr' ? { ...item, ...item.fr } : item;
  const source = escape(href(localized.src));
  if (item.type === 'video') {
    const poster = item.poster ? ` poster="${escape(href(item.poster))}"` : '';
    const captions = item.captions
      ? `<track kind="captions" src="${escape(href(item.captions))}" srclang="en" label="English">`
      : '';
    return `<video controls playsinline preload="none"${poster} aria-label="${escape(localized.label)}"><source src="${source}">${captions}<a href="${source}">${escape(labels[lang].video)}</a></video>`;
  }
  const sources = item.variants?.length
    ? ` srcset="${item.variants.map(({ src, width }) => `${escape(href(src))} ${width}w`).join(', ')}" sizes="(max-width: 720px) 90vw, 680px"`
    : '';
  return `<img src="${source}"${sources} width="${item.width}" height="${item.height}" alt="${escape(localized.alt)}" loading="lazy" decoding="async">`;
}

function mediaFigure(item, href, lang, { className = '', link = false } = {}) {
  const localized = lang === 'fr' ? { ...item, ...item.fr } : item;
  const { title, caption } = localized;
  const captionLanguage = lang === 'fr' && !item.fr?.caption ? ' lang="en"' : '';
  const media = mediaItem(item, href, lang);
  const figureContent = link && item.type === 'image'
    ? `<a class="figure-link" href="${escape(href(localized.src))}" aria-label="${escape(labels[lang].viewImage)} ${escape(title ?? caption ?? localized.alt)}">${media}</a>`
    : media;
  return `<figure${className ? ` class="${className}"` : ''}>${figureContent}${title || caption ?
    `<figcaption${captionLanguage}>${title ? `<strong>${escape(title)}</strong>` : ''}${caption ? escape(caption) : ''}</figcaption>` : ''}</figure>`;
}

function gallery(items, href, lang, wide = false) {
  if (!items.length) return '';
  return `<div class="gallery${wide ? ' gallery--wide' : ''}">${items.map((item) =>
    mediaFigure(item, href, lang, { link: wide })
  ).join('')}</div>`;
}

function mediaDisclosure(title, content) {
  return `<details class="media-details"><summary>${escape(title)}</summary>${content}</details>`;
}

function comparisonExample({ title, caption, rows, explanation }) {
  const [first, ...others] = rows;
  const mismatches = first.map((value, i) => others.some((row) => row[i] !== value));
  const body = rows.map(([label, ...values]) => {
    const cells = values.map((value, i) =>
      `<td${mismatches[i + 1] ? ' class="mismatch"' : ''}>${escape(value)}</td>`
    ).join('');
    return `<tr><th scope="row">${escape(label)}</th>${cells}</tr>`;
  }).join('');
  return mediaDisclosure(title, `<table class="comparison">
    <caption>${escape(caption)}</caption>
    <tbody>${body}</tbody>
  </table><p>${escape(explanation)}</p>`);
}

function schematic(project, text) {
  return `<figure class="schematic">
    <figcaption class="schematic-caption">${escape(text.workflow)}</figcaption>
    <ol class="signal" role="list">${project.schematic.map((step) => `<li><span class="node-port" aria-hidden="true"></span>${escape(step)}</li>`).join('')}</ol>
  </figure>`;
}

function entryHeader(title, subtitle, meta, { href, detail, level = 3 } = {}) {
  const heading = href ? `<a href="${escape(href)}">${escape(title)}</a>` : escape(title);
  return `<header class="entry-header">
    <div><h${level}>${heading}</h${level}><p class="entry-subtitle">${escape(subtitle)}</p></div>
    <p class="entry-meta">${escape(meta)}${detail ? ` <span class="entry-meta-detail">${escape(detail)}</span>` : ''}</p>
  </header>`;
}

function projectEntry(project) {
  return `<article class="entry">
    ${entryHeader(project.title, project.field, project.context, {
      href: projectPath(project) + 'index.html', detail: project.status,
    })}
    <p>${escape(project.summary)}</p>
  </article>`;
}

function homeSection(id, title, content) {
  return `<details class="home-section" id="${id}">
    <summary><h2>${escape(title)}<span class="section-toggle" aria-hidden="true"></span></h2></summary>
    <div class="section-content">${content}</div>
  </details>`;
}

function termList(entries) {
  return `<dl class="term-list">${entries.map(([label, details]) =>
    `<div><dt>${escape(label)}</dt><dd>${escape(details)}</dd></div>`
  ).join('')}</dl>`;
}

function resumeLinks(href, lang) {
  const order = lang === 'fr' ? ['fr', 'en'] : ['en', 'fr'];
  return order.filter((code) => profile.resumes[code]).map((code) =>
    `<a class="resume-link" href="${escape(href(profile.resumes[code]))}" hreflang="${code}" download>${escape(labels[lang].resume)} (${code.toUpperCase()})</a>`
  ).join('');
}

function home(lang, { profile, experience, education, skills, projects }) {
  const text = labels[lang];
  const href = (dest) => localHref(localizedPath(lang), dest);
  const body = `<main id="main" tabindex="-1">
    <section class="hero shell${profile.heroPhoto ? ' hero--with-portrait' : ''}" aria-labelledby="name">
      <div class="hero-intro">
        <div class="hero-copy">
          <p class="eyebrow hero-label">${escape(profile.role)}</p>
          <h1 id="name">${escape(profile.name)}</h1>
          <p class="hero-discipline">${escape(text.discipline)}</p>
          <p class="intro">${escape(profile.intro)}</p>
          <div class="actions">
            <a class="button primary" href="#projects">${escape(text.explore)}</a>
            ${resumeLinks(href, lang)}
          </div>
        </div>
        ${profile.heroPhoto ? `<figure class="hero-photo">${mediaItem(profile.heroPhoto, href, lang)}</figure>` : ''}
      </div>
      <aside class="profile-panel" aria-label="${escape(text.internshipLinks)}">
        <p class="eyebrow panel-label"><span class="status-dot"></span> ${escape(text.seeking)}</p>
        <p class="availability">${escape(profile.availability)}</p>
        <p class="mobility">${escape(profile.mobility)}</p>
        <div class="panel-detail">
          <span>${escape(text.specialization)}</span>
          <strong>${escape(profile.specialization)}</strong>
          <span>${escape(profile.specializationAreas)}</span>
        </div>
        <div class="profile-links"><a href="mailto:${escape(profile.email)}">${escape(text.email)}</a><a href="${escape(profile.linkedin)}">LinkedIn</a><a href="${escape(profile.github)}">GitHub</a></div>
      </aside>
    </section>
    <div class="shell home-sections">
      ${homeSection('about', text.about, `<div class="about-content">
        ${paragraphs(profile.about)}
        <ul class="languages" role="list" aria-label="${escape(text.languages)}">${profile.languages.map((language) => `<li>${escape(language)}</li>`).join('')}</ul>
        <div class="involvement"><h3>${escape(text.involvement)}</h3><p>${escape(profile.involvement)}</p></div>
      </div>`)}
      ${homeSection('projects', text.projects, projects.map(projectEntry).join(''))}
      ${homeSection('experience', text.experience, experience.map((job) => `<article class="entry"${job.id ? ` id="${escape(job.id)}"` : ''}>
        ${entryHeader(job.role, job.organization, job.period, { detail: job.location })}
        <p>${escape(job.description)}</p>
        ${job.contributions?.length ? `<ul class="contributions">${job.contributions.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>` : ''}
        ${tags(job.tools)}
        ${job.example ? comparisonExample(job.example) : ''}
        ${gallery(job.media, href, lang, job.media.length > 1)}
        ${documentLinks(job.documents, href)}
      </article>`).join(''))}
      ${homeSection('education', text.educationSkills, `
        <h3 class="subsection-title">${escape(text.education)}</h3>
        <div>${education.map((item) => `<article class="entry">
          ${entryHeader(item.institution, item.degree, item.period, { level: 4 })}
          <p>${escape(item.description)}</p>
        </article>`).join('')}</div>
        <div class="skills-list"><h3 class="subsection-title">${escape(text.skills)}</h3>${termList(skills)}</div>
      `)}
      ${homeSection('hobbies', text.hobbies, termList(profile.hobbies) + gallery(profile.hobbyPhotos ?? [], href, lang, true))}
      ${homeSection('contact', text.contact, `<a class="contact-email" href="mailto:${escape(profile.email)}">${escape(profile.email)}</a>
        <div class="profile-links"><a href="${escape(profile.linkedin)}">LinkedIn</a><a href="${escape(profile.github)}">GitHub</a></div>`)}
    </div>
  </main>`;
  return page({ lang, title: `${profile.name} | ${text.discipline}`, description: profile.description, body });
}

function projectPage(lang, project, next) {
  const text = labels[lang];
  const route = projectPath(project);
  const href = (dest) => localHref(localizedPath(lang, route), dest);
  const projectsHref = href(localizedPath(lang, 'index.html')) + '#projects';
  const repo = project.repository?.visibility === 'public'
    ? `<a class="button secondary" href="${escape(project.repository.url)}">${escape(text.repository)}</a>`
    : project.repository?.visibility === 'private' ? `<p class="repo-note">${escape(text.privateRepo)}</p>` : '';
  const dataSource = project.dataSource;
  const attribution = dataSource ? `<p class="data-source">${escape(text.dataSource)} <a href="${escape(dataSource.url)}">${escape(dataSource.name)}</a> · <a href="${escape(dataSource.licenseUrl)}">${escape(dataSource.license)}</a></p>` : '';
  const documents = documentLinks(project.documents, href);
  const cover = project.media.find((item) => item.src === project.cover);
  const projectMedia = project.media.filter((item) => item !== cover);
  const mediaTitle = project.mediaTitle ?? text.projectMedia;
  const collapsibleMedia = project.mediaLayout === 'details';
  const mediaBody = gallery(projectMedia, href, lang, collapsibleMedia) + attribution;
  const mediaGroups = (project.mediaGroups ?? []).map(({ title, media }) =>
    mediaDisclosure(title[lang], gallery(media, href, lang, true))
  ).join('');
  const body = `<main class="shell detail-page" id="main" tabindex="-1">
    <nav class="breadcrumbs" aria-label="${escape(text.breadcrumb)}"><a href="${projectsHref}">${escape(text.projects)}</a><span aria-hidden="true">/</span><span aria-current="page">${escape(project.title)}</span></nav>
    <header class="detail-heading${cover ? ' detail-heading--with-cover' : ''}">
      <div class="detail-intro">
        <p class="eyebrow">${escape(project.field)}</p>
        <h1>${escape(project.title)}</h1>
        <p class="detail-summary">${escape(project.summary)}</p>
        <div class="detail-meta"><span>${escape(project.context)}</span>${project.status ? `<span><span class="status-dot"></span>${escape(project.status)}</span>` : ''}</div>
      </div>
      ${cover ? mediaFigure(cover, href, lang, { className: 'project-cover', link: true }) : ''}
    </header>
    <div class="detail-grid">
      <div class="article-copy">
        ${project.sections.map(([label, value]) => `<section><h2>${escape(label)}</h2><p>${escape(value)}</p></section>`).join('')}
        ${project.results.length ? `<section><h2>${escape(text.results)}</h2>${paragraphs(project.results)}</section>` : ''}
        ${collapsibleMedia ? '' : projectMedia.length ? `<section><h2>${escape(mediaTitle)}</h2>${mediaBody}</section>` : attribution}
        ${documents ? `<section><h2>${escape(text.documents)}</h2>${documents}</section>` : ''}
        ${project.snippets.length ? `<section><h2>${escape(text.code)}</h2>${project.snippets.map(({ label, code }) => `<h3>${escape(label)}</h3><pre tabindex="0"><code>${escape(code)}</code></pre>`).join('')}</section>` : ''}
      </div>
      <aside class="detail-aside">${schematic(project, text)}<h2>${escape(text.methods)}</h2>${tags(project.tools)}${repo}</aside>
    </div>
    ${mediaGroups}
    ${collapsibleMedia && projectMedia.length ? mediaDisclosure(mediaTitle, mediaBody) : ''}
    <nav class="project-nav" aria-label="${escape(text.projectNav)}"><a href="${projectsHref}">${escape(text.allProjects)}</a><a href="${href(localizedPath(lang, projectPath(next) + 'index.html'))}"><span>${escape(text.nextProject)}</span>${escape(next.title)}</a></nav>
  </main>`;
  return page({ lang, title: `${project.title} | ${profile.name}`, description: project.summary, route, body, type: 'article' });
}

async function validateAsset(asset) {
  if (!asset) return;
  const root = resolve('public/media');
  const file = resolve('public', asset);
  if (!file.startsWith(root + sep) || !(await stat(file)).isFile()) throw new Error(`Invalid media path: ${asset}`);
}

function documentLinks(documents, href) {
  if (!documents?.length) return '';
  const links = documents.map(({ src, title, lang }) =>
    `<li><a class="button secondary" href="${escape(href(src))}" hreflang="${escape(lang)}" type="application/pdf">${escape(title)} (PDF)</a></li>`
  ).join('');
  return `<ul class="document-list" role="list">${links}</ul>`;
}

async function validateMedia(item) {
  if (!item.src) throw new Error('Media requires a source');
  await Promise.all([validateAsset(item.src), validateAsset(item.fr?.src)]);
  if (item.type === 'video') {
    if (!item.label) throw new Error('Video requires an accessible label');
    await Promise.all([validateAsset(item.poster), validateAsset(item.captions)]);
  } else {
    if (item.type !== 'image' || !item.alt || !Number.isInteger(item.width) || item.width < 1 ||
        !Number.isInteger(item.height) || item.height < 1) throw new Error('Image requires alt text and positive dimensions');
    for (const variant of item.variants ?? []) {
      if (!variant.src || !Number.isInteger(variant.width) || variant.width < 1) throw new Error('Invalid image variant');
      await validateAsset(variant.src);
    }
  }
}

async function output(path, body) {
  await mkdir(dirname(`dist/${path}`), { recursive: true });
  await writeFile(`dist/${path}`, body);
}

const slugs = new Set();
for (const project of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) throw new Error(`Invalid or duplicate project slug: ${project.slug}`);
  slugs.add(project.slug);
  if (project.cover && !project.media.some((item) => item.type === 'image' && item.src === project.cover)) {
    throw new Error(`Missing cover image in the media for ${project.slug}`);
  }
  if (project.repository?.visibility === 'public') {
    const repo = new URL(project.repository.url);
    if (repo.origin !== 'https://github.com' || !/^\/[\w.-]+\/[\w.-]+\/?$/.test(repo.pathname)) {
      throw new Error(`Invalid public repository URL for ${project.slug}`);
    }
  }
}

await Promise.all([
  ...Object.values(profile.resumes).map(validateAsset),
  ...(profile.heroPhoto ? [validateMedia(profile.heroPhoto)] : []),
  ...(profile.hobbyPhotos ?? []).map(validateMedia),
  ...[...experience, ...projects].flatMap(({ media }) => media).map(validateMedia),
  ...projects.flatMap(({ mediaGroups = [] }) => mediaGroups.flatMap(({ media }) => media)).map(validateMedia),
]);
function translated(records, translations, key) {
  return records.map((record) => {
    const translation = translations[record[key]];
    if (!translation) throw new Error(`Missing French translation for ${record[key]}`);
    const localized = { ...record, ...translation };
    if (record.example) localized.example = { ...record.example, ...translation.example };
    return localized;
  });
}

const content = {
  en: { profile, experience, education, skills, projects },
  fr: {
    profile: { ...profile, ...french.profile },
    experience: translated(experience, french.experience, 'organization'),
    education: translated(education, french.education, 'institution'),
    skills: skills.map(([key]) => {
      if (!french.skills[key]) throw new Error(`Missing French translation for ${key}`);
      return french.skills[key];
    }),
    projects: translated(projects, french.projects, 'slug'),
  },
};
const localizedPages = Object.entries(content).flatMap(([lang, site]) => [
  [localizedPath(lang), () => home(lang, site)],
  ...site.projects.map((project, index) => [
    localizedPath(lang, projectPath(project)),
    () => projectPage(lang, project, site.projects[(index + 1) % site.projects.length]),
  ]),
]);
const routes = localizedPages.map(([route]) => route);
await Promise.all(Object.values(content).flatMap(({ projects, experience }) => [...projects, ...experience].flatMap((record) =>
  (record.documents ?? []).map(async (doc) => {
    if (!doc.src?.endsWith('.pdf') || !doc.title || !labels[doc.lang]) throw new Error(`Invalid PDF entry for ${record.slug ?? record.organization}`);
    await validateAsset(doc.src);
  })
)));
await rm('dist', { recursive: true, force: true });
await cp('public', 'dist', { recursive: true, filter: (path) => !path.endsWith('.gitkeep') });
await Promise.all([
  ...localizedPages.map(([route, render]) => output(`${route}index.html`, render())),
  output('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${absolute('sitemap.xml')}\n`),
  output('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((path) => `  <url><loc>${escape(absolute(path))}</loc></url>`).join('\n')}\n</urlset>\n`),
  output('.nojekyll', ''),
]);
console.log(`Built ${routes.length} static pages in dist/`);
