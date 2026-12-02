import { useState } from 'react'
import PageHero from '../components/PageHero'
import FormInput from '../components/FormInput'
import Button from '../components/Button'

const initialFormData = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

function Contact() {
  const [formData, setFormData] = useState(initialFormData)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    setSubmitted(false)
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setFormData(initialFormData)
  }

  return (
    <>
      <PageHero title="Contact Us" subtitle="We'd love to hear from you" />

      <div className="container py-5">
        <div className="row g-5">
          <div className="col-12 col-md-7">
            {submitted && (
              <div className="alert alert-success" role="alert">
                Thanks! Your message was sent (demo only).
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <FormInput
                id="fullName"
                label="Full name"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Juan Dela Cruz"
                required
              />
              <FormInput
                id="email"
                label="Email address"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
              <FormInput
                id="subject"
                label="Subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="How can we help?"
                required
              />
              <FormInput
                id="message"
                label="Message"
                as="textarea"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here"
                required
              />
              <Button type="submit">Send Message</Button>
            </form>
          </div>

          <div className="col-12 col-md-5">
            <h5>Visit us</h5>
            <p className="text-body-secondary">
              123 Sample Street, Suite 100
              <br />
              Richmond, VA 00000
            </p>
            <h5>Email</h5>
            <p className="text-body-secondary">hello@credex-demo.example</p>
            <h5>Office hours</h5>
            <p className="text-body-secondary">Monday to Friday, 9:00 AM to 5:00 PM</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact