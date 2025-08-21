(globalThis["webpackChunk_openmrs_esm_patient_vitals_app"] = globalThis["webpackChunk_openmrs_esm_patient_vitals_app"] || []).push([["src_index_ts"],{

/***/ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/biometrics/biometrics-base.scss":
/*!*******************************************************************************************************************************************************************************************************************************!*\
  !*** ../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/biometrics/biometrics-base.scss ***!
  \*******************************************************************************************************************************************************************************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/api.js */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* 60,70 and 80 are already declared as brand-01, 02 and 03 respectively */\n:root {\n  --brand-01: #005d5d;\n  --brand-02: #004144;\n  --brand-03: #007d79;\n  --bottom-nav-height: 4rem;\n  --workspace-header-height: 3rem;\n  --tablet-workspace-window-height: calc(100vh - var(--omrs-navbar-height) - var(--bottom-nav-height));\n  --desktop-workspace-window-height: calc(100vh - var(--omrs-navbar-height) - var(--workspace-header-height));\n}\n\n/* These color variables will be removed in a future release */\n.-esm-patient-vitals__biometrics-base__widgetCard___2dWUk {\n  border: 1px solid #e0e0e0;\n  background-color: #ffffff;\n  border-radius: 0.5rem;\n  padding: 1rem;\n  max-width: 100%;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);\n  font-size: 0.9rem;\n  line-height: 1.5;\n}\n\n.-esm-patient-vitals__biometrics-base__biometricsHeaderActionItems___-lWW0 {\n  align-items: center;\n  display: flex;\n  flex: 1 1 0%;\n  justify-content: end;\n}\n.-esm-patient-vitals__biometrics-base__biometricsHeaderActionItems___-lWW0 .cds--content-switcher {\n  max-width: max-content;\n}\n.-esm-patient-vitals__biometrics-base__biometricsHeaderActionItems___-lWW0 .cds--content-switcher .cds--content-switcher__label {\n  height: 1rem;\n}\n\n.-esm-patient-vitals__biometrics-base__divider___AfR6V {\n  width: 1px;\n  height: 1rem;\n  color: #161616;\n  margin: 0 1rem;\n}\n\n.-esm-patient-vitals__biometrics-base__backgroundDataFetchingIndicator___kgxNR {\n  align-items: center;\n  display: flex;\n  flex: 1 1 0%;\n  justify-content: end;\n}", "",{"version":3,"sources":["webpack://./../../node_modules/@openmrs/esm-styleguide/src/_vars.scss","webpack://./src/biometrics/biometrics-base.scss","webpack://./../../node_modules/@carbon/layout/scss/generated/_spacing.scss"],"names":[],"mappings":"AAkCA,0EAAA;AAoBA;EACE,mBAAA;EACA,mBAAA;EACA,mBAAA;EACA,yBAAA;EACA,+BAAA;EACA,oGAAA;EACA,2GAAA;ACpDF;;ADgEA,8DAAA;ACtEA;EACE,yBAAA;EACA,yBDFM;ECGN,qBAAA;EACA,aCwBW;EDvBX,eAAA;EACA,yCAAA;EACA,iBAAA;EACA,gBAAA;AAUF;;AAPA;EACE,mBAAA;EACA,aAAA;EACA,YAAA;EACA,oBAAA;AAUF;AARE;EACE,sBAAA;AAUJ;AARI;EACE,YCOO;ADGb;;AALA;EACE,UAAA;EACA,YAAA;EACA,cD1BM;EC2BN,cAAA;AAQF;;AALA;EACE,mBAAA;EACA,aAAA;EACA,YAAA;EACA,oBAAA;AAQF","sourcesContent":["@use '@carbon/layout';\n\n$ui-01: #f4f4f4;\n$ui-02: #ffffff;\n$ui-03: #e0e0e0;\n$ui-04: #8d8d8d;\n$ui-05: #161616;\n$text-02: #525252;\n$text-03: #a8a8a8;\n$ui-background: #ffffff;\n$color-gray-30: #c6c6c6;\n$color-gray-70: #525252;\n$color-gray-100: #161616;\n$color-blue-60-2: #0f62fe;\n$color-blue-10: #edf5ff;\n$color-yellow-50: #feecae;\n$carbon--red-50: #fa4d56;\n$inverse-link: #78a9ff;\n$support-02: #24a148;\n$inverse-support-03: #f1c21b;\n$warning-background: #fff8e1;\n$openmrs-background-grey: #f4f4f4;\n$danger: #da1e28;\n$interactive-01: #0f62fe;\n$field-01: #f4f4f4;\n$grey-2: #e0e0e0;\n$labeldropdown: #c6c6c6;\n\n$brand-primary-10: #d9fbfb;\n$brand-primary-20: #9ef0f0;\n$brand-primary-30: #3ddbd9;\n$brand-primary-40: #08bdba;\n$brand-primary-50: #009d9a;\n\n/* 60,70 and 80 are already declared as brand-01, 02 and 03 respectively */\n\n$brand-primary-90: #022b30;\n$brand-primary-100: #081a1c;\n\n@mixin brand-01($property) {\n  #{$property}: #005d5d;\n  #{$property}: var(--brand-01);\n}\n\n@mixin brand-02($property) {\n  #{$property}: #004144;\n  #{$property}: var(--brand-02);\n}\n\n@mixin brand-03($property) {\n  #{$property}: #007d79;\n  #{$property}: var(--brand-03);\n}\n\n:root {\n  --brand-01: #005d5d;\n  --brand-02: #004144;\n  --brand-03: #007d79;\n  --bottom-nav-height: #{layout.$spacing-10};\n  --workspace-header-height: #{layout.$spacing-09};\n  --tablet-workspace-window-height: calc(100vh - var(--omrs-navbar-height) - var(--bottom-nav-height));\n  --desktop-workspace-window-height: calc(100vh - var(--omrs-navbar-height) - var(--workspace-header-height));\n}\n\n$breakpoint-phone-min: 0px;\n$breakpoint-phone-max: 600px;\n$breakpoint-tablet-min: 601px;\n$breakpoint-tablet-max: 1023px;\n$breakpoint-small-desktop-min: 1024px;\n$breakpoint-small-desktop-max: 1439px;\n$breakpoint-large-desktop-min: 1440px;\n$breakpoint-large-desktop-max: 99999999px;\n\n/* These color variables will be removed in a future release */\n$brand-teal-01: #007d79;\n$brand-01: #005d5d;\n$brand-02: #004144;\n","@use '@carbon/layout';\r\n@use '@openmrs/esm-styleguide/src/vars' as *;\r\n\r\n.widgetCard {\r\n  border: 1px solid $ui-03;\r\n  background-color: $ui-02;\r\n  border-radius: 0.5rem; // rounded corners\r\n  padding: layout.$spacing-05; // inner spacing\r\n  max-width: 100%; // prevent stretching too wide\r\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08); // subtle shadow\r\n  font-size: 0.9rem;\r\n  line-height: 1.5;\r\n}\r\n\r\n.biometricsHeaderActionItems {\r\n  align-items: center;\r\n  display: flex;\r\n  flex: 1 1 0%;\r\n  justify-content: end;\r\n\r\n  & :global(.cds--content-switcher) {\r\n    max-width: max-content;\r\n\r\n    :global(.cds--content-switcher__label) {\r\n      height: layout.$spacing-05;\r\n    }\r\n  }\r\n}\r\n\r\n.divider {\r\n  width: 1px;\r\n  height: layout.$spacing-05;\r\n  color: $ui-05;\r\n  margin: 0 layout.$spacing-05;\r\n}\r\n\r\n.backgroundDataFetchingIndicator {\r\n  align-items: center;\r\n  display: flex;\r\n  flex: 1 1 0%;\r\n  justify-content: end;\r\n}\r\n","// Code generated by @carbon/layout. DO NOT EDIT.\n//\n// Copyright IBM Corp. 2018, 2023\n//\n// This source code is licensed under the Apache-2.0 license found in the\n// LICENSE file in the root directory of this source tree.\n//\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-01: 0.125rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-02: 0.25rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-03: 0.5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-04: 0.75rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-05: 1rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-06: 1.5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-07: 2rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-08: 2.5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-09: 3rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-10: 4rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-11: 5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-12: 6rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-13: 10rem !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/layout\n$spacing: (\n  spacing-01: $spacing-01,\n  spacing-02: $spacing-02,\n  spacing-03: $spacing-03,\n  spacing-04: $spacing-04,\n  spacing-05: $spacing-05,\n  spacing-06: $spacing-06,\n  spacing-07: $spacing-07,\n  spacing-08: $spacing-08,\n  spacing-09: $spacing-09,\n  spacing-10: $spacing-10,\n  spacing-11: $spacing-11,\n  spacing-12: $spacing-12,\n  spacing-13: $spacing-13,\n);\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"widgetCard": "-esm-patient-vitals__biometrics-base__widgetCard___2dWUk",
	"biometricsHeaderActionItems": "-esm-patient-vitals__biometrics-base__biometricsHeaderActionItems___-lWW0",
	"divider": "-esm-patient-vitals__biometrics-base__divider___AfR6V",
	"backgroundDataFetchingIndicator": "-esm-patient-vitals__biometrics-base__backgroundDataFetchingIndicator___kgxNR"
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/components/action-menu/vitals-biometrics-action-menu.scss":
/*!*********************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/components/action-menu/vitals-biometrics-action-menu.scss ***!
  \*********************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/api.js */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, ".-esm-patient-vitals__vitals-biometrics-action-menu__layer___2p7EJ {\n  height: 100%;\n}\n.-esm-patient-vitals__vitals-biometrics-action-menu__layer___2p7EJ .cds--overflow-menu {\n  min-height: unset;\n}\n\n.-esm-patient-vitals__vitals-biometrics-action-menu__menuItem___1bTNP {\n  max-width: none;\n}", "",{"version":3,"sources":["webpack://./src/components/action-menu/vitals-biometrics-action-menu.scss"],"names":[],"mappings":"AAAA;EACE,YAAA;AACF;AACE;EACE,iBAAA;AACJ;;AAGA;EACE,eAAA;AAAF","sourcesContent":[".layer {\r\n  height: 100%;\r\n\r\n  :global(.cds--overflow-menu) {\r\n    min-height: unset;\r\n  }\r\n}\r\n\r\n.menuItem {\r\n  max-width: none;\r\n}\r\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"layer": "-esm-patient-vitals__vitals-biometrics-action-menu__layer___2p7EJ",
	"menuItem": "-esm-patient-vitals__vitals-biometrics-action-menu__menuItem___1bTNP"
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals-and-biometrics-header/vitals-header-item.scss":
/*!****************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals-and-biometrics-header/vitals-header-item.scss ***!
  \****************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/api.js */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, "@charset \"UTF-8\";\n/* 60,70 and 80 are already declared as brand-01, 02 and 03 respectively */\n:root {\n  --brand-01: #005d5d;\n  --brand-02: #004144;\n  --brand-03: #007d79;\n  --bottom-nav-height: 4rem;\n  --workspace-header-height: 3rem;\n  --tablet-workspace-window-height: calc(100vh - var(--omrs-navbar-height) - var(--bottom-nav-height));\n  --desktop-workspace-window-height: calc(100vh - var(--omrs-navbar-height) - var(--workspace-header-height));\n}\n\n/* These color variables will be removed in a future release */\n.-esm-patient-vitals__vitals-header-item__container___p5XwE {\n  display: flex;\n  flex-flow: row wrap;\n  flex-direction: column;\n  margin: 0.5rem 0 0;\n  min-inline-size: max-content;\n}\n\n.-esm-patient-vitals__vitals-header-item__abnormal-value___HAWyr, .-esm-patient-vitals__vitals-header-item__critical-value___peT7P {\n  border: solid 1px #ffc69e;\n  background-color: #fff2e8;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  width: fit-content;\n  gap: 0.25rem;\n  padding: 0.25rem;\n}\n\n.-esm-patient-vitals__vitals-header-item__critical-value___peT7P {\n  border: 1px solid #da1e28;\n  background-color: #ffd7d9;\n}\n\n.-esm-patient-vitals__vitals-header-item__label-container___gHTUB, .-esm-patient-vitals__vitals-header-item__value-container___FOgkv {\n  flex-grow: 0;\n  flex-direction: row;\n  justify-content: flex-start;\n  align-items: center;\n  display: flex;\n  gap: 0.25rem;\n  padding: 0;\n}\n\n.-esm-patient-vitals__vitals-header-item__value-container___FOgkv {\n  margin-top: 0.25rem;\n}\n\n.-esm-patient-vitals__vitals-header-item__label___ajEL0 {\n  font-size: var(--cds-label-01-font-size, 0.75rem);\n  font-weight: var(--cds-label-01-font-weight, 400);\n  line-height: var(--cds-label-01-line-height, 1.33333);\n  letter-spacing: var(--cds-label-01-letter-spacing, 0.32px);\n  color: #525252;\n}\n\n.-esm-patient-vitals__vitals-header-item__danger-icon___DGpcb {\n  color: #da1e28;\n  height: 0.25rem;\n  width: 0.25rem;\n}\n\n.-esm-patient-vitals__vitals-header-item__value___AA1n6 {\n  font-size: var(--cds-body-compact-02-font-size, 1rem);\n  font-weight: var(--cds-body-compact-02-font-weight, 400);\n  line-height: var(--cds-body-compact-02-line-height, 1.375);\n  letter-spacing: var(--cds-body-compact-02-letter-spacing, 0);\n}\n\n.-esm-patient-vitals__vitals-header-item__units___TOg9d {\n  font-size: var(--cds-body-compact-01-font-size, 0.875rem);\n  font-weight: var(--cds-body-compact-01-font-weight, 400);\n  line-height: var(--cds-body-compact-01-line-height, 1.28572);\n  letter-spacing: var(--cds-body-compact-01-letter-spacing, 0.16px);\n  color: #525252;\n}\n\n.-esm-patient-vitals__vitals-header-item__pad-right___0ixyf {\n  margin-right: 0.125rem;\n}\n\n.-esm-patient-vitals__vitals-header-item__critically-low___ZZAGy::after,\n.-esm-patient-vitals__vitals-header-item__critically-high___D78ng::after,\n.-esm-patient-vitals__vitals-header-item__low___-d1S0::after,\n.-esm-patient-vitals__vitals-header-item__high___hV5Gr::after {\n  font-size: var(--cds-heading-compact-01-font-size, 0.875rem);\n  font-weight: var(--cds-heading-compact-01-font-weight, 600);\n  line-height: var(--cds-heading-compact-01-line-height, 1.28572);\n  letter-spacing: var(--cds-heading-compact-01-letter-spacing, 0.16px);\n  color: #525252;\n}\n\n.-esm-patient-vitals__vitals-header-item__arrow___6PUyM, .-esm-patient-vitals__vitals-header-item__critically-high___D78ng::after, .-esm-patient-vitals__vitals-header-item__high___hV5Gr::after, .-esm-patient-vitals__vitals-header-item__critically-low___ZZAGy::after, .-esm-patient-vitals__vitals-header-item__low___-d1S0::after {\n  color: #161616;\n  font-weight: 500;\n}\n\n.-esm-patient-vitals__vitals-header-item__low___-d1S0::after {\n  content: \" ↓\";\n}\n\n.-esm-patient-vitals__vitals-header-item__critically-low___ZZAGy::after {\n  content: \" ↓↓\";\n}\n\n.-esm-patient-vitals__vitals-header-item__high___hV5Gr::after {\n  content: \" ↑\";\n}\n\n.-esm-patient-vitals__vitals-header-item__critically-high___D78ng::after {\n  content: \" ↑↑\";\n}", "",{"version":3,"sources":["webpack://./src/vitals-and-biometrics-header/vitals-header-item.scss","webpack://./../../node_modules/@openmrs/esm-styleguide/src/_vars.scss","webpack://./../../node_modules/@carbon/colors/index.scss","webpack://./../../node_modules/@carbon/layout/scss/generated/_spacing.scss","webpack://./../../node_modules/@carbon/type/scss/_styles.scss"],"names":[],"mappings":"AAAA,gBAAgB;ACkChB,0EAAA;AAoBA;EACE,mBAAA;EACA,mBAAA;EACA,mBAAA;EACA,yBAAA;EACA,+BAAA;EACA,oGAAA;EACA,2GAAA;ADnDF;;AC+DA,8DAAA;ADpEA;EACE,aAAA;EACA,mBAAA;EACA,sBAAA;EACA,kBAAA;EACA,4BAAA;AASF;;AANA;EACE,yBAAA;EACA,yBEyDU;EFxDV,aAAA;EACA,sBAAA;EACA,uBAAA;EACA,kBAAA;EACA,YGJW;EHKX,gBGLW;AHcb;;AANA;EAEE,yBAAA;EACA,yBEkEO;AF1DT;;AALA;EACE,YAAA;EACA,mBAAA;EACA,2BAAA;EACA,mBAAA;EACA,aAAA;EACA,YGpBW;EHqBX,UAAA;AAQF;;AALA;EAEE,mBG1BW;AHiCb;;AAJA;EIqzBI,iDAAA;EAAA,iDAAA;EAAA,qDAAA;EAAA,0DAAA;EJnzBF,cCxCQ;ADkDV;;AAPA;EACE,cC7BO;ED8BP,eGpCW;EHqCX,cGrCW;AH+Cb;;AAPA;EI0yBI,qDAAA;EAAA,wDAAA;EAAA,0DAAA;EAAA,4DAAA;AJ5xBJ;;AAVA;EIsyBI,yDAAA;EAAA,wDAAA;EAAA,4DAAA;EAAA,iEAAA;EJpyBF,cCvDQ;ADuEV;;AAbA;EACE,sBGvDW;AHuEb;;AATE;;;;EIyxBE,4DAAA;EAAA,2DAAA;EAAA,+DAAA;EAAA,oEAAA;EJvxBA,cCpEM;ADsFV;;AAdA;EACE,cE7BS;EF8BT,gBAAA;AAiBF;;AAdA;EAEE,aAAA;AAgBF;;AAbA;EAEE,cAAA;AAeF;;AAZA;EAEE,aAAA;AAcF;;AAXA;EAEE,cAAA;AAaF","sourcesContent":["@use '@carbon/colors';\r\n@use '@carbon/type';\r\n@use '@carbon/layout';\r\n@use '@openmrs/esm-styleguide/src/vars' as *;\r\n\r\n.container {\r\n  display: flex;\r\n  flex-flow: row wrap;\r\n  flex-direction: column;\r\n  margin: layout.$spacing-03 0 0;\r\n  min-inline-size: max-content;\r\n}\r\n\r\n.abnormal-value {\r\n  border: solid 1px colors.$orange-20-hover;\r\n  background-color: colors.$orange-10;\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: center;\r\n  width: fit-content;\r\n  gap: layout.$spacing-02;\r\n  padding: layout.$spacing-02;\r\n}\r\n\r\n.critical-value {\r\n  @extend .abnormal-value;\r\n  border: 1px solid colors.$red-60;\r\n  background-color: colors.$red-20;\r\n}\r\n\r\n.label-container {\r\n  flex-grow: 0;\r\n  flex-direction: row;\r\n  justify-content: flex-start;\r\n  align-items: center;\r\n  display: flex;\r\n  gap: layout.$spacing-02;\r\n  padding: 0;\r\n}\r\n\r\n.value-container {\r\n  @extend .label-container;\r\n  margin-top: layout.$spacing-02;\r\n}\r\n\r\n.label {\r\n  @include type.type-style('label-01');\r\n  color: $text-02;\r\n}\r\n\r\n.danger-icon {\r\n  color: $danger;\r\n  height: layout.$spacing-02;\r\n  width: layout.$spacing-02;\r\n}\r\n\r\n.value {\r\n  @include type.type-style('body-compact-02');\r\n}\r\n\r\n.units {\r\n  @include type.type-style('body-compact-01');\r\n  color: $text-02;\r\n}\r\n\r\n.pad-right {\r\n  margin-right: layout.$spacing-01;\r\n}\r\n\r\n.critically-low,\r\n.critically-high,\r\n.low,\r\n.high {\r\n  &::after {\r\n    @include type.type-style('heading-compact-01');\r\n    color: $text-02;\r\n  }\r\n}\r\n\r\n.arrow {\r\n  color: colors.$gray-100;\r\n  font-weight: 500;\r\n}\r\n\r\n.low::after {\r\n  @extend .arrow;\r\n  content: ' ↓';\r\n}\r\n\r\n.critically-low::after {\r\n  @extend .arrow;\r\n  content: ' ↓↓';\r\n}\r\n\r\n.high::after {\r\n  @extend .arrow;\r\n  content: ' ↑';\r\n}\r\n\r\n.critically-high::after {\r\n  @extend .arrow;\r\n  content: ' ↑↑';\r\n}\r\n","@use '@carbon/layout';\n\n$ui-01: #f4f4f4;\n$ui-02: #ffffff;\n$ui-03: #e0e0e0;\n$ui-04: #8d8d8d;\n$ui-05: #161616;\n$text-02: #525252;\n$text-03: #a8a8a8;\n$ui-background: #ffffff;\n$color-gray-30: #c6c6c6;\n$color-gray-70: #525252;\n$color-gray-100: #161616;\n$color-blue-60-2: #0f62fe;\n$color-blue-10: #edf5ff;\n$color-yellow-50: #feecae;\n$carbon--red-50: #fa4d56;\n$inverse-link: #78a9ff;\n$support-02: #24a148;\n$inverse-support-03: #f1c21b;\n$warning-background: #fff8e1;\n$openmrs-background-grey: #f4f4f4;\n$danger: #da1e28;\n$interactive-01: #0f62fe;\n$field-01: #f4f4f4;\n$grey-2: #e0e0e0;\n$labeldropdown: #c6c6c6;\n\n$brand-primary-10: #d9fbfb;\n$brand-primary-20: #9ef0f0;\n$brand-primary-30: #3ddbd9;\n$brand-primary-40: #08bdba;\n$brand-primary-50: #009d9a;\n\n/* 60,70 and 80 are already declared as brand-01, 02 and 03 respectively */\n\n$brand-primary-90: #022b30;\n$brand-primary-100: #081a1c;\n\n@mixin brand-01($property) {\n  #{$property}: #005d5d;\n  #{$property}: var(--brand-01);\n}\n\n@mixin brand-02($property) {\n  #{$property}: #004144;\n  #{$property}: var(--brand-02);\n}\n\n@mixin brand-03($property) {\n  #{$property}: #007d79;\n  #{$property}: var(--brand-03);\n}\n\n:root {\n  --brand-01: #005d5d;\n  --brand-02: #004144;\n  --brand-03: #007d79;\n  --bottom-nav-height: #{layout.$spacing-10};\n  --workspace-header-height: #{layout.$spacing-09};\n  --tablet-workspace-window-height: calc(100vh - var(--omrs-navbar-height) - var(--bottom-nav-height));\n  --desktop-workspace-window-height: calc(100vh - var(--omrs-navbar-height) - var(--workspace-header-height));\n}\n\n$breakpoint-phone-min: 0px;\n$breakpoint-phone-max: 600px;\n$breakpoint-tablet-min: 601px;\n$breakpoint-tablet-max: 1023px;\n$breakpoint-small-desktop-min: 1024px;\n$breakpoint-small-desktop-max: 1439px;\n$breakpoint-large-desktop-min: 1440px;\n$breakpoint-large-desktop-max: 99999999px;\n\n/* These color variables will be removed in a future release */\n$brand-teal-01: #007d79;\n$brand-01: #005d5d;\n$brand-02: #004144;\n","// Code generated by @carbon/colors. DO NOT EDIT.\n//\n// Copyright IBM Corp. 2018, 2023\n//\n// This source code is licensed under the Apache-2.0 license found in the\n// LICENSE file in the root directory of this source tree.\n//\n\n$black: #000000 !default;\n$white: #ffffff !default;\n\n$black-100: #000000 !default;\n$blue-10: #edf5ff !default;\n$blue-20: #d0e2ff !default;\n$blue-30: #a6c8ff !default;\n$blue-40: #78a9ff !default;\n$blue-50: #4589ff !default;\n$blue-60: #0f62fe !default;\n$blue-70: #0043ce !default;\n$blue-80: #002d9c !default;\n$blue-90: #001d6c !default;\n$blue-100: #001141 !default;\n$cool-gray-10: #f2f4f8 !default;\n$cool-gray-20: #dde1e6 !default;\n$cool-gray-30: #c1c7cd !default;\n$cool-gray-40: #a2a9b0 !default;\n$cool-gray-50: #878d96 !default;\n$cool-gray-60: #697077 !default;\n$cool-gray-70: #4d5358 !default;\n$cool-gray-80: #343a3f !default;\n$cool-gray-90: #21272a !default;\n$cool-gray-100: #121619 !default;\n$cyan-10: #e5f6ff !default;\n$cyan-20: #bae6ff !default;\n$cyan-30: #82cfff !default;\n$cyan-40: #33b1ff !default;\n$cyan-50: #1192e8 !default;\n$cyan-60: #0072c3 !default;\n$cyan-70: #00539a !default;\n$cyan-80: #003a6d !default;\n$cyan-90: #012749 !default;\n$cyan-100: #061727 !default;\n$gray-10: #f4f4f4 !default;\n$gray-20: #e0e0e0 !default;\n$gray-30: #c6c6c6 !default;\n$gray-40: #a8a8a8 !default;\n$gray-50: #8d8d8d !default;\n$gray-60: #6f6f6f !default;\n$gray-70: #525252 !default;\n$gray-80: #393939 !default;\n$gray-90: #262626 !default;\n$gray-100: #161616 !default;\n$green-10: #defbe6 !default;\n$green-20: #a7f0ba !default;\n$green-30: #6fdc8c !default;\n$green-40: #42be65 !default;\n$green-50: #24a148 !default;\n$green-60: #198038 !default;\n$green-70: #0e6027 !default;\n$green-80: #044317 !default;\n$green-90: #022d0d !default;\n$green-100: #071908 !default;\n$magenta-10: #fff0f7 !default;\n$magenta-20: #ffd6e8 !default;\n$magenta-30: #ffafd2 !default;\n$magenta-40: #ff7eb6 !default;\n$magenta-50: #ee5396 !default;\n$magenta-60: #d02670 !default;\n$magenta-70: #9f1853 !default;\n$magenta-80: #740937 !default;\n$magenta-90: #510224 !default;\n$magenta-100: #2a0a18 !default;\n$orange-10: #fff2e8 !default;\n$orange-20: #ffd9be !default;\n$orange-30: #ffb784 !default;\n$orange-40: #ff832b !default;\n$orange-50: #eb6200 !default;\n$orange-60: #ba4e00 !default;\n$orange-70: #8a3800 !default;\n$orange-80: #5e2900 !default;\n$orange-90: #3e1a00 !default;\n$orange-100: #231000 !default;\n$purple-10: #f6f2ff !default;\n$purple-20: #e8daff !default;\n$purple-30: #d4bbff !default;\n$purple-40: #be95ff !default;\n$purple-50: #a56eff !default;\n$purple-60: #8a3ffc !default;\n$purple-70: #6929c4 !default;\n$purple-80: #491d8b !default;\n$purple-90: #31135e !default;\n$purple-100: #1c0f30 !default;\n$red-10: #fff1f1 !default;\n$red-20: #ffd7d9 !default;\n$red-30: #ffb3b8 !default;\n$red-40: #ff8389 !default;\n$red-50: #fa4d56 !default;\n$red-60: #da1e28 !default;\n$red-70: #a2191f !default;\n$red-80: #750e13 !default;\n$red-90: #520408 !default;\n$red-100: #2d0709 !default;\n$teal-10: #d9fbfb !default;\n$teal-20: #9ef0f0 !default;\n$teal-30: #3ddbd9 !default;\n$teal-40: #08bdba !default;\n$teal-50: #009d9a !default;\n$teal-60: #007d79 !default;\n$teal-70: #005d5d !default;\n$teal-80: #004144 !default;\n$teal-90: #022b30 !default;\n$teal-100: #081a1c !default;\n$warm-gray-10: #f7f3f2 !default;\n$warm-gray-20: #e5e0df !default;\n$warm-gray-30: #cac5c4 !default;\n$warm-gray-40: #ada8a8 !default;\n$warm-gray-50: #8f8b8b !default;\n$warm-gray-60: #726e6e !default;\n$warm-gray-70: #565151 !default;\n$warm-gray-80: #3c3838 !default;\n$warm-gray-90: #272525 !default;\n$warm-gray-100: #171414 !default;\n$white-0: #ffffff !default;\n$yellow-10: #fcf4d6 !default;\n$yellow-20: #fddc69 !default;\n$yellow-30: #f1c21b !default;\n$yellow-40: #d2a106 !default;\n$yellow-50: #b28600 !default;\n$yellow-60: #8e6a00 !default;\n$yellow-70: #684e00 !default;\n$yellow-80: #483700 !default;\n$yellow-90: #302400 !default;\n$yellow-100: #1c1500 !default;\n\n$white-hover: #e8e8e8 !default;\n$black-hover: #212121 !default;\n$blue-10-hover: #dbebff !default;\n$blue-20-hover: #b8d3ff !default;\n$blue-30-hover: #8ab6ff !default;\n$blue-40-hover: #5c97ff !default;\n$blue-50-hover: #1f70ff !default;\n$blue-60-hover: #0050e6 !default;\n$blue-70-hover: #0053ff !default;\n$blue-80-hover: #0039c7 !default;\n$blue-90-hover: #00258a !default;\n$blue-100-hover: #001f75 !default;\n$cool-gray-10-hover: #e4e9f1 !default;\n$cool-gray-20-hover: #cdd3da !default;\n$cool-gray-30-hover: #adb5bd !default;\n$cool-gray-40-hover: #9199a1 !default;\n$cool-gray-50-hover: #757b85 !default;\n$cool-gray-60-hover: #585e64 !default;\n$cool-gray-70-hover: #5d646a !default;\n$cool-gray-80-hover: #434a51 !default;\n$cool-gray-90-hover: #2b3236 !default;\n$cool-gray-100-hover: #222a2f !default;\n$cyan-10-hover: #cceeff !default;\n$cyan-20-hover: #99daff !default;\n$cyan-30-hover: #57beff !default;\n$cyan-40-hover: #059fff !default;\n$cyan-50-hover: #0f7ec8 !default;\n$cyan-60-hover: #005fa3 !default;\n$cyan-70-hover: #0066bd !default;\n$cyan-80-hover: #00498a !default;\n$cyan-90-hover: #013360 !default;\n$cyan-100-hover: #0b2947 !default;\n$gray-10-hover: #e8e8e8 !default;\n$gray-20-hover: #d1d1d1 !default;\n$gray-30-hover: #b5b5b5 !default;\n$gray-40-hover: #999999 !default;\n$gray-50-hover: #7a7a7a !default;\n$gray-60-hover: #5e5e5e !default;\n$gray-70-hover: #636363 !default;\n$gray-80-hover: #474747 !default;\n$gray-90-hover: #333333 !default;\n$gray-100-hover: #292929 !default;\n$green-10-hover: #b6f6c8 !default;\n$green-20-hover: #74e792 !default;\n$green-30-hover: #36ce5e !default;\n$green-40-hover: #3bab5a !default;\n$green-50-hover: #208e3f !default;\n$green-60-hover: #166f31 !default;\n$green-70-hover: #11742f !default;\n$green-80-hover: #05521c !default;\n$green-90-hover: #033b11 !default;\n$green-100-hover: #0d300f !default;\n$magenta-10-hover: #ffe0ef !default;\n$magenta-20-hover: #ffbdda !default;\n$magenta-30-hover: #ff94c3 !default;\n$magenta-40-hover: #ff57a0 !default;\n$magenta-50-hover: #e3176f !default;\n$magenta-60-hover: #b0215f !default;\n$magenta-70-hover: #bf1d63 !default;\n$magenta-80-hover: #8e0b43 !default;\n$magenta-90-hover: #68032e !default;\n$magenta-100-hover: #53142f !default;\n$orange-10-hover: #ffe2cc !default;\n$orange-20-hover: #ffc69e !default;\n$orange-30-hover: #ff9d57 !default;\n$orange-40-hover: #fa6800 !default;\n$orange-50-hover: #cc5500 !default;\n$orange-60-hover: #9e4200 !default;\n$orange-70-hover: #a84400 !default;\n$orange-80-hover: #753300 !default;\n$orange-90-hover: #522200 !default;\n$orange-100-hover: #421e00 !default;\n$purple-10-hover: #ede5ff !default;\n$purple-20-hover: #dcc7ff !default;\n$purple-30-hover: #c5a3ff !default;\n$purple-40-hover: #ae7aff !default;\n$purple-50-hover: #9352ff !default;\n$purple-60-hover: #7822fb !default;\n$purple-70-hover: #7c3dd6 !default;\n$purple-80-hover: #5b24ad !default;\n$purple-90-hover: #40197b !default;\n$purple-100-hover: #341c59 !default;\n$red-10-hover: #ffe0e0 !default;\n$red-20-hover: #ffc2c5 !default;\n$red-30-hover: #ff99a0 !default;\n$red-40-hover: #ff6168 !default;\n$red-50-hover: #ee0713 !default;\n$red-60-hover: #b81922 !default;\n$red-70-hover: #c21e25 !default;\n$red-80-hover: #921118 !default;\n$red-90-hover: #66050a !default;\n$red-100-hover: #540d11 !default;\n$teal-10-hover: #acf6f6 !default;\n$teal-20-hover: #57e5e5 !default;\n$teal-30-hover: #25cac8 !default;\n$teal-40-hover: #07aba9 !default;\n$teal-50-hover: #008a87 !default;\n$teal-60-hover: #006b68 !default;\n$teal-70-hover: #007070 !default;\n$teal-80-hover: #005357 !default;\n$teal-90-hover: #033940 !default;\n$teal-100-hover: #0f3034 !default;\n$warm-gray-10-hover: #f0e8e6 !default;\n$warm-gray-20-hover: #d8d0cf !default;\n$warm-gray-30-hover: #b9b3b1 !default;\n$warm-gray-40-hover: #9c9696 !default;\n$warm-gray-50-hover: #7f7b7b !default;\n$warm-gray-60-hover: #605d5d !default;\n$warm-gray-70-hover: #696363 !default;\n$warm-gray-80-hover: #4c4848 !default;\n$warm-gray-90-hover: #343232 !default;\n$warm-gray-100-hover: #2c2626 !default;\n$yellow-10-hover: #f8e6a0 !default;\n$yellow-20-hover: #fccd27 !default;\n$yellow-30-hover: #ddb00e !default;\n$yellow-40-hover: #bc9005 !default;\n$yellow-50-hover: #9e7700 !default;\n$yellow-60-hover: #755800 !default;\n$yellow-70-hover: #806000 !default;\n$yellow-80-hover: #5c4600 !default;\n$yellow-90-hover: #3d2e00 !default;\n$yellow-100-hover: #332600 !default;\n\n/// Colors from the IBM Design Language\n/// @access public\n/// @group @carbon/colors\n$colors: (\n  black: (\n    100: #000000,\n  ),\n  blue: (\n    10: #edf5ff,\n    20: #d0e2ff,\n    30: #a6c8ff,\n    40: #78a9ff,\n    50: #4589ff,\n    60: #0f62fe,\n    70: #0043ce,\n    80: #002d9c,\n    90: #001d6c,\n    100: #001141,\n  ),\n  cool-gray: (\n    10: #f2f4f8,\n    20: #dde1e6,\n    30: #c1c7cd,\n    40: #a2a9b0,\n    50: #878d96,\n    60: #697077,\n    70: #4d5358,\n    80: #343a3f,\n    90: #21272a,\n    100: #121619,\n  ),\n  cyan: (\n    10: #e5f6ff,\n    20: #bae6ff,\n    30: #82cfff,\n    40: #33b1ff,\n    50: #1192e8,\n    60: #0072c3,\n    70: #00539a,\n    80: #003a6d,\n    90: #012749,\n    100: #061727,\n  ),\n  gray: (\n    10: #f4f4f4,\n    20: #e0e0e0,\n    30: #c6c6c6,\n    40: #a8a8a8,\n    50: #8d8d8d,\n    60: #6f6f6f,\n    70: #525252,\n    80: #393939,\n    90: #262626,\n    100: #161616,\n  ),\n  green: (\n    10: #defbe6,\n    20: #a7f0ba,\n    30: #6fdc8c,\n    40: #42be65,\n    50: #24a148,\n    60: #198038,\n    70: #0e6027,\n    80: #044317,\n    90: #022d0d,\n    100: #071908,\n  ),\n  magenta: (\n    10: #fff0f7,\n    20: #ffd6e8,\n    30: #ffafd2,\n    40: #ff7eb6,\n    50: #ee5396,\n    60: #d02670,\n    70: #9f1853,\n    80: #740937,\n    90: #510224,\n    100: #2a0a18,\n  ),\n  orange: (\n    10: #fff2e8,\n    20: #ffd9be,\n    30: #ffb784,\n    40: #ff832b,\n    50: #eb6200,\n    60: #ba4e00,\n    70: #8a3800,\n    80: #5e2900,\n    90: #3e1a00,\n    100: #231000,\n  ),\n  purple: (\n    10: #f6f2ff,\n    20: #e8daff,\n    30: #d4bbff,\n    40: #be95ff,\n    50: #a56eff,\n    60: #8a3ffc,\n    70: #6929c4,\n    80: #491d8b,\n    90: #31135e,\n    100: #1c0f30,\n  ),\n  red: (\n    10: #fff1f1,\n    20: #ffd7d9,\n    30: #ffb3b8,\n    40: #ff8389,\n    50: #fa4d56,\n    60: #da1e28,\n    70: #a2191f,\n    80: #750e13,\n    90: #520408,\n    100: #2d0709,\n  ),\n  teal: (\n    10: #d9fbfb,\n    20: #9ef0f0,\n    30: #3ddbd9,\n    40: #08bdba,\n    50: #009d9a,\n    60: #007d79,\n    70: #005d5d,\n    80: #004144,\n    90: #022b30,\n    100: #081a1c,\n  ),\n  warm-gray: (\n    10: #f7f3f2,\n    20: #e5e0df,\n    30: #cac5c4,\n    40: #ada8a8,\n    50: #8f8b8b,\n    60: #726e6e,\n    70: #565151,\n    80: #3c3838,\n    90: #272525,\n    100: #171414,\n  ),\n  white: (\n    0: #ffffff,\n  ),\n  yellow: (\n    10: #fcf4d6,\n    20: #fddc69,\n    30: #f1c21b,\n    40: #d2a106,\n    50: #b28600,\n    60: #8e6a00,\n    70: #684e00,\n    80: #483700,\n    90: #302400,\n    100: #1c1500,\n  ),\n) !default;\n","// Code generated by @carbon/layout. DO NOT EDIT.\n//\n// Copyright IBM Corp. 2018, 2023\n//\n// This source code is licensed under the Apache-2.0 license found in the\n// LICENSE file in the root directory of this source tree.\n//\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-01: 0.125rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-02: 0.25rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-03: 0.5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-04: 0.75rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-05: 1rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-06: 1.5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-07: 2rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-08: 2.5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-09: 3rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-10: 4rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-11: 5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-12: 6rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-13: 10rem !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/layout\n$spacing: (\n  spacing-01: $spacing-01,\n  spacing-02: $spacing-02,\n  spacing-03: $spacing-03,\n  spacing-04: $spacing-04,\n  spacing-05: $spacing-05,\n  spacing-06: $spacing-06,\n  spacing-07: $spacing-07,\n  spacing-08: $spacing-08,\n  spacing-09: $spacing-09,\n  spacing-10: $spacing-10,\n  spacing-11: $spacing-11,\n  spacing-12: $spacing-12,\n  spacing-13: $spacing-13,\n);\n","//\n// Copyright IBM Corp. 2018, 2023\n//\n// This source code is licensed under the Apache-2.0 license found in the\n// LICENSE file in the root directory of this source tree.\n//\n\n// stylelint-disable number-max-precision\n\n@use 'sass:map';\n@use 'sass:math';\n@use '@carbon/grid/scss/config' as gridconfig;\n@use '@carbon/grid/scss/breakpoint' as grid;\n@use 'prefix' as *;\n@use 'font-family';\n@use 'scale';\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$caption-01: (\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$caption-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$label-01: (\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$label-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$legal-01: (\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$legal-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$helper-text-01: (\n  font-size: scale.type-scale(1),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$helper-text-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-short-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-compact-01: $body-short-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-long-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.42857,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-01: $body-long-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-short-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.375,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-compact-02: $body-short-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-long-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.5,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-02: $body-long-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$code-01: (\n  font-family: font-family.font-family('mono'),\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$code-02: (\n  font-family: font-family.font-family('mono'),\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.42857,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.42857,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-compact-01: $productive-heading-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.5,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.375,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-compact-02: $productive-heading-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-03: (\n  font-size: scale.type-scale(5),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.4,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-03: $productive-heading-03 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-04: (\n  font-size: scale.type-scale(7),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-04: $productive-heading-04 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-05: (\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.25,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-05: $productive-heading-05 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-06: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  // Extra digit needed for precision in Chrome\n  line-height: 1.199,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-06: $productive-heading-06 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-07: (\n  font-size: scale.type-scale(12),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-07: $productive-heading-07 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-01: $heading-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-02: $heading-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-03: (\n  font-size: scale.type-scale(5),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.4,\n  letter-spacing: 0,\n  breakpoints: (\n    xlg: (\n      font-size: scale.type-scale(5),\n      line-height: 1.4,\n    ),\n    max: (\n      font-size: scale.type-scale(6),\n      line-height: 1.334,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-03: $expressive-heading-03 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-04: (\n  font-size: scale.type-scale(7),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0,\n  breakpoints: (\n    xlg: (\n      font-size: scale.type-scale(8),\n      line-height: 1.25,\n      font-weight: font-family.font-weight('regular'),\n    ),\n    max: (\n      font-size: scale.type-scale(8),\n      font-weight: font-family.font-weight('regular'),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-04: $expressive-heading-04 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-05: (\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.25,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(9),\n      font-weight: font-family.font-weight('light'),\n      line-height: 1.22,\n    ),\n    lg: (\n      font-size: scale.type-scale(10),\n      line-height: 1.19,\n    ),\n    xlg: (\n      font-size: scale.type-scale(11),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(13),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-05: $expressive-heading-05 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-06: (\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.25,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(9),\n      line-height: 1.22,\n    ),\n    lg: (\n      font-size: scale.type-scale(10),\n      line-height: 1.19,\n    ),\n    xlg: (\n      font-size: scale.type-scale(11),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(13),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-06: $expressive-heading-06 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-paragraph-01: (\n  font-size: scale.type-scale(6),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.334,\n  letter-spacing: 0,\n  breakpoints: (\n    lg: (\n      font-size: scale.type-scale(7),\n      line-height: 1.28572,\n    ),\n    max: (\n      font-size: scale.type-scale(8),\n      line-height: 1.25,\n    ),\n  ),\n);\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-paragraph-01: $expressive-paragraph-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$quotation-01: (\n  font-family: font-family.font-family('serif'),\n  font-size: scale.type-scale(5),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.3,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(5),\n    ),\n    lg: (\n      font-size: scale.type-scale(6),\n      line-height: 1.334,\n    ),\n    xlg: (\n      font-size: scale.type-scale(7),\n      line-height: 1.28572,\n    ),\n    max: (\n      font-size: scale.type-scale(8),\n      line-height: 1.25,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-quotation-01: $quotation-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$quotation-02: (\n  font-family: font-family.font-family('serif'),\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.25,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(9),\n      line-height: 1.22,\n    ),\n    lg: (\n      font-size: scale.type-scale(10),\n      line-height: 1.19,\n    ),\n    xlg: (\n      font-size: scale.type-scale(11),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(13),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-quotation-02: $quotation-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-01: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(10),\n    ),\n    lg: (\n      font-size: scale.type-scale(12),\n    ),\n    xlg: (\n      font-size: scale.type-scale(13),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(15),\n      line-height: 1.13,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-01: $display-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-02: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(10),\n    ),\n    lg: (\n      font-size: scale.type-scale(12),\n    ),\n    xlg: (\n      font-size: scale.type-scale(13),\n      line-height: 1.16,\n    ),\n    max: (\n      font-size: scale.type-scale(15),\n      line-height: 1.13,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-02: $display-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-03: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(12),\n      line-height: 1.18,\n    ),\n    lg: (\n      font-size: scale.type-scale(13),\n      line-height: 1.16,\n      letter-spacing: -0.64px,\n    ),\n    xlg: (\n      font-size: scale.type-scale(15),\n      line-height: 1.13,\n      letter-spacing: -0.64px,\n    ),\n    max: (\n      font-size: scale.type-scale(16),\n      line-height: 1.11,\n      letter-spacing: -0.96px,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-03: $display-03 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-04: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(14),\n      line-height: 1.15,\n    ),\n    lg: (\n      font-size: scale.type-scale(17),\n      line-height: 1.11,\n      letter-spacing: -0.64px,\n    ),\n    xlg: (\n      font-size: scale.type-scale(20),\n      line-height: 1.07,\n      letter-spacing: -0.64px,\n    ),\n    max: (\n      font-size: scale.type-scale(23),\n      line-height: 1.05,\n      letter-spacing: -0.96px,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-04: $display-04 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$tokens: (\n  caption-01: $caption-01,\n  caption-02: $caption-02,\n  label-01: $label-01,\n  label-02: $label-02,\n  helper-text-01: $helper-text-01,\n  helper-text-02: $helper-text-02,\n  body-short-01: $body-short-01,\n  body-short-02: $body-short-02,\n  body-long-01: $body-long-01,\n  body-long-02: $body-long-02,\n  code-01: $code-01,\n  code-02: $code-02,\n  heading-01: $heading-01,\n  heading-02: $heading-02,\n  productive-heading-01: $productive-heading-01,\n  productive-heading-02: $productive-heading-02,\n  productive-heading-03: $productive-heading-03,\n  productive-heading-04: $productive-heading-04,\n  productive-heading-05: $productive-heading-05,\n  productive-heading-06: $productive-heading-06,\n  productive-heading-07: $productive-heading-07,\n  expressive-paragraph-01: $expressive-paragraph-01,\n  expressive-heading-01: $expressive-heading-01,\n  expressive-heading-02: $expressive-heading-02,\n  expressive-heading-03: $expressive-heading-03,\n  expressive-heading-04: $expressive-heading-04,\n  expressive-heading-05: $expressive-heading-05,\n  expressive-heading-06: $expressive-heading-06,\n  quotation-01: $quotation-01,\n  quotation-02: $quotation-02,\n  display-01: $display-01,\n  display-02: $display-02,\n  display-03: $display-03,\n  display-04: $display-04,\n  // V11 Tokens\n  legal-01: $legal-01,\n  legal-02: $legal-02,\n  body-compact-01: $body-compact-01,\n  body-compact-02: $body-compact-02,\n  heading-compact-01: $heading-compact-01,\n  heading-compact-02: $heading-compact-02,\n  body-01: $body-01,\n  body-02: $body-02,\n  heading-03: $heading-03,\n  heading-04: $heading-04,\n  heading-05: $heading-05,\n  heading-06: $heading-06,\n  heading-07: $heading-07,\n  fluid-heading-03: $fluid-heading-03,\n  fluid-heading-04: $fluid-heading-04,\n  fluid-heading-05: $fluid-heading-05,\n  fluid-heading-06: $fluid-heading-06,\n  fluid-paragraph-01: $fluid-paragraph-01,\n  fluid-quotation-01: $fluid-quotation-01,\n  fluid-quotation-02: $fluid-quotation-02,\n  fluid-display-01: $fluid-display-01,\n  fluid-display-02: $fluid-display-02,\n  fluid-display-03: $fluid-display-03,\n  fluid-display-04: $fluid-display-04,\n) !default;\n\n/// @param {Map} $map\n/// @access public\n/// @group @carbon/type\n@mixin properties($map) {\n  @each $name, $value in $map {\n    #{$name}: $value;\n  }\n}\n\n/// @param {Number} $value - Number with units\n/// @return {Number} Without units\n/// @access public\n/// @group @carbon/type\n@function strip-unit($value) {\n  @return math.div($value, $value * 0 + 1);\n}\n\n/// This helper includes fluid type styles for the given token value. Fluid type\n/// means that the `font-size` is computed using `calc()` in order to be\n/// determined by the screen size instead of a breakpoint. As a result, fluid\n/// styles should be used with caution in fixed width contexts.\n///\n/// In addition, we make use of %-based line-heights so that the line-height of\n/// each type style is computed correctly due to the dynamic nature of the\n/// `font-size`.\n///\n/// Most of the logic for this work comes from CSS Tricks:\n/// https://css-tricks.com/snippets/css/fluid-typography/\n///\n/// @param {Map} $type-styles - The value of a given type token\n/// @param {Map} $breakpoints [$grid-breakpoints] - Custom breakpoints to use\n/// @access public\n/// @group @carbon/type\n@mixin fluid-type($type-styles, $breakpoints: gridconfig.$grid-breakpoints) {\n  // Include the initial styles for the given token by default without any\n  // media query guard. This includes `font-size` as a fallback in the case\n  // that a browser does not support `calc()`\n  @include properties(map.remove($type-styles, breakpoints));\n  // We also need to include the `sm` styles by default since they don't\n  // appear in the fluid styles for tokens\n  @include fluid-type-size($type-styles, sm, $breakpoints);\n\n  // Finally, we need to go through all the breakpoints defined in the type\n  // token and apply the properties and fluid type size for that given\n  // breakpoint\n  @each $name, $values in map.get($type-styles, breakpoints) {\n    @include grid.breakpoint($name) {\n      @include properties($values);\n      @include fluid-type-size($type-styles, $name, $breakpoints);\n    }\n  }\n}\n\n/// Computes the fluid `font-size` for a given type style and breakpoint\n/// @param {Map} $type-styles - The styles for a given token\n/// @param {String} $name - The name of the breakpoint to which we apply the fluid\n/// @param {Map} $breakpoints [$grid-breakpoints] - The breakpoints for the grid system\n/// @access public\n/// @group @carbon/type\n@mixin fluid-type-size(\n  $type-styles,\n  $name,\n  $breakpoints: gridconfig.$grid-breakpoints\n) {\n  // Get the information about the breakpoint we're currently working in. Useful\n  // for getting initial width information\n  $breakpoint: map.get($breakpoints, $name);\n\n  // Our fluid styles are captured under the 'breakpoints' property in our type\n  // styles map. These define what values to treat as `max-` variables below\n  $fluid-sizes: map.get($type-styles, breakpoints);\n  $fluid-breakpoint: ();\n  // Special case for `sm` because the styles for small are on the type style\n  // directly\n  @if $name == sm {\n    $fluid-breakpoint: map.remove($type-styles, breakpoints);\n  } @else {\n    $fluid-breakpoint: map.get($fluid-sizes, $name);\n  }\n\n  // Initialize our font-sizes to the default size for the type style\n  $max-font-size: map.get($type-styles, font-size);\n  $min-font-size: map.get($type-styles, font-size);\n  @if map.has-key($fluid-breakpoint, font-size) {\n    $min-font-size: map.get($fluid-breakpoint, font-size);\n  }\n\n  // Initialize our min and max width to the width of the current breakpoint\n  $max-vw: map.get($breakpoint, width);\n  $min-vw: map.get($breakpoint, width);\n\n  // We can use `breakpoint-next` to see if there is another breakpoint we can\n  // use to update `max-font-size` and `max-vw` with larger values\n  $next-breakpoint-available: grid.breakpoint-next($name, $breakpoints);\n  $next-fluid-breakpoint-name: null;\n\n  // We need to figure out what the next available fluid breakpoint is for our\n  // given $type-styles. In this loop we try and iterate through breakpoints\n  // until we either manually set $next-breakpoint-available to null or\n  // `breakpoint-next` returns null.\n  @while $next-breakpoint-available {\n    @if map.has-key($fluid-sizes, $next-breakpoint-available) {\n      $next-fluid-breakpoint-name: $next-breakpoint-available;\n      $next-breakpoint-available: null;\n    } @else {\n      $next-breakpoint-available: grid.breakpoint-next(\n        $next-breakpoint-available,\n        $breakpoints\n      );\n    }\n  }\n\n  // If we have found the next available fluid breakpoint name, then we know\n  // that we have values that we can use to set max-font-size and max-vw as both\n  // values derive from the next breakpoint\n  @if $next-fluid-breakpoint-name {\n    $next-fluid-breakpoint: map.get($breakpoints, $next-fluid-breakpoint-name);\n    $max-font-size: map.get(\n      map.get($fluid-sizes, $next-fluid-breakpoint-name),\n      font-size\n    );\n    $max-vw: map.get($next-fluid-breakpoint, width);\n\n    // prettier-ignore\n    font-size: calc(#{$min-font-size} +\n      #{strip-unit($max-font-size - $min-font-size)} *\n      ((100vw - #{$min-vw}) / #{strip-unit($max-vw - $min-vw)})\n    );\n  } @else {\n    // Otherwise, just default to setting the font size found from the type\n    // style or the given fluid breakpoint in the type style\n    font-size: $min-font-size;\n  }\n}\n\n// TODO move following variable and `custom-property` mixin into shared file for\n// both `@carbon/type` and `@carbon/themes`\n\n/// @access private\n/// @group @carbon/type\n@mixin custom-properties($name, $value) {\n  @each $property, $value in $value {\n    #{$property}: var(\n      --#{$custom-property-prefix}-#{$name}-#{$property},\n      #{$value}\n    );\n  }\n}\n\n/// Helper mixin to include the styles for a given token in any selector in your\n/// project. Also includes an optional fluid option that will enable fluid\n/// styles for the token if they are defined. Fluid styles will cause the\n/// token's font-size to be computed based on the viewport size. As a result, use\n/// with caution in fixed contexts.\n/// @param {String} $name - The name of the token to get the styles for\n/// @param {Boolean} $fluid [false] - Specify whether to include fluid styles for the\n/// @param {Map} $breakpoints [$grid-breakpoints] - Provide a custom breakpoint map to use\n/// @access public\n/// @group @carbon/type\n@mixin type-style(\n  $name,\n  $fluid: false,\n  $breakpoints: gridconfig.$grid-breakpoints\n) {\n  @if not map.has-key($tokens, $name) {\n    @error 'Unable to find a token with the name: `#{$name}`';\n  }\n\n  $token: map.get($tokens, $name);\n\n  // If $fluid is set to true and the token has breakpoints defined for fluid\n  // styles, delegate to the fluid-type helper for the given token\n  @if $fluid == true and map.has-key($token, 'breakpoints') {\n    @include fluid-type($token, $breakpoints);\n  } @else {\n    @include custom-properties($name, $token);\n  }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"container": "-esm-patient-vitals__vitals-header-item__container___p5XwE",
	"abnormal-value": "-esm-patient-vitals__vitals-header-item__abnormal-value___HAWyr",
	"critical-value": "-esm-patient-vitals__vitals-header-item__critical-value___peT7P",
	"label-container": "-esm-patient-vitals__vitals-header-item__label-container___gHTUB",
	"value-container": "-esm-patient-vitals__vitals-header-item__value-container___FOgkv",
	"label": "-esm-patient-vitals__vitals-header-item__label___ajEL0",
	"danger-icon": "-esm-patient-vitals__vitals-header-item__danger-icon___DGpcb",
	"value": "-esm-patient-vitals__vitals-header-item__value___AA1n6",
	"units": "-esm-patient-vitals__vitals-header-item__units___TOg9d",
	"pad-right": "-esm-patient-vitals__vitals-header-item__pad-right___0ixyf",
	"critically-low": "-esm-patient-vitals__vitals-header-item__critically-low___ZZAGy",
	"critically-high": "-esm-patient-vitals__vitals-header-item__critically-high___D78ng",
	"low": "-esm-patient-vitals__vitals-header-item__low___-d1S0",
	"high": "-esm-patient-vitals__vitals-header-item__high___hV5Gr",
	"arrow": "-esm-patient-vitals__vitals-header-item__arrow___6PUyM"
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals/paginated-vitals.scss":
/*!****************************************************************************************************************************************************************************************************************************!*\
  !*** ../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals/paginated-vitals.scss ***!
  \****************************************************************************************************************************************************************************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/api.js */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, "@charset \"UTF-8\";\n.-esm-patient-vitals__paginated-vitals__tableContainer___JG9jv {\n  flex: 1;\n}\n\n.-esm-patient-vitals__paginated-vitals__table___AxhjH td {\n  white-space: nowrap;\n  border-top: 1px solid #e0e0e0;\n  border-bottom: none !important;\n}\n\n.-esm-patient-vitals__paginated-vitals__criticallyLow___e1lPl td:nth-child(2),\n.-esm-patient-vitals__paginated-vitals__criticallyHigh___aV4Dd td:nth-child(2),\n.-esm-patient-vitals__paginated-vitals__low___sD3mz td:nth-child(2),\n.-esm-patient-vitals__paginated-vitals__high___fZjma td:nth-child(2) {\n  font-size: var(--cds-heading-compact-01-font-size, 0.875rem);\n  font-weight: var(--cds-heading-compact-01-font-weight, 600);\n  line-height: var(--cds-heading-compact-01-line-height, 1.28572);\n  letter-spacing: var(--cds-heading-compact-01-letter-spacing, 0.16px);\n}\n\n.-esm-patient-vitals__paginated-vitals__criticallyHigh___aV4Dd,\n.-esm-patient-vitals__paginated-vitals__criticallyLow___e1lPl {\n  border-top: 1px solid #ffc2c5 !important;\n  background-color: #ffd7d9 !important;\n}\n\n.-esm-patient-vitals__paginated-vitals__high___fZjma,\n.-esm-patient-vitals__paginated-vitals__low___sD3mz {\n  border-top: 1px solid #ffd9be !important;\n  background-color: #fff2e8 !important;\n}\n\n.-esm-patient-vitals__paginated-vitals__criticallyLow___e1lPl td:nth-child(2)::after {\n  content: \" ↓↓\";\n}\n\n.-esm-patient-vitals__paginated-vitals__criticallyHigh___aV4Dd td:nth-child(2)::after {\n  content: \" ↑↑\";\n}\n\n.-esm-patient-vitals__paginated-vitals__low___sD3mz td:nth-child(2)::after {\n  content: \" ↓\";\n}\n\n.-esm-patient-vitals__paginated-vitals__high___fZjma td:nth-child(2)::after {\n  content: \" ↑\";\n}\n\n.-esm-patient-vitals__paginated-vitals__off-scale-low___4AL-6 td:nth-child(2)::after {\n  content: \" ↓↓↓\";\n}\n\n.-esm-patient-vitals__paginated-vitals__off-scale-high___eOuDB td:nth-child(2)::after {\n  content: \" ↑↑↑\";\n}\n\n.-esm-patient-vitals__paginated-vitals__offScaleHigh___z2WH8,\n.-esm-patient-vitals__paginated-vitals__offScaleLow___WpL60,\n.-esm-patient-vitals__paginated-vitals__criticallyHigh___aV4Dd,\n.-esm-patient-vitals__paginated-vitals__criticallyLow___e1lPl,\n.-esm-patient-vitals__paginated-vitals__high___fZjma,\n.-esm-patient-vitals__paginated-vitals__low___sD3mz {\n  font-size: var(--cds-heading-compact-01-font-size, 0.875rem);\n  font-weight: var(--cds-heading-compact-01-font-weight, 600);\n  line-height: var(--cds-heading-compact-01-line-height, 1.28572);\n  letter-spacing: var(--cds-heading-compact-01-letter-spacing, 0.16px);\n  color: #161616 !important;\n}\n\n.-esm-patient-vitals__paginated-vitals__criticallyLow___e1lPl::after {\n  content: \" ↓↓\";\n}\n\n.-esm-patient-vitals__paginated-vitals__criticallyHigh___aV4Dd::after {\n  content: \" ↑↑\";\n}\n\n.-esm-patient-vitals__paginated-vitals__low___sD3mz::after {\n  content: \" ↓\";\n}\n\n.-esm-patient-vitals__paginated-vitals__high___fZjma::after {\n  content: \" ↑\";\n}", "",{"version":3,"sources":["webpack://./src/vitals/paginated-vitals.scss","webpack://./../../node_modules/@carbon/type/scss/_styles.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAIhB;EACE,OAAA;AAFF;;AAME;EACE,mBAAA;EACA,6BAAA;EACA,8BAAA;AAHJ;;AAWE;;;;EC80BE,4DAAA;EAAA,2DAAA;EAAA,+DAAA;EAAA,oEAAA;AD/0BJ;;AAMA;;EAEE,wCAAA;EACA,oCAAA;AAHF;;AAMA;;EAEE,wCAAA;EACA,oCAAA;AAHF;;AAOE;EACE,cAAA;AAJJ;;AASE;EACE,cAAA;AANJ;;AAWE;EACE,aAAA;AARJ;;AAaE;EACE,aAAA;AAVJ;;AAeE;EACE,eAAA;AAZJ;;AAiBE;EACE,eAAA;AAdJ;;AAkBA;;;;;;ECyxBI,4DAAA;EAAA,2DAAA;EAAA,+DAAA;EAAA,oEAAA;EDlxBF,yBAAA;AAZF;;AAeA;EACE,cAAA;AAZF;;AAeA;EACE,cAAA;AAZF;;AAeA;EACE,aAAA;AAZF;;AAeA;EACE,aAAA;AAZF","sourcesContent":["@use '@carbon/colors';\r\n@use '@carbon/layout';\r\n@use '@carbon/type';\r\n\r\n.tableContainer {\r\n  flex: 1;\r\n}\r\n\r\n.table {\r\n  td {\r\n    white-space: nowrap;\r\n    border-top: 1px solid colors.$gray-20;\r\n    border-bottom: none !important;\r\n  }\r\n}\r\n\r\n.criticallyLow,\r\n.criticallyHigh,\r\n.low,\r\n.high {\r\n  td:nth-child(2) {\r\n    @include type.type-style('heading-compact-01');\r\n  }\r\n}\r\n\r\n.criticallyHigh,\r\n.criticallyLow {\r\n  border-top: 1px solid colors.$red-20-hover !important;\r\n  background-color: colors.$red-20 !important;\r\n}\r\n\r\n.high,\r\n.low {\r\n  border-top: 1px solid colors.$orange-20 !important;\r\n  background-color: colors.$orange-10 !important;\r\n}\r\n\r\n.criticallyLow {\r\n  td:nth-child(2)::after {\r\n    content: ' ↓↓';\r\n  }\r\n}\r\n\r\n.criticallyHigh {\r\n  td:nth-child(2)::after {\r\n    content: ' ↑↑';\r\n  }\r\n}\r\n\r\n.low {\r\n  td:nth-child(2)::after {\r\n    content: ' ↓';\r\n  }\r\n}\r\n\r\n.high {\r\n  td:nth-child(2)::after {\r\n    content: ' ↑';\r\n  }\r\n}\r\n\r\n.off-scale-low {\r\n  td:nth-child(2)::after {\r\n    content: ' ↓↓↓';\r\n  }\r\n}\r\n\r\n.off-scale-high {\r\n  td:nth-child(2)::after {\r\n    content: ' ↑↑↑';\r\n  }\r\n}\r\n\r\n.offScaleHigh,\r\n.offScaleLow,\r\n.criticallyHigh,\r\n.criticallyLow,\r\n.high,\r\n.low {\r\n  @include type.type-style('heading-compact-01');\r\n  color: colors.$gray-100 !important;\r\n}\r\n\r\n.criticallyLow::after {\r\n  content: ' ↓↓';\r\n}\r\n\r\n.criticallyHigh::after {\r\n  content: ' ↑↑';\r\n}\r\n\r\n.low::after {\r\n  content: ' ↓';\r\n}\r\n\r\n.high::after {\r\n  content: ' ↑';\r\n}\r\n","//\n// Copyright IBM Corp. 2018, 2023\n//\n// This source code is licensed under the Apache-2.0 license found in the\n// LICENSE file in the root directory of this source tree.\n//\n\n// stylelint-disable number-max-precision\n\n@use 'sass:map';\n@use 'sass:math';\n@use '@carbon/grid/scss/config' as gridconfig;\n@use '@carbon/grid/scss/breakpoint' as grid;\n@use 'prefix' as *;\n@use 'font-family';\n@use 'scale';\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$caption-01: (\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$caption-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$label-01: (\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$label-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$legal-01: (\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$legal-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$helper-text-01: (\n  font-size: scale.type-scale(1),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$helper-text-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-short-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-compact-01: $body-short-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-long-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.42857,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-01: $body-long-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-short-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.375,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-compact-02: $body-short-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-long-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.5,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-02: $body-long-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$code-01: (\n  font-family: font-family.font-family('mono'),\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$code-02: (\n  font-family: font-family.font-family('mono'),\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.42857,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.42857,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-compact-01: $productive-heading-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.5,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.375,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-compact-02: $productive-heading-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-03: (\n  font-size: scale.type-scale(5),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.4,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-03: $productive-heading-03 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-04: (\n  font-size: scale.type-scale(7),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-04: $productive-heading-04 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-05: (\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.25,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-05: $productive-heading-05 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-06: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  // Extra digit needed for precision in Chrome\n  line-height: 1.199,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-06: $productive-heading-06 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-07: (\n  font-size: scale.type-scale(12),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-07: $productive-heading-07 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-01: $heading-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-02: $heading-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-03: (\n  font-size: scale.type-scale(5),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.4,\n  letter-spacing: 0,\n  breakpoints: (\n    xlg: (\n      font-size: scale.type-scale(5),\n      line-height: 1.4,\n    ),\n    max: (\n      font-size: scale.type-scale(6),\n      line-height: 1.334,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-03: $expressive-heading-03 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-04: (\n  font-size: scale.type-scale(7),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0,\n  breakpoints: (\n    xlg: (\n      font-size: scale.type-scale(8),\n      line-height: 1.25,\n      font-weight: font-family.font-weight('regular'),\n    ),\n    max: (\n      font-size: scale.type-scale(8),\n      font-weight: font-family.font-weight('regular'),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-04: $expressive-heading-04 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-05: (\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.25,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(9),\n      font-weight: font-family.font-weight('light'),\n      line-height: 1.22,\n    ),\n    lg: (\n      font-size: scale.type-scale(10),\n      line-height: 1.19,\n    ),\n    xlg: (\n      font-size: scale.type-scale(11),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(13),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-05: $expressive-heading-05 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-06: (\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.25,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(9),\n      line-height: 1.22,\n    ),\n    lg: (\n      font-size: scale.type-scale(10),\n      line-height: 1.19,\n    ),\n    xlg: (\n      font-size: scale.type-scale(11),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(13),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-06: $expressive-heading-06 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-paragraph-01: (\n  font-size: scale.type-scale(6),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.334,\n  letter-spacing: 0,\n  breakpoints: (\n    lg: (\n      font-size: scale.type-scale(7),\n      line-height: 1.28572,\n    ),\n    max: (\n      font-size: scale.type-scale(8),\n      line-height: 1.25,\n    ),\n  ),\n);\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-paragraph-01: $expressive-paragraph-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$quotation-01: (\n  font-family: font-family.font-family('serif'),\n  font-size: scale.type-scale(5),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.3,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(5),\n    ),\n    lg: (\n      font-size: scale.type-scale(6),\n      line-height: 1.334,\n    ),\n    xlg: (\n      font-size: scale.type-scale(7),\n      line-height: 1.28572,\n    ),\n    max: (\n      font-size: scale.type-scale(8),\n      line-height: 1.25,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-quotation-01: $quotation-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$quotation-02: (\n  font-family: font-family.font-family('serif'),\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.25,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(9),\n      line-height: 1.22,\n    ),\n    lg: (\n      font-size: scale.type-scale(10),\n      line-height: 1.19,\n    ),\n    xlg: (\n      font-size: scale.type-scale(11),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(13),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-quotation-02: $quotation-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-01: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(10),\n    ),\n    lg: (\n      font-size: scale.type-scale(12),\n    ),\n    xlg: (\n      font-size: scale.type-scale(13),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(15),\n      line-height: 1.13,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-01: $display-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-02: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(10),\n    ),\n    lg: (\n      font-size: scale.type-scale(12),\n    ),\n    xlg: (\n      font-size: scale.type-scale(13),\n      line-height: 1.16,\n    ),\n    max: (\n      font-size: scale.type-scale(15),\n      line-height: 1.13,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-02: $display-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-03: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(12),\n      line-height: 1.18,\n    ),\n    lg: (\n      font-size: scale.type-scale(13),\n      line-height: 1.16,\n      letter-spacing: -0.64px,\n    ),\n    xlg: (\n      font-size: scale.type-scale(15),\n      line-height: 1.13,\n      letter-spacing: -0.64px,\n    ),\n    max: (\n      font-size: scale.type-scale(16),\n      line-height: 1.11,\n      letter-spacing: -0.96px,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-03: $display-03 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-04: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(14),\n      line-height: 1.15,\n    ),\n    lg: (\n      font-size: scale.type-scale(17),\n      line-height: 1.11,\n      letter-spacing: -0.64px,\n    ),\n    xlg: (\n      font-size: scale.type-scale(20),\n      line-height: 1.07,\n      letter-spacing: -0.64px,\n    ),\n    max: (\n      font-size: scale.type-scale(23),\n      line-height: 1.05,\n      letter-spacing: -0.96px,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-04: $display-04 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$tokens: (\n  caption-01: $caption-01,\n  caption-02: $caption-02,\n  label-01: $label-01,\n  label-02: $label-02,\n  helper-text-01: $helper-text-01,\n  helper-text-02: $helper-text-02,\n  body-short-01: $body-short-01,\n  body-short-02: $body-short-02,\n  body-long-01: $body-long-01,\n  body-long-02: $body-long-02,\n  code-01: $code-01,\n  code-02: $code-02,\n  heading-01: $heading-01,\n  heading-02: $heading-02,\n  productive-heading-01: $productive-heading-01,\n  productive-heading-02: $productive-heading-02,\n  productive-heading-03: $productive-heading-03,\n  productive-heading-04: $productive-heading-04,\n  productive-heading-05: $productive-heading-05,\n  productive-heading-06: $productive-heading-06,\n  productive-heading-07: $productive-heading-07,\n  expressive-paragraph-01: $expressive-paragraph-01,\n  expressive-heading-01: $expressive-heading-01,\n  expressive-heading-02: $expressive-heading-02,\n  expressive-heading-03: $expressive-heading-03,\n  expressive-heading-04: $expressive-heading-04,\n  expressive-heading-05: $expressive-heading-05,\n  expressive-heading-06: $expressive-heading-06,\n  quotation-01: $quotation-01,\n  quotation-02: $quotation-02,\n  display-01: $display-01,\n  display-02: $display-02,\n  display-03: $display-03,\n  display-04: $display-04,\n  // V11 Tokens\n  legal-01: $legal-01,\n  legal-02: $legal-02,\n  body-compact-01: $body-compact-01,\n  body-compact-02: $body-compact-02,\n  heading-compact-01: $heading-compact-01,\n  heading-compact-02: $heading-compact-02,\n  body-01: $body-01,\n  body-02: $body-02,\n  heading-03: $heading-03,\n  heading-04: $heading-04,\n  heading-05: $heading-05,\n  heading-06: $heading-06,\n  heading-07: $heading-07,\n  fluid-heading-03: $fluid-heading-03,\n  fluid-heading-04: $fluid-heading-04,\n  fluid-heading-05: $fluid-heading-05,\n  fluid-heading-06: $fluid-heading-06,\n  fluid-paragraph-01: $fluid-paragraph-01,\n  fluid-quotation-01: $fluid-quotation-01,\n  fluid-quotation-02: $fluid-quotation-02,\n  fluid-display-01: $fluid-display-01,\n  fluid-display-02: $fluid-display-02,\n  fluid-display-03: $fluid-display-03,\n  fluid-display-04: $fluid-display-04,\n) !default;\n\n/// @param {Map} $map\n/// @access public\n/// @group @carbon/type\n@mixin properties($map) {\n  @each $name, $value in $map {\n    #{$name}: $value;\n  }\n}\n\n/// @param {Number} $value - Number with units\n/// @return {Number} Without units\n/// @access public\n/// @group @carbon/type\n@function strip-unit($value) {\n  @return math.div($value, $value * 0 + 1);\n}\n\n/// This helper includes fluid type styles for the given token value. Fluid type\n/// means that the `font-size` is computed using `calc()` in order to be\n/// determined by the screen size instead of a breakpoint. As a result, fluid\n/// styles should be used with caution in fixed width contexts.\n///\n/// In addition, we make use of %-based line-heights so that the line-height of\n/// each type style is computed correctly due to the dynamic nature of the\n/// `font-size`.\n///\n/// Most of the logic for this work comes from CSS Tricks:\n/// https://css-tricks.com/snippets/css/fluid-typography/\n///\n/// @param {Map} $type-styles - The value of a given type token\n/// @param {Map} $breakpoints [$grid-breakpoints] - Custom breakpoints to use\n/// @access public\n/// @group @carbon/type\n@mixin fluid-type($type-styles, $breakpoints: gridconfig.$grid-breakpoints) {\n  // Include the initial styles for the given token by default without any\n  // media query guard. This includes `font-size` as a fallback in the case\n  // that a browser does not support `calc()`\n  @include properties(map.remove($type-styles, breakpoints));\n  // We also need to include the `sm` styles by default since they don't\n  // appear in the fluid styles for tokens\n  @include fluid-type-size($type-styles, sm, $breakpoints);\n\n  // Finally, we need to go through all the breakpoints defined in the type\n  // token and apply the properties and fluid type size for that given\n  // breakpoint\n  @each $name, $values in map.get($type-styles, breakpoints) {\n    @include grid.breakpoint($name) {\n      @include properties($values);\n      @include fluid-type-size($type-styles, $name, $breakpoints);\n    }\n  }\n}\n\n/// Computes the fluid `font-size` for a given type style and breakpoint\n/// @param {Map} $type-styles - The styles for a given token\n/// @param {String} $name - The name of the breakpoint to which we apply the fluid\n/// @param {Map} $breakpoints [$grid-breakpoints] - The breakpoints for the grid system\n/// @access public\n/// @group @carbon/type\n@mixin fluid-type-size(\n  $type-styles,\n  $name,\n  $breakpoints: gridconfig.$grid-breakpoints\n) {\n  // Get the information about the breakpoint we're currently working in. Useful\n  // for getting initial width information\n  $breakpoint: map.get($breakpoints, $name);\n\n  // Our fluid styles are captured under the 'breakpoints' property in our type\n  // styles map. These define what values to treat as `max-` variables below\n  $fluid-sizes: map.get($type-styles, breakpoints);\n  $fluid-breakpoint: ();\n  // Special case for `sm` because the styles for small are on the type style\n  // directly\n  @if $name == sm {\n    $fluid-breakpoint: map.remove($type-styles, breakpoints);\n  } @else {\n    $fluid-breakpoint: map.get($fluid-sizes, $name);\n  }\n\n  // Initialize our font-sizes to the default size for the type style\n  $max-font-size: map.get($type-styles, font-size);\n  $min-font-size: map.get($type-styles, font-size);\n  @if map.has-key($fluid-breakpoint, font-size) {\n    $min-font-size: map.get($fluid-breakpoint, font-size);\n  }\n\n  // Initialize our min and max width to the width of the current breakpoint\n  $max-vw: map.get($breakpoint, width);\n  $min-vw: map.get($breakpoint, width);\n\n  // We can use `breakpoint-next` to see if there is another breakpoint we can\n  // use to update `max-font-size` and `max-vw` with larger values\n  $next-breakpoint-available: grid.breakpoint-next($name, $breakpoints);\n  $next-fluid-breakpoint-name: null;\n\n  // We need to figure out what the next available fluid breakpoint is for our\n  // given $type-styles. In this loop we try and iterate through breakpoints\n  // until we either manually set $next-breakpoint-available to null or\n  // `breakpoint-next` returns null.\n  @while $next-breakpoint-available {\n    @if map.has-key($fluid-sizes, $next-breakpoint-available) {\n      $next-fluid-breakpoint-name: $next-breakpoint-available;\n      $next-breakpoint-available: null;\n    } @else {\n      $next-breakpoint-available: grid.breakpoint-next(\n        $next-breakpoint-available,\n        $breakpoints\n      );\n    }\n  }\n\n  // If we have found the next available fluid breakpoint name, then we know\n  // that we have values that we can use to set max-font-size and max-vw as both\n  // values derive from the next breakpoint\n  @if $next-fluid-breakpoint-name {\n    $next-fluid-breakpoint: map.get($breakpoints, $next-fluid-breakpoint-name);\n    $max-font-size: map.get(\n      map.get($fluid-sizes, $next-fluid-breakpoint-name),\n      font-size\n    );\n    $max-vw: map.get($next-fluid-breakpoint, width);\n\n    // prettier-ignore\n    font-size: calc(#{$min-font-size} +\n      #{strip-unit($max-font-size - $min-font-size)} *\n      ((100vw - #{$min-vw}) / #{strip-unit($max-vw - $min-vw)})\n    );\n  } @else {\n    // Otherwise, just default to setting the font size found from the type\n    // style or the given fluid breakpoint in the type style\n    font-size: $min-font-size;\n  }\n}\n\n// TODO move following variable and `custom-property` mixin into shared file for\n// both `@carbon/type` and `@carbon/themes`\n\n/// @access private\n/// @group @carbon/type\n@mixin custom-properties($name, $value) {\n  @each $property, $value in $value {\n    #{$property}: var(\n      --#{$custom-property-prefix}-#{$name}-#{$property},\n      #{$value}\n    );\n  }\n}\n\n/// Helper mixin to include the styles for a given token in any selector in your\n/// project. Also includes an optional fluid option that will enable fluid\n/// styles for the token if they are defined. Fluid styles will cause the\n/// token's font-size to be computed based on the viewport size. As a result, use\n/// with caution in fixed contexts.\n/// @param {String} $name - The name of the token to get the styles for\n/// @param {Boolean} $fluid [false] - Specify whether to include fluid styles for the\n/// @param {Map} $breakpoints [$grid-breakpoints] - Provide a custom breakpoint map to use\n/// @access public\n/// @group @carbon/type\n@mixin type-style(\n  $name,\n  $fluid: false,\n  $breakpoints: gridconfig.$grid-breakpoints\n) {\n  @if not map.has-key($tokens, $name) {\n    @error 'Unable to find a token with the name: `#{$name}`';\n  }\n\n  $token: map.get($tokens, $name);\n\n  // If $fluid is set to true and the token has breakpoints defined for fluid\n  // styles, delegate to the fluid-type helper for the given token\n  @if $fluid == true and map.has-key($token, 'breakpoints') {\n    @include fluid-type($token, $breakpoints);\n  } @else {\n    @include custom-properties($name, $token);\n  }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"tableContainer": "-esm-patient-vitals__paginated-vitals__tableContainer___JG9jv",
	"table": "-esm-patient-vitals__paginated-vitals__table___AxhjH",
	"criticallyLow": "-esm-patient-vitals__paginated-vitals__criticallyLow___e1lPl",
	"criticallyHigh": "-esm-patient-vitals__paginated-vitals__criticallyHigh___aV4Dd",
	"low": "-esm-patient-vitals__paginated-vitals__low___sD3mz",
	"high": "-esm-patient-vitals__paginated-vitals__high___fZjma",
	"off-scale-low": "-esm-patient-vitals__paginated-vitals__off-scale-low___4AL-6",
	"off-scale-high": "-esm-patient-vitals__paginated-vitals__off-scale-high___eOuDB",
	"offScaleHigh": "-esm-patient-vitals__paginated-vitals__offScaleHigh___z2WH8",
	"offScaleLow": "-esm-patient-vitals__paginated-vitals__offScaleLow___WpL60"
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals/print/print.scss":
/*!***********************************************************************************************************************************************************************************************************************!*\
  !*** ../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals/print/print.scss ***!
  \***********************************************************************************************************************************************************************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/api.js */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, "@media screen {\n  .-esm-patient-vitals__print__printPage___7BQnq {\n    background-color: #ffffff;\n    display: none;\n  }\n}\n@media print {\n  @page {\n    size: auto;\n    margin: 2.5rem;\n  }\n  .-esm-patient-vitals__print__header___7GY7x {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    background-color: #ffffff;\n  }\n  .-esm-patient-vitals__print__patientDetails___7jMXF {\n    font-size: var(--cds-body-compact-02-font-size, 1rem);\n    font-weight: var(--cds-body-compact-02-font-weight, 400);\n    line-height: var(--cds-body-compact-02-line-height, 1.375);\n    letter-spacing: var(--cds-body-compact-02-letter-spacing, 0);\n    margin: 0 0.5rem;\n  }\n  .-esm-patient-vitals__print__patientInfo___LIJzR {\n    color: #393939;\n    font-size: var(--cds-body-compact-02-font-size, 1rem);\n    font-weight: var(--cds-body-compact-02-font-weight, 400);\n    line-height: var(--cds-body-compact-02-line-height, 1.375);\n    letter-spacing: var(--cds-body-compact-02-letter-spacing, 0);\n  }\n  .-esm-patient-vitals__print__name___gfvQ9 {\n    font-size: var(--cds-heading-compact-02-font-size, 1rem);\n    font-weight: var(--cds-heading-compact-02-font-weight, 600);\n    line-height: var(--cds-heading-compact-02-line-height, 1.375);\n    letter-spacing: var(--cds-heading-compact-02-letter-spacing, 0);\n    margin-right: 0.5rem;\n  }\n  .-esm-patient-vitals__print__footer___dK9c- {\n    font-size: 0.75rem;\n    display: flex;\n  }\n  .-esm-patient-vitals__print__date___56Z1T {\n    margin-left: 1.5rem;\n  }\n  .-esm-patient-vitals__print__gender___V7a6G {\n    text-transform: capitalize;\n  }\n  .-esm-patient-vitals__print__printedBy___y3CK\\+ {\n    font-size: var(--cds-body-compact-01-font-size, 0.875rem);\n    font-weight: var(--cds-body-compact-01-font-weight, 400);\n    line-height: var(--cds-body-compact-01-line-height, 1.28572);\n    letter-spacing: var(--cds-body-compact-01-letter-spacing, 0.16px);\n    margin: 0 0.25rem;\n  }\n  .-esm-patient-vitals__print__subheader___iXVg7 {\n    font-size: var(--cds-heading-03-font-size, 1.25rem);\n    font-weight: var(--cds-heading-03-font-weight, 400);\n    line-height: var(--cds-heading-03-line-height, 1.4);\n    letter-spacing: var(--cds-heading-03-letter-spacing, 0);\n    color: #525252;\n    padding: 0.5rem;\n    text-align: center;\n  }\n}", "",{"version":3,"sources":["webpack://./src/vitals/print/print.scss","webpack://./../../node_modules/@carbon/colors/index.scss","webpack://./../../node_modules/@carbon/layout/scss/generated/_spacing.scss","webpack://./../../node_modules/@carbon/type/scss/_styles.scss"],"names":[],"mappings":"AAIA;EACE;IACE,yBCGI;IDFJ,aAAA;EAHF;AACF;AAMA;EACE;IACE,UAAA;IACA,cEgCS;EFpCX;EAOA;IACE,aAAA;IACA,mBAAA;IACA,8BAAA;IACA,yBCZI;EDON;EAQA;IG00BE,qDAAA;IAAA,wDAAA;IAAA,0DAAA;IAAA,4DAAA;IHx0BA,gBAAA;EAHF;EAMA;IACE,cCmBM;IEizBN,qDAAA;IAAA,wDAAA;IAAA,0DAAA;IAAA,4DAAA;EHp0BF;EAIA;IGg0BE,wDAAA;IAAA,2DAAA;IAAA,6DAAA;IAAA,+DAAA;IH9zBA,oBEfS;EFgBX;EAEA;IACE,kBEdS;IFeT,aAAA;EAAF;EAGA;IACE,mBETS;EFQX;EAIA;IACE,0BAAA;EAFF;EAKA;IG8yBE,yDAAA;IAAA,wDAAA;IAAA,4DAAA;IAAA,iEAAA;IH5yBA,iBAAA;EAAF;EAGA;IGyyBE,mDAAA;IAAA,mDAAA;IAAA,mDAAA;IAAA,uDAAA;IHvyBA,cCXM;IDYN,eEvCS;IFwCT,kBAAA;EAEF;AACF","sourcesContent":["@use '@carbon/colors';\r\n@use '@carbon/layout';\r\n@use '@carbon/type';\r\n\r\n@media screen {\r\n  .printPage {\r\n    background-color: colors.$white;\r\n    display: none;\r\n  }\r\n}\r\n\r\n@media print {\r\n  @page {\r\n    size: auto;\r\n    margin: layout.$spacing-08;\r\n  }\r\n\r\n  .header {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    background-color: colors.$white;\r\n  }\r\n\r\n  .patientDetails {\r\n    @include type.type-style('body-compact-02');\r\n    margin: 0 layout.$spacing-03;\r\n  }\r\n\r\n  .patientInfo {\r\n    color: colors.$gray-80;\r\n    @include type.type-style('body-compact-02');\r\n  }\r\n\r\n  .name {\r\n    @include type.type-style('heading-compact-02');\r\n    margin-right: layout.$spacing-03;\r\n  }\r\n\r\n  .footer {\r\n    font-size: layout.$spacing-04;\r\n    display: flex;\r\n  }\r\n\r\n  .date {\r\n    margin-left: layout.$spacing-06;\r\n  }\r\n\r\n  .gender {\r\n    text-transform: capitalize;\r\n  }\r\n\r\n  .printedBy {\r\n    @include type.type-style('body-compact-01');\r\n    margin: 0 layout.$spacing-02;\r\n  }\r\n\r\n  .subheader {\r\n    @include type.type-style('heading-03');\r\n    color: colors.$gray-70;\r\n    padding: layout.$spacing-03;\r\n    text-align: center;\r\n  }\r\n}\r\n","// Code generated by @carbon/colors. DO NOT EDIT.\n//\n// Copyright IBM Corp. 2018, 2023\n//\n// This source code is licensed under the Apache-2.0 license found in the\n// LICENSE file in the root directory of this source tree.\n//\n\n$black: #000000 !default;\n$white: #ffffff !default;\n\n$black-100: #000000 !default;\n$blue-10: #edf5ff !default;\n$blue-20: #d0e2ff !default;\n$blue-30: #a6c8ff !default;\n$blue-40: #78a9ff !default;\n$blue-50: #4589ff !default;\n$blue-60: #0f62fe !default;\n$blue-70: #0043ce !default;\n$blue-80: #002d9c !default;\n$blue-90: #001d6c !default;\n$blue-100: #001141 !default;\n$cool-gray-10: #f2f4f8 !default;\n$cool-gray-20: #dde1e6 !default;\n$cool-gray-30: #c1c7cd !default;\n$cool-gray-40: #a2a9b0 !default;\n$cool-gray-50: #878d96 !default;\n$cool-gray-60: #697077 !default;\n$cool-gray-70: #4d5358 !default;\n$cool-gray-80: #343a3f !default;\n$cool-gray-90: #21272a !default;\n$cool-gray-100: #121619 !default;\n$cyan-10: #e5f6ff !default;\n$cyan-20: #bae6ff !default;\n$cyan-30: #82cfff !default;\n$cyan-40: #33b1ff !default;\n$cyan-50: #1192e8 !default;\n$cyan-60: #0072c3 !default;\n$cyan-70: #00539a !default;\n$cyan-80: #003a6d !default;\n$cyan-90: #012749 !default;\n$cyan-100: #061727 !default;\n$gray-10: #f4f4f4 !default;\n$gray-20: #e0e0e0 !default;\n$gray-30: #c6c6c6 !default;\n$gray-40: #a8a8a8 !default;\n$gray-50: #8d8d8d !default;\n$gray-60: #6f6f6f !default;\n$gray-70: #525252 !default;\n$gray-80: #393939 !default;\n$gray-90: #262626 !default;\n$gray-100: #161616 !default;\n$green-10: #defbe6 !default;\n$green-20: #a7f0ba !default;\n$green-30: #6fdc8c !default;\n$green-40: #42be65 !default;\n$green-50: #24a148 !default;\n$green-60: #198038 !default;\n$green-70: #0e6027 !default;\n$green-80: #044317 !default;\n$green-90: #022d0d !default;\n$green-100: #071908 !default;\n$magenta-10: #fff0f7 !default;\n$magenta-20: #ffd6e8 !default;\n$magenta-30: #ffafd2 !default;\n$magenta-40: #ff7eb6 !default;\n$magenta-50: #ee5396 !default;\n$magenta-60: #d02670 !default;\n$magenta-70: #9f1853 !default;\n$magenta-80: #740937 !default;\n$magenta-90: #510224 !default;\n$magenta-100: #2a0a18 !default;\n$orange-10: #fff2e8 !default;\n$orange-20: #ffd9be !default;\n$orange-30: #ffb784 !default;\n$orange-40: #ff832b !default;\n$orange-50: #eb6200 !default;\n$orange-60: #ba4e00 !default;\n$orange-70: #8a3800 !default;\n$orange-80: #5e2900 !default;\n$orange-90: #3e1a00 !default;\n$orange-100: #231000 !default;\n$purple-10: #f6f2ff !default;\n$purple-20: #e8daff !default;\n$purple-30: #d4bbff !default;\n$purple-40: #be95ff !default;\n$purple-50: #a56eff !default;\n$purple-60: #8a3ffc !default;\n$purple-70: #6929c4 !default;\n$purple-80: #491d8b !default;\n$purple-90: #31135e !default;\n$purple-100: #1c0f30 !default;\n$red-10: #fff1f1 !default;\n$red-20: #ffd7d9 !default;\n$red-30: #ffb3b8 !default;\n$red-40: #ff8389 !default;\n$red-50: #fa4d56 !default;\n$red-60: #da1e28 !default;\n$red-70: #a2191f !default;\n$red-80: #750e13 !default;\n$red-90: #520408 !default;\n$red-100: #2d0709 !default;\n$teal-10: #d9fbfb !default;\n$teal-20: #9ef0f0 !default;\n$teal-30: #3ddbd9 !default;\n$teal-40: #08bdba !default;\n$teal-50: #009d9a !default;\n$teal-60: #007d79 !default;\n$teal-70: #005d5d !default;\n$teal-80: #004144 !default;\n$teal-90: #022b30 !default;\n$teal-100: #081a1c !default;\n$warm-gray-10: #f7f3f2 !default;\n$warm-gray-20: #e5e0df !default;\n$warm-gray-30: #cac5c4 !default;\n$warm-gray-40: #ada8a8 !default;\n$warm-gray-50: #8f8b8b !default;\n$warm-gray-60: #726e6e !default;\n$warm-gray-70: #565151 !default;\n$warm-gray-80: #3c3838 !default;\n$warm-gray-90: #272525 !default;\n$warm-gray-100: #171414 !default;\n$white-0: #ffffff !default;\n$yellow-10: #fcf4d6 !default;\n$yellow-20: #fddc69 !default;\n$yellow-30: #f1c21b !default;\n$yellow-40: #d2a106 !default;\n$yellow-50: #b28600 !default;\n$yellow-60: #8e6a00 !default;\n$yellow-70: #684e00 !default;\n$yellow-80: #483700 !default;\n$yellow-90: #302400 !default;\n$yellow-100: #1c1500 !default;\n\n$white-hover: #e8e8e8 !default;\n$black-hover: #212121 !default;\n$blue-10-hover: #dbebff !default;\n$blue-20-hover: #b8d3ff !default;\n$blue-30-hover: #8ab6ff !default;\n$blue-40-hover: #5c97ff !default;\n$blue-50-hover: #1f70ff !default;\n$blue-60-hover: #0050e6 !default;\n$blue-70-hover: #0053ff !default;\n$blue-80-hover: #0039c7 !default;\n$blue-90-hover: #00258a !default;\n$blue-100-hover: #001f75 !default;\n$cool-gray-10-hover: #e4e9f1 !default;\n$cool-gray-20-hover: #cdd3da !default;\n$cool-gray-30-hover: #adb5bd !default;\n$cool-gray-40-hover: #9199a1 !default;\n$cool-gray-50-hover: #757b85 !default;\n$cool-gray-60-hover: #585e64 !default;\n$cool-gray-70-hover: #5d646a !default;\n$cool-gray-80-hover: #434a51 !default;\n$cool-gray-90-hover: #2b3236 !default;\n$cool-gray-100-hover: #222a2f !default;\n$cyan-10-hover: #cceeff !default;\n$cyan-20-hover: #99daff !default;\n$cyan-30-hover: #57beff !default;\n$cyan-40-hover: #059fff !default;\n$cyan-50-hover: #0f7ec8 !default;\n$cyan-60-hover: #005fa3 !default;\n$cyan-70-hover: #0066bd !default;\n$cyan-80-hover: #00498a !default;\n$cyan-90-hover: #013360 !default;\n$cyan-100-hover: #0b2947 !default;\n$gray-10-hover: #e8e8e8 !default;\n$gray-20-hover: #d1d1d1 !default;\n$gray-30-hover: #b5b5b5 !default;\n$gray-40-hover: #999999 !default;\n$gray-50-hover: #7a7a7a !default;\n$gray-60-hover: #5e5e5e !default;\n$gray-70-hover: #636363 !default;\n$gray-80-hover: #474747 !default;\n$gray-90-hover: #333333 !default;\n$gray-100-hover: #292929 !default;\n$green-10-hover: #b6f6c8 !default;\n$green-20-hover: #74e792 !default;\n$green-30-hover: #36ce5e !default;\n$green-40-hover: #3bab5a !default;\n$green-50-hover: #208e3f !default;\n$green-60-hover: #166f31 !default;\n$green-70-hover: #11742f !default;\n$green-80-hover: #05521c !default;\n$green-90-hover: #033b11 !default;\n$green-100-hover: #0d300f !default;\n$magenta-10-hover: #ffe0ef !default;\n$magenta-20-hover: #ffbdda !default;\n$magenta-30-hover: #ff94c3 !default;\n$magenta-40-hover: #ff57a0 !default;\n$magenta-50-hover: #e3176f !default;\n$magenta-60-hover: #b0215f !default;\n$magenta-70-hover: #bf1d63 !default;\n$magenta-80-hover: #8e0b43 !default;\n$magenta-90-hover: #68032e !default;\n$magenta-100-hover: #53142f !default;\n$orange-10-hover: #ffe2cc !default;\n$orange-20-hover: #ffc69e !default;\n$orange-30-hover: #ff9d57 !default;\n$orange-40-hover: #fa6800 !default;\n$orange-50-hover: #cc5500 !default;\n$orange-60-hover: #9e4200 !default;\n$orange-70-hover: #a84400 !default;\n$orange-80-hover: #753300 !default;\n$orange-90-hover: #522200 !default;\n$orange-100-hover: #421e00 !default;\n$purple-10-hover: #ede5ff !default;\n$purple-20-hover: #dcc7ff !default;\n$purple-30-hover: #c5a3ff !default;\n$purple-40-hover: #ae7aff !default;\n$purple-50-hover: #9352ff !default;\n$purple-60-hover: #7822fb !default;\n$purple-70-hover: #7c3dd6 !default;\n$purple-80-hover: #5b24ad !default;\n$purple-90-hover: #40197b !default;\n$purple-100-hover: #341c59 !default;\n$red-10-hover: #ffe0e0 !default;\n$red-20-hover: #ffc2c5 !default;\n$red-30-hover: #ff99a0 !default;\n$red-40-hover: #ff6168 !default;\n$red-50-hover: #ee0713 !default;\n$red-60-hover: #b81922 !default;\n$red-70-hover: #c21e25 !default;\n$red-80-hover: #921118 !default;\n$red-90-hover: #66050a !default;\n$red-100-hover: #540d11 !default;\n$teal-10-hover: #acf6f6 !default;\n$teal-20-hover: #57e5e5 !default;\n$teal-30-hover: #25cac8 !default;\n$teal-40-hover: #07aba9 !default;\n$teal-50-hover: #008a87 !default;\n$teal-60-hover: #006b68 !default;\n$teal-70-hover: #007070 !default;\n$teal-80-hover: #005357 !default;\n$teal-90-hover: #033940 !default;\n$teal-100-hover: #0f3034 !default;\n$warm-gray-10-hover: #f0e8e6 !default;\n$warm-gray-20-hover: #d8d0cf !default;\n$warm-gray-30-hover: #b9b3b1 !default;\n$warm-gray-40-hover: #9c9696 !default;\n$warm-gray-50-hover: #7f7b7b !default;\n$warm-gray-60-hover: #605d5d !default;\n$warm-gray-70-hover: #696363 !default;\n$warm-gray-80-hover: #4c4848 !default;\n$warm-gray-90-hover: #343232 !default;\n$warm-gray-100-hover: #2c2626 !default;\n$yellow-10-hover: #f8e6a0 !default;\n$yellow-20-hover: #fccd27 !default;\n$yellow-30-hover: #ddb00e !default;\n$yellow-40-hover: #bc9005 !default;\n$yellow-50-hover: #9e7700 !default;\n$yellow-60-hover: #755800 !default;\n$yellow-70-hover: #806000 !default;\n$yellow-80-hover: #5c4600 !default;\n$yellow-90-hover: #3d2e00 !default;\n$yellow-100-hover: #332600 !default;\n\n/// Colors from the IBM Design Language\n/// @access public\n/// @group @carbon/colors\n$colors: (\n  black: (\n    100: #000000,\n  ),\n  blue: (\n    10: #edf5ff,\n    20: #d0e2ff,\n    30: #a6c8ff,\n    40: #78a9ff,\n    50: #4589ff,\n    60: #0f62fe,\n    70: #0043ce,\n    80: #002d9c,\n    90: #001d6c,\n    100: #001141,\n  ),\n  cool-gray: (\n    10: #f2f4f8,\n    20: #dde1e6,\n    30: #c1c7cd,\n    40: #a2a9b0,\n    50: #878d96,\n    60: #697077,\n    70: #4d5358,\n    80: #343a3f,\n    90: #21272a,\n    100: #121619,\n  ),\n  cyan: (\n    10: #e5f6ff,\n    20: #bae6ff,\n    30: #82cfff,\n    40: #33b1ff,\n    50: #1192e8,\n    60: #0072c3,\n    70: #00539a,\n    80: #003a6d,\n    90: #012749,\n    100: #061727,\n  ),\n  gray: (\n    10: #f4f4f4,\n    20: #e0e0e0,\n    30: #c6c6c6,\n    40: #a8a8a8,\n    50: #8d8d8d,\n    60: #6f6f6f,\n    70: #525252,\n    80: #393939,\n    90: #262626,\n    100: #161616,\n  ),\n  green: (\n    10: #defbe6,\n    20: #a7f0ba,\n    30: #6fdc8c,\n    40: #42be65,\n    50: #24a148,\n    60: #198038,\n    70: #0e6027,\n    80: #044317,\n    90: #022d0d,\n    100: #071908,\n  ),\n  magenta: (\n    10: #fff0f7,\n    20: #ffd6e8,\n    30: #ffafd2,\n    40: #ff7eb6,\n    50: #ee5396,\n    60: #d02670,\n    70: #9f1853,\n    80: #740937,\n    90: #510224,\n    100: #2a0a18,\n  ),\n  orange: (\n    10: #fff2e8,\n    20: #ffd9be,\n    30: #ffb784,\n    40: #ff832b,\n    50: #eb6200,\n    60: #ba4e00,\n    70: #8a3800,\n    80: #5e2900,\n    90: #3e1a00,\n    100: #231000,\n  ),\n  purple: (\n    10: #f6f2ff,\n    20: #e8daff,\n    30: #d4bbff,\n    40: #be95ff,\n    50: #a56eff,\n    60: #8a3ffc,\n    70: #6929c4,\n    80: #491d8b,\n    90: #31135e,\n    100: #1c0f30,\n  ),\n  red: (\n    10: #fff1f1,\n    20: #ffd7d9,\n    30: #ffb3b8,\n    40: #ff8389,\n    50: #fa4d56,\n    60: #da1e28,\n    70: #a2191f,\n    80: #750e13,\n    90: #520408,\n    100: #2d0709,\n  ),\n  teal: (\n    10: #d9fbfb,\n    20: #9ef0f0,\n    30: #3ddbd9,\n    40: #08bdba,\n    50: #009d9a,\n    60: #007d79,\n    70: #005d5d,\n    80: #004144,\n    90: #022b30,\n    100: #081a1c,\n  ),\n  warm-gray: (\n    10: #f7f3f2,\n    20: #e5e0df,\n    30: #cac5c4,\n    40: #ada8a8,\n    50: #8f8b8b,\n    60: #726e6e,\n    70: #565151,\n    80: #3c3838,\n    90: #272525,\n    100: #171414,\n  ),\n  white: (\n    0: #ffffff,\n  ),\n  yellow: (\n    10: #fcf4d6,\n    20: #fddc69,\n    30: #f1c21b,\n    40: #d2a106,\n    50: #b28600,\n    60: #8e6a00,\n    70: #684e00,\n    80: #483700,\n    90: #302400,\n    100: #1c1500,\n  ),\n) !default;\n","// Code generated by @carbon/layout. DO NOT EDIT.\n//\n// Copyright IBM Corp. 2018, 2023\n//\n// This source code is licensed under the Apache-2.0 license found in the\n// LICENSE file in the root directory of this source tree.\n//\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-01: 0.125rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-02: 0.25rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-03: 0.5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-04: 0.75rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-05: 1rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-06: 1.5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-07: 2rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-08: 2.5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-09: 3rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-10: 4rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-11: 5rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-12: 6rem !default;\n\n/// @type Number\n/// @access public\n/// @group @carbon/layout\n$spacing-13: 10rem !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/layout\n$spacing: (\n  spacing-01: $spacing-01,\n  spacing-02: $spacing-02,\n  spacing-03: $spacing-03,\n  spacing-04: $spacing-04,\n  spacing-05: $spacing-05,\n  spacing-06: $spacing-06,\n  spacing-07: $spacing-07,\n  spacing-08: $spacing-08,\n  spacing-09: $spacing-09,\n  spacing-10: $spacing-10,\n  spacing-11: $spacing-11,\n  spacing-12: $spacing-12,\n  spacing-13: $spacing-13,\n);\n","//\n// Copyright IBM Corp. 2018, 2023\n//\n// This source code is licensed under the Apache-2.0 license found in the\n// LICENSE file in the root directory of this source tree.\n//\n\n// stylelint-disable number-max-precision\n\n@use 'sass:map';\n@use 'sass:math';\n@use '@carbon/grid/scss/config' as gridconfig;\n@use '@carbon/grid/scss/breakpoint' as grid;\n@use 'prefix' as *;\n@use 'font-family';\n@use 'scale';\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$caption-01: (\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$caption-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$label-01: (\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$label-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$legal-01: (\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$legal-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$helper-text-01: (\n  font-size: scale.type-scale(1),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @deprecated\n/// @group @carbon/type\n$helper-text-02: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-short-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-compact-01: $body-short-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-long-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.42857,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-01: $body-long-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-short-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.375,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-compact-02: $body-short-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-long-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.5,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$body-02: $body-long-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$code-01: (\n  font-family: font-family.font-family('mono'),\n  font-size: scale.type-scale(1),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.33333,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$code-02: (\n  font-family: font-family.font-family('mono'),\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.42857,\n  letter-spacing: 0.32px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.42857,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-01: (\n  font-size: scale.type-scale(2),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.28572,\n  letter-spacing: 0.16px,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-compact-01: $productive-heading-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.5,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-02: (\n  font-size: scale.type-scale(3),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.375,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-compact-02: $productive-heading-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-03: (\n  font-size: scale.type-scale(5),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.4,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-03: $productive-heading-03 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-04: (\n  font-size: scale.type-scale(7),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-04: $productive-heading-04 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-05: (\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.25,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-05: $productive-heading-05 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-06: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  // Extra digit needed for precision in Chrome\n  line-height: 1.199,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-06: $productive-heading-06 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$productive-heading-07: (\n  font-size: scale.type-scale(12),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$heading-07: $productive-heading-07 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-01: $heading-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-02: $heading-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-03: (\n  font-size: scale.type-scale(5),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.4,\n  letter-spacing: 0,\n  breakpoints: (\n    xlg: (\n      font-size: scale.type-scale(5),\n      line-height: 1.4,\n    ),\n    max: (\n      font-size: scale.type-scale(6),\n      line-height: 1.334,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-03: $expressive-heading-03 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-04: (\n  font-size: scale.type-scale(7),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.28572,\n  letter-spacing: 0,\n  breakpoints: (\n    xlg: (\n      font-size: scale.type-scale(8),\n      line-height: 1.25,\n      font-weight: font-family.font-weight('regular'),\n    ),\n    max: (\n      font-size: scale.type-scale(8),\n      font-weight: font-family.font-weight('regular'),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-04: $expressive-heading-04 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-05: (\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.25,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(9),\n      font-weight: font-family.font-weight('light'),\n      line-height: 1.22,\n    ),\n    lg: (\n      font-size: scale.type-scale(10),\n      line-height: 1.19,\n    ),\n    xlg: (\n      font-size: scale.type-scale(11),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(13),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-05: $expressive-heading-05 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-heading-06: (\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.25,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(9),\n      line-height: 1.22,\n    ),\n    lg: (\n      font-size: scale.type-scale(10),\n      line-height: 1.19,\n    ),\n    xlg: (\n      font-size: scale.type-scale(11),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(13),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-heading-06: $expressive-heading-06 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$expressive-paragraph-01: (\n  font-size: scale.type-scale(6),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.334,\n  letter-spacing: 0,\n  breakpoints: (\n    lg: (\n      font-size: scale.type-scale(7),\n      line-height: 1.28572,\n    ),\n    max: (\n      font-size: scale.type-scale(8),\n      line-height: 1.25,\n    ),\n  ),\n);\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-paragraph-01: $expressive-paragraph-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$quotation-01: (\n  font-family: font-family.font-family('serif'),\n  font-size: scale.type-scale(5),\n  font-weight: font-family.font-weight('regular'),\n  line-height: 1.3,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(5),\n    ),\n    lg: (\n      font-size: scale.type-scale(6),\n      line-height: 1.334,\n    ),\n    xlg: (\n      font-size: scale.type-scale(7),\n      line-height: 1.28572,\n    ),\n    max: (\n      font-size: scale.type-scale(8),\n      line-height: 1.25,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-quotation-01: $quotation-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$quotation-02: (\n  font-family: font-family.font-family('serif'),\n  font-size: scale.type-scale(8),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.25,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(9),\n      line-height: 1.22,\n    ),\n    lg: (\n      font-size: scale.type-scale(10),\n      line-height: 1.19,\n    ),\n    xlg: (\n      font-size: scale.type-scale(11),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(13),\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-quotation-02: $quotation-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-01: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(10),\n    ),\n    lg: (\n      font-size: scale.type-scale(12),\n    ),\n    xlg: (\n      font-size: scale.type-scale(13),\n      line-height: 1.17,\n    ),\n    max: (\n      font-size: scale.type-scale(15),\n      line-height: 1.13,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-01: $display-01 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-02: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('semibold'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(10),\n    ),\n    lg: (\n      font-size: scale.type-scale(12),\n    ),\n    xlg: (\n      font-size: scale.type-scale(13),\n      line-height: 1.16,\n    ),\n    max: (\n      font-size: scale.type-scale(15),\n      line-height: 1.13,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-02: $display-02 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-03: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(12),\n      line-height: 1.18,\n    ),\n    lg: (\n      font-size: scale.type-scale(13),\n      line-height: 1.16,\n      letter-spacing: -0.64px,\n    ),\n    xlg: (\n      font-size: scale.type-scale(15),\n      line-height: 1.13,\n      letter-spacing: -0.64px,\n    ),\n    max: (\n      font-size: scale.type-scale(16),\n      line-height: 1.11,\n      letter-spacing: -0.96px,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-03: $display-03 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$display-04: (\n  font-size: scale.type-scale(10),\n  font-weight: font-family.font-weight('light'),\n  line-height: 1.19,\n  letter-spacing: 0,\n  breakpoints: (\n    md: (\n      font-size: scale.type-scale(14),\n      line-height: 1.15,\n    ),\n    lg: (\n      font-size: scale.type-scale(17),\n      line-height: 1.11,\n      letter-spacing: -0.64px,\n    ),\n    xlg: (\n      font-size: scale.type-scale(20),\n      line-height: 1.07,\n      letter-spacing: -0.64px,\n    ),\n    max: (\n      font-size: scale.type-scale(23),\n      line-height: 1.05,\n      letter-spacing: -0.96px,\n    ),\n  ),\n) !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$fluid-display-04: $display-04 !default;\n\n/// @type Map\n/// @access public\n/// @group @carbon/type\n$tokens: (\n  caption-01: $caption-01,\n  caption-02: $caption-02,\n  label-01: $label-01,\n  label-02: $label-02,\n  helper-text-01: $helper-text-01,\n  helper-text-02: $helper-text-02,\n  body-short-01: $body-short-01,\n  body-short-02: $body-short-02,\n  body-long-01: $body-long-01,\n  body-long-02: $body-long-02,\n  code-01: $code-01,\n  code-02: $code-02,\n  heading-01: $heading-01,\n  heading-02: $heading-02,\n  productive-heading-01: $productive-heading-01,\n  productive-heading-02: $productive-heading-02,\n  productive-heading-03: $productive-heading-03,\n  productive-heading-04: $productive-heading-04,\n  productive-heading-05: $productive-heading-05,\n  productive-heading-06: $productive-heading-06,\n  productive-heading-07: $productive-heading-07,\n  expressive-paragraph-01: $expressive-paragraph-01,\n  expressive-heading-01: $expressive-heading-01,\n  expressive-heading-02: $expressive-heading-02,\n  expressive-heading-03: $expressive-heading-03,\n  expressive-heading-04: $expressive-heading-04,\n  expressive-heading-05: $expressive-heading-05,\n  expressive-heading-06: $expressive-heading-06,\n  quotation-01: $quotation-01,\n  quotation-02: $quotation-02,\n  display-01: $display-01,\n  display-02: $display-02,\n  display-03: $display-03,\n  display-04: $display-04,\n  // V11 Tokens\n  legal-01: $legal-01,\n  legal-02: $legal-02,\n  body-compact-01: $body-compact-01,\n  body-compact-02: $body-compact-02,\n  heading-compact-01: $heading-compact-01,\n  heading-compact-02: $heading-compact-02,\n  body-01: $body-01,\n  body-02: $body-02,\n  heading-03: $heading-03,\n  heading-04: $heading-04,\n  heading-05: $heading-05,\n  heading-06: $heading-06,\n  heading-07: $heading-07,\n  fluid-heading-03: $fluid-heading-03,\n  fluid-heading-04: $fluid-heading-04,\n  fluid-heading-05: $fluid-heading-05,\n  fluid-heading-06: $fluid-heading-06,\n  fluid-paragraph-01: $fluid-paragraph-01,\n  fluid-quotation-01: $fluid-quotation-01,\n  fluid-quotation-02: $fluid-quotation-02,\n  fluid-display-01: $fluid-display-01,\n  fluid-display-02: $fluid-display-02,\n  fluid-display-03: $fluid-display-03,\n  fluid-display-04: $fluid-display-04,\n) !default;\n\n/// @param {Map} $map\n/// @access public\n/// @group @carbon/type\n@mixin properties($map) {\n  @each $name, $value in $map {\n    #{$name}: $value;\n  }\n}\n\n/// @param {Number} $value - Number with units\n/// @return {Number} Without units\n/// @access public\n/// @group @carbon/type\n@function strip-unit($value) {\n  @return math.div($value, $value * 0 + 1);\n}\n\n/// This helper includes fluid type styles for the given token value. Fluid type\n/// means that the `font-size` is computed using `calc()` in order to be\n/// determined by the screen size instead of a breakpoint. As a result, fluid\n/// styles should be used with caution in fixed width contexts.\n///\n/// In addition, we make use of %-based line-heights so that the line-height of\n/// each type style is computed correctly due to the dynamic nature of the\n/// `font-size`.\n///\n/// Most of the logic for this work comes from CSS Tricks:\n/// https://css-tricks.com/snippets/css/fluid-typography/\n///\n/// @param {Map} $type-styles - The value of a given type token\n/// @param {Map} $breakpoints [$grid-breakpoints] - Custom breakpoints to use\n/// @access public\n/// @group @carbon/type\n@mixin fluid-type($type-styles, $breakpoints: gridconfig.$grid-breakpoints) {\n  // Include the initial styles for the given token by default without any\n  // media query guard. This includes `font-size` as a fallback in the case\n  // that a browser does not support `calc()`\n  @include properties(map.remove($type-styles, breakpoints));\n  // We also need to include the `sm` styles by default since they don't\n  // appear in the fluid styles for tokens\n  @include fluid-type-size($type-styles, sm, $breakpoints);\n\n  // Finally, we need to go through all the breakpoints defined in the type\n  // token and apply the properties and fluid type size for that given\n  // breakpoint\n  @each $name, $values in map.get($type-styles, breakpoints) {\n    @include grid.breakpoint($name) {\n      @include properties($values);\n      @include fluid-type-size($type-styles, $name, $breakpoints);\n    }\n  }\n}\n\n/// Computes the fluid `font-size` for a given type style and breakpoint\n/// @param {Map} $type-styles - The styles for a given token\n/// @param {String} $name - The name of the breakpoint to which we apply the fluid\n/// @param {Map} $breakpoints [$grid-breakpoints] - The breakpoints for the grid system\n/// @access public\n/// @group @carbon/type\n@mixin fluid-type-size(\n  $type-styles,\n  $name,\n  $breakpoints: gridconfig.$grid-breakpoints\n) {\n  // Get the information about the breakpoint we're currently working in. Useful\n  // for getting initial width information\n  $breakpoint: map.get($breakpoints, $name);\n\n  // Our fluid styles are captured under the 'breakpoints' property in our type\n  // styles map. These define what values to treat as `max-` variables below\n  $fluid-sizes: map.get($type-styles, breakpoints);\n  $fluid-breakpoint: ();\n  // Special case for `sm` because the styles for small are on the type style\n  // directly\n  @if $name == sm {\n    $fluid-breakpoint: map.remove($type-styles, breakpoints);\n  } @else {\n    $fluid-breakpoint: map.get($fluid-sizes, $name);\n  }\n\n  // Initialize our font-sizes to the default size for the type style\n  $max-font-size: map.get($type-styles, font-size);\n  $min-font-size: map.get($type-styles, font-size);\n  @if map.has-key($fluid-breakpoint, font-size) {\n    $min-font-size: map.get($fluid-breakpoint, font-size);\n  }\n\n  // Initialize our min and max width to the width of the current breakpoint\n  $max-vw: map.get($breakpoint, width);\n  $min-vw: map.get($breakpoint, width);\n\n  // We can use `breakpoint-next` to see if there is another breakpoint we can\n  // use to update `max-font-size` and `max-vw` with larger values\n  $next-breakpoint-available: grid.breakpoint-next($name, $breakpoints);\n  $next-fluid-breakpoint-name: null;\n\n  // We need to figure out what the next available fluid breakpoint is for our\n  // given $type-styles. In this loop we try and iterate through breakpoints\n  // until we either manually set $next-breakpoint-available to null or\n  // `breakpoint-next` returns null.\n  @while $next-breakpoint-available {\n    @if map.has-key($fluid-sizes, $next-breakpoint-available) {\n      $next-fluid-breakpoint-name: $next-breakpoint-available;\n      $next-breakpoint-available: null;\n    } @else {\n      $next-breakpoint-available: grid.breakpoint-next(\n        $next-breakpoint-available,\n        $breakpoints\n      );\n    }\n  }\n\n  // If we have found the next available fluid breakpoint name, then we know\n  // that we have values that we can use to set max-font-size and max-vw as both\n  // values derive from the next breakpoint\n  @if $next-fluid-breakpoint-name {\n    $next-fluid-breakpoint: map.get($breakpoints, $next-fluid-breakpoint-name);\n    $max-font-size: map.get(\n      map.get($fluid-sizes, $next-fluid-breakpoint-name),\n      font-size\n    );\n    $max-vw: map.get($next-fluid-breakpoint, width);\n\n    // prettier-ignore\n    font-size: calc(#{$min-font-size} +\n      #{strip-unit($max-font-size - $min-font-size)} *\n      ((100vw - #{$min-vw}) / #{strip-unit($max-vw - $min-vw)})\n    );\n  } @else {\n    // Otherwise, just default to setting the font size found from the type\n    // style or the given fluid breakpoint in the type style\n    font-size: $min-font-size;\n  }\n}\n\n// TODO move following variable and `custom-property` mixin into shared file for\n// both `@carbon/type` and `@carbon/themes`\n\n/// @access private\n/// @group @carbon/type\n@mixin custom-properties($name, $value) {\n  @each $property, $value in $value {\n    #{$property}: var(\n      --#{$custom-property-prefix}-#{$name}-#{$property},\n      #{$value}\n    );\n  }\n}\n\n/// Helper mixin to include the styles for a given token in any selector in your\n/// project. Also includes an optional fluid option that will enable fluid\n/// styles for the token if they are defined. Fluid styles will cause the\n/// token's font-size to be computed based on the viewport size. As a result, use\n/// with caution in fixed contexts.\n/// @param {String} $name - The name of the token to get the styles for\n/// @param {Boolean} $fluid [false] - Specify whether to include fluid styles for the\n/// @param {Map} $breakpoints [$grid-breakpoints] - Provide a custom breakpoint map to use\n/// @access public\n/// @group @carbon/type\n@mixin type-style(\n  $name,\n  $fluid: false,\n  $breakpoints: gridconfig.$grid-breakpoints\n) {\n  @if not map.has-key($tokens, $name) {\n    @error 'Unable to find a token with the name: `#{$name}`';\n  }\n\n  $token: map.get($tokens, $name);\n\n  // If $fluid is set to true and the token has breakpoints defined for fluid\n  // styles, delegate to the fluid-type helper for the given token\n  @if $fluid == true and map.has-key($token, 'breakpoints') {\n    @include fluid-type($token, $breakpoints);\n  } @else {\n    @include custom-properties($name, $token);\n  }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"printPage": "-esm-patient-vitals__print__printPage___7BQnq",
	"header": "-esm-patient-vitals__print__header___7GY7x",
	"patientDetails": "-esm-patient-vitals__print__patientDetails___7jMXF",
	"patientInfo": "-esm-patient-vitals__print__patientInfo___LIJzR",
	"name": "-esm-patient-vitals__print__name___gfvQ9",
	"footer": "-esm-patient-vitals__print__footer___dK9c-",
	"date": "-esm-patient-vitals__print__date___56Z1T",
	"gender": "-esm-patient-vitals__print__gender___V7a6G",
	"printedBy": "-esm-patient-vitals__print__printedBy___y3CK+",
	"subheader": "-esm-patient-vitals__print__subheader___iXVg7"
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "./src/biometrics/biometrics-base.scss":
/*!*********************************************!*\
  !*** ./src/biometrics/biometrics-base.scss ***!
  \*********************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleDomAPI.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertBySelector.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertStyleElement.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleTagTransform.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./biometrics-base.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/biometrics/biometrics-base.scss");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());

      options.insert = _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
    
options.domAPI = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__["default"], options);


if (true) {
  if (!_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals || module.hot.invalidate) {
    var isEqualLocals = function isEqualLocals(a, b, isNamedExport) {
  if (!a && b || a && !b) {
    return false;
  }
  var p;
  for (p in a) {
    if (isNamedExport && p === "default") {
      // eslint-disable-next-line no-continue
      continue;
    }
    if (a[p] !== b[p]) {
      return false;
    }
  }
  for (p in b) {
    if (isNamedExport && p === "default") {
      // eslint-disable-next-line no-continue
      continue;
    }
    if (!a[p]) {
      return false;
    }
  }
  return true;
};
    var isNamedExport = !_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;
    var oldLocals = isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;

    module.hot.accept(
      /*! !!../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./biometrics-base.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/biometrics/biometrics-base.scss",
      __WEBPACK_OUTDATED_DEPENDENCIES__ => { /* harmony import */ _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./biometrics-base.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/biometrics/biometrics-base.scss");
(function () {
        if (!isEqualLocals(oldLocals, isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals, isNamedExport)) {
                module.hot.invalidate();

                return;
              }

              oldLocals = isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;

              update(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__["default"]);
      })(__WEBPACK_OUTDATED_DEPENDENCIES__); }
    )
  }

  module.hot.dispose(function() {
    update();
  });
}



       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_biometrics_base_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ }),

/***/ "./src/components/action-menu/vitals-biometrics-action-menu.scss":
/*!***********************************************************************!*\
  !*** ./src/components/action-menu/vitals-biometrics-action-menu.scss ***!
  \***********************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleDomAPI.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertBySelector.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertStyleElement.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleTagTransform.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./vitals-biometrics-action-menu.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/components/action-menu/vitals-biometrics-action-menu.scss");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());

      options.insert = _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
    
options.domAPI = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"], options);


if (true) {
  if (!_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals || module.hot.invalidate) {
    var isEqualLocals = function isEqualLocals(a, b, isNamedExport) {
  if (!a && b || a && !b) {
    return false;
  }
  var p;
  for (p in a) {
    if (isNamedExport && p === "default") {
      // eslint-disable-next-line no-continue
      continue;
    }
    if (a[p] !== b[p]) {
      return false;
    }
  }
  for (p in b) {
    if (isNamedExport && p === "default") {
      // eslint-disable-next-line no-continue
      continue;
    }
    if (!a[p]) {
      return false;
    }
  }
  return true;
};
    var isNamedExport = !_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;
    var oldLocals = isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;

    module.hot.accept(
      /*! !!../../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./vitals-biometrics-action-menu.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/components/action-menu/vitals-biometrics-action-menu.scss",
      __WEBPACK_OUTDATED_DEPENDENCIES__ => { /* harmony import */ _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./vitals-biometrics-action-menu.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/components/action-menu/vitals-biometrics-action-menu.scss");
(function () {
        if (!isEqualLocals(oldLocals, isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals, isNamedExport)) {
                module.hot.invalidate();

                return;
              }

              oldLocals = isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;

              update(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"]);
      })(__WEBPACK_OUTDATED_DEPENDENCIES__); }
    )
  }

  module.hot.dispose(function() {
    update();
  });
}



       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ }),

/***/ "./src/vitals-and-biometrics-header/vitals-header-item.scss":
/*!******************************************************************!*\
  !*** ./src/vitals-and-biometrics-header/vitals-header-item.scss ***!
  \******************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleDomAPI.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertBySelector.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertStyleElement.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleTagTransform.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./vitals-header-item.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals-and-biometrics-header/vitals-header-item.scss");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());

      options.insert = _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
    
options.domAPI = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__["default"], options);


if (true) {
  if (!_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals || module.hot.invalidate) {
    var isEqualLocals = function isEqualLocals(a, b, isNamedExport) {
  if (!a && b || a && !b) {
    return false;
  }
  var p;
  for (p in a) {
    if (isNamedExport && p === "default") {
      // eslint-disable-next-line no-continue
      continue;
    }
    if (a[p] !== b[p]) {
      return false;
    }
  }
  for (p in b) {
    if (isNamedExport && p === "default") {
      // eslint-disable-next-line no-continue
      continue;
    }
    if (!a[p]) {
      return false;
    }
  }
  return true;
};
    var isNamedExport = !_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;
    var oldLocals = isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;

    module.hot.accept(
      /*! !!../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./vitals-header-item.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals-and-biometrics-header/vitals-header-item.scss",
      __WEBPACK_OUTDATED_DEPENDENCIES__ => { /* harmony import */ _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./vitals-header-item.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals-and-biometrics-header/vitals-header-item.scss");
(function () {
        if (!isEqualLocals(oldLocals, isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals, isNamedExport)) {
                module.hot.invalidate();

                return;
              }

              oldLocals = isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;

              update(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__["default"]);
      })(__WEBPACK_OUTDATED_DEPENDENCIES__); }
    )
  }

  module.hot.dispose(function() {
    update();
  });
}



       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ }),

