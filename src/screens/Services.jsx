import PageHero from '../components/PageHero'
import { services } from '../information/services'

function Services() {
  return (
    <>
      <PageHero title="Our Services" subtitle="Solutions for every credentialing need" />
      <div className="container py-5">
        {services.map((service) => (
          <div className="row align-items-center mb-5" key={service.id}>
            <div className="col-12 col-md-2 text-center">
              <i className={`bi ${service.icon} display-3 text-primary`}></i>
            </div>
            <div className="col-12 col-md-10">
              <h3>{service.title}</h3>
              <p className="text-body-secondary">{service.details}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Services