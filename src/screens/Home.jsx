import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import StatCard from '../components/StatCard'
import TeamCard from '../components/TeamCard'
import { services } from '../information/services'
import { stats } from '../information/stats'
import { teamMembers } from '../information/team'

function Home() {
  return (
    <>
      <section className="bg-primary text-white py-5">
        <div className="container py-5 text-center text-md-start">
          <div className="row align-items-center">
            <div className="col-12 col-md-8">
              <h1 className="display-4 fw-bold">Empowering Excellence in Credentialing</h1>
              <p className="lead">Since 1992, CREDEx has set the standard for trusted assessment and certification.</p>
              <Button to="/partner" variant="light" size="btn-lg">Partner With Us</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <SectionHeading eyebrow="Who we are" title="The Credentialing Assessment Authority" subtitle="Our mission is to protect the integrity and value of credentials worldwide." />
      </section>

      <section className="container pb-5">
        <SectionHeading eyebrow="What we do" title="Our Services" />
        <div className="row g-4">
          {services.map((service) => (
            <div className="col-12 col-md-6 col-lg-4" key={service.id}>
              <ServiceCard icon={service.icon} title={service.title} summary={service.summary} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat) => (
              <div className="col-6 col-lg-3" key={stat.id}>
                <StatCard value={stat.value} label={stat.label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5">
        <SectionHeading eyebrow="The team" title="Meet Our Leadership" />
        <div className="row g-4">
          {teamMembers.map((member) => (
            <div className="col-12 col-sm-6 col-lg-3" key={member.id}>
              <TeamCard fullName={member.fullName} role={member.role} bio={member.bio} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Home