/***/ "./src/vitals/paginated-vitals.scss":
/*!******************************************!*\
  !*** ./src/vitals/paginated-vitals.scss ***!
  \******************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleDomAPI.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertBySelector.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertStyleElement.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleTagTransform.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./paginated-vitals.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals/paginated-vitals.scss");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());

      options.insert = _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
    
options.domAPI = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"], options);


if (true) {
  if (!_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals || module.hot.invalidate) {
    var isEqualLocals = function isEqualLocals(a, b, isNamedExport) {
  if (!a && b || a && !b) {
    return false;
  }
  var p;
  for (p in a) {
    if (isNamedExport && p === "default") {
      // eslint-disable-next-line no-continue
      continue;
    }
    if (a[p] !== b[p]) {
      return false;
    }
  }
  for (p in b) {
    if (isNamedExport && p === "default") {
      // eslint-disable-next-line no-continue
      continue;
    }
    if (!a[p]) {
      return false;
    }
  }
  return true;
};
    var isNamedExport = !_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;
    var oldLocals = isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;

    module.hot.accept(
      /*! !!../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./paginated-vitals.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals/paginated-vitals.scss",
      __WEBPACK_OUTDATED_DEPENDENCIES__ => { /* harmony import */ _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./paginated-vitals.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals/paginated-vitals.scss");
