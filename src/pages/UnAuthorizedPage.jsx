import React from 'react'
import {Link}  from 'react-router'

function UnAuthorizedPage() {
    return (
        <div className="not-found-container">
            <title>404 Page Not Found</title>
            <div className="not-found-card">
                <h1>404</h1>
                <h2>Page Not Found</h2>
                <p>Apologies, this page could not be found.</p>
                <Link to="/">Return to Homepage</Link>
            </div>
        </div>
    )

}

export default UnAuthorizedPage