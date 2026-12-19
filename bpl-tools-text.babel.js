// Build-time Babel plugin: replaces bpl-tools v2.3.0 strings that bpl-tools v2.3.1 reworded
// (FeatureCompare's "unlock" defaults), so the WordPress.org build carries no "unlock" wording.
// Remove it once this plugin builds with bpl-tools v2.3.1 or later.
const REPLACEMENTS = {
	'Ready to unlock everything?': 'Want the Pro features?',
	'See exactly what unlocks when you upgrade.': 'See what Pro adds to the free plugin.'
};

module.exports = ({ types: t }) => ({
	name: 'easy-twitter-feeds-bpl-tools-text',
	visitor: {
		StringLiteral(path, state) {
			if (!state.filename?.includes('bpl-tools')) return;

			const replacement = REPLACEMENTS[path.node.value];
			if (replacement) {
				path.replaceWith(t.stringLiteral(replacement));
			}
		}
	}
});