(function () {
        if (!isEqualLocals(oldLocals, isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals, isNamedExport)) {
                module.hot.invalidate();

                return;
              }

              oldLocals = isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;

              update(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"]);
      })(__WEBPACK_OUTDATED_DEPENDENCIES__); }
    )
  }

  module.hot.dispose(function() {
    update();
  });
}



       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ }),

/***/ "./src/vitals/print/print.scss":
/*!*************************************!*\
  !*** ./src/vitals/print/print.scss ***!
  \*************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleDomAPI.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertBySelector.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertStyleElement.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleTagTransform.js */ "../../node_modules/@openmrs/webpack-config/node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./print.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals/print/print.scss");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());

      options.insert = _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
    
options.domAPI = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_openmrs_webpack_config_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__["default"], options);


if (true) {
  if (!_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals || module.hot.invalidate) {
    var isEqualLocals = function isEqualLocals(a, b, isNamedExport) {
  if (!a && b || a && !b) {
    return false;
  }
  var p;
  for (p in a) {
    if (isNamedExport && p === "default") {
      // eslint-disable-next-line no-continue
      continue;
    }
    if (a[p] !== b[p]) {
      return false;
    }
  }
  for (p in b) {
    if (isNamedExport && p === "default") {
      // eslint-disable-next-line no-continue
      continue;
    }
    if (!a[p]) {
      return false;
    }
  }
  return true;
};
    var isNamedExport = !_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;
    var oldLocals = isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;

    module.hot.accept(
      /*! !!../../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./print.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals/print/print.scss",
      __WEBPACK_OUTDATED_DEPENDENCIES__ => { /* harmony import */ _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../../../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./print.scss */ "../../node_modules/@openmrs/webpack-config/node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[2].use[1]!../../node_modules/sass-loader/dist/cjs.js??ruleSet[1].rules[2].use[2]!./src/vitals/print/print.scss");
(function () {
        if (!isEqualLocals(oldLocals, isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals, isNamedExport)) {
                module.hot.invalidate();

                return;
              }

              oldLocals = isNamedExport ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__ : _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals;

              update(_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__["default"]);
      })(__WEBPACK_OUTDATED_DEPENDENCIES__); }
    )
  }

  module.hot.dispose(function() {
    update();
  });
}



       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_openmrs_webpack_config_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_2_use_1_node_modules_sass_loader_dist_cjs_js_ruleSet_1_rules_2_use_2_print_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ }),

