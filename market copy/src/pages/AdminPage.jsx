import React from 'react'
import AdminHero from '../component/AdminHero'
import AdminProductFeature from '../component/AdminProductFeature'
import AdminBg from '../component/AdminBg'
import AdminEditorial from '../component/AdminEditorial'
import AdminEditoril from '../component/AdminEditoril'


function AdminPage() {
  return (
    <main className='adminpage'>
      <AdminHero />
      <AdminProductFeature />
      <AdminBg />
      <AdminEditorial />
      <AdminEditoril />
    
    </main>
  )
}

export default AdminPage
