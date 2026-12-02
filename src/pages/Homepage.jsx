import React from 'react'

function Homepage() {
  return (
    <div className='welcome-container'>
      <title>Homepage</title>
      <h1>Welcome to Mr. Tech Desk</h1>

      <h2>Facing Tech issues?</h2>
      <p>We are here to help. </p>

      <h2>What Do I do?</h2>
      <p>Please create an account and submit a ticket detailing the issue.</p>

      <h2>What do we need to know?</h2>
      <p>A clear title and description detailing the issue , specify the affected device. </p>
      <p>You may include a supporting link to show an image of the issue or link to a diag file.</p>
      <p>PLEASE BE ADVISED THAT TICKETS ARE MODERATED , SUBMITTING A MALICIOUS LINK IS SUBJECT TO ACCOUNT DELETION.</p>

      <h2>What happens after I submit my ticket ?</h2>
      <p>The assigned technician will review the ticket and respond within 24-48 hours.</p>
      <p>Kindly be advised that you may be requested to provide additional details if the ticket is missing information.</p>

      <h2>I made a mistake when submitting my ticket but I have no option to edit the ticket</h2>
      <p>Kindly be advised that only technicains are permitted to edit tickets.</p>
      <p>You may notify regarding any additional information or ammendments via the reply feature.</p>


    </div>
  )
}

export default Homepage