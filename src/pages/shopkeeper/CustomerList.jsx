import { useState } from 'react'
import { motion } from 'framer-motion'
import Table from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { Card, CardContent } from '../../components/ui/Card'
import { Plus, Eye, Phone, CreditCard, User } from 'lucide-react'

export default function CustomerList() {
  const [customers] = useState([
    { id: 1, name: 'Priya Patel', phone: '+91 9876543212', loans: 3, activeLoans: 1, totalBorrowed: 150000 },
    { id: 2, name: 'Vikram Singh', phone: '+91 9876543213', loans: 5, activeLoans: 2, totalBorrowed: 300000 },
    { id: 3, name: 'Amit Kumar', phone: '+91 9876543214', loans: 2, activeLoans: 1, totalBorrowed: 80000 },
  ])

  const columns = [
    { accessorKey: 'id', header: 'ID' },
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'phone', header: 'Phone' },
    { accessorKey: 'loans', header: 'Total Loans' },
    { accessorKey: 'activeLoans', header: 'Active Loans' },
    {
      accessorKey: 'totalBorrowed',
      header: 'Total Borrowed',
      cell: ({ row }) => `₹${row.original.totalBorrowed.toLocaleString()}`,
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
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Customers
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mt-1">Manage your customer database</p>
        </div>
        <Button className="h-12 md:h-10 text-sm font-semibold shadow-lg">
          <Plus className="h-4 w-4 mr-2" />
          Add Customer
        </Button>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {customers.map((customer, index) => (
          <motion.div
            key={customer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl shadow-lg">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base">{customer.name}</h3>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                        <Phone className="h-3 w-3" />
                        <span>{customer.phone}</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-3 border-t">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Loans</p>
                    <p className="text-lg font-bold">{customer.loans}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Active</p>
                    <p className="text-lg font-bold text-green-600">{customer.activeLoans}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Borrowed</p>
                    <p className="text-sm font-bold">₹{(customer.totalBorrowed / 1000).toFixed(0)}K</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block">
        <Table columns={columns} data={customers} searchPlaceholder="Search customers..." />
      </div>
    </div>
  )
}