/***/ "./src/biometrics/biometrics-base.component.tsx":
/*!******************************************************!*\
  !*** ./src/biometrics/biometrics-base.component.tsx ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @openmrs/esm-patient-common-lib */ "webpack/sharing/consume/default/@openmrs/esm-patient-common-lib");
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _common_covid_stigma_data_resource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../common/covid-stigma-data.resource */ "./src/common/covid-stigma-data.resource.ts");
/* harmony import */ var _biometrics_base_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./biometrics-base.scss */ "./src/biometrics/biometrics-base.scss");
/* harmony import */ var react_markdown__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-markdown */ "../../node_modules/react-markdown/lib/index.js");






var BiometricsBase = function(param) {
    var patientUuid = param.patientUuid;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_1__.useTranslation)().t;
    var headerTitle = t('activities', 'Activities');
    var _useCovidStigmaData = (0,_common_covid_stigma_data_resource__WEBPACK_IMPORTED_MODULE_3__.useCovidStigmaData)(patientUuid), covidData = _useCovidStigmaData.data, isLoading = _useCovidStigmaData.isLoading;
    var activitiesText = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        return (0,_common_covid_stigma_data_resource__WEBPACK_IMPORTED_MODULE_3__.getActivitiesBasedOnStigma)(covidData);
    }, [
        covidData
    ]);
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: _biometrics_base_scss__WEBPACK_IMPORTED_MODULE_4__["default"].widgetCard
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_2__.CardHeader, {
        title: headerTitle,
        children: ''
    }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: _biometrics_base_scss__WEBPACK_IMPORTED_MODULE_4__["default"].body
    }, isLoading ? /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, t('loading', 'Loading...')) : !covidData || covidData.length === 0 || !activitiesText ? /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, t('noDataAvailable', ' ')) : /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: _biometrics_base_scss__WEBPACK_IMPORTED_MODULE_4__["default"].activitiesText
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_markdown__WEBPACK_IMPORTED_MODULE_5__.Markdown, null, activitiesText))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BiometricsBase);


/***/ }),

/***/ "./src/biometrics/biometrics-main.component.tsx":
/*!******************************************************!*\
  !*** ./src/biometrics/biometrics-main.component.tsx ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _biometrics_base_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./biometrics-base.component */ "./src/biometrics/biometrics-base.component.tsx");



var BiometricsMain = function(param) {
    var patientUuid = param.patientUuid;
    var pageSize = 10;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_1__.useTranslation)().t;
    var pageUrl = "${openmrsSpaBase}/patient/".concat(patientUuid, "/chart");
    var urlLabel = t('goToSummary', 'Go to Summary');
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_biometrics_base_component__WEBPACK_IMPORTED_MODULE_2__["default"], {
        patientUuid: patientUuid,
        pageSize: pageSize,
        urlLabel: urlLabel,
        pageUrl: pageUrl
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BiometricsMain);


/***/ }),

/***/ "./src/biometrics/biometrics-overview.component.tsx":
/*!**********************************************************!*\
  !*** ./src/biometrics/biometrics-overview.component.tsx ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _biometrics_base_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./biometrics-base.component */ "./src/biometrics/biometrics-base.component.tsx");



var BiometricsOverview = function(param) {
    var patientUuid = param.patientUuid, basePath = param.basePath;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_1__.useTranslation)().t;
    var pageSize = 5;
    var pageUrl = "${openmrsSpaBase}/patient/".concat(patientUuid, "/chart/Individual Dashboard");
    var urlLabel = t('seeAll', 'See all');
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_biometrics_base_component__WEBPACK_IMPORTED_MODULE_2__["default"], {
        patientUuid: patientUuid,
        pageSize: pageSize,
        urlLabel: urlLabel,
        pageUrl: pageUrl
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BiometricsOverview);


/***/ }),

