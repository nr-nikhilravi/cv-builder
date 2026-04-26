// template.js — HTML template generator for CV Builder
'use strict';

const ICONS = {
  clock: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  briefcase: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  users: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  document: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  globe: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  chart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  complete: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  layers: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  monitor: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  education: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  cert: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
};

function icon(name) { return ICONS[name] || ICONS.document; }

function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function generate(data, CSS_CONTENT, JS_CONTENT) {
  CSS_CONTENT = CSS_CONTENT || '';
  JS_CONTENT = JS_CONTENT || '';
  const d = data;
  const roleDisplay = [d.title, ...(d.subtitles || [])].join(' &bull; ');
  const fullTitle = [d.title, ...(d.subtitles || [])].join(' | ');
  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(d.name)} — ${esc(fullTitle)}</title>
    <meta name="description" content="${esc(d.name)} — ${esc(fullTitle)}. ${esc(d.tagline)}">
    <meta name="keywords" content="${esc(d.name)}, ${esc(d.title)}, ${(d.subtitles||[]).map(esc).join(', ')}, ${(d.badges||[]).map(esc).join(', ')}">
    <meta name="author" content="${esc(d.name)}">
    <meta name="robots" content="index, follow">
    ${d.seo?.canonicalUrl ? `<link rel="canonical" href="${esc(d.seo.canonicalUrl)}">` : ''}
    <meta property="og:type" content="profile">
    ${d.seo?.canonicalUrl ? `<meta property="og:url" content="${esc(d.seo.canonicalUrl)}">` : ''}
    <meta property="og:title" content="${esc(d.name)} — ${esc(fullTitle)}">
    <meta property="og:description" content="${esc(d.tagline)}">
    ${d.seo?.ogImage ? `<meta property="og:image" content="${esc(d.seo.ogImage)}">` : ''}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(d.name)} — ${esc(fullTitle)}">
    <meta name="twitter:description" content="${esc(d.tagline)}">
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "${esc(d.name)}",
      "jobTitle": "${esc(d.title)}",
      ${d.contact?.email ? `"email": "${esc(d.contact.email)}",` : ''}
      ${d.contact?.phone ? `"telephone": "${esc(d.contact.phone)}",` : ''}
      ${d.contact?.location ? `"address": {"@type":"PostalAddress","addressLocality":"${esc(d.contact.location)}"},` : ''}
      ${d.seo?.canonicalUrl ? `"url": "${esc(d.seo.canonicalUrl)}",` : ''}
      ${d.contact?.linkedinUrl ? `"sameAs": ["${esc(d.contact.linkedinUrl)}"],` : ''}
      ${d.experience?.[0] ? `"worksFor": {"@type":"Organization","name":"${esc(d.experience[0].company)}"},` : ''}
      "alumniOf": [${(d.education||[]).map(e => `{"@type":"CollegeOrUniversity","name":"${esc(e.school)}"}`).join(',')}],
      "knowsAbout": [${(d.badges||[]).map(b => `"${esc(b)}"`).join(',')}]
    }
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>${CSS_CONTENT}</style>
</head>
<body>
    <a href="#main" class="sr-only">Skip to main content</a>
    <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>

    <!-- NAVIGATION -->
    <nav class="nav" role="navigation" aria-label="Main navigation">
        <div class="nav-logo">${esc(d.initials || d.name.split(' ').map(w=>w[0]).join(''))}<span>.</span></div>
        <div class="nav-links" id="navLinks" role="menubar">
            <a href="#projects" role="menuitem">Projects</a>
            <a href="#experience" role="menuitem">Experience</a>
            <a href="#methodology" role="menuitem">Methodology</a>
            <a href="#competencies" role="menuitem">Competencies</a>
            <a href="#education" role="menuitem">Education</a>
        </div>
        <div class="nav-right">
            <button class="btn-print" onclick="window.print()" aria-label="Print or save CV as PDF">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                <span>Save PDF</span>
            </button>
            <button class="theme-toggle" data-theme-toggle aria-label="Switch to dark mode">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            </button>
            ${d.contact?.email ? `<a href="mailto:${esc(d.contact.email)}" class="btn-contact" aria-label="Contact ${esc(d.name)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg><span>Hire Me</span></a>` : ''}
            <button class="nav-hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>
        </div>
    </nav>

    <!-- HERO -->
    <header class="hero">
        <div class="hero-inner">
            <div class="hero-text">
                <div class="hero-role"><span class="hero-role-dot" aria-hidden="true"></span>${roleDisplay}</div>
                <h1 class="hero-title">${esc(d.name.split(' ')[0])}<br><span class="gold">${esc(d.name.split(' ').slice(1).join(' '))}</span></h1>
                <p class="hero-tagline">${d.summary ? d.summary.split('.').slice(0,2).join('.') + '.' : esc(d.tagline)}</p>
                <div class="hero-meta">
                    ${d.contact?.location ? `<div class="meta-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${esc(d.contact.location)}</div>` : ''}
                    ${d.contact?.email ? `<div class="meta-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg><a href="mailto:${esc(d.contact.email)}">${esc(d.contact.email)}</a></div>` : ''}
                    ${d.contact?.phone ? `<div class="meta-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.36 12 19.79 19.79 0 0 1 1.22 3.48A2 2 0 0 1 3.18 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.04a16 16 0 0 0 7.05 7.05l1.37-1.37a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>${esc(d.contact.phone)}</div>` : ''}
                    ${d.contact?.linkedinUrl ? `<div class="meta-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg><a href="${esc(d.contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${esc(d.contact.linkedin || 'LinkedIn')}</a></div>` : ''}
                </div>
                <div class="hero-badge-row" aria-label="Key specialisations">
                    ${(d.badges||[]).map(b => `<span class="badge">${esc(b)}</span>`).join('\n                    ')}
                </div>
                <div class="hero-actions">
                    ${d.contact?.email ? `<a href="mailto:${esc(d.contact.email)}" class="btn-hero btn-hero-primary"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>Contact Me</a>` : ''}
                    <button onclick="window.print()" class="btn-hero btn-hero-secondary"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>Download CV</button>
                </div>
            </div>
            <div class="hero-avatar" role="img" aria-label="${esc(d.name)} initials">${esc(d.initials || d.name.split(' ').map(w=>w[0]).join(''))}</div>
        </div>
    </header>

    <!-- IMPACT DASHBOARD -->
    ${d.impactMetrics?.length ? `
    <section class="impact-dashboard" aria-labelledby="impact-heading">
        <div class="impact-inner">
            <div class="impact-label">
                <h2 id="impact-heading">Career Impact at a Glance</h2>
                <p>Measurable outcomes across enterprise engagements</p>
            </div>
            <div class="impact-grid">
                ${d.impactMetrics.map(m => `
                <div class="impact-card">
                    <div class="impact-icon">${icon(m.icon)}</div>
                    <div class="impact-number"><span class="counter" data-target="${m.value}">0</span>${m.suffix ? `<span class="impact-suffix">${esc(m.suffix)}</span>` : ''}</div>
                    <div class="impact-desc">${esc(m.label).replace(/\n/g,'<br>')}</div>
                </div>`).join('')}
            </div>
        </div>
    </section>` : ''}

    <!-- MAIN CONTENT -->
    <main id="main" class="main-container">
        <div class="content-col">

            <!-- SUMMARY -->
            ${d.summary ? `
            <section class="section" aria-labelledby="summary-heading">
                <div class="section-label">
                    <h2 class="section-title" id="summary-heading"><span class="gold-dot" aria-hidden="true"></span>Professional Summary</h2>
                    <div class="section-label-line" aria-hidden="true"></div>
                </div>
                <div class="summary-box"><p>${d.summary}</p></div>
            </section>` : ''}

            <!-- KEY ENGAGEMENTS -->
            ${d.projects?.length ? `
            <section class="section" id="projects" aria-labelledby="projects-heading">
                <div class="section-label">
                    <h2 class="section-title" id="projects-heading"><span class="gold-dot" aria-hidden="true"></span>Key Engagements</h2>
                    <div class="section-label-line" aria-hidden="true"></div>
                </div>
                <div class="projects-grid">
                    ${d.projects.map(p => `
                    <div class="project-card${p.fullWidth ? ' project-card-full' : ''}">
                        <div class="project-client">${esc(p.client)}</div>
                        <div class="project-title">${esc(p.title)}</div>
                        <div class="project-detail"><div class="project-detail-label">Challenge</div><div class="project-detail-text">${esc(p.challenge)}</div></div>
                        <div class="project-detail"><div class="project-detail-label">BA Approach</div><div class="project-detail-text">${esc(p.approach)}</div></div>
                        <div class="project-outcome"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>${esc(p.outcome)}</div>
                    </div>`).join('')}
                </div>
            </section>` : ''}

            <!-- EXPERIENCE -->
            ${d.experience?.length ? `
            <section class="section" id="experience" aria-labelledby="exp-heading">
                <div class="section-label">
                    <h2 class="section-title" id="exp-heading"><span class="gold-dot" aria-hidden="true"></span>Experience</h2>
                    <div class="section-label-line" aria-hidden="true"></div>
                </div>
                <div class="exp-entries-wrap">
                    ${d.experience.map(exp => `
                    <article class="exp-entry">
                        <div class="exp-company-period">
                            <span class="exp-company">${esc(exp.company)}</span>
                            <span class="exp-period">${esc(exp.period)}</span>
                        </div>
                        ${exp.roles.map(role => `
                        <div class="exp-role-block">
                            <div class="exp-role-title">${esc(role.title)}${role.subtitle ? ` | ${esc(role.subtitle)}` : ''}</div>
                            <div class="exp-role-sub">${esc(role.location)}${role.period ? ` &middot; ${esc(role.period)}` : ''}</div>
                            <ul class="exp-bullets">
                                ${role.bullets.map(b => `<li>${b}</li>`).join('\n                                ')}
                            </ul>
                        </div>`).join('')}
                    </article>`).join('')}
                </div>
            </section>` : ''}

            <!-- METHODOLOGY -->
            ${d.methodology?.length ? `
            <section class="section" id="methodology" aria-labelledby="method-heading">
                <div class="section-label">
                    <h2 class="section-title" id="method-heading"><span class="gold-dot" aria-hidden="true"></span>BA Methodology</h2>
                    <div class="section-label-line" aria-hidden="true"></div>
                </div>
                <div class="methodology-flow">
                    ${d.methodology.map(m => `
                    <div class="method-step">
                        <div class="method-step-icon">${icon(m.icon)}</div>
                        <div class="method-step-title">${esc(m.title)}</div>
                        <div class="method-step-desc">${esc(m.description)}</div>
                    </div>`).join('')}
                </div>
            </section>` : ''}

            <!-- COMPETENCIES -->
            ${d.competencies?.length ? `
            <section class="section" id="competencies" aria-labelledby="comp-heading">
                <div class="section-label">
                    <h2 class="section-title" id="comp-heading"><span class="gold-dot" aria-hidden="true"></span>Core Competencies</h2>
                    <div class="section-label-line" aria-hidden="true"></div>
                </div>
                <div class="competency-grid">
                    ${d.competencies.map(c => `
                    <div class="competency-card">
                        <div class="competency-card-title">${icon(c.icon)} ${esc(c.title)}</div>
                        <ul>${c.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
                    </div>`).join('')}
                </div>
            </section>` : ''}
        </div>

        <!-- SIDEBAR -->
        <aside class="sidebar-col" aria-label="Profile sidebar">
            ${d.impactMetrics?.length ? `
            <div class="sidebar-card">
                <div class="sidebar-card-title">${icon('chart')} Career Stats</div>
                <div class="stat-row">
                    <div class="years-badge" aria-label="${d.impactMetrics[0].value}${d.impactMetrics[0].suffix} years">${d.impactMetrics[0].value}${d.impactMetrics[0].suffix}</div>
                    <div><div class="stat-value">Years Experience</div><div class="stat-label">${esc(d.tagline.split('|')[0].trim())}</div></div>
                </div>
                ${d.impactMetrics.length > 2 ? `<div class="mini-stats">${d.impactMetrics.slice(1,5).map(m => `<div class="mini-stat"><div class="mini-stat-val">${m.value}${m.suffix}</div><div class="mini-stat-lbl">${esc(m.label).replace(/\n/g,' ')}</div></div>`).join('')}</div>` : ''}
            </div>` : ''}

            ${d.skills ? `
            <div class="sidebar-card">
                <div class="sidebar-card-title">${icon('star')} Skills &amp; Tools</div>
                <div>
                    ${(d.skills.highlighted||[]).map(s => `<span class="skill-tag highlight">${esc(s)}</span>`).join('\n                    ')}
                    ${(d.skills.regular||[]).map(s => `<span class="skill-tag">${esc(s)}</span>`).join('\n                    ')}
                </div>
            </div>` : ''}

            ${d.education?.length ? `
            <div class="sidebar-card" id="education">
                <div class="sidebar-card-title">${icon('education')} Education</div>
                ${d.education.map((e, i) => `${i > 0 ? '<div class="edu-divider"></div>' : ''}
                <div class="edu-entry">
                    <div class="edu-degree">${esc(e.degree)}</div>
                    <div class="edu-school">${esc(e.school)}</div>
                    <div class="edu-year">${esc(e.field)} &middot; ${esc(e.period)}</div>
                </div>`).join('')}
            </div>` : ''}

            ${d.certifications?.length ? `
            <div class="sidebar-card" id="certifications">
                <div class="sidebar-card-title">${icon('cert')} Certifications</div>
                ${d.certifications.map(c => `<div class="cert-item">${esc(c)}</div>`).join('\n                ')}
            </div>` : ''}
        </aside>
    </main>

    <button class="scroll-top" id="scrollTop" aria-label="Scroll to top">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>
    </button>

    <footer class="footer">
        <p>&copy; ${year} ${esc(d.name)} &nbsp;&middot;&nbsp; ${esc(fullTitle)} &nbsp;&middot;&nbsp;
            ${d.contact?.email ? `<a href="mailto:${esc(d.contact.email)}">${esc(d.contact.email)}</a> &nbsp;&middot;&nbsp;` : ''}
            ${d.contact?.linkedinUrl ? `<a href="${esc(d.contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn</a> &nbsp;&middot;&nbsp;` : ''}
            ${d.contact?.location ? esc(d.contact.location) : ''}
        </p>
    </footer>

    <script>${JS_CONTENT}</script>
</body>
</html>`;
}

module.exports = { generate };
