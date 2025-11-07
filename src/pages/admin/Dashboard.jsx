import { motion } from 'framer-motion'
import { 
  DollarSign, TrendingUp, AlertCircle, FileText, 
  Users, CheckCircle, Clock, XCircle 
} from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import StatCard from '../../components/common/StatCard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { mockDashboardStats, mockChartData, mockLoans } from '../../api/mockData'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'

export default function AdminDashboard() {
  const stats = mockDashboardStats

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your loan management system</p>
        </div>
        <div className="flex gap-2">
          <Button>Approve Loan</Button>
          <Button variant="outline">Raise Alert</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Loans"
          value={stats.totalLoans}
          icon={FileText}
          trend="up"
          trendValue="+12%"
          color="blue"
        />
        <StatCard
          title="Active Loans"
          value={stats.activeLoans}
          icon={CheckCircle}
          trend="up"
          trendValue="+8%"
          color="green"
        />
        <StatCard
          title="Overdue Amount"
          value={`₹${(stats.overdueAmount / 1000).toFixed(0)}K`}
          icon={AlertCircle}
          trend="down"
          trendValue="-5%"
          color="red"
        />
        <StatCard
          title="NPA Percentage"
          value={`${stats.npaPercentage}%`}
          icon={TrendingUp}
          trend="down"
          trendValue="-0.5%"
          color="yellow"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Disbursed"
          value={`₹${(stats.totalDisbursed / 1000000).toFixed(1)}M`}
          icon={DollarSign}
          color="purple"
        />
        <StatCard
          title="Total Collected"
          value={`₹${(stats.totalCollected / 1000000).toFixed(1)}M`}
          icon={DollarSign}
          color="green"
        />
        <StatCard
          title="Pending Approvals"
          value={stats.pendingApprovals}
          icon={Clock}
          color="orange"
        />
        <StatCard
          title="KYC Pending"
          value={stats.kycPending}
          icon={Users}
          color="blue"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Disbursements Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Disbursements (Last 7 Days)</CardTitle>
              <CardDescription>Daily loan disbursement trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockChartData.disbursements}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Collections Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Collections (Last 7 Days)</CardTitle>
              <CardDescription>Daily collection trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockChartData.collections}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="amount" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Loans by Status & Recent Loans */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Loans by Status Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Loans by Status</CardTitle>
              <CardDescription>Distribution of loan statuses</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={mockChartData.loansByStatus}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {mockChartData.loansByStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Loans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle>Recent Loans</CardTitle>
              <CardDescription>Latest loan applications and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockLoans.slice(0, 5).map((loan) => (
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
                              : loan.status === 'pending_approval'
                              ? 'warning'
                              : 'default'
                          }
                        >
                          {loan.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {loan.borrower} • {loan.shopkeeper}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{loan.amount.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">
                        {loan.tenure} months @ {loan.interestRate}%
                      </p>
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
        transition={{ delay: 0.6 }}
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
                <Users className="h-6 w-6 mb-2" />
                Add Customer
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <CheckCircle className="h-6 w-6 mb-2" />
                Approve Pending
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <AlertCircle className="h-6 w-6 mb-2" />
                View Overdue
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
