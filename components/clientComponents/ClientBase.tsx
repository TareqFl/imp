import React from 'react'
import ClientAppBar from './ClientAppBar'
import ClientBody from './ClientBody'

const ClientBase = () => {
  return (
    <div>
        <ClientAppBar/>
        <ClientBody/>
    </div>
  )
}

export default ClientBase