/***/ "./src/common/covid-stigma-data.resource.ts":
/*!**************************************************!*\
  !*** ./src/common/covid-stigma-data.resource.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getActivitiesBasedOnStigma: () => (/* binding */ getActivitiesBasedOnStigma),
/* harmony export */   mapStigmaDataToVitalsFormat: () => (/* binding */ mapStigmaDataToVitalsFormat),
/* harmony export */   useCovidStigmaData: () => (/* binding */ useCovidStigmaData)
/* harmony export */ });
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @openmrs/esm-framework */ "webpack/sharing/consume/default/@openmrs/esm-framework/@openmrs/esm-framework");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var swr__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! swr */ "../../node_modules/swr/dist/core/index.mjs");
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
}
function _ts_generator(thisArg, body) {
    var f, y, t, _ = {
        label: 0,
        sent: function() {
            if (t[0] & 1) throw t[1];
            return t[1];
        },
        trys: [],
        ops: []
    }, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
        return this;
    }), g;
    function verb(n) {
        return function(v) {
            return step([
                n,
                v
            ]);
        };
    }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while(g && (g = 0, op[0] && (_ = 0)), _)try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [
                op[0] & 2,
                t.value
            ];
            switch(op[0]){
                case 0:
                case 1:
                    t = op;
                    break;
                case 4:
                    _.label++;
                    return {
                        value: op[1],
                        done: false
                    };
                case 5:
                    _.label++;
                    y = op[1];
                    op = [
                        0
                    ];
                    continue;
                case 7:
                    op = _.ops.pop();
                    _.trys.pop();
                    continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                        _ = 0;
                        continue;
                    }
                    if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                        _.label = op[1];
                        break;
                    }
                    if (op[0] === 6 && _.label < t[1]) {
                        _.label = t[1];
                        t = op;
                        break;
                    }
                    if (t && _.label < t[2]) {
                        _.label = t[2];
                        _.ops.push(op);
                        break;
                    }
                    if (t[2]) _.ops.pop();
                    _.trys.pop();
                    continue;
            }
            op = body.call(thisArg, _);
        } catch (e) {
            op = [
                6,
                e
            ];
            y = 0;
        } finally{
            f = t = 0;
        }
        if (op[0] & 5) throw op[1];
        return {
            value: op[0] ? op[1] : void 0,
            done: true
        };
    }
}


/**
 * Hook to fetch and process real stigma data from patient encounters
 */ function useCovidStigmaData(patientUuid) {
    var _useSWR = (0,swr__WEBPACK_IMPORTED_MODULE_1__["default"])(patientUuid ? "covid-stigma-data-".concat(patientUuid) : null, function() {
        return fetchCovidStigmaData(patientUuid);
    }), data = _useSWR.data, error = _useSWR.error, isLoading = _useSWR.isLoading, mutate = _useSWR.mutate;
    return {
        data: data || [],
        error: error,
        isLoading: isLoading,
        mutate: mutate
    };
}
/**
 * Fetch real anticipated stigma data from patient encounters
 */ function fetchCovidStigmaData(patientUuid) {
    return _async_to_generator(function() {
        var _response_data, response, encounters, stigmaData, error;
        return _ts_generator(this, function(_state) {
            switch(_state.label){
                case 0:
                    console.log('\n=== FETCH COVID STIGMA DATA @ ' + new Date().toISOString() + ' ===');
                    console.log('Patient UUID:', patientUuid);
                    _state.label = 1;
                case 1:
                    _state.trys.push([
                        1,
                        3,
                        ,
                        4
                    ]);
                    return [
                        4,
                        (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.openmrsFetch)("".concat(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.restBaseUrl, "/encounter?patient=").concat(patientUuid, "&v=full&limit=100"))
                    ];
                case 2:
                    response = _state.sent();
                    encounters = ((_response_data = response.data) === null || _response_data === void 0 ? void 0 : _response_data.results) || [];
                    console.log('Total encounters found:', encounters.length);
                    if (encounters.length === 0) {
                        return [
                            2,
                            []
                        ];
                    }
                    stigmaData = [];
                    // Helper function to get observation values by concept UUID
                    encounters.forEach(function(encounter) {
                        var obs = encounter.obs || [];
                        // Helper function to get first observation value by concept UUID
                        var getObsValue = function(conceptUuid) {
                            var _encounter_obs, _obs_value;
                            var obs = (_encounter_obs = encounter.obs) === null || _encounter_obs === void 0 ? void 0 : _encounter_obs.find(function(o) {
                                var _o_concept;
                                return ((_o_concept = o.concept) === null || _o_concept === void 0 ? void 0 : _o_concept.uuid) === conceptUuid;
                            });
                            return (obs === null || obs === void 0 ? void 0 : (_obs_value = obs.value) === null || _obs_value === void 0 ? void 0 : _obs_value.display) || (obs === null || obs === void 0 ? void 0 : obs.value) || null;
                        };
                        // *** NEW: Get Anticipated Stigma Score ***
                        var anticipatedStigmaScore = getObsValue('b5be0487-ef8e-4c39-ad86-39dd341cf0a7');
                        // *** NEW: Get Domain Scores for Anticipated Stigma ***
                        // HIV Domain Score
                        var hivDomainScore = getObsValue('90e0da1c-1bb4-48db-869e-d0ed4cd11c24');
                        // Mental Health Domain Score
                        var mhDomainScore = getObsValue('8f94f4c3-58f2-414a-9286-68c5ede9c46e');
                        // Sexual and Gender Minorities Domain Score
                        var sgmDomainScore = getObsValue('eb0a135d-3b90-470c-a684-d6dc3464712d');
                        // Ethnic Minorities Domain Score
                        var emDomainScore = getObsValue('d1ccc9dc-92fa-4118-af50-6394295131f8');
                        // *** NEW: Get Intersectional Stigma Score ***
                        var intersectionalStigmaScore = getObsValue('260b7159-9cc9-442d-b641-133b5dbbce06');
                        // *** NEW: Get Enacted Stigma Data ***
                        // Enacted Stigma Score
                        var enactedStigmaScore = getObsValue('367a6a1f-b951-4eac-8068-a5f0801d6aff');
                        // Enacted Stigma Domain Scores
                        var hivDomainESScore = getObsValue('6a0fbece-ed88-4da2-9cb2-6db7848dbdfd');
                        var mhDomainESScore = getObsValue('7ed8a592-dac5-4c7b-b9c0-3ac6126689b8');
                        var sgmDomainESScore = getObsValue('5c10bc7a-332c-4586-94f2-fbb90b8a264d');
                        var emDomainESScore = getObsValue('298384cf-8f27-4ec0-93ca-4657eb66c8a1');
                        // Enacted Stigma Intersectional Score
                        var intersectionalESScore = getObsValue('fb3a85e9-5154-46f7-8c00-54cce586332c');
                        // *** NEW: Get Internalized Stigma Data ***
                        var internalizedStigmaScore = getObsValue('3f318839-599e-47d7-96f5-4c81ca64dfc3');
                        // Internalized Stigma Domain Scores
                        var hivDomainISScore = getObsValue('ea081a06-b663-40f0-b74c-ede85468ed89');
                        var mhDomainISScore = getObsValue('b8e7e0f9-a41a-463e-9f29-2ad79b1ea1df');
                        var sgmDomainISScore = getObsValue('c5a23a1c-e432-4d19-a06b-f7e4a4e9c8a8');
                        var emDomainISScore = getObsValue('d9b8f023-5e47-4d12-b234-7f8c9a2e3f4g');
                        // Internalized Stigma Intersectional Score
                        var intersectionalISScore = getObsValue('54addbef-17f5-4678-988a-9d6a68ad38f7');
                        // Helper function to extract numeric value for comparison
                        var extractNumericValue = function(value) {
                            if (typeof value === 'number') return value;
                            if (typeof value === 'string') {
                                var parsed = parseFloat(value);
                                return isNaN(parsed) ? 0 : parsed;
                            }
                            return 0;
                        };
                        var hivScore = extractNumericValue(hivDomainScore);
                        var mhScore = extractNumericValue(mhDomainScore);
                        var sgmScore = extractNumericValue(sgmDomainScore);
                        var emScore = extractNumericValue(emDomainScore);
                        // *** NEW: Extract Enacted Stigma numeric scores ***
                        var hivESScore = extractNumericValue(hivDomainESScore);
                        var mhESScore = extractNumericValue(mhDomainESScore);
                        var sgmESScore = extractNumericValue(sgmDomainESScore);
                        var emESScore = extractNumericValue(emDomainESScore);
                        // *** NEW: Extract Internalized Stigma numeric scores ***
                        var hivISScore = extractNumericValue(hivDomainISScore);
                        var mhISScore = extractNumericValue(mhDomainISScore);
                        var sgmISScore = extractNumericValue(sgmDomainISScore);
                        var emISScore = extractNumericValue(emDomainISScore);
                        // *** FIXED: Check each stigma type independently ***
                        var asScoreValue = parseInt(anticipatedStigmaScore) || 0;
                        var esScoreValue = parseInt(enactedStigmaScore) || 0;
                        var isScoreValue = parseInt(internalizedStigmaScore) || 0;
                        console.log('AS_Score:', asScoreValue, '(threshold: >= 12)', 'from raw:', anticipatedStigmaScore);
                        console.log('ES_Score:', esScoreValue, '(threshold: >= 4)', 'from raw:', enactedStigmaScore);
                        console.log('IS_Score:', isScoreValue, '(threshold: >= 10)', 'from raw:', internalizedStigmaScore);
                        // *** 1. CHECK ANTICIPATED STIGMA (AS_Score >= 20) ***
                        console.log('Does AS score meet threshold (>= 12)?', asScoreValue >= 12);
                        if (asScoreValue >= 12) {
                            console.log('✅ Anticipated Stigma base score qualifies (AS_Score >= 12');
                            // Get ALL domains that have scores > 0
                            var anticipatedDomainLabels = [];
                            var anticipatedDomainScores = [];
                            if (hivScore >= 40) {
                                anticipatedDomainLabels.push('HIV Domain');
                                anticipatedDomainScores.push("HIV: ".concat(hivScore));
                            }
                            if (mhScore >= 43) {
                                anticipatedDomainLabels.push('Mental Health Domain');
                                anticipatedDomainScores.push("MH: ".concat(mhScore));
                            }
                            if (sgmScore >= 40) {
                                anticipatedDomainLabels.push('Sexual & Gender Minorities Domain');
                                anticipatedDomainScores.push("SGM: ".concat(sgmScore));
                            }
                            if (emScore >= 40) {
                                anticipatedDomainLabels.push('Ethnic Minorities Domain');
                                anticipatedDomainScores.push("EM: ".concat(emScore));
                            }
                            var anticipatedStigmaRow = {
                                id: "".concat(encounter.uuid, "-anticipated"),
                                date: encounter.encounterDatetime,
                                stigmaType: 'Anticipated Stigma',
                                stigmaScore: anticipatedStigmaScore || asScoreValue,
                                dimensionType: anticipatedDomainLabels.length > 0 ? anticipatedDomainLabels.join(', ') : 'No domains detected',
                                dimensionScore: anticipatedDomainScores.length > 0 ? anticipatedDomainScores.join(', ') : 'No scores available',
                                intersectionalScore: intersectionalStigmaScore || 'Not recorded',
                                encounterUuid: encounter.uuid
                            };
                            stigmaData.push(anticipatedStigmaRow);
                            console.log('✅ Added Anticipated Stigma entry');
                        } else {
                            console.log('❌ Anticipated Stigma does not qualify (AS_Score < 12)');
                        }
                        // *** 2. CHECK ENACTED STIGMA (ES_Score >= 4 AND at least one domain >= 43) ***
                        console.log('Does ES score meet threshold (>= 4)?', esScoreValue >= 4);
                        if (esScoreValue >= 4) {
                            console.log('✅ Enacted Stigma base score qualifies (ES_Score >= 4)');
                            // Check which domains meet the >= 43 threshold
                            var enactedDomainLabels = [];
                            var enactedDomainScores = [];
                            if (hivESScore >= 43) {
                                enactedDomainLabels.push('HIV Domain');
                                enactedDomainScores.push("HIV: ".concat(hivESScore));
                            }
                            if (mhESScore >= 43) {
                                enactedDomainLabels.push('Mental Health Domain');
                                enactedDomainScores.push("MH: ".concat(mhESScore));
                            }
                            if (sgmESScore >= 43) {
                                enactedDomainLabels.push('Sexual & Gender Minorities Domain');
                                enactedDomainScores.push("SGM: ".concat(sgmESScore));
                            }
                            if (emESScore >= 43) {
                                enactedDomainLabels.push('Ethnic Minorities Domain');
                                enactedDomainScores.push("EM: ".concat(emESScore));
                            }
                            console.log('Enacted domains >= 43:', enactedDomainLabels);
                            if (enactedDomainLabels.length > 0) {
                                var enactedStigmaRow = {
                                    id: "".concat(encounter.uuid, "-enacted"),
                                    date: encounter.encounterDatetime,
                                    stigmaType: 'Enacted Stigma',
                                    stigmaScore: enactedStigmaScore || esScoreValue,
                                    dimensionType: enactedDomainLabels.join(', '),
                                    dimensionScore: enactedDomainScores.join(', '),
                                    intersectionalScore: intersectionalESScore || 'Not recorded',
                                    encounterUuid: encounter.uuid
                                };
                                stigmaData.push(enactedStigmaRow);
                                console.log('✅ Added Enacted Stigma entry');
                            } else {
                                console.log('❌ Enacted Stigma does not qualify (no domains >= 43)');
                            }
                        } else {
                            console.log('❌ Enacted Stigma does not qualify (ES_Score < 4)');
                        }
                        // *** 3. CHECK INTERNALIZED STIGMA (IS_Score >= 10 AND at least one domain >= 33) ***
                        console.log('Does IS score meet threshold (>= 10)?', isScoreValue >= 10);
                        if (isScoreValue >= 10) {
                            console.log('✅ Internalized Stigma base score qualifies (IS_Score >= 10)');
                            // Check which domains meet the >= 33 threshold
                            var internalizedDomainLabels = [];
                            var internalizedDomainScores = [];
                            if (hivISScore >= 33) {
                                internalizedDomainLabels.push('HIV Domain');
                                internalizedDomainScores.push("HIV: ".concat(hivISScore));
                            }
                            if (mhISScore >= 33) {
                                internalizedDomainLabels.push('Mental Health Domain');
                                internalizedDomainScores.push("MH: ".concat(mhISScore));
                            }
                            if (sgmISScore >= 33) {
                                internalizedDomainLabels.push('Sexual & Gender Minorities Domain');
                                internalizedDomainScores.push("SGM: ".concat(sgmISScore));
                            }
                            if (emISScore >= 33) {
                                internalizedDomainLabels.push('Ethnic Minorities Domain');
                                internalizedDomainScores.push("EM: ".concat(emISScore));
                            }
                            console.log('Internalized domains >= 33:', internalizedDomainLabels);
                            if (internalizedDomainLabels.length > 0) {
                                var internalizedStigmaRow = {
                                    id: "".concat(encounter.uuid, "-internalized"),
                                    date: encounter.encounterDatetime,
                                    stigmaType: 'Internalized Stigma',
                                    stigmaScore: internalizedStigmaScore || isScoreValue,
                                    dimensionType: internalizedDomainLabels.join(', '),
                                    dimensionScore: internalizedDomainScores.join(', '),
                                    intersectionalScore: intersectionalISScore || 'Not recorded',
                                    encounterUuid: encounter.uuid
                                };
                                stigmaData.push(internalizedStigmaRow);
                                console.log('✅ Added Internalized Stigma entry');
                            } else {
                                console.log('❌ Internalized Stigma does not qualify (no domains >= 33)');
                            }
                        } else {
                            console.log('❌ Internalized Stigma does not qualify (IS_Score < 10)');
                        }
                    });
                    return [
                        2,
                        stigmaData.sort(function(a, b) {
                            return new Date(b.date).getTime() - new Date(a.date).getTime();
                        })
                    ];
                case 3:
                    error = _state.sent();
                    console.error('=== ERROR FETCHING COVID STIGMA DATA ===');
                    console.error('Error:', error);
                    // Return error demo data
                    return [
                        2,
                        [
                            {
                                id: 'error-demo',
                                date: new Date().toISOString(),
                                stigmaType: 'Error Loading Data',
                                stigmaScore: 'Check browser console',
                                dimensionType: 'Check Console for Errors',
                                dimensionScore: 'Error occurred',
                                intersectionalScore: 0,
                                encounterUuid: 'error-encounter'
                            }
                        ]
                    ];
                case 4:
                    return [
                        2
                    ];
            }
        });
    })();
}
/**
 * Helper function to map COVID stigma data to vitals table format
 */ function mapStigmaDataToVitalsFormat(stigmaData) {
    console.log('=== MAPPING STIGMA DATA TO VITALS FORMAT ===');
    console.log('Input stigma data:', stigmaData);
    console.log('Input stigma data length:', stigmaData === null || stigmaData === void 0 ? void 0 : stigmaData.length);
    if (!stigmaData || stigmaData.length === 0) {
        console.log('❌ No stigma data to map');
        return [];
    }
    var mappedData = stigmaData.map(function(entry, index) {
        console.log("Mapping entry ".concat(index, ":"), entry);
        var mapped = {
            id: entry.id,
            date: entry.date,
            time: new Date(entry.date).toLocaleTimeString(),
            formattedDate: new Date(entry.date).toLocaleDateString(),
            // Map stigma data to vitals display fields
            temperatureRender: entry.stigmaType,
            temperatureRenderInterpretation: undefined,
            bloodPressureRender: entry.stigmaScore.toString(),
            bloodPressureRenderInterpretation: undefined,
            respiratoryRateRender: entry.dimensionScore.toString(),
            respiratoryRateRenderInterpretation: undefined,
            spo2Render: entry.intersectionalScore.toString(),
            spo2RenderInterpretation: undefined,
            dateRender: new Date(entry.date).toLocaleDateString(),
            // Keep vitals fields as placeholders
            weight: '--',
            height: '--',
            bmi: '--',
            muac: '--',
            generalPatientNote: '',
            // Include original encounter UUID
            encounterUuid: entry.encounterUuid || 'unknown-encounter'
        };
        console.log("Mapped entry ".concat(index, ":"), mapped);
        return mapped;
    });
    console.log('Final mapped data output:', mappedData);
    console.log('=====================================');
    return mappedData;
}
/**
 * Function to get activities based on stigma conditions
 */ // export function getActivitiesBasedOnStigma(stigmaData: CovidStigmaData[] | undefined): string | undefined {
//   if (!stigmaData || stigmaData.length === 0) {
//     return undefined; // No data
//   }
//   // ✅ Check if data is "blank" — likely default or unfilled
//   const allBlank = stigmaData.every((entry) => {
//     const score = parseFloat(entry.stigmaScore?.toString() || '0');
//     const intersectional = parseFloat(entry.intersectionalScore?.toString() || '0');
//     return (
//       score === 0 &&
//       intersectional === 0 &&
//       (!entry.dimensionScore || entry.dimensionScore.toString().trim() === '') &&
//       !entry.stigmaType
//     );
//   });
//   if (allBlank) {
//     return undefined; // Don't show anything yet if form is unfilled
//   }
//   for (const entry of stigmaData) {
//     const type = entry.stigmaType;
//     const score = parseFloat(entry.stigmaScore.toString()) || 0;
//     const intersectional = parseFloat(entry.intersectionalScore?.toString() || '0') || 0;
//     const dimensions = {
//       hiv: extractScore(entry.dimensionScore, 'HIV'),
//       mh: extractScore(entry.dimensionScore, 'MH'),
//       sgm: extractScore(entry.dimensionScore, 'SGM'),
//       em: extractScore(entry.dimensionScore, 'EM'),
//     };
//     const matchesAnticipated =
//       type === 'Anticipated Stigma' &&
//       score >= 12 &&
//       (dimensions.hiv >= 40 ||
//         dimensions.mh >= 40 ||
//         dimensions.sgm >= 40 ||
//         dimensions.em >= 40 ||
//         intersectional >= 80);
//     const matchesEnacted =
//       type === 'Enacted Stigma' &&
//       score >= 4 &&
//       (dimensions.hiv >= 43 ||
//         dimensions.mh >= 43 ||
//         dimensions.sgm >= 43 ||
//         dimensions.em >= 43 ||
//         intersectional >= 86);
//     const matchesInternalized =
//       type === 'Internalized Stigma' &&
//       score >= 10 &&
//       (dimensions.hiv >= 33 ||
//         dimensions.mh >= 33 ||
//         dimensions.sgm >= 33 ||
//         dimensions.em >= 33 ||
//         intersectional >= 66);
//     if (matchesAnticipated || matchesEnacted || matchesInternalized) {
//       return `
//       गतिविधी १: एचआइभी संक्रमित व्यक्तिहरूलाई आत्मसक्षमता र आत्मसम्मान बढाउन सहयोग हुने परामर्श दिनुहोस्।
//       o  कुराकानी गर्दा खुल्ला प्रश्नहरु सोध्नुहोस्, ध्यान दिएर सुन्नुहोस् र उनीहरूले भनेको कुरालाई मनन गर्दै जवाफ दिनुहोस्।
//       o  एचआईभी संक्रमित व्यक्तिहरूको आत्मविश्वास र आत्मसम्मान बढाउन सहयोग गर्नुहोस्।
//       o  एचआईभी संक्रमित व्यक्तिहरूको एआरटि, उपचारको नियमित पालना, र मानसिक स्वास्थ्य सम्बन्धी अनुभव र सोचबारे छलफल गर्नुहोस्।
//       o  एचआईभी संक्रमित व्यक्तिहरूले हाल प्रयोग गरिरहेका वा थाहा पाएका सामना गर्ने तरिकाहरूको बारेमा कुरा गर्नुहोस्।
//       o  संक्षेपमा कुरा राखेर थप सामना गर्ने तरिकाहरू बारे बताउनुहोस्।
//       श्रोतहरु:
//       १. एचआइभी सम्बन्धि जनचेतना
//       २. मानसिक स्वास्थ्य (डरको व्यवस्थापन)
//       ३. लैङ्गिक वा यौनिक अल्पसङ्ख्यकको लागि जानकारी
//       ४. उपचार पालना सम्बन्धि जनचेतना
//       ५. आमाबाट बच्चामा सर्ने रोगको रोकथाम सम्बन्धि जनचेतना
//       ---
//       गतिविधी २: एचआईभी संक्रमित व्यक्तिहरूलाई सपोर्ट ग्रुपसँग जोडिन सहयोग गर्नुहोस्।
//       सपोर्ट ग्रुपहरूको सूची:** (जब सहभागीले सपोर्ट ग्रुपमा सामेल हुन सहमति जनाउँछन् तब देखाउनुहोस्)
//       - बिडीएस सपोर्ट ग्रुप        स्वतन्त्र पथ, बुटवल, रूपन्देही        हसिना चौहान        basantchauhan702@gmail.com, 9804489708
//       - बिडीएस सपोर्ट ग्रुप        मुर्ली बगैचा, वीरगञ्ज, पर्सा        टीका कार्की        parsachemsexdic@gmail.com, 9809108056
//       - बिडीएस सपोर्ट ग्रुप        नील सरस्वतीथान, खुरसानिटार, काठमाडौं        सुजन लिम्बु        dhanabahadur208@gmail.com, 9823099229
//       - एनएपि+एन        बालुवाटार, काठमाडौं        info@napn.org.np
//       - एनएफडब्लुएलएचए        नयाँ बानेश्वर, काठमाडौं        nfwlha007@gmail.com
//       ---
//     _ Remember to practice active listening_`;
//     }
//   }
//   // ✅ If data exists but no match found
//   return `
//       गतिविधी २ : सुधारिएको सामान्य परामर्श प्रदान गर्नुहोस्।
//       o एचआईभी संक्रमित व्यक्तिहरूसँग (PLWHs) एआरटी (ART), उपचारको पालना (treatment adherence), र मानसिक स्वास्थ्य (mental well-being)
//        सम्बन्धी अनुभव र सोचबारे खुला प्रश्नहरू प्रयोग गरेर कुराकानी गर्नुहोस्।
//       o उनीहरूले भोगेका भावना र चुनौतीहरूलाई महत्व दिनुहोस ।`;
// }
// // Helper to extract dimension scores
// function extractScore(scoreString: string | number, label: string): number {
//   if (typeof scoreString !== 'string') return 0;
//   const regex = new RegExp(`${label}:\\s*(\\d+)`);
//   const match = scoreString.match(regex);
//   return match ? parseFloat(match[1]) : 0;
// }
function getActivitiesBasedOnStigma(stigmaData) {
    if (!stigmaData || stigmaData.length === 0) {
        return undefined; // No data
    }
    // ✅ Check if data is "blank" — likely default or unfilled
    var allBlank = stigmaData.every(function(entry) {
        var _entry_stigmaScore, _entry_intersectionalScore;
        var score = parseFloat(((_entry_stigmaScore = entry.stigmaScore) === null || _entry_stigmaScore === void 0 ? void 0 : _entry_stigmaScore.toString()) || '0');
        var intersectional = parseFloat(((_entry_intersectionalScore = entry.intersectionalScore) === null || _entry_intersectionalScore === void 0 ? void 0 : _entry_intersectionalScore.toString()) || '0');
        return score === 0 && intersectional === 0 && (!entry.dimensionScore || entry.dimensionScore.toString().trim() === '') && !entry.stigmaType;
    });
    if (allBlank) {
        return undefined; // Don't show anything yet if form is unfilled
    }
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = stigmaData[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var entry = _step.value;
            var _entry_stigmaScore, _entry_intersectionalScore;
            var type = entry.stigmaType;
            var score = parseFloat(((_entry_stigmaScore = entry.stigmaScore) === null || _entry_stigmaScore === void 0 ? void 0 : _entry_stigmaScore.toString()) || '0');
            var intersectional = parseFloat(((_entry_intersectionalScore = entry.intersectionalScore) === null || _entry_intersectionalScore === void 0 ? void 0 : _entry_intersectionalScore.toString()) || '0');
            var dimensions = {
                hiv: extractScore(entry.dimensionScore, 'HIV'),
                mh: extractScore(entry.dimensionScore, 'MH'),
                sgm: extractScore(entry.dimensionScore, 'SGM'),
                em: extractScore(entry.dimensionScore, 'EM')
            };
            var matchesAnticipated = type === 'Anticipated Stigma' && score >= 12 && (dimensions.hiv >= 40 || dimensions.mh >= 40 || dimensions.sgm >= 40 || dimensions.em >= 40 || intersectional >= 80);
            var matchesEnacted = type === 'Enacted Stigma' && score >= 4 && (dimensions.hiv >= 43 || dimensions.mh >= 43 || dimensions.sgm >= 43 || dimensions.em >= 43 || intersectional >= 86);
            var matchesInternalized = type === 'Internalized Stigma' && score >= 10 && (dimensions.hiv >= 33 || dimensions.mh >= 33 || dimensions.sgm >= 33 || dimensions.em >= 33 || intersectional >= 66);
            if (matchesAnticipated || matchesEnacted || matchesInternalized) {
                return "\n\n      गतिविधी १: एचआइभी संक्रमित व्यक्तिहरूलाई आत्मसक्षमता र आत्मसम्मान बढाउन सहयोग हुने परामर्श दिनुहोस्।\n\n      o  कुराकानी गर्दा खुल्ला प्रश्नहरु सोध्नुहोस्, ध्यान दिएर सुन्नुहोस् र उनीहरूले भनेको कुरालाई मनन गर्दै जवाफ दिनुहोस्।  \n      o  एचआईभी संक्रमित व्यक्तिहरूको आत्मविश्वास र आत्मसम्मान बढाउन सहयोग गर्नुहोस्।  \n      o  एचआईभी संक्रमित व्यक्तिहरूको एआरटि, उपचारको नियमित पालना, र मानसिक स्वास्थ्य सम्बन्धी अनुभव र सोचबारे छलफल गर्नुहोस्।  \n      o  एचआईभी संक्रमित व्यक्तिहरूले हाल प्रयोग गरिरहेका वा थाहा पाएका सामना गर्ने तरिकाहरूको बारेमा कुरा गर्नुहोस्।  \n      o  संक्षेपमा कुरा राखेर थप सामना गर्ने तरिकाहरू बारे बताउनुहोस्।  \n\n      श्रोतहरु: \n\n      १. एचआइभी सम्बन्धि जनचेतना  \n      २. मानसिक स्वास्थ्य (डरको व्यवस्थापन)  \n      ३. लैङ्गिक वा यौनिक अल्पसङ्ख्यकको लागि जानकारी  \n      ४. उपचार पालना सम्बन्धि जनचेतना  \n      ५. आमाबाट बच्चामा सर्ने रोगको रोकथाम सम्बन्धि जनचेतना  \n\n      ---\n\n      गतिविधी २: एचआईभी संक्रमित व्यक्तिहरूलाई सपोर्ट ग्रुपसँग जोडिन सहयोग गर्नुहोस्।\n      सपोर्ट ग्रुपहरूको सूची:** (जब सहभागीले सपोर्ट ग्रुपमा सामेल हुन सहमति जनाउँछन् तब देखाउनुहोस्)  \n\n      - बिडीएस सपोर्ट ग्रुप        स्वतन्त्र पथ, बुटवल, रूपन्देही        हसिना चौहान        basantchauhan702@gmail.com, 9804489708  \n      - बिडीएस सपोर्ट ग्रुप        मुर्ली बगैचा, वीरगञ्ज, पर्सा        टीका कार्की        parsachemsexdic@gmail.com, 9809108056  \n      - बिडीएस सपोर्ट ग्रुप        नील सरस्वतीथान, खुरसानिटार, काठमाडौं        सुजन लिम्बु        dhanabahadur208@gmail.com, 9823099229  \n      - एनएपि+एन        बालुवाटार, काठमाडौं        info@napn.org.np  \n      - एनएफडब्लुएलएचए        नयाँ बानेश्वर, काठमाडौं        nfwlha007@gmail.com \n\n      ---\n      _ Remember to practice active listening_";
            }
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    // ✅ If none of the thresholds matched
    var anyASScoreAboveOrEqual12 = stigmaData.some(function(entry) {
        var _entry_stigmaScore;
        return entry.stigmaType === 'Anticipated Stigma' && parseFloat(((_entry_stigmaScore = entry.stigmaScore) === null || _entry_stigmaScore === void 0 ? void 0 : _entry_stigmaScore.toString()) || '0') >= 12;
    });
    if (!anyASScoreAboveOrEqual12) {
        // Only return Activity 2 if AS < 12
        return "\n      गतिविधी २ : सुधारिएको सामान्य परामर्श प्रदान गर्नुहोस्। \n\n      o एचआईभी संक्रमित व्यक्तूरूसँग (PLWHs) एआरटी (ART), उपचारको पालना (treatment adherence), र मानसिक स्वास्थ्य (mental well-being)\n       सम्बन्धी अनुभव र सोचबारे खुला प्रश्नहरू प्रयोग गरेर कुराकानी गर्नुहोस्।\n      o उनीहरूले भोगेका भावना र चुनौतीहरूलाई महत्व दिनुहोस ।";
    }
    // If AS ≥12 but domain thresholds not met → return nothing
    return undefined;
}
// Helper to extract dimension scores
function extractScore(scoreString, label) {
    if (typeof scoreString !== 'string') return 0;
    var regex = new RegExp("".concat(label, ":\\s*(\\d+)"));
    var match = scoreString.match(regex);
    return match ? parseFloat(match[1]) : 0;
}


/***/ }),

/***/ "./src/common/data.resource.ts":
/*!*************************************!*\
  !*** ./src/common/data.resource.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createOrUpdateVitalsAndBiometrics: () => (/* binding */ createOrUpdateVitalsAndBiometrics),
