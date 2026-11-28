import { exec, files } from 'dupin';

/**
 * ~/Downloads, newest first. Dupin runs `ls` in the home folder; each line holds the inode,
 * mode, links, owner, group, size, modification time in seconds and name.
 */
export async function items() {
	const [root, { code, stdout, stderr }] = await Promise.all([
		files.root('downloads'),
		exec.run('list'),
	]);
	if (code !== 0 && !stdout) throw new Error(stderr.trim() || 'Couldn’t list ~/Downloads');
	const items = [];
	for (const line of stdout.split('\n')) {
		// One answer carries at most 500 items.
		if (items.length === 500) break;
		const entry = /^ *(\d+) +\S+ +\d+ +\d+ +\d+ +\d+ +(\d+) (.+)$/.exec(line);
		if (!entry) continue;
		const [, inode, modified, name] = entry;
		const path = `${root}/${name}`;
		items.push({
			id: inode,
			// macOS often stores names decomposed (NFD); typed Japanese is composed (NFC).
			title: name.normalize('NFC'),
			file: path,
			time: modified * 1000,
			actions: [
				{ title: 'Open', run: 'open', data: { path } },
				{ title: 'Reveal in Finder', reveal: path },
				{ title: 'Copy Path', copy: path },
			],
		});
	}
	return { ttl: 2, items };
}

export const actions = {
	async open({ path }) {
		const { code } = await exec.run('open', { path });
		return code === 0 ? { type: 'hide' } : { type: 'toast', text: 'Couldn’t open it' };
	},
};
