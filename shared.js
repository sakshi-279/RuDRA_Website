/* shared.js - injects header nav and footer into every page */

function getNavHTML(activePage) {
  const pages = [
    { id: 'home',       label: 'Home',        href: 'index.html',       children: [] },
    { id: 'about',      label: 'About Us',     href: '#',
      children: [
        { label: 'The RuDRA Lab',           href: '#' },
        { label: 'Vision & Mission',        href: '#' },
        { label: 'Indian Rural Observatory',href: 'observatory.html' },
        { label: 'Initiatives',             href: '#' },
        { label: 'IUMAP',                   href: '#' },
        { label: 'Contact Us',              href: '#' },
      ]
    },
    { id: 'people',     label: 'People',       href: '#',
      children: [
        { label: 'Professor-In-charge', href: 'professor.html' },
        { label: 'PhD Scholars',        href: '#' },
        { label: 'M.Tech',              href: '#' },
        { label: 'Alumni',              href: '#' },
      ]
    },
    { id: 'partnership',label: 'Partnership',  href: '#',
      children: [
        { label: 'Our Partners',    href: '#' },
        { label: 'Industry',        href: '#' },
        { label: 'Academia',        href: '#' },
        { label: 'R&D Organizations', href: '#' },
      ]
    },
    { id: 'research',   label: 'Research',     href: '#',
      children: [
        { label: 'Projects',        href: '#' },
        { label: 'Research Themes', href: '#' },
        { label: 'Publication',     href: 'publication.html' },
        { label: 'Awards',          href: '#' },
      ]
    },
    { id: 'resources',  label: 'Resources',    href: '#',
      children: [
        { label: 'FOSSEE-GIS',      href: '#' },
        { label: 'NPTEL',           href: '#' },
        { label: 'Open Source Data',href: '#' },
      ]
    },
    { id: 'media',      label: 'Media & More', href: '#',
      children: [
        { label: 'News & Events',   href: '#' },
        { label: 'Media Coverage',  href: 'media.html' },
        { label: 'RuralConnect Blog', href: '#' },
      ]
    },
  ];

  let items = pages.map(p => {
    const isActive = p.id === activePage ? 'active' : '';
    const arrow    = p.children.length ? '<span class="arrow">▾</span>' : '';
    const dropdown = p.children.length
      ? `<div class="dropdown">${p.children.map(c => `<a href="${c.href}">${c.label}</a>`).join('')}</div>`
      : '';
    return `<li class="${isActive}"><a href="${p.href}">${p.label}${arrow}</a>${dropdown}</li>`;
  }).join('');

  return `
  <div class="top-bar">
    <div class="container">
      <a href="http://www.iitb.ac.in" target="_blank"><i class="fas fa-university"></i> IIT Bombay</a>
      <a href="index.html"><i class="fas fa-home"></i> Home</a>
      <a href="mailto:rudralab@iitb.ac.in"><i class="fas fa-envelope"></i> Contact</a>
    </div>
  </div>
  <header>
    <div class="header-inner">
      <a class="logo-area" href="index.html">
        <div class="iitb-badge"><span>IIT<br>BOMBAY</span></div>
        <div class="logo-text">
          <div class="lab-name">The RuDRA Lab</div>
          <div class="iitb-name">Rural Data Research and Analysis · IIT Bombay</div>
        </div>
      </a>
      <nav>
        <div class="hamburger" onclick="document.getElementById('navMenu').classList.toggle('open')">
          <span></span><span></span><span></span>
        </div>
        <ul class="nav-menu" id="navMenu">${items}</ul>
      </nav>
    </div>
  </header>`;
}

function getFooterHTML() {
  return `
  <footer>
    <div class="footer-grid">
      <div class="footer-col">
        <h5>RuDRA Lab</h5>
        <p>The Rural Data Research and Analysis (RuDRA) Lab at IIT Bombay is India's premier center for rural data science, geospatial research, and HPC-based rural development studies.</p>
        <div class="social-icons" style="margin-top:16px;">
          <a href="#"><i class="fab fa-x-twitter"></i></a>
          <a href="#"><i class="fab fa-facebook-f"></i></a>
          <a href="#"><i class="fab fa-linkedin-in"></i></a>
          <a href="#"><i class="fab fa-youtube"></i></a>
        </div>
      </div>
      <div class="footer-col">
        <h5>Quick Links</h5>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="professor.html">Professor Profile</a></li>
          <li><a href="publication.html">Publications</a></li>
          <li><a href="observatory.html">Indian Rural Observatory</a></li>
          <li><a href="media.html">Media Coverage</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Initiatives</h5>
        <ul>
          <li><a href="#">Mapathon</a></li>
          <li><a href="#">GIS Internship</a></li>
          <li><a href="#">GIS Summer School</a></li>
          <li><a href="#">IUMAP</a></li>
          <li><a href="#">RuDRA Club</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Contact</h5>
        <ul>
          <li><a href="http://www.iitb.ac.in" target="_blank">IIT Bombay</a></li>
        </ul>
        <p style="margin-top:14px; font-size:0.82rem; color:rgba(255,255,255,0.55); line-height:1.7;">
          The RuDRA Lab<br>
          IIT Bombay, Powai<br>
          Mumbai – 400076<br><br>
          rudralab [AT] iitb [DOT] ac [DOT] in
        </p>
      </div>
    </div>
    <div class="footer-bottom">
      © 2025 The Rural Data Research and Analysis (RuDRA) Lab,
      <a href="http://www.iitb.ac.in" target="_blank">Indian Institute of Technology Bombay</a>. All rights reserved.
    </div>
  </footer>`;
}

// Auto inject on DOM ready
document.addEventListener('DOMContentLoaded', function () {
  const activePage = document.body.getAttribute('data-page') || 'home';
  const navTarget  = document.getElementById('site-header');
  const footTarget = document.getElementById('site-footer');
  if (navTarget)  navTarget.innerHTML  = getNavHTML(activePage);
  if (footTarget) footTarget.innerHTML = getFooterHTML();
});
