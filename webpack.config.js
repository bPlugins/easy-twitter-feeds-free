const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

// Babel steps for bpl-tools code: v2.3.1 wording (bpl-tools-text.babel.js), text domain (i18n-domain.babel.js)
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
	entry: {
		...defaultConfig.entry(),
		'admin-dashboard': './src/admin/dashboard.js',
	},
	plugins: [
		...plugins,
		new ESLintPlugin()
	],
	optimization: {}
};