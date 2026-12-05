import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Members from './pages/Members.jsx'
import MemoryDetail from './pages/MemoryDetail.jsx'
import Archive from './pages/Archive.jsx'
import Stub from './pages/Stub.jsx'
import AddMemory from './pages/AddMemory.jsx'
import Timeline from './pages/Timeline.jsx'
import Collections from './pages/Collections.jsx'
import CollectionDetail from './pages/CollectionDetail.jsx'
import CollectionForm from './pages/CollectionForm.jsx'


export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="archive" element={<Archive />} />        
        <Route path="archive/:id" element={<MemoryDetail />} />
        <Route path="archive/:id/edit" element={<AddMemory />} />
        <Route path="timeline" element={<Timeline />} />       
        <Route path="collections" element={<Collections />} />
        <Route path="collections/new" element={<CollectionForm />} />
        <Route path="collections/:id" element={<CollectionDetail />} />
        <Route path="collections/:id/edit" element={<CollectionForm />} /> 
        <Route path="members" element={<Members />} />
        <Route path="add" element={<AddMemory />} />
        <Route path="*" element={<Stub title="Page not found" note="That page doesn't exist." />} />
      </Route>
    </Routes>
  )
}
