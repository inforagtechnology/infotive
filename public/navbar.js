// Optimized Navbar controller — zero fetch waterfall, zero 60fps forced layout loop
const isWhiteRoute = () => {
  const p = window.location.pathname;
  return (
    p.includes('/insights/') ||
    p.includes('/insights.html') ||
    p.includes('/cases/') ||
    p.includes('/cases.html')
  );
};

function loadNavbar() {
  const navbarContainer = document.getElementById('navbar-container');
  if (!navbarContainer) return;

  const navbar = navbarContainer.querySelector('.navbar');
  if (isWhiteRoute() && navbar) {
    navbarContainer.classList.add('insights-navbar-mode');
    navbar.classList.add('navbar-white');
  }

  initNavbarHover();
  initSubMenuTabs();
  initDynamicButtonTheme();
}

document.addEventListener('DOMContentLoaded', loadNavbar);

function initNavbarHover() {
  const navbar = document.querySelector('.navbar');
  const serviceHover = document.querySelector('.service-hover');
  const triggers = document.querySelectorAll('.hover-trigger');

  if (!navbar || !serviceHover || !triggers.length) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener('mouseenter', () => {
      const dropdownType = trigger.getAttribute('data-dropdown');

      serviceHover.style.display = 'flex';
      navbar.classList.add('navbar-white');

      const button = document.querySelector('.get-in-touch-btn');
      if (button) button.setAttribute('data-theme', 'dark-btn');

      document.querySelectorAll('.mega-dropdown-content').forEach((panel) => {
        panel.classList.remove('panel-active');
      });

      const activePanel = document.getElementById(`mega-${dropdownType}`);
      if (activePanel) activePanel.classList.add('panel-active');
    });
  });

  navbar.addEventListener('mouseleave', (e) => {
    if (!serviceHover.contains(e.relatedTarget)) hideMenu(navbar, serviceHover);
  });

  serviceHover.addEventListener('mouseleave', (e) => {
    if (!navbar.contains(e.relatedTarget)) hideMenu(navbar, serviceHover);
  });
}

function hideMenu(navbar, serviceHover) {
  if (!serviceHover || !navbar) return;
  serviceHover.style.display = 'none';

  const whitePage = isWhiteRoute();
  if (!whitePage) navbar.classList.remove('navbar-white');

  const button = document.querySelector('.get-in-touch-btn');
  if (button) {
    if (window.scrollY < 50) {
      button.setAttribute('data-theme', whitePage ? 'dark-btn' : 'light-btn');
      return;
    }
    setTimeout(() => {
      if (typeof window.forceCheckButtonTheme === 'function') window.forceCheckButtonTheme();
    }, 50);
  }
}

function initSubMenuTabs() {
  function setupTabGroup(subMenuSelector) {
    const subMenus = document.querySelectorAll(subMenuSelector);
    subMenus.forEach((menu) => {
      menu.addEventListener('mouseenter', function () {
        const parentPanel = this.closest('.mega-dropdown-content');
        const targetId = this.getAttribute('data-target');
        if (!parentPanel || !targetId) return;

        parentPanel.querySelectorAll(subMenuSelector).forEach((m) => m.classList.remove('active'));
        parentPanel.querySelectorAll('.mega-content').forEach((c) => c.classList.remove('active'));

        this.classList.add('active');
        const targetContent = document.getElementById(targetId);
        if (targetContent) targetContent.classList.add('active');
      });
    });
  }

  setupTabGroup('.s-sub-menu');
  setupTabGroup('.ind-sub-menu');
}

function initDynamicButtonTheme() {
  const button = document.querySelector('.get-in-touch-btn');
  const navbar = document.querySelector('.navbar');
  if (!button) return;

  function getEffectiveBackground(startEl) {
    let el = startEl;
    while (el) {
      const forced = el.getAttribute && el.getAttribute('data-force-btn-theme');
      if (forced === 'dark-btn' || forced === 'light-btn') return { forced };

      const style = window.getComputedStyle(el);
      const beforeStyle = window.getComputedStyle(el, '::before');

      const hasImageOrGradient =
        (style.backgroundImage && style.backgroundImage !== 'none') ||
        (beforeStyle.backgroundImage &&
          beforeStyle.backgroundImage !== 'none' &&
          beforeStyle.content !== 'none');

      if (hasImageOrGradient) return { type: 'dark' };

      const bg = style.backgroundColor;
      const beforeBg = beforeStyle.content !== 'none' ? beforeStyle.backgroundColor : null;
      const solidBg =
        bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent'
          ? bg
          : beforeBg && beforeBg !== 'rgba(0, 0, 0, 0)' && beforeBg !== 'transparent'
            ? beforeBg
            : null;

      if (solidBg) return { type: 'color', value: solidBg };
      el = el.parentElement;
    }
    return { type: 'color', value: 'rgb(255, 255, 255)' };
  }

  function checkBackgroundUnderButton() {
    if (!document.body.contains(button)) return;

    if (navbar && navbar.classList.contains('navbar-white') && window.scrollY < 50 && isWhiteRoute()) {
      button.setAttribute('data-theme', 'dark-btn');
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    button.style.pointerEvents = 'none';
    button.style.visibility = 'hidden';
    const elementBehind = document.elementFromPoint(x, y);
    button.style.pointerEvents = 'auto';
    button.style.visibility = 'visible';

    if (!elementBehind) return;

    const result = getEffectiveBackground(elementBehind);
    if (result.forced) {
      button.setAttribute('data-theme', result.forced);
      return;
    }
    if (result.type === 'dark') {
      button.setAttribute('data-theme', 'light-btn');
      return;
    }

    const rgb = result.value.match(/\d+/g);
    if (rgb) {
      const r = parseInt(rgb[0], 10);
      const g = parseInt(rgb[1], 10);
      const b = parseInt(rgb[2], 10);
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      button.setAttribute('data-theme', brightness > 200 ? 'dark-btn' : 'light-btn');
    } else {
      button.setAttribute('data-theme', 'light-btn');
    }
  }

  let ticking = false;
  const scheduleCheck = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      checkBackgroundUnderButton();
    });
  };

  window.forceCheckButtonTheme = checkBackgroundUnderButton;
  checkBackgroundUnderButton();
  window.addEventListener('scroll', scheduleCheck, { passive: true });
  window.addEventListener('resize', scheduleCheck, { passive: true });
}

if (!window.__infotiveNavDelegated) {
  window.__infotiveNavDelegated = true;

  document.addEventListener('click', (event) => {
    const menuIcon = event.target.closest('.menu-icon');
    if (menuIcon) {
      const mobileMenu = document.getElementById('mobileMenu');
      const navbar = document.querySelector('.navbar');
      if (mobileMenu) {
        mobileMenu.classList.toggle('open');
        menuIcon.classList.toggle('menu-icon-active');
        if (navbar) navbar.classList.toggle('navbar-white');
      }
      return;
    }

    const header = event.target.closest('.accordion-header');
    if (header) {
      const accordionItem = header.parentElement;
      document.querySelectorAll('.menu-item-accordion').forEach((item) => {
        if (item !== accordionItem) item.classList.remove('active');
      });
      accordionItem.classList.toggle('active');
    }
  });
}
