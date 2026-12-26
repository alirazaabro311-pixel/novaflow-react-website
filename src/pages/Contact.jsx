import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, CheckCircle2, Send } from 'lucide-react'
import PageIntro from '../components/PageIntro'

const initial = { name: '', email: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function update(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: '' }))
    setSubmitted(false)
  }

  function submit(event) {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.service) next.service = 'Please select a service.'
    if (form.message.trim().length < 10) next.message = 'Please add a little more detail (at least 10 characters).'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSubmitted(true)
      setForm(initial)
    }
  }

  return <>
    <PageIntro eyebrow="LET'S TALK" title="Every great project" accent="starts somewhere." description="Tell us what you're thinking. Share the challenge, the idea, or just the question — we'll take it from there."/>
    <section className="section contact-section"><div className="container contact-layout">
      <aside className="contact-aside"><span className="eyebrow"><i/> GET IN TOUCH</span><h2>Let's make<br/><span>something matter.</span></h2><p>Have a project in mind or want to explore an idea? Send a message and start the conversation.</p>
        <a className="contact-detail" href="mailto:hello@novaflow.example"><span><Mail size={19}/></span><div><small>EMAIL US</small><b>hello@novaflow.example</b></div><ArrowUpRight size={17}/></a>
        <div className="contact-detail"><span><MapPin size={19}/></span><div><small>BASED IN</small><b>Hyderabad, Sindh, Pakistan</b></div></div>
        <div className="contact-decoration">N<span>.</span></div>
      </aside>
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="form-heading"><span>01 / PROJECT ENQUIRY</span><h3>Let's hear your idea.</h3><p>Fields marked with * are required.</p></div>
        {submitted && <div className="success-message"><CheckCircle2 size={19}/><div><b>Thanks for reaching out!</b><span>Your form passed validation. Connect a backend to receive and store submissions.</span></div></div>}
        <div className="form-row"><label>Your name *<input name="name" value={form.name} onChange={update} placeholder="Your full name"/>{errors.name&&<small className="field-error">{errors.name}</small>}</label><label>Email address *<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com"/>{errors.email&&<small className="field-error">{errors.email}</small>}</label></div>
        <label>What can we help with? *<select name="service" value={form.service} onChange={update}><option value="">Select a service</option><option>Web development</option><option>UI / UX design</option><option>Digital growth</option><option>Brand identity</option><option>Something else</option></select>{errors.service&&<small className="field-error">{errors.service}</small>}</label>
        <label>Tell us about your project *<textarea name="message" rows="5" value={form.message} onChange={update} placeholder="A few details about your goals, timeline, or idea..."/>{errors.message&&<small className="field-error">{errors.message}</small>}</label>
        <button className="button button-primary submit-button" type="submit">Send message <Send size={16}/></button>
        <p className="form-disclaimer">Demo form: submissions are validated in the browser only. No data is sent to a server.</p>
      </form>
    </div></section>
  </>
}