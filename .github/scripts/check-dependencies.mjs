// The site serves local libraries directly. It has no npm lockfile to audit.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';

const files = [
  // Path, SHA-256 of the reviewed file, public package versions or upstream commits.
  ['js/jquery-3.7.1.min.js', 'fc9a93dd241f6b045cbff0481cf4e1901becd0e12fb45166a8f17f95823f0b1a', 'jquery@3.7.1'],
  ['js/plugins.js', '8587ffa8a879d5ae6d565025410905fe39943ba5810e1cea0dbb0d3a8f15696a',
    'waypoints@4.0.0', 'magnific-popup@1.0.0'],
  ['js/vendor/react-18.3.1/react.min.js', 'd949f1c3687aedadcedac85261865f29b17cd273997e7f6b2bfc53b2f9d4c4dd', 'react@18.3.1'],
  ['js/vendor/react-18.3.1/react-dom.min.js', '35f4f974f4b2bcd44da73963347f8952e341f83909e4498227d4e26b98f66f0d', 'react-dom@18.3.1'],
  ['css/font-awesome/css/font-awesome.min.css', '0fb1bbca73646e8e2b93c82e8d8b219647b13d4b440c48e338290b9a685b8de1', 'font-awesome@4.2.0'],
  // These builds predate or differ from the npm releases. Check their source tags.
  ['js/modernizr.js', '40646c369a9937af219b54946d683ce29e31eb908eda4b604a152b443a793f37', 'd6bb30c0f12ebb3ddd01e90b0bf435e1c34e6f11'],
  ['js/pace.min.js', '579a10a2485055e988338be054f866cbe713c8510442130cbda0ce11ced6c49f', 'fa939d3137da5d14b9205d36a008f04e0c7edb2b'],
  ['js/vendor/fittext.js', '31c0e1cb74e2892deaa86334d00ffa928e25e8cf19e678944aa69782fe68c2d7', '9359d0efe073929192f034b24df81a6539048abd']
];

const checks = [];
for (const [path, expected, ...releases] of files) {
  const digest = createHash('sha256').update(readFileSync(path)).digest('hex');
  if (digest !== expected) throw new Error('Review the changed library and update its version and hash in this script. ' + path);
  for (const release of releases) {
    const [name, version] = release.split('@');
    const query = version ? { package: { ecosystem: 'npm', name }, version } : { commit: release };
    checks.push({ label: version ? release : path, query });
  }
}

// Keep the list explicit so private action names never leave the repository.
const actions = {
  'actions/checkout': { commit: '11d5960a326750d5838078e36cf38b85af677262', version: '4.4.0' },
  'actions/setup-node': { commit: '49933ea5288caeca8642d1e84afbd3f7d6820020', version: '4.4.0' }
};
const checkedActions = new Set();
for (const file of readdirSync('.github/workflows')) {
  if (!/\.ya?ml$/.test(file)) continue;
  const workflow = readFileSync('.github/workflows/' + file, 'utf8');
  for (const [, ref] of workflow.matchAll(/^\s*(?:-\s*)?uses:\s*['"]?([^\s'"#]+)/gm)) {
    const name = ref.split('@')[0];
    if (!Object.hasOwn(actions, name) || ref !== name + '@' + actions[name].commit) {
      throw new Error('Review the action and its pinned commit in ' + file + ' — ' + name);
    }
    checkedActions.add(name);
  }
}
for (const name of checkedActions) {
  const { commit, version } = actions[name];
  checks.push({ label: name, query: { commit } });
  checks.push({ label: name + '@' + version, query: { package: { ecosystem: 'GitHub Actions', name }, version } });
}

// Send only public library versions and commit IDs to OSV.
const response = await fetch('https://api.osv.dev/v1/querybatch', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ queries: checks.map(check => check.query) }),
  signal: AbortSignal.timeout(15000)
});
if (!response.ok) throw new Error('OSV request failed with HTTP ' + response.status);
const { results } = await response.json();
if (results.length !== checks.length) throw new Error('Incomplete OSV response');
for (const [index, result] of results.entries()) {
  const ids = (result.vulns || []).map(item => item.id);
  console.log(checks[index].label, ids.join(', ') || 'No matches');
  if (ids.length || result.next_page_token) process.exitCode = 1;
}
