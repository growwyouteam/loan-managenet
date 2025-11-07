import { motion } from 'framer-motion'
import { DollarSign, FileText, Users, TrendingUp, Clock, CheckCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import StatCard from '../../components/common/StatCard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'

const mockData = {
  totalLoans: 25,
  activeLoans: 8,
  todayCollections: 45000,
  availableCredit: 320000,
  commission: 12500,
  customers: 42,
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
  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header - Mobile Optimized */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mt-1">Welcome back! Here's your overview</p>
      </div>

      {/* Quick Actions - Mobile First */}
      <div className="grid grid-cols-2 gap-3 md:hidden">
        <Button className="h-14 text-sm font-semibold shadow-lg">
          Apply Loan
        </Button>
        <Button variant="outline" className="h-14 text-sm font-semibold">
          Collect Payment
        </Button>
      </div>

      {/* Desktop Quick Actions */}
      <div className="hidden md:flex gap-2">
        <Button>Apply for Loan</Button>
        <Button variant="outline">Collect Payment</Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Loans"
          value={mockData.totalLoans}
          icon={FileText}
          trend="up"
          trendValue="+3"
          color="blue"
        />
        <StatCard
          title="Active Loans"
          value={mockData.activeLoans}
          icon={CheckCircle}
          color="green"
        />
        <StatCard
          title="Today's Collections"
          value={`₹${(mockData.todayCollections / 1000).toFixed(0)}K`}
          icon={DollarSign}
          trend="up"
          trendValue="+12%"
          color="purple"
        />
        <StatCard
          title="Available Credit"
          value={`₹${(mockData.availableCredit / 1000).toFixed(0)}K`}
          icon={TrendingUp}
          color="orange"
        />
        <StatCard
          title="Commission Earned"
          value={`₹${(mockData.commission / 1000).toFixed(1)}K`}
          icon={DollarSign}
          trend="up"
          trendValue="+8%"
          color="green"
        />
        <StatCard
          title="Total Customers"
          value={mockData.customers}
          icon={Users}
          color="blue"
        />
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Collections Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Collections (Last 7 Days)</CardTitle>
              <CardDescription>Daily collection trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={collectionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Loans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Recent Loans</CardTitle>
              <CardDescription>Latest loan applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentLoans.map((loan) => (
                  <div
                    key={loan.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{loan.id}</p>
                        <Badge
                          variant={
                            loan.status === 'active'
                              ? 'success'
                              : loan.status === 'overdue'
                              ? 'destructive'
                              : 'warning'
                          }
                        >
                          {loan.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{loan.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{loan.amount.toLocaleString()}</p>
                      {loan.dueDate && (
                        <p className="text-sm text-muted-foreground">Due: {loan.dueDate}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col">
                <FileText className="h-6 w-6 mb-2" />
                New Loan
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <DollarSign className="h-6 w-6 mb-2" />
                Collect Payment
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <Users className="h-6 w-6 mb-2" />
                Add Customer
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <Clock className="h-6 w-6 mb-2" />
                View Due Today
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