/* harmony export */   deleteEncounter: () => (/* binding */ deleteEncounter),
/* harmony export */   invalidateCachedVitalsAndBiometrics: () => (/* binding */ invalidateCachedVitalsAndBiometrics),
/* harmony export */   useConceptUnits: () => (/* binding */ useConceptUnits),
/* harmony export */   useEncounterVitalsAndBiometrics: () => (/* binding */ useEncounterVitalsAndBiometrics),
/* harmony export */   useVitalsAndBiometrics: () => (/* binding */ useVitalsAndBiometrics),
/* harmony export */   useVitalsConceptMetadata: () => (/* binding */ useVitalsConceptMetadata),
/* harmony export */   useVitalsOrBiometricsConcepts: () => (/* binding */ useVitalsOrBiometricsConcepts),
/* harmony export */   withUnit: () => (/* binding */ withUnit)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @openmrs/esm-framework */ "webpack/sharing/consume/default/@openmrs/esm-framework/@openmrs/esm-framework");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var swr_immutable__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! swr/immutable */ "webpack/sharing/consume/default/swr/immutable/swr/immutable");
/* harmony import */ var swr_immutable__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(swr_immutable__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var swr_infinite__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! swr/infinite */ "webpack/sharing/consume/default/swr/infinite/swr/infinite");
/* harmony import */ var swr_infinite__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(swr_infinite__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./helpers */ "./src/common/helpers.ts");
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}
function _ts_generator(thisArg, body) {
    var f, y, t, _ = {
        label: 0,
        sent: function() {
            if (t[0] & 1) throw t[1];
            return t[1];
        },
        trys: [],
        ops: []
    }, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
        return this;
    }), g;
    function verb(n) {
        return function(v) {
            return step([
                n,
                v
            ]);
        };
    }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while(g && (g = 0, op[0] && (_ = 0)), _)try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [
                op[0] & 2,
                t.value
            ];
            switch(op[0]){
                case 0:
                case 1:
                    t = op;
                    break;
                case 4:
                    _.label++;
                    return {
                        value: op[1],
                        done: false
                    };
                case 5:
                    _.label++;
                    y = op[1];
                    op = [
                        0
                    ];
                    continue;
                case 7:
                    op = _.ops.pop();
                    _.trys.pop();
                    continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                        _ = 0;
                        continue;
                    }
                    if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                        _.label = op[1];
                        break;
                    }
                    if (op[0] === 6 && _.label < t[1]) {
                        _.label = t[1];
                        t = op;
                        break;
                    }
                    if (t && _.label < t[2]) {
                        _.label = t[2];
                        _.ops.push(op);
                        break;
                    }
                    if (t[2]) _.ops.pop();
                    _.trys.pop();
                    continue;
            }
            op = body.call(thisArg, _);
        } catch (e) {
            op = [
                6,
                e
            ];
            y = 0;
        } finally{
            f = t = 0;
        }
        if (op[0] & 5) throw op[1];
        return {
            value: op[0] ? op[1] : void 0,
            done: true
        };
    }
}





var pageSize = 100;
/** We use this as the first value to the SWR key to be able to invalidate all relevant cached entries */ var swrKeyNeedle = Symbol('vitalsAndBiometrics');
var encounterRepresentation = 'custom:(uuid,encounterDatetime,encounterType:(uuid,display),obs:(uuid,concept:(uuid,display),value,interpretation))';
function getInterpretationKey(header) {
    // Reason for `Render` string is to match the column header in the table
    return "".concat(header, "RenderInterpretation");
}
function useVitalsConceptMetadata(patientUuid) {
    var _data_data;
    var _useConfig = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.useConfig)(), _useConfig_concepts = _useConfig.concepts, diastolicBloodPressureUuid = _useConfig_concepts.diastolicBloodPressureUuid, oxygenSaturationUuid = _useConfig_concepts.oxygenSaturationUuid, pulseUuid = _useConfig_concepts.pulseUuid, respiratoryRateUuid = _useConfig_concepts.respiratoryRateUuid, systolicBloodPressureUuid = _useConfig_concepts.systolicBloodPressureUuid, temperatureUuid = _useConfig_concepts.temperatureUuid;
    var apiUrl = "".concat(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.restBaseUrl, "/conceptreferencerange/?patient=").concat(patientUuid, "&concept=").concat(systolicBloodPressureUuid, ",").concat(diastolicBloodPressureUuid, ",").concat(pulseUuid, ",").concat(temperatureUuid, ",").concat(oxygenSaturationUuid, ",").concat(respiratoryRateUuid, "&v=full");
    var _useSWRImmutable = swr_immutable__WEBPACK_IMPORTED_MODULE_2___default()(patientUuid ? apiUrl : null, _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.openmrsFetch), data = _useSWRImmutable.data, error = _useSWRImmutable.error, isLoading = _useSWRImmutable.isLoading;
    var conceptMetadata = data === null || data === void 0 ? void 0 : (_data_data = data.data) === null || _data_data === void 0 ? void 0 : _data_data.results;
    var conceptUnits = (conceptMetadata === null || conceptMetadata === void 0 ? void 0 : conceptMetadata.length) ? new Map(conceptMetadata.map(function(concept) {
        return [
            concept.uuid,
            concept.units
        ];
    })) : new Map([]);
    var conceptRanges = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        return (conceptMetadata === null || conceptMetadata === void 0 ? void 0 : conceptMetadata.length) ? conceptMetadata.map(function(concept) {
            var _concept_hiNormal, _concept_hiAbsolute, _concept_hiCritical, _concept_lowNormal, _concept_lowAbsolute, _concept_lowCritical, _concept_units;
            return {
                uuid: concept.concept,
                display: concept.display,
                hiNormal: (_concept_hiNormal = concept.hiNormal) !== null && _concept_hiNormal !== void 0 ? _concept_hiNormal : null,
                hiAbsolute: (_concept_hiAbsolute = concept.hiAbsolute) !== null && _concept_hiAbsolute !== void 0 ? _concept_hiAbsolute : null,
                hiCritical: (_concept_hiCritical = concept.hiCritical) !== null && _concept_hiCritical !== void 0 ? _concept_hiCritical : null,
                lowNormal: (_concept_lowNormal = concept.lowNormal) !== null && _concept_lowNormal !== void 0 ? _concept_lowNormal : null,
                lowAbsolute: (_concept_lowAbsolute = concept.lowAbsolute) !== null && _concept_lowAbsolute !== void 0 ? _concept_lowAbsolute : null,
                lowCritical: (_concept_lowCritical = concept.lowCritical) !== null && _concept_lowCritical !== void 0 ? _concept_lowCritical : null,
                units: (_concept_units = concept.units) !== null && _concept_units !== void 0 ? _concept_units : null
            };
        }) : [];
    }, [
        conceptMetadata
    ]);
    var conceptRangeMap = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        return new Map(conceptRanges.map(function(range) {
            return [
                range.uuid,
                range
            ];
        }));
    }, [
        conceptRanges
    ]);
    return {
        data: conceptUnits,
        error: error,
        isLoading: isLoading,
        conceptMetadata: conceptMetadata,
        conceptRanges: conceptRanges,
        conceptRangeMap: conceptRangeMap
    };
}
function useConceptUnits() {
    var _data_data;
    var concepts = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.useConfig)().concepts;
    var vitalSignsConceptSetUuid = concepts.vitalSignsConceptSetUuid;
    var customRepresentation = 'custom:(setMembers:(uuid,display,units))';
    var apiUrl = "".concat(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.restBaseUrl, "/concept/").concat(vitalSignsConceptSetUuid, "?v=").concat(customRepresentation);
    var _useSWRImmutable = swr_immutable__WEBPACK_IMPORTED_MODULE_2___default()(apiUrl, _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.openmrsFetch), data = _useSWRImmutable.data, error = _useSWRImmutable.error, isLoading = _useSWRImmutable.isLoading;
    var conceptMetadata = data === null || data === void 0 ? void 0 : (_data_data = data.data) === null || _data_data === void 0 ? void 0 : _data_data.setMembers;
    var conceptUnits = (conceptMetadata === null || conceptMetadata === void 0 ? void 0 : conceptMetadata.length) ? new Map(conceptMetadata.map(function(concept) {
        return [
            concept.uuid,
            concept.units
        ];
    })) : new Map([]);
    return {
        conceptUnits: conceptUnits,
        error: error,
        isLoading: isLoading
    };
}
var withUnit = function(label, unit) {
    return "".concat(label, " ").concat(unit ? "(".concat(unit, ")") : '');
};
// We need to track a bound mutator for basically every hook, because there does not appear to be
// a way to invalidate an SWRInfinite key that works other than using the bound mutator
// Each mutator is stored in the vitalsHooksMutates map and removed (via a useEffect hook) when the
// hook is unmounted.
var vitalsHooksCounter = 0;
var vitalsHooksMutates = new Map();
/**
 * Hook to get concepts for vitals, biometrics or both
 */ function useVitalsOrBiometricsConcepts(mode) {
    var concepts = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.useConfig)().concepts;
    var conceptUuids = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        var biometricsKeys = [
            'heightUuid',
            'midUpperArmCircumferenceUuid',
            'weightUuid'
        ];
        if (!concepts) {
            return [];
        }
        return Object.entries(concepts).filter(function(param) {
            var _param = _sliced_to_array(param, 2), key = _param[0], conceptUuid = _param[1];
            if (!conceptUuid) {
                console.warn("Missing UUID for concept ".concat(key));
                return false;
            }
            if (mode === 'both') {
                return true;
            }
            return mode === 'vitals' ? !biometricsKeys.includes(key) : biometricsKeys.includes(key);
        }).map(function(param) {
            var _param = _sliced_to_array(param, 2), _ = _param[0], conceptUuid = _param[1];
            return conceptUuid;
        });
    }, [
        concepts,
        mode
    ]);
    return conceptUuids;
}
/**
 * Hook to get the vitals and / or biometrics for a patient
 *
 * @param patientUuid The uuid of the patient to get the vitals for
 * @param mode Either 'vitals', to load only vitals, 'biometrics', to load only biometrics or 'both' to load both
 * @returns An SWR-like structure that includes the cleaned-up vitals
 */ function useVitalsAndBiometrics(patientUuid) {
    var mode = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 'vitals';
    var _data__data_link, _data__data, _data__data1, _data_;
    var conceptUuids = useVitalsOrBiometricsConcepts(mode);
    var concepts = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.useConfig)().concepts;
    var conceptRanges = useVitalsConceptMetadata(patientUuid).conceptRanges;
    var getPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function(page, prevPageData) {
        return {
            swrKeyNeedle: swrKeyNeedle,
            mode: mode,
            patientUuid: patientUuid,
            conceptUuids: conceptUuids.join(','),
            page: page,
            prevPageData: prevPageData
        };
    }, [
        mode,
        conceptUuids,
        patientUuid
    ]);
    var _useSWRInfinite = swr_infinite__WEBPACK_IMPORTED_MODULE_3___default()(getPage, handleFetch), data = _useSWRInfinite.data, isLoading = _useSWRInfinite.isLoading, isValidating = _useSWRInfinite.isValidating, setSize = _useSWRInfinite.setSize, error = _useSWRInfinite.error, size = _useSWRInfinite.size, mutate = _useSWRInfinite.mutate;
    // see the comments above for why this is here
    (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function() {
        var index = ++vitalsHooksCounter;
        vitalsHooksMutates.set(index, mutate);
        return function() {
            vitalsHooksMutates.delete(index);
        };
    }, [
        mutate
    ]);
    var getVitalsMapKey = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function(conceptUuid) {
        switch(conceptUuid){
            case concepts.systolicBloodPressureUuid:
                return 'systolic';
            case concepts.diastolicBloodPressureUuid:
                return 'diastolic';
            case concepts.pulseUuid:
                return 'pulse';
            case concepts.temperatureUuid:
                return 'temperature';
            case concepts.oxygenSaturationUuid:
                return 'spo2';
            case concepts.respiratoryRateUuid:
                return 'respiratoryRate';
            case concepts.heightUuid:
                return 'height';
            case concepts.weightUuid:
                return 'weight';
            case concepts.midUpperArmCircumferenceUuid:
                return 'muac';
            default:
                return ''; // or throw an error for unknown conceptUuid
        }
    }, [
        concepts.heightUuid,
        concepts.midUpperArmCircumferenceUuid,
        concepts.systolicBloodPressureUuid,
        concepts.oxygenSaturationUuid,
        concepts.diastolicBloodPressureUuid,
        concepts.pulseUuid,
        concepts.respiratoryRateUuid,
        concepts.temperatureUuid,
        concepts.weightUuid
    ]);
    var formattedObs = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        var _data__data_entry_map_filter_map, _data__data_entry, _data__data, _data_;
        var vitalsHashTable = data === null || data === void 0 ? void 0 : (_data_ = data[0]) === null || _data_ === void 0 ? void 0 : (_data__data = _data_.data) === null || _data__data === void 0 ? void 0 : (_data__data_entry = _data__data.entry) === null || _data__data_entry === void 0 ? void 0 : (_data__data_entry_map_filter_map = _data__data_entry.map(function(entry) {
            return entry.resource;
        }).filter(Boolean).map(mapVitalsAndBiometrics)) === null || _data__data_entry_map_filter_map === void 0 ? void 0 : _data__data_entry_map_filter_map.reduce(function(vitalsHashTable, vitalSign) {
            var encounterId = vitalSign.encounterId;
            if (vitalsHashTable.has(encounterId) && vitalsHashTable.get(encounterId)) {
                var _obj;
                vitalsHashTable.set(encounterId, _object_spread_props(_object_spread({}, vitalsHashTable.get(encounterId)), (_obj = {}, _define_property(_obj, getVitalsMapKey(vitalSign.code), vitalSign.value), _define_property(_obj, getInterpretationKey(getVitalsMapKey(vitalSign.code)), vitalSign.interpretation), _obj)));
            } else {
                var _obj1;
                vitalSign.value && vitalsHashTable.set(encounterId, (_obj1 = {
                    date: typeof vitalSign.recordedDate === 'string' ? vitalSign.recordedDate : vitalSign.recordedDate.toDateString()
                }, _define_property(_obj1, getVitalsMapKey(vitalSign.code), vitalSign.value), _define_property(_obj1, getInterpretationKey(getVitalsMapKey(vitalSign.code)), vitalSign.interpretation), _obj1));
            }
            return vitalsHashTable;
        }, new Map());
        return Array.from(vitalsHashTable !== null && vitalsHashTable !== void 0 ? vitalsHashTable : []).map(function(param) {
            var _param = _sliced_to_array(param, 2), encounterId = _param[0], vitalSigns = _param[1];
            var result = _object_spread({
                id: encounterId,
                date: vitalSigns.date
            }, vitalSigns);
            if (mode === 'both' || mode === 'biometrics') {
                result.bmi = (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.calculateBodyMassIndex)(Number(vitalSigns.weight), Number(vitalSigns.height));
            }
            if (mode === 'both' || mode === 'vitals') {
                result.bloodPressureRenderInterpretation = (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.interpretBloodPressure)(vitalSigns.systolic, vitalSigns.diastolic, concepts, conceptRanges);
                result.pulseRenderInterpretation = (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.assessValue)(vitalSigns.pulse, (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.getReferenceRangesForConcept)(concepts.pulseUuid, conceptRanges));
                result.temperatureRenderInterpretation = (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.assessValue)(vitalSigns.temperature, (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.getReferenceRangesForConcept)(concepts.temperatureUuid, conceptRanges));
                result.spo2RenderInterpretation = (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.assessValue)(vitalSigns.spo2, (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.getReferenceRangesForConcept)(concepts.oxygenSaturationUuid, conceptRanges));
                result.respiratoryRateRenderInterpretation = (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.assessValue)(vitalSigns.respiratoryRate, (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.getReferenceRangesForConcept)(concepts.respiratoryRateUuid, conceptRanges));
            }
            return result;
        });
    }, [
        conceptRanges,
        concepts,
        data,
        getVitalsMapKey,
        mode
    ]);
    var _data__data_total;
    return {
        data: data ? formattedObs : undefined,
        isLoading: isLoading,
        error: error,
        hasMore: (data === null || data === void 0 ? void 0 : data.length) ? !!((_data__data = data[data.length - 1].data) === null || _data__data === void 0 ? void 0 : (_data__data_link = _data__data.link) === null || _data__data_link === void 0 ? void 0 : _data__data_link.some(function(link) {
            return link.relation === 'next';
        })) : false,
        isValidating: isValidating,
        loadingNewData: isValidating,
        setPage: setSize,
        currentPage: size,
        totalResults: (_data__data_total = data === null || data === void 0 ? void 0 : (_data_ = data[0]) === null || _data_ === void 0 ? void 0 : (_data__data1 = _data_.data) === null || _data__data1 === void 0 ? void 0 : _data__data1.total) !== null && _data__data_total !== void 0 ? _data__data_total : undefined,
        mutate: mutate
    };
}
/**
 * Hook to get the vitals and biometrics for a patient associated with a specific encounter
 */ function useEncounterVitalsAndBiometrics(encounterUuid) {
    var concepts = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.useConfig)().concepts;
    var fieldNameSuffix = 'Uuid';
    var url = encounterUuid ? "".concat(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.restBaseUrl, "/encounter/").concat(encounterUuid, "?v=").concat(encounterRepresentation) : null;
    var _useSWRImmutable = swr_immutable__WEBPACK_IMPORTED_MODULE_2___default()(url, _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.openmrsFetch), data = _useSWRImmutable.data, isLoading = _useSWRImmutable.isLoading, error = _useSWRImmutable.error, mutate = _useSWRImmutable.mutate;
    var vitalsAndBiometrics = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        if (!isLoading && data && concepts) {
            return data.data.obs.reduce(function(vitalsAndBiometrics, obs) {
                var _Object_entries_find;
                var fieldName = (_Object_entries_find = Object.entries(concepts).find(function(param) {
                    var _param = _sliced_to_array(param, 2), value = _param[1];
                    return value === obs.concept.uuid;
                })) === null || _Object_entries_find === void 0 ? void 0 : _Object_entries_find[0];
                if (fieldName) {
                    fieldName = fieldName.endsWith(fieldNameSuffix) ? fieldName.replace(fieldNameSuffix, '') : fieldName;
                    vitalsAndBiometrics.set(fieldName, {
                        value: obs.value,
                        obs: obs
                    });
                }
                return vitalsAndBiometrics;
            }, new Map());
        }
        return null;
    }, [
        isLoading,
        data,
        concepts
    ]);
    var getRefinedInitialValues = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function() {
        var initialValues = {};
        if (vitalsAndBiometrics) {
            vitalsAndBiometrics.forEach(function(value, key) {
                initialValues[key] = value.value;
            });
        }
        return initialValues;
    }, [
        vitalsAndBiometrics
    ]);
    return {
        isLoading: isLoading,
        vitalsAndBiometrics: vitalsAndBiometrics,
        encounter: data === null || data === void 0 ? void 0 : data.data,
        error: error,
        mutate: mutate,
        getRefinedInitialValues: getRefinedInitialValues
    };
}
/**
 * Fetcher for the useVitalsAndBiometricsHook
 * @internal
 */ function handleFetch(param) {
    var patientUuid = param.patientUuid, conceptUuids = param.conceptUuids, page = param.page, prevPageData = param.prevPageData;
    var _prevPageData_data;
    if (prevPageData && !(prevPageData === null || prevPageData === void 0 ? void 0 : (_prevPageData_data = prevPageData.data) === null || _prevPageData_data === void 0 ? void 0 : _prevPageData_data.link.some(function(link) {
        return link.relation === 'next';
    }))) {
        return null;
    }
    var url = "".concat(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.fhirBaseUrl, "/Observation?subject:Patient=").concat(patientUuid, "&");
    var urlSearchParams = new URLSearchParams();
    urlSearchParams.append('code', conceptUuids);
    urlSearchParams.append('_summary', 'data');
    urlSearchParams.append('_sort', '-date');
    urlSearchParams.append('_count', pageSize.toString());
    if (page) {
        urlSearchParams.append('_getpagesoffset', (page * pageSize).toString());
    }
    return (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.openmrsFetch)(url + urlSearchParams.toString());
}
/**
 * Mapper that converts a FHIR Observation resource into a MappedVitals object.
 * @internal
 */ function mapVitalsAndBiometrics(resource) {
    var _resource_code_coding_, _resource_code_coding, _resource_code, _resource_code1, _resource_valueQuantity, _resource_referenceRange, _resource_code_coding_1, _resource_code_coding1, _resource_code2, _resource_valueQuantity1, _resource_valueQuantity2;
    var _resource_valueQuantity_unit;
    var referenceRanges = {
        uuid: resource === null || resource === void 0 ? void 0 : (_resource_code = resource.code) === null || _resource_code === void 0 ? void 0 : (_resource_code_coding = _resource_code.coding) === null || _resource_code_coding === void 0 ? void 0 : (_resource_code_coding_ = _resource_code_coding[0]) === null || _resource_code_coding_ === void 0 ? void 0 : _resource_code_coding_.code,
        display: resource === null || resource === void 0 ? void 0 : (_resource_code1 = resource.code) === null || _resource_code1 === void 0 ? void 0 : _resource_code1.text,
        hiNormal: null,
        hiAbsolute: null,
        hiCritical: null,
        lowNormal: null,
        lowAbsolute: null,
        lowCritical: null,
        units: (_resource_valueQuantity_unit = (_resource_valueQuantity = resource.valueQuantity) === null || _resource_valueQuantity === void 0 ? void 0 : _resource_valueQuantity.unit) !== null && _resource_valueQuantity_unit !== void 0 ? _resource_valueQuantity_unit : null
    };
    resource === null || resource === void 0 ? void 0 : (_resource_referenceRange = resource.referenceRange) === null || _resource_referenceRange === void 0 ? void 0 : _resource_referenceRange.forEach(function(range) {
        var _range_type_coding_, _range_type_coding, _range_type, _range_type_coding_1, _range_type_coding1, _range_type1;
        var rangeType = (_range_type = range.type) === null || _range_type === void 0 ? void 0 : (_range_type_coding = _range_type.coding) === null || _range_type_coding === void 0 ? void 0 : (_range_type_coding_ = _range_type_coding[0]) === null || _range_type_coding_ === void 0 ? void 0 : _range_type_coding_.code;
        var rangeSystem = (_range_type1 = range.type) === null || _range_type1 === void 0 ? void 0 : (_range_type_coding1 = _range_type1.coding) === null || _range_type_coding1 === void 0 ? void 0 : (_range_type_coding_1 = _range_type_coding1[0]) === null || _range_type_coding_1 === void 0 ? void 0 : _range_type_coding_1.system;
        if (rangeSystem === 'http://terminology.hl7.org/CodeSystem/referencerange-meaning') {
            if (rangeType === 'normal') {
                var _range_high, _range_low;
                var _range_high_value;
                referenceRanges.hiNormal = (_range_high_value = (_range_high = range.high) === null || _range_high === void 0 ? void 0 : _range_high.value) !== null && _range_high_value !== void 0 ? _range_high_value : null;
                var _range_low_value;
                referenceRanges.lowNormal = (_range_low_value = (_range_low = range.low) === null || _range_low === void 0 ? void 0 : _range_low.value) !== null && _range_low_value !== void 0 ? _range_low_value : null;
            } else if (rangeType === 'treatment') {
                var _range_high1, _range_low1;
                var _range_high_value1;
                referenceRanges.hiCritical = (_range_high_value1 = (_range_high1 = range.high) === null || _range_high1 === void 0 ? void 0 : _range_high1.value) !== null && _range_high_value1 !== void 0 ? _range_high_value1 : null;
                var _range_low_value1;
                referenceRanges.lowCritical = (_range_low_value1 = (_range_low1 = range.low) === null || _range_low1 === void 0 ? void 0 : _range_low1.value) !== null && _range_low_value1 !== void 0 ? _range_low_value1 : null;
            }
        } else if (rangeSystem === 'http://fhir.openmrs.org/ext/obs/reference-range' && rangeType === 'absolute') {
            var _range_high2, _range_low2;
            var _range_high_value2;
            referenceRanges.hiAbsolute = (_range_high_value2 = (_range_high2 = range.high) === null || _range_high2 === void 0 ? void 0 : _range_high2.value) !== null && _range_high_value2 !== void 0 ? _range_high_value2 : null;
            var _range_low_value2;
            referenceRanges.lowAbsolute = (_range_low_value2 = (_range_low2 = range.low) === null || _range_low2 === void 0 ? void 0 : _range_low2.value) !== null && _range_low_value2 !== void 0 ? _range_low_value2 : null;
        }
    });
    return {
        code: resource === null || resource === void 0 ? void 0 : (_resource_code2 = resource.code) === null || _resource_code2 === void 0 ? void 0 : (_resource_code_coding1 = _resource_code2.coding) === null || _resource_code_coding1 === void 0 ? void 0 : (_resource_code_coding_1 = _resource_code_coding1[0]) === null || _resource_code_coding_1 === void 0 ? void 0 : _resource_code_coding_1.code,
        encounterId: extractEncounterUuid(resource.encounter),
        interpretation: (0,_helpers__WEBPACK_IMPORTED_MODULE_4__.assessValue)(resource === null || resource === void 0 ? void 0 : (_resource_valueQuantity1 = resource.valueQuantity) === null || _resource_valueQuantity1 === void 0 ? void 0 : _resource_valueQuantity1.value, referenceRanges),
        recordedDate: resource === null || resource === void 0 ? void 0 : resource.effectiveDateTime,
        value: resource === null || resource === void 0 ? void 0 : (_resource_valueQuantity2 = resource.valueQuantity) === null || _resource_valueQuantity2 === void 0 ? void 0 : _resource_valueQuantity2.value
    };
}
function createOrUpdateVitalsAndBiometrics(patientUuid, encounterTypeUuid, encounterUuid, location, vitalsAndBiometricsObs, abortController) {
    var url = encounterUuid ? "".concat(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.restBaseUrl, "/encounter/").concat(encounterUuid) : "".concat(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.restBaseUrl, "/encounter");
    var encounter = {
        patient: patientUuid,
        obs: vitalsAndBiometricsObs
    };
    if (!encounterUuid) {
        encounter['location'] = location;
        encounter['encounterType'] = encounterTypeUuid;
    }
    return (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.openmrsFetch)(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        signal: abortController.signal,
        body: encounter
    });
}
function deleteEncounter(encounterUuid) {
    return (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.openmrsFetch)("".concat(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.restBaseUrl, "/encounter/").concat(encounterUuid), {
        method: 'DELETE'
    });
}
function extractEncounterUuid(encounter) {
    if (!encounter || !encounter.reference) {
        return '';
    }
    return encounter.reference.split('/')[1];
}
/**
 * Invalidate all useVitalsAndBiometrics hooks data, to force them to reload
 */ function invalidateCachedVitalsAndBiometrics() {
    return _async_to_generator(function() {
        return _ts_generator(this, function(_state) {
            vitalsHooksMutates.forEach(function(mutate) {
                return mutate();
            });
            return [
                2
            ];
        });
    })();
}


/***/ }),

/***/ "./src/common/helpers.ts":
/*!*******************************!*\
  !*** ./src/common/helpers.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   assessValue: () => (/* binding */ assessValue),
/* harmony export */   calculateBodyMassIndex: () => (/* binding */ calculateBodyMassIndex),
/* harmony export */   generatePlaceholder: () => (/* binding */ generatePlaceholder),
/* harmony export */   getReferenceRangesForConcept: () => (/* binding */ getReferenceRangesForConcept),
/* harmony export */   interpretBloodPressure: () => (/* binding */ interpretBloodPressure),
/* harmony export */   prepareObsForSubmission: () => (/* binding */ prepareObsForSubmission)
/* harmony export */ });
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}
function calculateBodyMassIndex(weight, height) {
    if (weight > 0 && height > 0) {
        return Number((weight / Math.pow(height / 100, 2)).toFixed(1));
    }
    return null;
}
function assessValue(value, range) {
    if (range && value) {
        if (range.hiCritical && value >= range.hiCritical) {
            return 'critically_high';
        }
        if (range.hiNormal && value > range.hiNormal) {
            return 'high';
        }
        if (range.lowCritical && value <= range.lowCritical) {
            return 'critically_low';
        }
        if (range.lowNormal && value < range.lowNormal) {
            return 'low';
        }
    }
    return 'normal';
}
function interpretBloodPressure(systolic, diastolic, concepts, conceptMetadata) {
    if (!conceptMetadata) {
        return 'normal';
    }
    var systolicAssessment = assessValue(systolic, getReferenceRangesForConcept(concepts === null || concepts === void 0 ? void 0 : concepts.systolicBloodPressureUuid, conceptMetadata));
    var diastolicAssessment = (concepts === null || concepts === void 0 ? void 0 : concepts.diastolicBloodPressureUuid) ? assessValue(diastolic, getReferenceRangesForConcept(concepts.diastolicBloodPressureUuid, conceptMetadata)) : 'normal';
    if (systolicAssessment === 'critically_high' || diastolicAssessment === 'critically_high') {
        return 'critically_high';
    }
    if (systolicAssessment === 'critically_low' || diastolicAssessment === 'critically_low') {
        return 'critically_low';
    }
    if (systolicAssessment === 'high' || diastolicAssessment === 'high') {
        return 'high';
    }
    if (systolicAssessment === 'low' || diastolicAssessment === 'low') {
        return 'low';
    }
    return 'normal';
}
function generatePlaceholder(value) {
    switch(value){
        case 'BMI':
            return '';
        case 'Temperature':
        case 'Weight':
            return '--.-';
        case 'Height':
        case 'diastolic':
        case 'systolic':
        case 'Pulse':
            return '---';
        default:
            return '--';
    }
}
function getReferenceRangesForConcept(conceptUuid, conceptMetadata) {
    if (!conceptUuid || !(conceptMetadata === null || conceptMetadata === void 0 ? void 0 : conceptMetadata.length)) {
        return undefined;
    }
    return conceptMetadata === null || conceptMetadata === void 0 ? void 0 : conceptMetadata.find(function(metadata) {
        return metadata.uuid === conceptUuid;
    });
}
function prepareObsForSubmission(formData, dirtyFields, formContext, initialFieldValuesMap, fieldToConceptMap) {
    return Object.entries(formData).reduce(function(obsForSubmission, param) {
        var _param = _sliced_to_array(param, 2), field = _param[0], newValue = _param[1];
        if (!fieldToConceptMap["".concat(field, "Uuid")]) {
            console.error("Missing concept mapping for field: ".concat(field));
            return obsForSubmission;
        }
        if (formContext === 'editing' && initialFieldValuesMap.has(field) && dirtyFields[field]) {
            // void old obs
            var obs = initialFieldValuesMap.get(field).obs;
            obsForSubmission.toBeVoided.push({
                uuid: obs.uuid,
                voided: true
            });
            if (newValue) {
                obsForSubmission.newObs.push({
                    concept: fieldToConceptMap["".concat(field, "Uuid")],
                    value: newValue
                });
            }
        } else if (dirtyFields[field] && newValue) {
            // create new obs
            obsForSubmission.newObs.push({
                concept: fieldToConceptMap["".concat(field, "Uuid")],
                value: newValue
            });
        }
        return obsForSubmission;
    }, {
        toBeVoided: [],
        newObs: []
    });
}


/***/ }),

/***/ "./src/common/index.ts":
/*!*****************************!*\
  !*** ./src/common/index.ts ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   assessValue: () => (/* reexport safe */ _helpers__WEBPACK_IMPORTED_MODULE_1__.assessValue),
/* harmony export */   calculateBodyMassIndex: () => (/* reexport safe */ _helpers__WEBPACK_IMPORTED_MODULE_1__.calculateBodyMassIndex),
/* harmony export */   createOrUpdateVitalsAndBiometrics: () => (/* reexport safe */ _data_resource__WEBPACK_IMPORTED_MODULE_0__.createOrUpdateVitalsAndBiometrics),
/* harmony export */   deleteEncounter: () => (/* reexport safe */ _data_resource__WEBPACK_IMPORTED_MODULE_0__.deleteEncounter),
/* harmony export */   generatePlaceholder: () => (/* reexport safe */ _helpers__WEBPACK_IMPORTED_MODULE_1__.generatePlaceholder),
/* harmony export */   getReferenceRangesForConcept: () => (/* reexport safe */ _helpers__WEBPACK_IMPORTED_MODULE_1__.getReferenceRangesForConcept),
/* harmony export */   interpretBloodPressure: () => (/* reexport safe */ _helpers__WEBPACK_IMPORTED_MODULE_1__.interpretBloodPressure),
/* harmony export */   invalidateCachedVitalsAndBiometrics: () => (/* reexport safe */ _data_resource__WEBPACK_IMPORTED_MODULE_0__.invalidateCachedVitalsAndBiometrics),
/* harmony export */   useConceptUnits: () => (/* reexport safe */ _data_resource__WEBPACK_IMPORTED_MODULE_0__.useConceptUnits),
/* harmony export */   useEncounterVitalsAndBiometrics: () => (/* reexport safe */ _data_resource__WEBPACK_IMPORTED_MODULE_0__.useEncounterVitalsAndBiometrics),
/* harmony export */   useVitalsAndBiometrics: () => (/* reexport safe */ _data_resource__WEBPACK_IMPORTED_MODULE_0__.useVitalsAndBiometrics),
/* harmony export */   useVitalsConceptMetadata: () => (/* reexport safe */ _data_resource__WEBPACK_IMPORTED_MODULE_0__.useVitalsConceptMetadata),
/* harmony export */   withUnit: () => (/* reexport safe */ _data_resource__WEBPACK_IMPORTED_MODULE_0__.withUnit)
/* harmony export */ });
/* harmony import */ var _data_resource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./data.resource */ "./src/common/data.resource.ts");
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./helpers */ "./src/common/helpers.ts");




/***/ }),

/***/ "./src/components/action-menu/vitals-biometrics-action-menu.component.tsx":
/*!********************************************************************************!*\
  !*** ./src/components/action-menu/vitals-biometrics-action-menu.component.tsx ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VitalsAndBiometricsActionMenu: () => (/* binding */ VitalsAndBiometricsActionMenu)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _carbon_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @carbon/react */ "../../node_modules/@carbon/react/es/index.js");
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @openmrs/esm-patient-common-lib */ "webpack/sharing/consume/default/@openmrs/esm-patient-common-lib");
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @openmrs/esm-framework */ "webpack/sharing/consume/default/@openmrs/esm-framework/@openmrs/esm-framework");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants */ "./src/constants.ts");
/* harmony import */ var _vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./vitals-biometrics-action-menu.scss */ "./src/components/action-menu/vitals-biometrics-action-menu.scss");







