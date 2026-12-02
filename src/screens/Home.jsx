import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import StatCard from '../components/StatCard'
import TeamCard from '../components/TeamCard'
import Pill from '../components/Pill'
import { services } from '../information/services'
import { stats } from '../information/stats'
import { teamMembers } from '../information/team'
import InfoPanel from '../components/InfoPanel'
import { companyFacts } from '../information/companyFacts'
import keysImage from '../assets/handshake.jpg'
import backgroundImage from '../assets/hero.jpg'

function Home() {
  return (
    <>
            <section
        className="position-relative text-white d-flex align-items-center"
        style={{
          minHeight: '80vh',
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        >
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

        <div className="container position-relative py-5">
            <h1 className="display-heading mb-3">Empowering Excellence in Credentialing</h1>
            <p className="lead col-md-8">
            Since 1992, CREDEx has set the standard for trusted assessment and certification.
            </p>
            <Button to="/partner" size="btn-lg">Partner With Us</Button>
        </div>
        </section>

      <section className="container-fluid px-0">
        <div className="row g-0">
            <div className="col-12 col-lg-8 bg-primary d-flex flex-column justify-content-end p-4 p-md-5" style={{ minHeight: '70vh' }}>
            <h1 className="display-heading mb-4">
                Trust every credential
                <br />
                beyond ordinary
            </h1>
            <p className="col-md-6 mb-0">
                Credentialing and assessment services for certification bodies, schools, and governments.
            </p>
            </div>

            <div className="col-12 col-lg-4 d-flex flex-column">
            <div className="p-4 p-md-5 bg-body-tertiary flex-grow-1">
                <p className="fs-4">Your next credential starts with a standard you can trust.</p>
            </div>
            <InfoPanel title="Company Overview" rows={companyFacts} />
            </div>
        </div>
      </section>

      <section className="container py-5 my-md-5">
        <p className="statement mb-0">
            CREDEx helps institutions award
            <Pill variant="image" image={keysImage} alt="Handshake between partners" />
            credentials that are
            <Pill variant="filled">verified</Pill>
            before they are issued, with
            <Pill variant="outline">one authority</Pill>
            from first exam to certificate.
        </p>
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