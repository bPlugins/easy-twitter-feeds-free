/**
 * Fails when languages/easy-twitter-feeds.pot is out of date: it builds a fresh template with the same
 * command as "npm run i18n-pot" (run "npm run build" first) and compares the strings both ways.
 * Needs WP-CLI ("wp") on the PATH.
 */
const { execSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const POT = 'languages/easy-twitter-feeds.pot';
const fresh = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'easy-tf-pot-')), 'fresh.pot');
const command = require('./package.json').scripts['i18n-pot'].replace(POT, JSON.stringify(fresh)) + ' --skip-audit';

execSync(command, { cwd: __dirname, stdio: ['ignore', 'ignore', 'inherit'] });

// Every entry as "context | singular | plural", header excluded
const strings = file => {
	const entries = new Set();
	let entry = {}, key = null;
	const flush = () => {
		if (entry.msgid) {
			entries.add([entry.msgctxt || '', entry.msgid, entry.msgid_plural || ''].join(' | '));
		}
		entry = {};
	};
	for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
		const field = line.match(/^(msgctxt|msgid|msgid_plural|msgstr(?:\[\d+\])?) "(.*)"$/);
		if (field) {
			if ('msgctxt' === field[1] || ('msgid' === field[1] && !entry.msgctxt)) {
				flush();
			}
			key = field[1];
			entry[key] = field[2];
		} else if (/^"(.*)"$/.test(line) && key) {
			entry[key] += line.slice(1, -1);
		} else if (!line.trim()) {
			key = null;
		}
	}
	flush();
	return entries;
};

const saved = strings(path.join(__dirname, POT));
const current = strings(fresh);
const missing = [...current].filter(s => !saved.has(s));
const stale = [...saved].filter(s => !current.has(s));

if (missing.length || stale.length) {
	missing.forEach(s => console.error(`Missing from ${POT}: ${s}`));
	stale.forEach(s => console.error(`No longer in the code: ${s}`));
	console.error(`\n${POT} is out of date: run "npm run build && npm run i18n-pot" and commit it.`);
	process.exit(1);
}
console.log(`${POT} is up to date (${current.size} strings).`);
