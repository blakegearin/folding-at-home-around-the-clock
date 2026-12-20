// ==UserScript==
// @name         FOLDING AT HOME AROUND THE CLOCK
// @namespace    https://github.com/blakegearin/folding-at-home-around-the-clock
// @version      0.1.0
// @description  Additional themes developed for the FOLDING AT HOME IN THE DARK browser extension
// @author       Blake Gearin
// @match        https://client.foldingathome.org/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=foldingathome.org
// @grant        none
// @license      MIT
// @supportURL   https://github.com/blakegearin/github-custom-global-navigation/issues
// @downloadURL https://update.greasyfork.org/scripts/478687/GitHub%20Custom%20Global%20Navigation.user.js
// @updateURL https://update.greasyfork.org/scripts/478687/GitHub%20Custom%20Global%20Navigation.meta.js
// ==/UserScript==

(function() {
  'use strict';

  const SILENT = 0;
  const QUIET = 1;
  const INFO = 2;
  const DEBUG = 3;
  const VERBOSE = 4;
  const TRACE = 5;

  let CURRENT_LOG_LEVEL = VERBOSE;

  const USERSCRIPT_NAME = 'FOLDING AT HOME AROUND THE CLOCK';

  function log(level, message, variable = -1) {
    if (CURRENT_LOG_LEVEL < level) return;

    console.log(`${USERSCRIPT_NAME}: ${message}`);
    if (variable !== -1) console.log(variable);
  }

  function logError(message, variable = null) {
    console.error(`${USERSCRIPT_NAME}: ${message}`);
    if (variable) console.log(variable);
  }

  log(TRACE, 'Starting');

  function onIframeLoad() {
    log(DEBUG, 'onIframeLoad()');

    const themeSelect = iframe.querySelector('#box-theme-id');

    log(DEBUG, 'themeSelect', themeSelect);
  }

  let iframe = document.getElementById('frame');
  iframe.addEventListener('load', onIframeLoad, false);
})();
