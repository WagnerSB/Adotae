import React from 'react'
import { Outlet } from 'react-router-dom'

export default function Layout() {
    return (
      <>
      <header>
          test
      </header>
      <section>
        <Outlet/>        
      </section>
      </>
  )
}
