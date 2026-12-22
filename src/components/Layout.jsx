import { useState } from "react";
import Nav from './Nav'
import Footer from './Footer'
import { Outlet } from "react-router-dom";


const Layout = () => {
  const [searchData, setSearchData] = useState({
    results: [],
    query: ''
  })

  const [loading, setLoading] = useState(true)

  return (
    <>
      <Nav setSearchData={setSearchData} setLoading={setLoading} />
      <Outlet context={{ searchData, loading }} />
      <Footer />
    </>
  )
}

export default Layout;