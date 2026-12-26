const API_BASE = 'https://jsonplaceholder.typicode.com'

export async function getLatestProjects() {
  const [postsResponse, usersResponse] = await Promise.all([
    fetch(`${API_BASE}/posts?_limit=6`),
    fetch(`${API_BASE}/users`)
  ])

  if (!postsResponse.ok || !usersResponse.ok) {
    throw new Error('We could not load the project feed. Please try again.')
  }

  const [posts, users] = await Promise.all([postsResponse.json(), usersResponse.json()])
  const userMap = new Map(users.map(user => [user.id, user]))
  return posts.map(post => ({
    id: post.id,
    title: post.title.replace(/\b\w/g, letter => letter.toUpperCase()),
    description: post.body,
    author: userMap.get(post.userId)?.name ?? 'NovaFlow team',
    category: post.userId % 2 === 0 ? 'Product design' : 'Digital experience'
  }))
}