var VitalsAndBiometricsActionMenu = function(param) {
    var encounterUuid = param.encounterUuid;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_1__.useTranslation)().t;
    var patientUuid = (0,_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_3__.getPatientUuidFromStore)();
    var isTablet = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_4__.useLayoutType)() === 'tablet';
    var handleLaunchVitalsAndBiometricsForm = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function() {
        (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_4__.launchWorkspace)(_constants__WEBPACK_IMPORTED_MODULE_5__.patientVitalsBiometricsFormWorkspace, {
            workspaceTitle: t('editVitalsAndBiometrics', 'Edit Vitals and Biometrics'),
            editEncounterUuid: encounterUuid,
            formContext: 'editing'
        });
    }, [
        encounterUuid,
        t
    ]);
    var handleLaunchDeleteVitalsAndBiometricsModal = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function() {
        var dispose = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_4__.showModal)('vitals-biometrics-delete-confirmation-modal', {
            closeDeleteModal: function() {
                return dispose();
            },
            encounterUuid: encounterUuid,
            patientUuid: patientUuid
        });
    }, [
        encounterUuid,
        patientUuid
    ]);
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.Layer, {
        className: _vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"].layer
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.OverflowMenu, {
        "aria-label": t('editOrDeleteVitalsAndBiometrics', 'Edit or delete Vitals and Biometrics'),
        size: isTablet ? 'lg' : 'sm',
        flipped: true,
        align: "left",
        id: encounterUuid
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.OverflowMenuItem, {
        className: _vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"].menuItem,
        id: "editVitalsAndBiometrics",
        onClick: handleLaunchVitalsAndBiometricsForm,
        itemText: t('edit', 'Edit')
    }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.OverflowMenuItem, {
        className: _vitals_biometrics_action_menu_scss__WEBPACK_IMPORTED_MODULE_6__["default"].menuItem,
        id: "deleteVitalsAndBiometrics",
        itemText: t('delete', 'Delete'),
        onClick: handleLaunchDeleteVitalsAndBiometricsModal,
        isDelete: true,
        hasDivider: true
    })));
};


/***/ }),

/***/ "./src/config-schema.ts":
/*!******************************!*\
  !*** ./src/config-schema.ts ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   configSchema: () => (/* binding */ configSchema)
/* harmony export */ });
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @openmrs/esm-framework */ "webpack/sharing/consume/default/@openmrs/esm-framework/@openmrs/esm-framework");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__);

var configSchema = {
    concepts: {
        systolicBloodPressureUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '5085AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        },
        diastolicBloodPressureUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '5086AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        },
        pulseUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '5087AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        },
        temperatureUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '5088AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        },
        oxygenSaturationUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '5092AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        },
        heightUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '5090AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        },
        weightUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '5089AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        },
        respiratoryRateUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '5242AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        },
        generalPatientNoteUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '165095AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        },
        midUpperArmCircumferenceUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '1343AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        },
        vitalSignsConceptSetUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.ConceptUuid,
            _default: '1114AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
        }
    },
    vitals: {
        useFormEngine: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.Boolean,
            _default: false,
            _description: 'Whether to use an Ampath form as the vitals and biometrics form. If set to true, encounterUuid and formUuid must be set as well.'
        },
        encounterTypeUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.UUID,
            _default: '67a71486-1a54-468f-ac3e-7091a9a79584'
        },
        logo: {
            src: {
                _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.String,
                _default: null,
                _description: 'A path or URL to an image. Defaults to the OpenMRS SVG sprite.'
            },
            alt: {
                _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.String,
                _default: 'Logo',
                _description: 'Alt text, shown on hover'
            },
            name: {
                _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.String,
                _default: null,
                _description: 'The organization name displayed when image is absent'
            }
        },
        showPrintButton: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.Boolean,
            _default: false,
            _description: 'Determines whether or not to display the Print button in the vitals datatable header. If set to true, a Print button gets shown as the right-most item in the table header. When clicked, this button enables the user to print out the contents of the table'
        },
        formUuid: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.UUID,
            _default: '9f26aad4-244a-46ca-be49-1196df1a8c9a'
        },
        formName: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.String,
            _default: 'Vitals'
        },
        useMuacColors: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.Boolean,
            _default: false,
            _description: 'Whether to show/use MUAC color codes. If set to true, the input will show status colors.'
        }
    },
    biometrics: {
        bmiUnit: {
            _type: _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.Type.String,
            _default: 'kg / m²'
        }
    }
};


/***/ }),

/***/ "./src/constants.ts":
/*!**************************!*\
  !*** ./src/constants.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   patientIndividualScoreFormWorkspace: () => (/* binding */ patientIndividualScoreFormWorkspace),
/* harmony export */   patientVitalsBiometricsFormWorkspace: () => (/* binding */ patientVitalsBiometricsFormWorkspace)
/* harmony export */ });
var patientVitalsBiometricsFormWorkspace = 'patient-vitals-biometrics-form-workspace';
var patientIndividualScoreFormWorkspace = 'patient-individual-score-form-workspace';


/***/ }),

/***/ "./src/dashboard.meta.ts":
/*!*******************************!*\
  !*** ./src/dashboard.meta.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   dashboardMeta: () => (/* binding */ dashboardMeta),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
var dashboardMeta = {
    slot: 'patient-chart-vitals-biometrics-dashboard-slot',
    path: 'Individual Dashboard',
    title: 'Individual Dashboard',
    icon: 'omrs-icon-activity'
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (dashboardMeta);


/***/ }),

/***/ "./src/index.ts":
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   biometricsDetailedSummary: () => (/* binding */ biometricsDetailedSummary),
/* harmony export */   biometricsOverview: () => (/* binding */ biometricsOverview),
/* harmony export */   importTranslation: () => (/* binding */ importTranslation),
/* harmony export */   startupApp: () => (/* binding */ startupApp),
/* harmony export */   vitalsAndBiometricsDashboardLink: () => (/* binding */ vitalsAndBiometricsDashboardLink),
/* harmony export */   vitalsAndBiometricsDeleteConfirmationModal: () => (/* binding */ vitalsAndBiometricsDeleteConfirmationModal),
/* harmony export */   vitalsHeader: () => (/* binding */ vitalsHeader),
/* harmony export */   vitalsMain: () => (/* binding */ vitalsMain),
/* harmony export */   vitalsSummary: () => (/* binding */ vitalsSummary),
/* harmony export */   weightTile: () => (/* binding */ weightTile)
/* harmony export */ });
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @openmrs/esm-framework */ "webpack/sharing/consume/default/@openmrs/esm-framework/@openmrs/esm-framework");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @openmrs/esm-patient-common-lib */ "webpack/sharing/consume/default/@openmrs/esm-patient-common-lib");
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _config_schema__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./config-schema */ "./src/config-schema.ts");
/* harmony import */ var _biometrics_biometrics_main_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./biometrics/biometrics-main.component */ "./src/biometrics/biometrics-main.component.tsx");
/* harmony import */ var _biometrics_biometrics_overview_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./biometrics/biometrics-overview.component */ "./src/biometrics/biometrics-overview.component.tsx");
/* harmony import */ var _dashboard_meta__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./dashboard.meta */ "./src/dashboard.meta.ts");
/* harmony import */ var _vitals_and_biometrics_header_vitals_header_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./vitals-and-biometrics-header/vitals-header.component */ "./src/vitals-and-biometrics-header/vitals-header.component.tsx");
/* harmony import */ var _vitals_vitals_main_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./vitals/vitals-main.component */ "./src/vitals/vitals-main.component.tsx");
/* harmony import */ var _vitals_vitals_summary_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./vitals/vitals-summary.component */ "./src/vitals/vitals-summary.component.tsx");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}









var moduleName = '@openmrs/esm-patient-vitals-app';
var options = {
    featureName: 'patient-vitals',
    moduleName: moduleName
};
var importTranslation = __webpack_require__("./translations lazy .json$");
function startupApp() {
    (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.messageOmrsServiceWorker)({
        type: 'registerDynamicRoute',
        pattern: "".concat(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.fhirBaseUrl, "/Observation.+")
    });
    (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.messageOmrsServiceWorker)({
        type: 'registerDynamicRoute',
        pattern: ".+".concat(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.restBaseUrl, "/concept.+")
    });
    (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.defineConfigSchema)(moduleName, _config_schema__WEBPACK_IMPORTED_MODULE_2__.configSchema);
}
var vitalsSummary = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.getSyncLifecycle)(_vitals_vitals_summary_component__WEBPACK_IMPORTED_MODULE_8__["default"], options);
var vitalsMain = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.getSyncLifecycle)(_vitals_vitals_main_component__WEBPACK_IMPORTED_MODULE_7__["default"], options);
var vitalsHeader = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.getSyncLifecycle)(_vitals_and_biometrics_header_vitals_header_component__WEBPACK_IMPORTED_MODULE_6__["default"], options);
var biometricsOverview = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.getSyncLifecycle)(_biometrics_biometrics_overview_component__WEBPACK_IMPORTED_MODULE_4__["default"], options);
var biometricsDetailedSummary = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.getSyncLifecycle)(_biometrics_biometrics_main_component__WEBPACK_IMPORTED_MODULE_3__["default"], options);
var vitalsAndBiometricsDashboardLink = // t('Individual Dashboard', 'Individual Dashboard')
(0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.getSyncLifecycle)((0,_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_1__.createDashboardLink)(_object_spread_props(_object_spread({}, _dashboard_meta__WEBPACK_IMPORTED_MODULE_5__["default"]), {
    moduleName: moduleName
})), options);
var weightTile = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.getAsyncLifecycle)(function() {
    return __webpack_require__.e(/*! import() */ "src_components_weight-tile_weight-tile_component_tsx").then(__webpack_require__.bind(__webpack_require__, /*! ./components/weight-tile/weight-tile.component */ "./src/components/weight-tile/weight-tile.component.tsx"));
}, options);
// t('recordVitalsAndBiometrics', 'Record Vitals and Biometrics')
// export const vitalsBiometricsFormWorkspace = getAsyncLifecycle(
//   () => import('./vitals-biometrics-form/vitals-biometrics-form.workspace'),
//   options,
// );
var vitalsAndBiometricsDeleteConfirmationModal = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_0__.getAsyncLifecycle)(function() {
    return __webpack_require__.e(/*! import() */ "src_components_delete-vitals-biometrics-modal_delete-vitals-biometrics_modal_tsx").then(__webpack_require__.bind(__webpack_require__, /*! ./components/delete-vitals-biometrics-modal/delete-vitals-biometrics.modal */ "./src/components/delete-vitals-biometrics-modal/delete-vitals-biometrics.modal.tsx"));
}, options);


/***/ }),

/***/ "./src/utils.ts":
/*!**********************!*\
  !*** ./src/utils.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useLaunchVitalsAndBiometricsForm: () => (/* binding */ useLaunchVitalsAndBiometricsForm)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @openmrs/esm-framework */ "webpack/sharing/consume/default/@openmrs/esm-framework/@openmrs/esm-framework");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @openmrs/esm-patient-common-lib */ "webpack/sharing/consume/default/@openmrs/esm-patient-common-lib");
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./constants */ "./src/constants.ts");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./common */ "./src/common/index.ts");





/**
 * Launches the appropriate workspace based on the current visit and configuration.
 * @param currentVisit - The current visit.
 * @param config - The configuration object.
 */ function useLaunchVitalsAndBiometricsForm() {
    var config = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_1__.useConfig)();
    var _config_vitals = config.vitals, useFormEngine = _config_vitals.useFormEngine, formName = _config_vitals.formName, formUuid = _config_vitals.formUuid;
    var launchVitalsAndBiometricsForm = (0,_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_2__.useLaunchWorkspaceRequiringVisit)(useFormEngine ? 'patient-form-entry-workspace' : _constants__WEBPACK_IMPORTED_MODULE_3__.patientVitalsBiometricsFormWorkspace);
    var launchVitalsAndBiometricsFormNoParams = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function() {
        var workspaceProps = useFormEngine ? {
            workspaceTitle: formName,
            formInfo: {
                formUuid: formUuid,
                encounterUuid: ''
            },
            mutateForm: _common__WEBPACK_IMPORTED_MODULE_4__.invalidateCachedVitalsAndBiometrics
        } : {};
        launchVitalsAndBiometricsForm(workspaceProps);
    }, [
        useFormEngine,
        formName,
        formUuid,
        launchVitalsAndBiometricsForm
    ]);
    return launchVitalsAndBiometricsFormNoParams;
}


/***/ }),

/***/ "./src/vitals-and-biometrics-header/vitals-header-item.component.tsx":
/*!***************************************************************************!*\
  !*** ./src/vitals-and-biometrics-header/vitals-header-item.component.tsx ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./vitals-header-item.scss */ "./src/vitals-and-biometrics-header/vitals-header-item.scss");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}




var VitalsHeaderItem = function(param) {
    var interpretation = param.interpretation, value = param.value, unitName = param.unitName, unitSymbol = param.unitSymbol;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_2__.useTranslation)().t;
    var flaggedCritical = interpretation && interpretation.includes('critically');
    var flaggedAbnormal = interpretation && interpretation !== 'normal';
    var generatedId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
    var trimmedUnitName = unitName.trim().toLowerCase();
    var unitNameWithoutSpaces = trimmedUnitName.replace(/\s+/g, '-');
    var labelId = "omrs-patient-chart-label-".concat(unitNameWithoutSpaces, "-").concat(generatedId);
    var valueId = "omrs-patient-chart-value-".concat(unitNameWithoutSpaces, "-").concat(generatedId);
    var unitId = "omrs-patient-chart-unit-".concat(unitNameWithoutSpaces, "-").concat(generatedId);
    var displayValue = Boolean(value) ? value : t('notAvailable', 'Not available');
    var _obj;
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
        className: _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__["default"].container
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: classnames__WEBPACK_IMPORTED_MODULE_1___default()((_obj = {}, _define_property(_obj, _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__["default"]['critical-value'], flaggedCritical), _define_property(_obj, _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__["default"]['abnormal-value'], flaggedAbnormal), _obj))
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__["default"]['label-container']
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
        id: labelId,
        className: _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__["default"].label
    }, unitName), flaggedAbnormal ? /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
        className: _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__["default"][interpretation.replace('_', '-')],
        title: t('abnormalValue', 'Abnormal value')
    }) : null), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__["default"]['value-container']
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__["default"]['pad-right']
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
        id: valueId,
        "aria-labelledby": "".concat(labelId, " ").concat(unitId),
        className: _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__["default"].value
    }, displayValue), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
        id: unitId,
        className: _vitals_header_item_scss__WEBPACK_IMPORTED_MODULE_3__["default"].units
    }, value ? " ".concat(unitSymbol) : '')))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (VitalsHeaderItem);


/***/ }),

/***/ "./src/vitals-and-biometrics-header/vitals-header.component.tsx":
/*!**********************************************************************!*\
  !*** ./src/vitals-and-biometrics-header/vitals-header.component.tsx ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var dayjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! dayjs */ "webpack/sharing/consume/default/dayjs/dayjs");
/* harmony import */ var dayjs__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(dayjs__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var dayjs_plugin_duration__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! dayjs/plugin/duration */ "../../node_modules/dayjs/plugin/duration.js");
/* harmony import */ var dayjs_plugin_duration__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(dayjs_plugin_duration__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var dayjs_plugin_isToday__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! dayjs/plugin/isToday */ "../../node_modules/dayjs/plugin/isToday.js");
/* harmony import */ var dayjs_plugin_isToday__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(dayjs_plugin_isToday__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _carbon_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @carbon/react */ "../../node_modules/@carbon/react/es/index.js");
/* harmony import */ var _carbon_react_icons__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @carbon/react/icons */ "../../node_modules/@carbon/icons-react/es/generated/bucket-0.js");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @openmrs/esm-framework */ "webpack/sharing/consume/default/@openmrs/esm-framework/@openmrs/esm-framework");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @openmrs/esm-patient-common-lib */ "webpack/sharing/consume/default/@openmrs/esm-patient-common-lib");
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../common */ "./src/common/index.ts");
/* harmony import */ var _common_covid_stigma_data_resource__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../common/covid-stigma-data.resource */ "./src/common/covid-stigma-data.resource.ts");
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../utils */ "./src/utils.ts");
/* harmony import */ var _vitals_header_item_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./vitals-header-item.component */ "./src/vitals-and-biometrics-header/vitals-header-item.component.tsx");
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}





dayjs__WEBPACK_IMPORTED_MODULE_2___default().extend((dayjs_plugin_isToday__WEBPACK_IMPORTED_MODULE_4___default()));
dayjs__WEBPACK_IMPORTED_MODULE_2___default().extend((dayjs_plugin_duration__WEBPACK_IMPORTED_MODULE_3___default()));









// import styles from './vitals-header.scss';
// Temporary styles object to resolve TypeScript compilation errors
var styles = {};
var VitalsHeader = function(param) {
    var patientUuid = param.patientUuid, _param_hideLinks = param.hideLinks, hideLinks = _param_hideLinks === void 0 ? false : _param_hideLinks;
    var _Object_keys;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_5__.useTranslation)().t;
    var config = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_7__.useConfig)();
    var conceptUnits = (0,_common__WEBPACK_IMPORTED_MODULE_9__.useConceptUnits)().conceptUnits;
    var _useVitalsAndBiometrics = (0,_common__WEBPACK_IMPORTED_MODULE_9__.useVitalsAndBiometrics)(patientUuid, 'both'), vitals = _useVitalsAndBiometrics.data, isLoading = _useVitalsAndBiometrics.isLoading, isValidating = _useVitalsAndBiometrics.isValidating;
    var conceptRanges = (0,_common__WEBPACK_IMPORTED_MODULE_9__.useVitalsConceptMetadata)(patientUuid).conceptRanges;
    // *** NEW: Get stigma data to determine header title ***
    var _useCovidStigmaData = (0,_common_covid_stigma_data_resource__WEBPACK_IMPORTED_MODULE_10__.useCovidStigmaData)(patientUuid), covidStigmaData = _useCovidStigmaData.data;
    // Local function to handle activities until main function is available
    // const getLocalActivitiesBasedOnStigma = (stigmaData: any[]) => {
    //   if (stigmaData && stigmaData.length > 0) {
    //     return {
    //       showSpecialActivities: true,
    //       activities: [
    //         {
    //           title: 'Individual Score Activities',
    //           details: ['Activity based on individual score data available'],
    //           supportGroups: [],
    //         },
    //       ],
    //     };
    //   }
    //   return { showSpecialActivities: false, activities: [] };
    // };
    // *** NEW: Determine if we should show activities ***
    var activitiesData = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        if (covidStigmaData === null || covidStigmaData === void 0 ? void 0 : covidStigmaData.length) {
        // return getLocalActivitiesBasedOnStigma(covidStigmaData);
        }
        return {
            showSpecialActivities: false,
            activities: []
        };
    }, [
        covidStigmaData
    ]);
    // *** NEW: Dynamic header title - always show Nepali welcome message ***
    var headerTitle = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            className: styles.headerTitleText
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h5", null, " नमस्ते, धन्यवाद है, तपाईंले समय निकालेर INCLUDE फारम भरिदिनुभयो।"), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h5", null, "यो फारम हामीले तपाईंको लान्छना सम्बन्धी अनुभव बुझ्नको लागि बनाएका हौं। तपाईंले जुन जवाफ दिनुभयो, त्यसको आधारमा तपाईंको स्कोर …... आएको छ।"));
    }, []);
    var latestVitals = vitals === null || vitals === void 0 ? void 0 : vitals[0];
    var _useState = _sliced_to_array((0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false), 2), showDetailsPanel = _useState[0], setShowDetailsPanel = _useState[1];
    var toggleDetailsPanel = function() {
        return setShowDetailsPanel(!showDetailsPanel);
    };
    var currentVisit = (0,_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_8__.useVisitOrOfflineVisit)(patientUuid).currentVisit;
    var workspaces = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_7__.useWorkspaces)().workspaces;
    var isWorkspaceOpen = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function() {
        return Boolean(workspaces === null || workspaces === void 0 ? void 0 : workspaces.length);
    }, [
        workspaces
    ]);
    var launchForm = (0,_utils__WEBPACK_IMPORTED_MODULE_11__.useLaunchVitalsAndBiometricsForm)();
    var launchVitalsAndBiometricsForm = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(function(event) {
        event.stopPropagation();
        launchForm();
    }, [
        launchForm
    ]);
    if (isLoading) {
        return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_6__.InlineLoading, {
            role: "progressbar",
            className: styles.loading,
            description: "".concat(t('loading', 'Loading'), " ...")
        });
    }
    if (latestVitals && ((_Object_keys = Object.keys(latestVitals)) === null || _Object_keys === void 0 ? void 0 : _Object_keys.length) && (conceptRanges === null || conceptRanges === void 0 ? void 0 : conceptRanges.length)) {
        var hasActiveVisit = Boolean(currentVisit === null || currentVisit === void 0 ? void 0 : currentVisit.uuid);
        var vitalsTakenToday = Boolean(dayjs__WEBPACK_IMPORTED_MODULE_2___default()(latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.date).isToday());
        var vitalsOverdue = hasActiveVisit && !vitalsTakenToday;
        var now = dayjs__WEBPACK_IMPORTED_MODULE_2___default()();
        var vitalsOverdueDayCount = Math.round(dayjs__WEBPACK_IMPORTED_MODULE_2___default().duration(now.diff(latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.date)).asDays());
        var overdueVitalsTagContent = null;
        if (vitalsOverdueDayCount >= 1 && vitalsOverdueDayCount < 7) {
            overdueVitalsTagContent = /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_i18next__WEBPACK_IMPORTED_MODULE_5__.Trans, {
                i18nKey: "daysOldVitals",
                count: vitalsOverdueDayCount
            }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "These vitals are ", /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, {
                count: vitalsOverdueDayCount
            }, " day old")));
        } else if (vitalsOverdueDayCount >= 8 && vitalsOverdueDayCount <= 14) {
            overdueVitalsTagContent = /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_i18next__WEBPACK_IMPORTED_MODULE_5__.Trans, {
                i18nKey: "overOneWeekOldVitals"
            }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "These vitals are ", /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, "over one week old")));
        } else {
            overdueVitalsTagContent = /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_i18next__WEBPACK_IMPORTED_MODULE_5__.Trans, {
                i18nKey: "outOfDateVitals"
            }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "These vitals are ", /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, "out of date"), "w"));
        }
        var _ref, _latestVitals_systolic, _latestVitals_diastolic, _ref1, _latestVitals_pulse, _ref2, _latestVitals_respiratoryRate, _ref3, _latestVitals_spo2, _ref4, _latestVitals_temperature, _ref5, _latestVitals_weight, _ref6, _latestVitals_height, _ref7, _latestVitals_bmi, _ref8, _latestVitals_muac;
        return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            className: styles.container
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            className: styles.vitalsHeader,
            role: "button",
            tabIndex: 0,
            onClick: toggleDetailsPanel
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            className: styles.headerItems
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
            className: styles.heading
        }, headerTitle), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
            className: styles.bodyText
        }, (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_7__.formatDate)((0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_7__.parseDate)(latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.date), {
            day: true,
            time: true
        })), vitalsOverdue ? /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_6__.Tag, {
            className: styles.tag,
            type: "red"
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
            className: styles.overdueIndicator
        }, overdueVitalsTagContent)) : null, hideLinks && /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_7__.ConfigurableLink, {
            className: styles.link,
            to: "${openmrsSpaBase}/patient/".concat(patientUuid, "/chart/Individual Dashboard")
        }, t('vitalsHistory', 'Vitals history'))), isValidating ? /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            className: styles.backgroundDataFetchingIndicator
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, isValidating ? /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_6__.InlineLoading, null) : null)) : null, hideLinks && /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            className: "".concat(styles.buttonContainer, " ").concat(hideLinks ? styles.hidden : '')
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_6__.Button, {
            className: styles.recordVitalsButton,
            "data-openmrs-role": "Record Vitals",
            kind: "ghost",
            onClick: launchVitalsAndBiometricsForm,
            size: "sm"
        }, t('recordVitals', ' '), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react_icons__WEBPACK_IMPORTED_MODULE_13__.ArrowRight, {
            size: 16,
            className: styles.recordVitalsIconButton
        })))), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(styles.rowContainer, _define_property({}, styles.workspaceOpen, isWorkspaceOpen()))
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            className: styles.row
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_header_item_component__WEBPACK_IMPORTED_MODULE_12__["default"], {
            interpretation: (0,_common__WEBPACK_IMPORTED_MODULE_9__.interpretBloodPressure)(latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.systolic, latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.diastolic, config === null || config === void 0 ? void 0 : config.concepts, conceptRanges),
            unitName: t('bp', 'BP'),
            unitSymbol: (_ref = (latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.systolic) && conceptUnits.get(config.concepts.systolicBloodPressureUuid)) !== null && _ref !== void 0 ? _ref : '',
            value: "".concat((_latestVitals_systolic = latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.systolic) !== null && _latestVitals_systolic !== void 0 ? _latestVitals_systolic : '--', " / ").concat((_latestVitals_diastolic = latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.diastolic) !== null && _latestVitals_diastolic !== void 0 ? _latestVitals_diastolic : '--')
        }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_header_item_component__WEBPACK_IMPORTED_MODULE_12__["default"], {
            interpretation: (0,_common__WEBPACK_IMPORTED_MODULE_9__.assessValue)(latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.pulse, (0,_common__WEBPACK_IMPORTED_MODULE_9__.getReferenceRangesForConcept)(config.concepts.pulseUuid, conceptRanges)),
            unitName: t('heartRate', 'Heart rate'),
            unitSymbol: (_ref1 = (latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.pulse) && conceptUnits.get(config.concepts.pulseUuid)) !== null && _ref1 !== void 0 ? _ref1 : '',
            value: (_latestVitals_pulse = latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.pulse) !== null && _latestVitals_pulse !== void 0 ? _latestVitals_pulse : '--'
        }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_header_item_component__WEBPACK_IMPORTED_MODULE_12__["default"], {
            interpretation: (0,_common__WEBPACK_IMPORTED_MODULE_9__.assessValue)(latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.respiratoryRate, (0,_common__WEBPACK_IMPORTED_MODULE_9__.getReferenceRangesForConcept)(config.concepts.respiratoryRateUuid, conceptRanges)),
            unitName: t('respiratoryRate', 'R. rate'),
            unitSymbol: (_ref2 = (latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.respiratoryRate) && conceptUnits.get(config.concepts.respiratoryRateUuid)) !== null && _ref2 !== void 0 ? _ref2 : '',
            value: (_latestVitals_respiratoryRate = latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.respiratoryRate) !== null && _latestVitals_respiratoryRate !== void 0 ? _latestVitals_respiratoryRate : '--'
        }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_header_item_component__WEBPACK_IMPORTED_MODULE_12__["default"], {
            interpretation: (0,_common__WEBPACK_IMPORTED_MODULE_9__.assessValue)(latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.spo2, (0,_common__WEBPACK_IMPORTED_MODULE_9__.getReferenceRangesForConcept)(config.concepts.oxygenSaturationUuid, conceptRanges)),
            unitName: t('spo2', 'SpO2'),
            unitSymbol: (_ref3 = (latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.spo2) && conceptUnits.get(config.concepts.oxygenSaturationUuid)) !== null && _ref3 !== void 0 ? _ref3 : '',
            value: (_latestVitals_spo2 = latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.spo2) !== null && _latestVitals_spo2 !== void 0 ? _latestVitals_spo2 : '--'
        }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_header_item_component__WEBPACK_IMPORTED_MODULE_12__["default"], {
            interpretation: (0,_common__WEBPACK_IMPORTED_MODULE_9__.assessValue)(latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.temperature, (0,_common__WEBPACK_IMPORTED_MODULE_9__.getReferenceRangesForConcept)(config.concepts.temperatureUuid, conceptRanges)),
            unitName: t('temperatureAbbreviated', 'Temp'),
            unitSymbol: (_ref4 = (latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.temperature) && conceptUnits.get(config.concepts.temperatureUuid)) !== null && _ref4 !== void 0 ? _ref4 : '',
            value: (_latestVitals_temperature = latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.temperature) !== null && _latestVitals_temperature !== void 0 ? _latestVitals_temperature : '--'
        }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_header_item_component__WEBPACK_IMPORTED_MODULE_12__["default"], {
            unitName: t('weight', 'Weight'),
            unitSymbol: (_ref5 = (latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.weight) && conceptUnits.get(config.concepts.weightUuid)) !== null && _ref5 !== void 0 ? _ref5 : '',
            value: (_latestVitals_weight = latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.weight) !== null && _latestVitals_weight !== void 0 ? _latestVitals_weight : '--'
        }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_header_item_component__WEBPACK_IMPORTED_MODULE_12__["default"], {
            unitName: t('height', 'Height'),
            unitSymbol: (_ref6 = (latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.height) && conceptUnits.get(config.concepts.heightUuid)) !== null && _ref6 !== void 0 ? _ref6 : '',
            value: (_latestVitals_height = latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.height) !== null && _latestVitals_height !== void 0 ? _latestVitals_height : '--'
        }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_header_item_component__WEBPACK_IMPORTED_MODULE_12__["default"], {
            unitName: t('bmi', 'BMI'),
            unitSymbol: (_ref7 = (latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.bmi) && config.biometrics['bmiUnit']) !== null && _ref7 !== void 0 ? _ref7 : '',
            value: (_latestVitals_bmi = latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.bmi) !== null && _latestVitals_bmi !== void 0 ? _latestVitals_bmi : '--'
        }), !(latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.muac) && /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_header_item_component__WEBPACK_IMPORTED_MODULE_12__["default"], {
            unitName: t('muac', 'MUAC'),
            unitSymbol: (_ref8 = (latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.muac) && conceptUnits.get(config.concepts.midUpperArmCircumferenceUuid)) !== null && _ref8 !== void 0 ? _ref8 : '',
            value: (_latestVitals_muac = latestVitals === null || latestVitals === void 0 ? void 0 : latestVitals.muac) !== null && _latestVitals_muac !== void 0 ? _latestVitals_muac : '--'
        }))));
    }
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: styles.emptyStateVitalsHeader
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: styles.container
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
        className: styles.heading
    }, headerTitle), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
        className: styles.bodyText
    }, t('noDataRecorded', ''))), !hideLinks && /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_6__.Button, {
        className: styles.recordVitalsButton,
        kind: "ghost",
        onClick: launchVitalsAndBiometricsForm,
        size: "sm"
    }, t('recordVitals', 'Record vitals'), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react_icons__WEBPACK_IMPORTED_MODULE_13__.ArrowRight, {
        size: 16,
        className: styles.recordVitalsIconButton
    })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (VitalsHeader);


/***/ }),

/***/ "./src/vitals/paginated-vitals.component.tsx":
/*!***************************************************!*\
  !*** ./src/vitals/paginated-vitals.component.tsx ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _carbon_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @carbon/react */ "../../node_modules/@carbon/react/es/index.js");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @openmrs/esm-framework */ "webpack/sharing/consume/default/@openmrs/esm-framework/@openmrs/esm-framework");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @openmrs/esm-patient-common-lib */ "webpack/sharing/consume/default/@openmrs/esm-patient-common-lib");
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_action_menu_vitals_biometrics_action_menu_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/action-menu/vitals-biometrics-action-menu.component */ "./src/components/action-menu/vitals-biometrics-action-menu.component.tsx");
/* harmony import */ var _paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./paginated-vitals.scss */ "./src/vitals/paginated-vitals.scss");
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}







