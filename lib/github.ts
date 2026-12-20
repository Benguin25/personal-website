import 'server-only'

export type ContributionDay = {
  contributionCount: number
  date: string
  weekday: number
}

export type Language = { name: string; percent: number }

export type GitHubContributions = {
  totalContributions: number
  username: string
  weeks: Array<{ contributionDays: ContributionDay[] }>
  // Share of code by language across the user's own (non-fork) repositories.
  languages: Language[]
}

type GitHubResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions?: number
          weeks?: Array<{ contributionDays?: ContributionDay[] }>
        }
      }
      repositories?: {
        nodes?: Array<{ languages?: { edges?: Array<{ size: number; node: { name: string } }> } } | null>
      }
    }
  }
  errors?: unknown[]
}

const QUERY = `
  query Contributions($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
              weekday
            }
          }
        }
      }
      repositories(first: 100, ownerAffiliations: OWNER, isFork: false, orderBy: { field: PUSHED_AT, direction: DESC }) {
        nodes {
          languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
            edges { size node { name } }
          }
        }
      }
    }
  }
`

export async function getGitHubContributions(): Promise<GitHubContributions | null> {
  const token = process.env.GITHUB_TOKEN
  const username = process.env.GITHUB_USERNAME || 'Benguin25'
  if (!token) return null

  const to = new Date()
  const from = new Date(to)
  from.setUTCFullYear(from.getUTCFullYear() - 1)

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Benguin25-personal-website',
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { username, from: from.toISOString(), to: to.toISOString() },
      }),
      next: { revalidate: 3600 },
    })

    if (!response.ok) return null
    const payload = (await response.json()) as GitHubResponse
    const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar
    // A languages error (e.g. token scope) still leaves the calendar usable, so only the calendar is required.
    if (!calendar?.weeks || typeof calendar.totalContributions !== 'number') {
      return null
    }

    return {
      totalContributions: calendar.totalContributions,
      username,
      weeks: calendar.weeks.map((week) => ({ contributionDays: week.contributionDays ?? [] })),
      languages: topLanguages(payload.data?.user?.repositories?.nodes ?? []),
    }
  } catch {
    return null
  }
}

type RepoNode = NonNullable<NonNullable<NonNullable<GitHubResponse['data']>['user']>['repositories']>['nodes']

// Top three languages by bytes of code, plus "Other". Markup languages are left out.
function topLanguages(nodes: NonNullable<RepoNode>): Language[] {
  const skip = new Set(['HTML', 'CSS', 'SCSS', 'Jupyter Notebook', 'Dockerfile', 'Shell', 'Makefile', 'Batchfile', 'PowerShell'])
  const totals = new Map<string, number>()
  for (const repo of nodes) {
    for (const edge of repo?.languages?.edges ?? []) {
      if (skip.has(edge.node.name)) continue
      totals.set(edge.node.name, (totals.get(edge.node.name) ?? 0) + edge.size)
    }
  }
  const sum = Array.from(totals.values()).reduce((a, b) => a + b, 0)
  if (!sum) return []
  const sorted = Array.from(totals.entries()).sort((a, b) => b[1] - a[1])
  const top = sorted.slice(0, 3).map(([name, size]) => ({ name, percent: Math.round((size / sum) * 100) }))
  const rest = 100 - top.reduce((a, b) => a + b.percent, 0)
  return rest > 0 ? [...top, { name: 'Other', percent: rest }] : top
}
