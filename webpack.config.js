const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const path = require('path');
const ESLintPlugin = require('eslint-webpack-plugin');
const ScopeBplCssPlugin = require('./scope-bpl-css');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

// Babel steps for bpl-tools code: free-plugin wording (bpl-tools-text.babel.js), text domain (i18n-domain.babel.js)
const rules = defaultConfig.module.rules.map(rule => {
	const use = Array.isArray(rule.use) ? rule.use.map(item => {
		if (!item?.loader?.includes('babel-loader')) return item;
		return { ...item, options: { ...item.options, plugins: [...(item.options?.plugins || []), require.resolve('./bpl-tools-text.babel.js'), require.resolve('./i18n-domain.babel.js')] } };
	}) : rule.use;
	return { ...rule, use };
});

module.exports = {
	...defaultConfig,
	module: { ...defaultConfig.module, rules },
	// One immer for the plugin and bpl-tools: this plugin's version, whatever bpl-tools' node_modules holds
	resolve: { ...defaultConfig.resolve, alias: { ...defaultConfig.resolve?.alias, immer: path.resolve(__dirname, 'node_modules/immer') } },
	entry: {
		...defaultConfig.entry(),
		'admin-dashboard': './src/admin/dashboard.js',
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		// bpl-tools' global editor rules (spacing utilities, canvas width) are limited to this plugin's own UI
		new ScopeBplCssPlugin(['index.css', 'index-rtl.css'])
	],
	optimization: {}
};