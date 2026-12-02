import { useState } from 'react'
import PageHero from '../components/PageHero'
import FormInput from '../components/FormInput'
import Button from '../components/Button'
import { credentialHolders } from '../information/directory'

function Verification() {
  const [credentialId, setCredentialId] = useState('')
  const [result, setResult] = useState(null)
  const [searched, setSearched] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const match = credentialHolders.find(
      (person) => person.credentialId.toLowerCase() === credentialId.trim().toLowerCase()
    )
    setResult(match || null)
    setSearched(true)
  }

  return (
    <>
      <PageHero title="Verify a Credential" subtitle="Enter a credential ID (try CRX-1001)" />
      <div className="container py-5" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          <FormInput id="credentialId" label="Credential ID" value={credentialId} onChange={(event) => setCredentialId(event.target.value)} required />
          <Button type="submit">Verify</Button>
        </form>

        {searched && result && (
          <div className="alert alert-success mt-4">
            <strong>{result.fullName}</strong> holds <em>{result.credentialTitle}</em>. Status: {result.status}.
          </div>
        )}
        {searched && !result && (
          <div className="alert alert-danger mt-4">No credential found with that ID.</div>
        )}
      </div>
    </>
  )
}

export default Verification