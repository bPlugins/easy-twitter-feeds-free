/**
 * Trims the CSS that bpl-tools brings into this plugin's build. The shared library is not changed:
 * its rules are rewritten in this plugin's built CSS only.
 *
 * Editor CSS (index.css):
 * - Spacing utilities (.mt10, .gap5, .flex1, ...) are kept only when the editor script uses them, and then apply
 *   only inside this plugin's own editor UI.
 * - The full-width rule applies only to this plugin's block.
 * - The rule that widened the whole editor canvas and the bPlBlockIcon colour (this plugin's icon does not use it) are dropped.
 * - Rules for library parts this plugin never renders (sale info, help panel, date picker, small tabs, ...) are dropped,
 *   and so are rules for hashed WordPress component classes (css-xxxx-Wrapper), which change with each WordPress version.
 *
 * Dashboard CSS (admin-dashboard.css): rules for dashboard parts this plugin never renders (video modal, demo gallery,
 * multi-plan pricing, loading spinners, and the video button and play overlay, which show only when
 * src/admin/utils/data.js sets a video, and button variants other than the default primary) are dropped.
 *
 * In every file, @keyframes that no remaining rule uses are dropped.
 */
const postcss = require('postcss');

// This plugin's editor UI: block settings, the block itself and the bpl-tools popovers it opens.
const OWN = ':where(.easyTfTabPanel, .wp-block-etf-twitter-feed, .bPlDropdownPopover)';
const UTILITY = /^\.((?:gap|mt|mb|ml|mr)\d+)$/;
const FLEX = /^\.bPlPanelBody \.(flex\d+)$/;
const DROP = new Set([
	'.edit-post-visual-editor .editor-styles-wrapper',
	'svg.bPlBlockIcon',
	'.block-editor-autocompleters__block.is-selected svg.bPlBlockIcon',
	'.block-editor-list-view-leaf.is-selected svg.bPlBlockIcon',
]);
const FULL_ALIGN = /^(\.block-editor-block-list__block|\.wp-block)(\[data-align=["']?full["']?\])$/;

// Classes that no bundle of this plugin renders: a selector that uses one of them is dead CSS.
const DEAD = {
	editor: /\.(bPlInspectorInfo|onSale|bPlNowEditing|CalendarDay\w*|DayPickerNavigation\w*|rateUs|bPlAutoTab|bPlToolbar|bplItemTitle|help|helpItem|helpTooltip|bPlCustomPopover\w*|bPlColorPopover|mini|small|components-datetime\w*|css-[0-9a-z]+-\w+)(?![\w-])/,
	dashboard: /\.(bPlVideoModal\w*|closeModal|bPlDashboard(?:Buttons|Container|DemosGallery|PricingLoading|FeatureCompareLoading)|pricingLicense\w*|pricingMultiPlanFeatures|pricingFeatureCheck|pricingLoadingSpinner|fcSpinner|videoBtn|fromLeft|fromRight|playBtn|bannerCaption|variant-danger|variant-secondary|size-medium|size-small|outline|white)(?![\w-])/,
};

// Which CSS file gets which treatment, and the script whose class names decide which utilities stay.
const FILES = {
	'index.css': { kind: 'editor', script: 'index.js' },
	'index-rtl.css': { kind: 'editor', script: 'index.js' },
	'admin-dashboard.css': { kind: 'dashboard' },
	'admin-dashboard-rtl.css': { kind: 'dashboard' },
};

const usesClass = (script, name) => new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(script);

const editorSelector = (s, script) => {
	if (DROP.has(s) || DEAD.editor.test(s)) {
		return null;
	}
	const utility = s.match(UTILITY);
	if (utility) {
		return usesClass(script, utility[1]) ? `${OWN} ${s}` : null;
	}
	const flex = s.match(FLEX);
	if (flex) {
		return usesClass(script, flex[1]) ? s : null;
	}
	if ('.components-button.has-icon .dashicon' === s) {
		return `${OWN} ${s}`;
	}
	const full = s.match(FULL_ALIGN);
	if (full) {
		return `${full[1]}[data-type="etf/twitter-feed"]${full[2]}`;
	}
	return s;
};

const rewriteSelector = (selector, kind, script) => {
	const s = selector.trim();
	if ('editor' === kind) {
		return editorSelector(s, script);
	}
	return DEAD[kind].test(s) ? null : s;
};

const dropUnusedKeyframes = root => {
	const used = new Set();
	root.walkDecls(/^(-webkit-)?animation(-name)?$/i, decl => {
		decl.value.split(/[\s,]+/).forEach(word => used.add(word));
	});
	root.walkAtRules(/keyframes$/i, atRule => {
		if (!used.has(atRule.params.trim())) {
			atRule.remove();
		}
	});
};

const scopeCss = (css, kind = 'editor', script = '') => {
	const root = postcss.parse(css);
	root.walkRules(rule => {
		if ('atrule' === rule.parent?.type && /keyframes$/i.test(rule.parent.name)) {
			return;
		}
		const selectors = rule.selectors.map(selector => rewriteSelector(selector, kind, script)).filter(Boolean);
		if (!selectors.length) {
			rule.remove();
		} else {
			rule.selectors = selectors;
		}
	});
	root.walkAtRules(atRule => {
		if (!/keyframes$/i.test(atRule.name) && atRule.nodes && !atRule.nodes.length) {
			atRule.remove();
		}
	});
	dropUnusedKeyframes(root);
	return root.toString();
};

class ScopeBplCssPlugin {
	apply(compiler) {
		compiler.hooks.thisCompilation.tap('ScopeBplCssPlugin', compilation => {
			const { Compilation, sources } = compiler.webpack;
			compilation.hooks.processAssets.tap({ name: 'ScopeBplCssPlugin', stage: Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE }, assets => {
				Object.keys(assets).filter(file => FILES[file]).forEach(file => {
					const { kind, script } = FILES[file];
					const scriptSource = script && assets[script] ? assets[script].source().toString() : '';
					compilation.updateAsset(file, new sources.RawSource(scopeCss(assets[file].source().toString(), kind, scriptSource)));
				});
			});
		});
	}
}

module.exports = ScopeBplCssPlugin;
module.exports.scopeCss = scopeCss;