var PaginatedVitals = function(param) {
    var isPrinting = param.isPrinting, pageSize = param.pageSize, pageUrl = param.pageUrl, tableHeaders = param.tableHeaders, tableRows = param.tableRows, urlLabel = param.urlLabel;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_1__.useTranslation)().t;
    var isTablet = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_3__.useLayoutType)() === 'tablet';
    var StyledTableCell = function(param) {
        var children = param.children, interpretation = param.interpretation;
        switch(interpretation){
            case 'critically_high':
                return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableCell, {
                    className: _paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].criticallyHigh
                }, children);
            case 'critically_low':
                return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableCell, {
                    className: _paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].criticallyLow
                }, children);
            case 'high':
                return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableCell, {
                    className: _paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].high
                }, children);
            case 'low':
                return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableCell, {
                    className: _paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].low
                }, children);
            default:
                return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableCell, null, children);
        }
    };
    var _useState = _sliced_to_array((0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
        key: '',
        sortDirection: 'NONE'
    }), 2), sortParams = _useState[0], setSortParams = _useState[1];
    var handleSorting = function(cellA, cellB, param) {
        var key = param.key, sortDirection = param.sortDirection;
        if (sortDirection === 'NONE') {
            setSortParams({
                key: '',
                sortDirection: sortDirection
            });
        } else {
            setSortParams({
                key: key,
                sortDirection: sortDirection
            });
        }
    };
    var sortedData = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        if (sortParams.sortDirection === 'NONE') {
            return tableRows;
        }
        var header = tableHeaders.find(function(header) {
            return header.key === sortParams.key;
        });
        if (!header) {
            return tableRows;
        }
        var sortedRows = tableRows.slice().sort(function(rowA, rowB) {
            var sortingNum = header.sortFunc(rowA, rowB);
            return sortParams.sortDirection === 'DESC' ? sortingNum : -sortingNum;
        });
        return sortedRows;
    }, [
        tableHeaders,
        tableRows,
        sortParams
    ]);
    var _usePagination = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_3__.usePagination)(sortedData, pageSize), paginatedVitals = _usePagination.results, goTo = _usePagination.goTo, currentPage = _usePagination.currentPage;
    var rows = isPrinting ? sortedData : paginatedVitals;
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.DataTable, {
        headers: tableHeaders,
        isSortable: true,
        overflowMenuOnHover: !isTablet,
        rows: rows,
        size: isTablet ? 'lg' : 'sm',
        sortRow: handleSorting,
        useZebraStyles: true
    }, function(param) {
        var rows = param.rows, headers = param.headers, getTableProps = param.getTableProps, getHeaderProps = param.getHeaderProps;
        return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableContainer, {
            className: _paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].tableContainer
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.Table, _object_spread({
            "aria-label": "vitals",
            className: _paginated_vitals_scss__WEBPACK_IMPORTED_MODULE_6__["default"].table
        }, getTableProps()), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableHead, null, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableRow, null, headers.map(function(header) {
            var _header_header;
            var _header_header_content;
            return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableHeader, _object_spread_props(_object_spread({}, getHeaderProps({
                header: header,
                isSortable: header.isSortable
            })), {
                key: header.key
            }), (_header_header_content = (_header_header = header.header) === null || _header_header === void 0 ? void 0 : _header_header.content) !== null && _header_header_content !== void 0 ? _header_header_content : header.header);
        }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableHeader, {
            "aria-label": t('actions', ' ')
        }))), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableBody, null, rows.map(function(row) {
            var _row_cells, _row_cells1;
            // DEBUG: Log row data structure
            console.log('=== ROW DATA DEBUG ===');
            console.log('Row ID:', row.id);
            console.log('Row cells:', row.cells);
            console.log('Row cells length:', (_row_cells = row.cells) === null || _row_cells === void 0 ? void 0 : _row_cells.length);
            if (((_row_cells1 = row.cells) === null || _row_cells1 === void 0 ? void 0 : _row_cells1.length) > 0) {
                console.log('First cell:', row.cells[0]);
                console.log('First cell value:', row.cells[0].value);
                console.log('First cell info:', row.cells[0].info);
            }
            var vitalsObj = paginatedVitals.find(function(obj) {
                return obj.id === row.id;
            });
            console.log('Found vitalsObj:', vitalsObj);
            console.log('======================');
            return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableRow, {
                key: row.id
            }, row.cells.map(function(cell) {
                var _cell_value;
                var interpretationKey = cell.info.header + 'Interpretation';
                var interpretation = vitalsObj === null || vitalsObj === void 0 ? void 0 : vitalsObj[interpretationKey];
                var _cell_value_content;
                return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(StyledTableCell, {
                    key: "styled-cell-".concat(cell.id),
                    interpretation: interpretation
                }, (_cell_value_content = (_cell_value = cell.value) === null || _cell_value === void 0 ? void 0 : _cell_value.content) !== null && _cell_value_content !== void 0 ? _cell_value_content : cell.value);
            }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_2__.TableCell, {
                className: "cds--table-column-menu"
            }, function() {
                // Extract encounter UUID - handle stigma row IDs like "uuid-anticipated"
                var encounterUuid = (vitalsObj === null || vitalsObj === void 0 ? void 0 : vitalsObj.encounterUuid) || row.id;
                // If row.id contains stigma suffixes, extract the base UUID
                if (typeof encounterUuid === 'string' && (encounterUuid.includes('-anticipated') || encounterUuid.includes('-enacted') || encounterUuid.includes('-internalized'))) {
                    encounterUuid = encounterUuid.replace(/-(?:anticipated|enacted|internalized)$/, '');
                }
                return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_components_action_menu_vitals_biometrics_action_menu_component__WEBPACK_IMPORTED_MODULE_5__.VitalsAndBiometricsActionMenu, {
                    encounterUuid: encounterUuid
                });
            }()));
        }))));
    }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_4__.PatientChartPagination, {
        currentItems: paginatedVitals.length,
        onPageNumberChange: function(param) {
            var page = param.page;
            return goTo(page);
        },
        pageNumber: currentPage,
        pageSize: pageSize,
        totalItems: sortedData.length,
        dashboardLinkUrl: pageUrl,
        dashboardLinkLabel: urlLabel
    }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PaginatedVitals);


/***/ }),

/***/ "./src/vitals/print/print.component.tsx":
/*!**********************************************!*\
  !*** ./src/vitals/print/print.component.tsx ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PrintComponent: () => (/* binding */ PrintComponent),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @openmrs/esm-framework */ "webpack/sharing/consume/default/@openmrs/esm-framework/@openmrs/esm-framework");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _print_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./print.scss */ "./src/vitals/print/print.scss");




function PrintComponent(param) {
    var subheader = param.subheader, patientDetails = param.patientDetails;
    var _session_user;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_1__.useTranslation)().t;
    var _useConfig = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_2__.useConfig)(), logo = _useConfig.vitals.logo;
    var session = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_2__.useSession)();
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: _print_scss__WEBPACK_IMPORTED_MODULE_3__["default"].printPage
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("header", {
        className: _print_scss__WEBPACK_IMPORTED_MODULE_3__["default"].header
    }, (logo === null || logo === void 0 ? void 0 : logo.src) ? /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("img", {
        className: _print_scss__WEBPACK_IMPORTED_MODULE_3__["default"].logo,
        src: (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_2__.interpolateUrl)(logo.src),
        alt: logo.alt,
        width: 110,
        height: 40
    }) : (logo === null || logo === void 0 ? void 0 : logo.name) ? logo.name : /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("svg", {
        role: "img",
        width: 110,
        height: 40,
        viewBox: "0 0 380 119",
        xmlns: "http://www.w3.org/2000/svg"
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M40.29 40.328a27.755 27.755 0 0 1 19.688-8.154c7.669 0 14.613 3.102 19.647 8.116l.02-18.54A42.835 42.835 0 0 0 59.978 17c-7.089 0-13.813 1.93-19.709 4.968l.021 18.36ZM79.645 79.671a27.744 27.744 0 0 1-19.684 8.154c-7.67 0-14.614-3.101-19.651-8.116l-.02 18.54A42.857 42.857 0 0 0 59.96 103a42.833 42.833 0 0 0 19.672-4.751l.013-18.578ZM40.328 79.696c-5.038-5.037-8.154-11.995-8.154-19.685 0-7.669 3.102-14.612 8.116-19.65l-18.54-.02A42.85 42.85 0 0 0 17 60.012a42.819 42.819 0 0 0 4.752 19.672l18.576.013ZM79.634 40.289a27.753 27.753 0 0 1 8.154 19.688 27.744 27.744 0 0 1-8.117 19.646l18.542.02a42.842 42.842 0 0 0 4.749-19.666c0-7.09-1.714-13.779-4.751-19.675l-18.577-.013ZM156.184 60.002c0-8.748-6.118-15.776-15.025-15.776-8.909 0-15.025 7.028-15.025 15.776 0 8.749 6.116 15.78 15.025 15.78 8.907 0 15.025-7.031 15.025-15.78Zm-34.881 0c0-11.482 8.318-19.958 19.856-19.958 11.536 0 19.855 8.477 19.855 19.959 0 11.484-8.319 19.964-19.855 19.964-11.538 0-19.856-8.48-19.856-19.965ZM179.514 75.54c5.507 0 9.05-4.14 9.05-9.482 0-5.341-3.543-9.483-9.05-9.483-5.505 0-9.046 4.142-9.046 9.483 0 5.342 3.541 9.482 9.046 9.482ZM166.22 53.306h4.248v3.704h.11c2.344-2.725 5.449-4.36 9.154-4.36 8.014 0 13.408 5.67 13.408 13.408 0 7.63-5.613 13.406-12.752 13.406-4.58 0-8.231-2.29-9.81-5.178h-.11V90.87h-4.248V53.306ZM217.773 63.768c-.163-4.305-3-7.193-7.686-7.193-4.685 0-7.79 2.888-8.335 7.193h16.021Zm3.653 10.412c-3.001 3.868-6.596 5.284-11.339 5.284-8.01 0-12.914-5.993-12.914-13.406 0-7.901 5.559-13.407 13.08-13.407 7.196 0 12.096 4.906 12.096 13.354v1.362h-20.597c.325 4.413 3.704 8.173 8.335 8.173 3.65 0 6.105-1.307 8.12-3.868l3.219 2.508ZM227.854 59.356c0-2.346-.216-4.36-.216-6.05h4.031c0 1.363.11 2.777.11 4.195h.11c1.144-2.505 4.306-4.85 8.5-4.85 6.705 0 9.699 4.252 9.699 10.41v15.748h-4.248v-15.31c0-4.253-1.856-6.924-5.833-6.924-5.503 0-7.903 3.979-7.903 9.811V78.81h-4.25V59.356ZM259.211 41.008h6.708L278.8 70.791h.107l12.982-29.782h6.549v37.99h-4.506V47.124h-.106L280.192 79h-2.738l-13.629-31.875h-.107V79h-4.507V41.01ZM312.392 57.752h4.023c4.992 0 11.487 0 11.487-6.282 0-5.47-4.776-6.276-9.177-6.276h-6.333v12.558Zm-4.506-16.744h9.711c7.352 0 15.132 1.072 15.132 10.462 0 5.527-3.594 9.125-9.495 10.037L334.018 79h-5.525l-10.304-17.063h-5.797V79h-4.506V41.01ZM358.123 47.712c-1.506-2.413-4.187-3.486-6.926-3.486-3.973 0-8.1 1.88-8.1 6.385 0 3.49 1.931 5.047 7.994 6.98 5.903 1.878 11.377 3.809 11.377 11.267 0 7.567-6.495 11.11-13.36 11.11-4.402 0-9.125-1.45-11.7-5.262l3.862-3.165c1.61 2.794 4.83 4.24 8.105 4.24 3.862 0 8.263-2.253 8.263-6.601 0-4.669-3.165-5.474-9.928-7.728-5.366-1.771-9.442-4.134-9.442-10.463 0-7.298 6.277-10.945 12.929-10.945 4.241 0 7.836 1.178 10.625 4.45l-3.699 3.218Z"
    })), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: _print_scss__WEBPACK_IMPORTED_MODULE_3__["default"].patientDetails
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
        className: _print_scss__WEBPACK_IMPORTED_MODULE_3__["default"].name
    }, patientDetails === null || patientDetails === void 0 ? void 0 : patientDetails.name), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
        className: _print_scss__WEBPACK_IMPORTED_MODULE_3__["default"].patientInfo
    }, patientDetails === null || patientDetails === void 0 ? void 0 : patientDetails.gender, ", ", patientDetails === null || patientDetails === void 0 ? void 0 : patientDetails.age, ", ", patientDetails === null || patientDetails === void 0 ? void 0 : patientDetails.identifiers, ' ')), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: _print_scss__WEBPACK_IMPORTED_MODULE_3__["default"].printedBy
    }, t('printedBy', 'Printed by'), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
        className: _print_scss__WEBPACK_IMPORTED_MODULE_3__["default"].printedBy
    }, session === null || session === void 0 ? void 0 : (_session_user = session.user) === null || _session_user === void 0 ? void 0 : _session_user.display))), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
        className: _print_scss__WEBPACK_IMPORTED_MODULE_3__["default"].subheader
    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h4", null, subheader)));
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PrintComponent);


/***/ }),

/***/ "./src/vitals/vitals-main.component.tsx":
/*!**********************************************!*\
  !*** ./src/vitals/vitals-main.component.tsx ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _vitals_overview_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./vitals-overview.component */ "./src/vitals/vitals-overview.component.tsx");



var VitalsMain = function(param) {
    var patientUuid = param.patientUuid, patient = param.patient;
    var pageSize = 10;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_1__.useTranslation)().t;
    var pageUrl = "${openmrsSpaBase}/patient/".concat(patientUuid, "/chart");
    var urlLabel = t('goToSummary', 'Go to Summary');
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_overview_component__WEBPACK_IMPORTED_MODULE_2__["default"], {
        patientUuid: patientUuid,
        patient: patient,
        pageSize: pageSize,
        urlLabel: urlLabel,
        pageUrl: pageUrl
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (VitalsMain);


/***/ }),

/***/ "./src/vitals/vitals-overview.component.tsx":
/*!**************************************************!*\
  !*** ./src/vitals/vitals-overview.component.tsx ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_to_print__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-to-print */ "../../node_modules/react-to-print/lib/index.js");
/* harmony import */ var react_to_print__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_to_print__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _carbon_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @carbon/react */ "../../node_modules/@carbon/react/es/index.js");
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @openmrs/esm-patient-common-lib */ "webpack/sharing/consume/default/@openmrs/esm-patient-common-lib");
/* harmony import */ var _openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @openmrs/esm-framework */ "webpack/sharing/consume/default/@openmrs/esm-framework/@openmrs/esm-framework");
/* harmony import */ var _openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../utils */ "./src/utils.ts");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../common */ "./src/common/index.ts");
/* harmony import */ var _common_covid_stigma_data_resource__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../common/covid-stigma-data.resource */ "./src/common/covid-stigma-data.resource.ts");
/* harmony import */ var _paginated_vitals_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./paginated-vitals.component */ "./src/vitals/paginated-vitals.component.tsx");
/* harmony import */ var _print_print_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./print/print.component */ "./src/vitals/print/print.component.tsx");
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}











// import styles from './vitals-overview.scss';
var styles = {}; // Temporary fix for build
var VitalsOverview = function(param) {
    var patientUuid = param.patientUuid, patient = param.patient, pageSize = param.pageSize, urlLabel = param.urlLabel, pageUrl = param.pageUrl;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_1__.useTranslation)().t;
    var config = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_5__.useConfig)();
    var headerTitle = t('vitals', 'Activities');
    var _useState = _sliced_to_array((0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false), 2), chartView = _useState[0], setChartView = _useState[1];
    var isTablet = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_5__.useLayoutType)() === 'tablet';
    var _useState1 = _sliced_to_array((0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false), 2), isPrinting = _useState1[0], setIsPrinting = _useState1[1];
    var contentToPrintRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
    var launchVitalsBiometricsForm = (0,_utils__WEBPACK_IMPORTED_MODULE_6__.useLaunchVitalsAndBiometricsForm)();
    var currentVisit = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_5__.useVisit)(patientUuid).currentVisit;
    // Function to launch the Stigma Assessment Form
    var launchStigmaAssessmentForm = function() {
        var _currentVisit_visitType;
        var stigmaFormUuid = '30413aeb-e448-46c3-b2c1-52e19233906f';
        (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_5__.launchWorkspace)('patient-form-entry-workspace', {
            workspaceTitle: 'Stigma Assessment Form',
            formInfo: {
                formUuid: stigmaFormUuid,
                encounterUuid: '',
                visitUuid: currentVisit === null || currentVisit === void 0 ? void 0 : currentVisit.uuid,
                visitTypeUuid: currentVisit === null || currentVisit === void 0 ? void 0 : (_currentVisit_visitType = currentVisit.visitType) === null || _currentVisit_visitType === void 0 ? void 0 : _currentVisit_visitType.uuid,
                patientUuid: patientUuid
            },
            mutateForm: function() {
                // Refresh stigma data after form submission
                mutateStigmaData();
            }
        });
    };
    var excludePatientIdentifierCodeTypes = (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_5__.useConfig)().excludePatientIdentifierCodeTypes;
    var _useVitalsAndBiometrics = (0,_common__WEBPACK_IMPORTED_MODULE_7__.useVitalsAndBiometrics)(patientUuid), vitals = _useVitalsAndBiometrics.data, error = _useVitalsAndBiometrics.error, isLoading = _useVitalsAndBiometrics.isLoading, isValidating = _useVitalsAndBiometrics.isValidating;
    var _useCovidStigmaData = (0,_common_covid_stigma_data_resource__WEBPACK_IMPORTED_MODULE_8__.useCovidStigmaData)(patientUuid), covidStigmaData = _useCovidStigmaData.data, stigmaError = _useCovidStigmaData.error, stigmaLoading = _useCovidStigmaData.isLoading, mutateStigmaData = _useCovidStigmaData.mutate;
    // Debug: Log what data is received by the UI component
    console.log('=== UI COMPONENT DATA DEBUGGING ===');
    console.log('COVID stigma data received by UI:', covidStigmaData);
    console.log('COVID stigma data length:', covidStigmaData === null || covidStigmaData === void 0 ? void 0 : covidStigmaData.length);
    console.log('COVID stigma loading:', stigmaLoading);
    console.log('COVID stigma error:', stigmaError);
    console.log('Patient UUID:', patientUuid);
    console.log('===================================');
    var conceptUnits = (0,_common__WEBPACK_IMPORTED_MODULE_7__.useConceptUnits)().conceptUnits;
    var showPrintButton = config.vitals.showPrintButton && !chartView;
    var patientDetails = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        var _patient_identifier, _patient_address;
        var getGender = function(gender) {
            switch(gender){
                case 'male':
                    return t('male', 'Male');
                case 'female':
                    return t('female', 'Female');
                case 'other':
                    return t('other', 'Other');
                case 'unknown':
                    return t('unknown', 'Unknown');
                default:
                    return gender;
            }
        };
        var _patient_identifier_filter;
        var identifiers = (_patient_identifier_filter = patient === null || patient === void 0 ? void 0 : (_patient_identifier = patient.identifier) === null || _patient_identifier === void 0 ? void 0 : _patient_identifier.filter(function(identifier) {
            return !(excludePatientIdentifierCodeTypes === null || excludePatientIdentifierCodeTypes === void 0 ? void 0 : excludePatientIdentifierCodeTypes.uuids.includes(identifier.type.coding[0].code));
        })) !== null && _patient_identifier_filter !== void 0 ? _patient_identifier_filter : [];
        return {
            name: patient ? (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_5__.getPatientName)(patient) : '',
            age: (0,_openmrs_esm_framework__WEBPACK_IMPORTED_MODULE_5__.age)(patient === null || patient === void 0 ? void 0 : patient.birthDate),
            gender: getGender(patient === null || patient === void 0 ? void 0 : patient.gender),
            location: patient === null || patient === void 0 ? void 0 : (_patient_address = patient.address) === null || _patient_address === void 0 ? void 0 : _patient_address[0].city,
            identifiers: (identifiers === null || identifiers === void 0 ? void 0 : identifiers.length) ? identifiers.map(function(param) {
                var value = param.value;
                return value;
            }) : []
        };
    }, [
        patient,
        t,
        excludePatientIdentifierCodeTypes === null || excludePatientIdentifierCodeTypes === void 0 ? void 0 : excludePatientIdentifierCodeTypes.uuids
    ]);
    var tableHeaders = [
        // {
        //   key: 'dateRender',
        //   header: t('dateAndTime', 'Date and time'),
        //   isSortable: true,
        //   sortFunc: (valueA, valueB) => new Date(valueA.date).getTime() - new Date(valueB.date).getTime(),
        // },
        {
            key: 'temperatureRender',
            header: 'Type of Stigma',
            isSortable: true,
            sortFunc: function(valueA, valueB) {
                if (!valueA.temperatureRender || !valueB.temperatureRender) return 0;
                return String(valueA.temperatureRender).localeCompare(String(valueB.temperatureRender));
            }
        },
        {
            key: 'bloodPressureRender',
            header: 'Stigma Score',
            isSortable: true,
            sortFunc: function(valueA, valueB) {
                var scoreA = parseFloat(String(valueA.bloodPressureRender)) || 0;
                var scoreB = parseFloat(String(valueB.bloodPressureRender)) || 0;
                return scoreA - scoreB;
            }
        },
        {
            key: 'respiratoryRateRender',
            header: 'Dimension Score',
            isSortable: true,
            sortFunc: function(valueA, valueB) {
                if (!valueA.respiratoryRateRender || !valueB.respiratoryRateRender) return 0;
                return String(valueA.respiratoryRateRender).localeCompare(String(valueB.respiratoryRateRender));
            }
        },
        {
            key: 'spo2Render',
            header: 'Intersectional Stigma Score',
            isSortable: true,
            sortFunc: function(valueA, valueB) {
                if (!valueA.spo2Render || !valueB.spo2Render) return 0;
                return String(valueA.spo2Render).localeCompare(String(valueB.spo2Render));
            }
        }
    ];
    var tableRows = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        console.log('=== TABLE ROWS PROCESSING ===');
        console.log('COVID stigma data available:', !!(covidStigmaData === null || covidStigmaData === void 0 ? void 0 : covidStigmaData.length));
        console.log('COVID stigma data:', covidStigmaData);
        // DEBUG: Show first few entries in detail
        if ((covidStigmaData === null || covidStigmaData === void 0 ? void 0 : covidStigmaData.length) > 0) {
            console.log('=== DETAILED DATA INSPECTION ===');
            console.log('First entry detailed:', covidStigmaData[0]);
            console.log('First entry keys:', Object.keys(covidStigmaData[0]));
            if (covidStigmaData.length > 1) {
                console.log('Second entry detailed:', covidStigmaData[1]);
            }
            console.log('===================================');
        }
        try {
            // Use COVID stigma data instead of vitals data
            if (covidStigmaData === null || covidStigmaData === void 0 ? void 0 : covidStigmaData.length) {
                console.log('Processing stigma data to table format...');
                var mappedData = (0,_common_covid_stigma_data_resource__WEBPACK_IMPORTED_MODULE_8__.mapStigmaDataToVitalsFormat)(covidStigmaData);
                console.log('Mapped data:', mappedData);
                // DEBUG: Show first mapped entry in detail
                if ((mappedData === null || mappedData === void 0 ? void 0 : mappedData.length) > 0) {
                    console.log('=== MAPPED DATA INSPECTION ===');
                    console.log('First mapped entry:', mappedData[0]);
                    console.log('First mapped entry keys:', Object.keys(mappedData[0]));
                    console.log('temperatureRender value:', mappedData[0].temperatureRender);
                    console.log('bloodPressureRender value:', mappedData[0].bloodPressureRender);
                    console.log('respiratoryRateRender value:', mappedData[0].respiratoryRateRender);
                    console.log('spo2Render value:', mappedData[0].spo2Render);
                    console.log('================================');
                }
                return mappedData;
            }
            console.log('No stigma data, using empty vitals format...');
            var _vitals_map;
            // Fallback to empty vitals format if no COVID data
            return (_vitals_map = vitals === null || vitals === void 0 ? void 0 : vitals.map(function(vitalSigns) {
                return _object_spread_props(_object_spread({}, vitalSigns), {
                    pulseRender: '',
                    pulseRenderInterpretation: undefined,
                    spo2Render: '',
                    spo2RenderInterpretation: undefined,
                    temperatureRender: '',
                    temperatureRenderInterpretation: undefined,
                    respiratoryRateRender: '',
                    respiratoryRateRenderInterpretation: undefined,
                    bloodPressureRender: '',
                    bloodPressureRenderInterpretation: undefined,
                    dateRender: '',
                    // Ensure height is a number if present, otherwise set to undefined
                    height: typeof vitalSigns.height === 'string' ? Number(vitalSigns.height) || undefined : vitalSigns.height
                });
            })) !== null && _vitals_map !== void 0 ? _vitals_map : [];
        } catch (error) {
            console.error('Error in tableRows useMemo:', error);
            return [];
        }
    }, [
        vitals,
        covidStigmaData,
        conceptUnits
    ]);
    // Local function to handle activities until main function is available
    var getLocalActivitiesBasedOnStigma = function(stigmaData) {
        if (stigmaData && stigmaData.length > 0) {
            return {
                showSpecialActivities: true,
                activities: [
                    {
                        title: 'Individual Score Activities',
                        details: [
                            'Activity based on individual score data available'
                        ],
                        supportGroups: []
                    }
                ]
            };
        }
        return {
            showSpecialActivities: false,
            activities: []
        };
    };
    // Get activities based on stigma conditions
    var activitiesData = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function() {
        console.log('=== ACTIVITIES PROCESSING ===');
        console.log('COVID stigma data for activities:', covidStigmaData);
        if (covidStigmaData === null || covidStigmaData === void 0 ? void 0 : covidStigmaData.length) {
            console.log('Getting activities based on stigma...');
            var activities = getLocalActivitiesBasedOnStigma(covidStigmaData);
            console.log('Activities result:', activities);
            console.log('Show special activities?', activities.showSpecialActivities);
            return activities;
        }
        console.log('No stigma data, returning default activities');
        return {
            showSpecialActivities: false,
            activities: []
        };
    }, [
        covidStigmaData
    ]);
    var onBeforeGetContentResolve = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
    (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function() {
        if (isPrinting && onBeforeGetContentResolve.current) {
            onBeforeGetContentResolve.current();
        }
    }, [
        isPrinting
    ]);
    var handlePrint = (0,react_to_print__WEBPACK_IMPORTED_MODULE_2__.useReactToPrint)({
        content: function() {
            return contentToPrintRef.current;
        },
        documentTitle: "OpenMRS - ".concat(patientDetails.name, " - ").concat(headerTitle),
        onBeforeGetContent: function() {
            return new Promise(function(resolve) {
                if (patient && headerTitle) {
                    onBeforeGetContentResolve.current = resolve;
                    setIsPrinting(true);
                }
            });
        },
        onAfterPrint: function() {
            onBeforeGetContentResolve.current = null;
            setIsPrinting(false);
        }
    });
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, function() {
        if (isLoading || stigmaLoading) {
            return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_3__.DataTableSkeleton, {
                role: "progressbar",
                compact: !isTablet,
                zebra: true
            });
        }
        if (error || stigmaError) {
            return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_4__.ErrorState, {
                error: error || stigmaError,
                headerTitle: headerTitle
            });
        }
        if (tableRows === null || tableRows === void 0 ? void 0 : tableRows.length) {
            return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
                className: styles.widgetCard
            }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_4__.CardHeader, {
                title: headerTitle
            }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
                className: styles.backgroundDataFetchingIndicator
            }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, isValidating ? /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_3__.InlineLoading, null) : null))), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
                ref: contentToPrintRef
            }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_print_print_component__WEBPACK_IMPORTED_MODULE_10__["default"], {
                subheader: headerTitle,
                patientDetails: patientDetails
            }), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_paginated_vitals_component__WEBPACK_IMPORTED_MODULE_9__["default"], {
                isPrinting: isPrinting,
                pageSize: pageSize,
                pageUrl: pageUrl,
                tableHeaders: tableHeaders,
                tableRows: tableRows,
                urlLabel: urlLabel
            })));
        }
        return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            className: styles.widgetCard
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_openmrs_esm_patient_common_lib__WEBPACK_IMPORTED_MODULE_4__.CardHeader, {
            title: headerTitle
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            className: styles.backgroundDataFetchingIndicator
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, isValidating ? /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_carbon_react__WEBPACK_IMPORTED_MODULE_3__.InlineLoading, null) : null))), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
            style: {
                padding: '2rem',
                textAlign: 'center',
                lineHeight: '1.6'
            }
        }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
            style: {
                fontSize: '16px',
                fontWeight: 'bold',
                color: '#525252'
            }
        }, "कुनै पनि डेटा फेला परेन।")));
    }());
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (VitalsOverview);


/***/ }),

/***/ "./src/vitals/vitals-summary.component.tsx":
/*!*************************************************!*\
  !*** ./src/vitals/vitals-summary.component.tsx ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/sharing/consume/default/react/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-i18next */ "webpack/sharing/consume/default/react-i18next/react-i18next");
/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_i18next__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _vitals_overview_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./vitals-overview.component */ "./src/vitals/vitals-overview.component.tsx");



var VitalsSummary = function(param) {
    var patientUuid = param.patientUuid, patient = param.patient, basePath = param.basePath;
    var pageSize = 5;
    var t = (0,react_i18next__WEBPACK_IMPORTED_MODULE_1__.useTranslation)().t;
    var pageUrl = "${openmrsSpaBase}/patient/".concat(patientUuid, "/chart/Individual Dashboard");
    var urlLabel = t('seeAll', 'See all');
    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_vitals_overview_component__WEBPACK_IMPORTED_MODULE_2__["default"], {
        patientUuid: patientUuid,
        patient: patient,
        pageSize: pageSize,
        urlLabel: urlLabel,
        pageUrl: pageUrl
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (VitalsSummary);


/***/ }),

/***/ "./translations lazy .json$":
/*!************************************************!*\
  !*** ./translations/ lazy nonrecursive .json$ ***!
  \************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./am.json": [
		"./translations/am.json",
		"translations_am_json"
	],
	"./ar.json": [
		"./translations/ar.json",
		"translations_ar_json"
	],
	"./ar_SY.json": [
		"./translations/ar_SY.json",
		"translations_ar_SY_json"
	],
	"./bn.json": [
		"./translations/bn.json",
		"translations_bn_json"
	],
	"./de.json": [
		"./translations/de.json",
		"translations_de_json"
	],
	"./en.json": [
		"./translations/en.json",
		"translations_en_json"
	],
	"./en_US.json": [
		"./translations/en_US.json",
		"translations_en_US_json"
	],
	"./es.json": [
		"./translations/es.json",
		"translations_es_json"
	],
	"./es_MX.json": [
		"./translations/es_MX.json",
		"translations_es_MX_json"
	],
	"./fr.json": [
		"./translations/fr.json",
		"translations_fr_json"
	],
	"./he.json": [
		"./translations/he.json",
		"translations_he_json"
	],
	"./hi.json": [
		"./translations/hi.json",
		"translations_hi_json"
	],
	"./hi_IN.json": [
		"./translations/hi_IN.json",
		"translations_hi_IN_json"
	],
	"./id.json": [
		"./translations/id.json",
		"translations_id_json"
	],
	"./it.json": [
		"./translations/it.json",
		"translations_it_json"
	],
	"./ka.json": [
		"./translations/ka.json",
		"translations_ka_json"
	],
	"./km.json": [
		"./translations/km.json",
		"translations_km_json"
	],
	"./ku.json": [
		"./translations/ku.json",
		"translations_ku_json"
	],
	"./ky.json": [
		"./translations/ky.json",
		"translations_ky_json"
	],
	"./lg.json": [
		"./translations/lg.json",
		"translations_lg_json"
	],
	"./ne.json": [
		"./translations/ne.json",
		"translations_ne_json"
	],
	"./pl.json": [
		"./translations/pl.json",
		"translations_pl_json"
	],
	"./pt.json": [
		"./translations/pt.json",
		"translations_pt_json"
	],
	"./pt_BR.json": [
		"./translations/pt_BR.json",
		"translations_pt_BR_json"
	],
	"./qu.json": [
		"./translations/qu.json",
		"translations_qu_json"
	],
	"./ro_RO.json": [
		"./translations/ro_RO.json",
		"translations_ro_RO_json"
	],
	"./ru_RU.json": [
		"./translations/ru_RU.json",
		"translations_ru_RU_json"
	],
	"./si.json": [
		"./translations/si.json",
		"translations_si_json"
	],
	"./sw.json": [
		"./translations/sw.json",
		"translations_sw_json"
	],
	"./sw_KE.json": [
		"./translations/sw_KE.json",
		"translations_sw_KE_json"
	],
	"./tr.json": [
		"./translations/tr.json",
		"translations_tr_json"
	],
	"./tr_TR.json": [
		"./translations/tr_TR.json",
		"translations_tr_TR_json"
	],
	"./uk.json": [
		"./translations/uk.json",
		"translations_uk_json"
	],
	"./uz.json": [
		"./translations/uz.json",
		"translations_uz_json"
	],
	"./uz@Latn.json": [
		"./translations/uz@Latn.json",
		"translations_uz_Latn_json"
	],
	"./uz_UZ.json": [
		"./translations/uz_UZ.json",
		"translations_uz_UZ_json"
	],
	"./vi.json": [
		"./translations/vi.json",
		"translations_vi_json"
	],
	"./zh.json": [
		"./translations/zh.json",
		"translations_zh_json"
	],
	"./zh_CN.json": [
		"./translations/zh_CN.json",
		"translations_zh_CN_json"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return __webpack_require__.e(ids[1]).then(() => {
		return __webpack_require__(id);
	});
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = "./translations lazy .json$";
module.exports = webpackAsyncContext;

/***/ })

}]);
//# sourceMappingURL=src_index_ts.js.map