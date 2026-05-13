import { Outlet } from 'react-router-dom'
import { BottomTabNav } from './BottomTabNav'

export const Layout = () => {
  return (
    <div className="max-w-[480px] mx-auto min-h-screen bg-white relative">
      <div className="pb-16">
        <Outlet />
      </div>
      <BottomTabNav />
    </div>
  )
}
