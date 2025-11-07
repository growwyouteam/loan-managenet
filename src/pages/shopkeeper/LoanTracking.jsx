import { useState } from 'react'
import { motion } from 'framer-motion'
import Table from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { Card, CardContent } from '../../components/ui/Card'
import { Eye, CreditCard, Calendar, DollarSign } from 'lucide-react'

export default function LoanTracking() {
  const [loans] = useState([
    { id: 'LN001', customer: 'Priya Patel', amount: 50000, status: 'active', emi: 4442, nextDue: '2024-02-15' },
    { id: 'LN002', customer: 'Vikram Singh', amount: 100000, status: 'overdue', emi: 4850, nextDue: '2024-01-01' },
    { id: 'LN003', customer: 'Amit Kumar', amount: 30000, status: 'pending', emi: 5170, nextDue: null },
  ])

  const columns = [
    { accessorKey: 'id', header: 'Loan ID' },
    { accessorKey: 'customer', header: 'Customer' },
    {
      accessorKey: 'amount',
      header: 'Amount',
      cell: ({ row }) => `₹${row.original.amount.toLocaleString()}`,
    },
    {
      accessorKey: 'emi',
      header: 'EMI',
      cell: ({ row }) => `₹${row.original.emi.toLocaleString()}`,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const colors = { active: 'success', overdue: 'destructive', pending: 'warning' }
        return <Badge variant={colors[row.original.status]}>{row.original.status}</Badge>
      },
    },
    {
      accessorKey: 'nextDue',
      header: 'Next Due',
      cell: ({ row }) => row.original.nextDue || '-',
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: () => (
        <Button size="sm" variant="outline">
          <Eye className="h-4 w-4" />
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
          My Loans
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mt-1">Track all your loan applications</p>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {loans.map((loan, index) => (
          <motion.div
            key={loan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl shadow-lg ${
                      loan.status === 'active' ? 'bg-gradient-to-br from-green-500 to-green-600' :
                      loan.status === 'overdue' ? 'bg-gradient-to-br from-red-500 to-red-600' :
                      'bg-gradient-to-br from-yellow-500 to-yellow-600'
                    }`}>
                      <CreditCard className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base">{loan.id}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{loan.customer}</p>
                    </div>
                  </div>
                  <Badge variant={
                    loan.status === 'active' ? 'success' :
                    loan.status === 'overdue' ? 'destructive' : 'warning'
                  }>
                    {loan.status}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-3 border-t">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                      <DollarSign className="h-3 w-3" />
                      <span>Amount</span>
                    </div>
                    <p className="text-lg font-bold">₹{loan.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                      <DollarSign className="h-3 w-3" />
                      <span>EMI</span>
                    </div>
                    <p className="text-lg font-bold">₹{loan.emi.toLocaleString()}</p>
                  </div>
                  {loan.nextDue && (
                    <div className="col-span-2">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                        <Calendar className="h-3 w-3" />
                        <span>Next Due</span>
                      </div>
                      <p className="text-sm font-semibold">{loan.nextDue}</p>
                    </div>
                  )}
                </div>
                <Button size="sm" variant="outline" className="w-full mt-3">
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block">
        <Table columns={columns} data={loans} searchPlaceholder="Search loans..." />
      </div>
    </div>
  )
}
