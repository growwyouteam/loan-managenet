import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { 
  LayoutDashboard, PlusCircle, FileText, CreditCard, 
  Users, DollarSign, Bell 
} from 'lucide-react'
import Header from '../components/common/Header'
import Sidebar from '../components/common/Sidebar'
import ShopkeeperMobileLayout from './ShopkeeperMobileLayout'

const sidebarItems = [
  { path: '/shopkeeper', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/shopkeeper/apply-loan', label: 'Apply Loan', icon: PlusCircle },
  { path: '/shopkeeper/loans', label: 'My Loans', icon: FileText },
  { path: '/shopkeeper/collect-payment', label: 'Collect Payment', icon: CreditCard },
  { path: '/shopkeeper/customers', label: 'Customers', icon: Users },
  { path: '/shopkeeper/notifications', label: 'Notifications', icon: Bell },
]

export default function ShopkeeperLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Detect mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Close sidebar on mobile when route changes
  useEffect(() => {
    setSidebarOpen(false)
  }, [])

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Mobile view ke liye bottom tabs wala layout
  if (isMobile) {
    return <ShopkeeperMobileLayout />
  }

  // Desktop view ke liye original layout
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        items={sidebarItems} 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-y-auto bg-background p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
