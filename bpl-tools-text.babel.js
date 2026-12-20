// Build-time Babel plugin: rewords bpl-tools' FeatureCompare defaults ("unlock" wording),
// so the WordPress.org build carries no "unlock" wording. bpl-tools itself is not changed.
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
