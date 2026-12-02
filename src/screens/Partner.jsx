import { useState } from 'react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import FormInput from '../components/FormInput'
import Button from '../components/Button'
import { partnerBenefits, partnershipTypes } from '../information/partnerBenefits'

const initialFormData = {
  organizationName: '',
  contactPerson: '',
  email: '',
  partnershipType: '',
  message: '',
}

function Partner() {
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
      <PageHero
        title="Become a Partner"
        subtitle="Join thousands of organizations that trust CREDEx"
      />

      <section className="container py-5">
        <SectionHeading eyebrow="Why partner with us" title="Partner Benefits" />
        <div className="row g-4">
          {partnerBenefits.map((benefit) => (
            <div className="col-12 col-md-4" key={benefit.id}>
              <ServiceCard
                icon={benefit.icon}
                title={benefit.title}
                summary={benefit.summary}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container" style={{ maxWidth: '700px' }}>
          <SectionHeading
            eyebrow="Get started"
            title="Partnership Inquiry"
            subtitle="Tell us about your organization and we'll be in touch."
          />

          {submitted && (
            <div className="alert alert-success" role="alert">
              Thank you! We received your inquiry (demo only).
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <FormInput
              id="organizationName"
              label="Organization name"
              value={formData.organizationName}
              onChange={handleChange}
              required
            />
            <FormInput
              id="contactPerson"
              label="Contact person"
              value={formData.contactPerson}
              onChange={handleChange}
              required
            />
            <FormInput
              id="email"
              label="Email address"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <FormInput
              id="partnershipType"
              label="Partnership type"
              as="select"
              value={formData.partnershipType}
              onChange={handleChange}
              required
            >
              <option value="">Select a type...</option>
              {partnershipTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </FormInput>
            <FormInput
              id="message"
              label="Tell us about your goals"
              as="textarea"
              value={formData.message}
              onChange={handleChange}
            />
            <Button type="submit" size="btn-lg">Submit Inquiry</Button>
          </form>
        </div>
      </section>
    </>
  )
}

export default Partner