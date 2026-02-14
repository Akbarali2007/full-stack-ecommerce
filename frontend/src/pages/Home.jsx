import React from 'react'
import BannerHome from '../component/BannerHome'
import CategoriesHome from '../component/CategoriesHome'
import ComingSoonWatchesPage from '../component/ComingSoonWatchesPage'
import FashionPage from '../component/FashionPage'
import Testimonial from '../component/Testimonial'
import Footer from '../component/Footer'

const Home = () => {
  return (
    <div>
      <BannerHome />
      <CategoriesHome />
      <ComingSoonWatchesPage />
      <FashionPage />
      <Testimonial />
      <Footer />
    </div>
  )
}

export default Home