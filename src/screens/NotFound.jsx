import Button from '../components/Button'

function NotFound() {
  return (
    <div className="container text-center py-5">
      <h1 className="display-3">404</h1>
      <p className="lead">This page doesn't exist.</p>
      <Button to="/">Back to Home</Button>
    </div>
  )
}

export default NotFound