import { useState } from 'react'
import PageHero from '../components/PageHero'
import FormInput from '../components/FormInput'
import { credentialHolders } from '../information/directory'

function Directory() {
  const [search, setSearch] = useState('')

  const results = credentialHolders.filter((person) =>
    person.fullName.toLowerCase().includes(search.toLowerCase()) ||
    person.country.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <PageHero title="Directory" subtitle="Find certified professionals" />
      <div className="container py-5">
        <FormInput
          id="directorySearch"
          label="Search by name or country"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="e.g. Singapore"
        />
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Name</th>
                <th>Credential</th>
                <th>Country</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {results.map((person) => (
                <tr key={person.id}>
                  <td>{person.fullName}</td>
                  <td>{person.credentialTitle}</td>
                  <td>{person.country}</td>
                  <td>
                    <span className={`badge ${person.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                      {person.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {results.length === 0 && <p className="text-center text-body-secondary">No results found.</p>}
      </div>
    </>
  )
}

export default Directory