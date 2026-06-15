/* Main entry point — shared across all pages */

import { initNavbar } from './navbar.js';
import { initAnimations, initProgressBars } from './animations.js';
import { initCounters } from './counter.js';
import { initFAQ } from './faq.js';
import { initForms } from './form.js';
import { initWidgets } from './widgets.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAnimations();
  initProgressBars();
  initCounters();
  initFAQ();
  initForms();
  initWidgets();
});
