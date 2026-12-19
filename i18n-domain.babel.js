// Build-time Babel plugin: gives @wordpress/i18n calls that have no text domain (mostly the bpl-tools
// components compiled into build/) this plugin's domain, so their strings can be translated with it.
const DOMAIN = 'easy-twitter-feeds';

// How many arguments each function takes before the domain
const ARGS_BEFORE_DOMAIN = { __: 1, _x: 2, _n: 3, _nx: 4 };

module.exports = ({ types: t }) => ({
	name: 'easy-twitter-feeds-i18n-domain',
	visitor: {
		CallExpression(path) {
			const callee = path.node.callee;
			if (!t.isIdentifier(callee)) return;

			// Only functions imported from @wordpress/i18n, under any local name
			const binding = path.scope.getBinding(callee.name);
			if (!binding || 'module' !== binding.kind || !t.isImportSpecifier(binding.path.node)) return;
			if ('@wordpress/i18n' !== binding.path.parent.source.value) return;

			const count = ARGS_BEFORE_DOMAIN[binding.path.node.imported.name];
			if (count && path.node.arguments.length === count) {
				path.node.arguments.push(t.stringLiteral(DOMAIN));
			}
		}
	}
});
