import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Members from './pages/Members.jsx'
import MemoryDetail from './pages/MemoryDetail.jsx'
import Stub from './pages/Stub.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="archive" element={<Stub title="Archive" note="Browse every memory in grid, masonry, list, and timeline views." />} />
        <Route path="archive/:id" element={<MemoryDetail />} />
        <Route path="timeline" element={<Stub title="Timeline" note="Your family's story, year by year." />} />
        <Route path="collections" element={<Stub title="Collections" note="Memories gathered around a theme." />} />
        <Route path="members" element={<Members />} />
        <Route path="add" element={<Stub title="Add a memory" note="Capture a photo, a voice note, or a story." />} />
        <Route path="*" element={<Stub title="Page not found" note="That page doesn't exist." />} />
      </Route>
    </Routes>
  )
}
