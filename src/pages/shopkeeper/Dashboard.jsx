import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { DollarSign, FileText, Users, TrendingUp, Clock, CheckCircle, CalendarCheck, Clock3, CheckCircle2 } from 'lucide-react'
import loanStore from '../../store/loanStore'

const mockData = {
  totalLoans: 25,
  activeLoans: 8,
  todayCollections: 45000,
  availableCredit: 320000,
  commission: 12500,
  customers: 42,
  monthlyEmiCollection: 125,
  pendingEmis: 28,
  collectedEmis: 97,
}

const collectionData = [
  { date: '01', amount: 35000 },
  { date: '02', amount: 42000 },
  { date: '03', amount: 38000 },
  { date: '04', amount: 45000 },
  { date: '05', amount: 41000 },
  { date: '06', amount: 48000 },
  { date: '07', amount: 45000 },
]

const recentLoans = [
  { id: 'LN001', customer: 'Priya Patel', amount: 50000, status: 'active', dueDate: '2024-02-15' },
  { id: 'LN002', customer: 'Vikram Singh', amount: 100000, status: 'overdue', dueDate: '2024-01-01' },
  { id: 'LN003', customer: 'Amit Kumar', amount: 30000, status: 'pending', dueDate: null },
]

export default function ShopkeeperDashboard() {
  const navigate = useNavigate()
  const { loans } = loanStore()
  
  // Calculate real data from loans
  const totalLoans = loans.length
  const activeLoans = loans.filter(l => l.status === 'Active' || l.status === 'Overdue').length
  const pendingLoans = loans.filter(l => l.status === 'Pending').length
  const verifiedLoans = loans.filter(l => l.status === 'Verified').length
  const approvedLoans = loans.filter(l => l.status === 'Approved').length
  const completedLoans = loans.filter(l => l.status === 'Paid').length
  const selfLoansCount = loans.filter(l => l.applicationMode === 'self').length
  
  // Calculate EMI stats
  const totalEmisCollected = loans.reduce((sum, loan) => sum + (loan.emisPaid || 0), 0)
  const totalEmisRemaining = loans.reduce((sum, loan) => sum + (loan.emisRemaining || 0), 0)
  const totalCustomers = new Set(loans.map(l => l.clientAadharNumber)).size
  
  // Calculate collections
  const todayCollections = loans.reduce((sum, loan) => {
    const payments = loan.payments || []
    const todayPayments = payments.filter(p => {
      const paymentDate = new Date(p.paymentDate || p.date)
      const today = new Date()
      return paymentDate.toDateString() === today.toDateString()
    })
    return sum + todayPayments.reduce((s, p) => s + (p.amount || 0), 0)
  }, 0)

  // Icon card component - Clean & Minimal Design with Professional Colors
  const IconCard = ({ icon: Icon, label, value, color = 'blue', onClick }) => {
    const colorClasses = {
      blue: 'text-blue-700 dark:text-blue-500',
      green: 'text-emerald-600 dark:text-emerald-400',
      purple: 'text-violet-600 dark:text-violet-400',
      orange: 'text-orange-600 dark:text-orange-400',
      red: 'text-rose-600 dark:text-rose-400',
      emerald: 'text-teal-600 dark:text-teal-400',
      indigo: 'text-indigo-700 dark:text-indigo-500',
      cyan: 'text-sky-600 dark:text-sky-400',
    }

    const iconColor = colorClasses[color] || colorClasses.blue

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.03, y: -4 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
        onClick={onClick}
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 sm:p-5 md:p-6 text-center hover:shadow-md dark:hover:shadow-lg transition-all duration-300 cursor-pointer"
      >
        <div className="flex justify-center mb-3 sm:mb-4">
          <motion.div 
            whileHover={{ rotate: 12, scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3, type: 'spring', stiffness: 400 }}
          >
            <Icon className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 ${iconColor}`} strokeWidth={1.5} />
          </motion.div>
        </div>
        <p className="text-[11px] sm:text-xs md:text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1 opacity-80">{label}</p>
        <p className="text-sm sm:text-lg md:text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </motion.div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-slate-50 px-2 sm:px-3 md:px-4 py-2 sm:py-2 md:py-3 min-h-screen flex flex-col">
      {/* Header */}
      <div className="mb-2 sm:mb-2 md:mb-3">
        <h1 className="text-base sm:text-lg md:text-xl font-bold text-[#25D366] mb-0.5">
          Dashboard
        </h1>
        <p className="text-gray-500 text-[9px] sm:text-xs md:text-sm">Welcome back! Here's your overview</p>
      </div>

      {/* Icon Grid - 2 columns, 4 rows to fit all 8 icons without scrolling */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 flex-1">
        {/* Row 1 */}
        <IconCard icon={DollarSign} label="Token Left" value="∞" color="emerald" onClick={() => {}} />
        <IconCard icon={FileText} label="Total Loans" value={totalLoans} color="blue" onClick={() => navigate('/shopkeeper/loans')} />
        
        {/* Row 2 */}
        <IconCard icon={CheckCircle} label="Active Loans" value={activeLoans} color="green" onClick={() => navigate('/shopkeeper/loans')} />
        <IconCard icon={DollarSign} label="Completed Loans" value={completedLoans} color="cyan" onClick={() => navigate('/shopkeeper/loans')} />

        {/* Row 3 */}
        <IconCard icon={Users} label="Self Loans" value={selfLoansCount} color="green" onClick={() => navigate('/shopkeeper/loans')} />
        <IconCard icon={CalendarCheck} label="EMIs Collected" value={totalEmisCollected} color="blue" onClick={() => navigate('/shopkeeper/collect-payment')} />
        
        {/* Row 4 */}
        <IconCard icon={Clock3} label="EMIs Remaining" value={totalEmisRemaining} color="red" onClick={() => navigate('/shopkeeper/loans')} />
        <IconCard icon={DollarSign} label="Today's Collections" value={`₹${todayCollections.toLocaleString()}`} color="green" onClick={() => navigate('/shopkeeper/collect-payment')} />
      </div>
    </div>
  )
}
