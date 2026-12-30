// The few GitHub calls the exam monitor and the link check need. Every failed call throws, because the
// monitor must not save a change that nobody was told about.

const LABELS = {
  'exam-update': { color: 'b60205', description: 'AWS changed the CLF-C02 exam guide or a related page' },
  'dead-link': { color: 'd93f0b', description: 'An outside link on the site does not work any more' },
  'monitor-broken': { color: 'fbca04', description: 'The exam monitor cannot read an AWS page' },
};

const isTrusted = (comment) => comment.user?.type === 'Bot' || ['OWNER', 'MEMBER', 'COLLABORATOR'].includes(comment.author_association);

export function createGitHub({ fetch, repo, token, assignee }) {
  async function call(method, path, body, allowed = []) {
    const response = await fetch(`https://api.github.com/repos/${repo}${path}`, {
      method,
      headers: { accept: 'application/vnd.github+json', authorization: `Bearer ${token}`, 'x-github-api-version': '2022-11-28', 'user-agent': 'clf-c02-study-hub-monitor' },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(30_000),
    });
    const json = await response.json().catch(() => ({}));
    if (!response.ok && !allowed.includes(response.status)) throw new Error(`GitHub ${method} ${path}: ${response.status} ${json.message ?? ''}`.trim());
    return { status: response.status, json };
  }
  async function all(path) {
    const items = [];
    for (let page = 1; page <= 10; page += 1) {
      const { json } = await call('GET', `${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
      items.push(...json);
      if (json.length < 100) break;
    }
    return items;
  }

  return {
    async ensureLabel(name) {
      const { status } = await call('GET', `/labels/${encodeURIComponent(name)}`, undefined, [404]);
      if (status === 404) await call('POST', '/labels', { name, ...LABELS[name] });
    },
    /**
     * Newest first. `texts` holds the issue text and the comments of this monitor or of the owner's team.
     * The repository is public, so anyone can comment, and a stranger could claim that a change was already reported.
     */
    async openIssues(label) {
      const issues = (await all(`/issues?state=open&labels=${encodeURIComponent(label)}`)).filter((issue) => !issue.pull_request);
      return Promise.all(issues.map(async (issue) => ({
        number: issue.number, url: issue.html_url, title: issue.title,
        texts: [issue.body ?? '', ...(issue.comments ? (await all(`/issues/${issue.number}/comments`)).filter(isTrusted).map((comment) => comment.body ?? '') : [])],
      })));
    },
    async createIssue({ title, body, label }) {
      const issue = { title, body, labels: [label] };
      let { status, json } = await call('POST', '/issues', { ...issue, assignees: [assignee] }, [422]);
      // An alert without an assignee is better than no alert.
      if (status === 422) ({ json } = await call('POST', '/issues', issue));
      return { number: json.number, url: json.html_url };
    },
    async comment(number, body) { await call('POST', `/issues/${number}/comments`, { body }); },
    async retitle(number, title) { await call('PATCH', `/issues/${number}`, { title }); },
  };
}
