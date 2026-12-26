import { useEffect, useState } from 'react'
import { RefreshCw, ArrowUpRight } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import { getLatestProjects } from '../services/api'

export default function Projects() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  async function loadProjects() {
    setStatus('loading')
    setError('')
    try {
      const data = await getLatestProjects()
      setItems(data)
      setStatus('success')
    } catch (err) {
      setError(err.message || 'Something went wrong.')
      setStatus('error')
    }
  }

  useEffect(() => { loadProjects() }, [])

  return <>
    <PageIntro eyebrow="LIVE API DEMO" title="Ideas are better" accent="when shared." description="This page fetches live sample content from a public REST API to demonstrate React data loading, state, and error handling."/>
    <section className="section api-section"><div className="container"><div className="api-heading"><div><span className="eyebrow"><i/> CONNECTED CONTENT</span><h2>Latest from the feed</h2><p>Example content loaded from JSONPlaceholder's posts and users endpoints.</p></div><button className="button button-outline" onClick={loadProjects} disabled={status==='loading'}><RefreshCw size={16} className={status==='loading'?'spin':''}/> Refresh data</button></div>
      {status==='loading' && <div className="api-state"><span className="loader"/><b>Loading project feed...</b><p>Fetching posts and matching author data.</p></div>}
      {status==='error' && <div className="api-state error-state"><b>We couldn't load the feed.</b><p>{error}</p><button className="button button-primary" onClick={loadProjects}>Try again <RefreshCw size={16}/></button></div>}
      {status==='success' && <div className="api-grid">{items.map((item,index)=><article className="api-card" key={item.id}><div className="api-card-top"><span>0{index+1}</span><span className="api-category">{item.category}</span></div><h3>{item.title}</h3><p>{item.description}</p><div className="api-author"><span className="author-avatar">{item.author.charAt(0)}</span><div><small>POSTED BY</small><b>{item.author}</b></div><ArrowUpRight size={17}/></div></article>)}</div>}
      <div className="api-footnote"><span className="live-dot"/> API connection demo <span>•</span> JSONPlaceholder REST API</div>
    </div></section>
  </>
}