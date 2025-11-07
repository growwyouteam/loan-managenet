import { useState } from 'react'
import { Plus, Eye, CheckCircle, XCircle, Clock } from 'lucide-react'
import { toast } from 'react-toastify'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import { mockLoans } from '../../api/mockData'
import { useNavigate } from 'react-router-dom'

export default function LoanOrigination() {
  const navigate = useNavigate()
  const [loans, setLoans] = useState(mockLoans)

  const columns = [
    { accessorKey: 'id', header: 'Loan ID' },
    { accessorKey: 'borrower', header: 'Borrower' },
    { accessorKey: 'shopkeeper', header: 'Shopkeeper' },
    {
      accessorKey: 'amount',
      header: 'Amount',
      cell: ({ row }) => `₹${row.original.amount.toLocaleString()}`,
    },
    {
      accessorKey: 'interestRate',
      header: 'Interest',
      cell: ({ row }) => `${row.original.interestRate}%`,
    },
    {
      accessorKey: 'tenure',
      header: 'Tenure',
      cell: ({ row }) => `${row.original.tenure} months`,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const statusColors = {
          active: 'success',
          overdue: 'destructive',
          pending_approval: 'warning',
          closed: 'default',
        }
        return (
          <Badge variant={statusColors[row.original.status]}>
            {row.original.status.replace('_', ' ')}
          </Badge>
        )
      },
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => navigate(`/admin/loans/${row.original.id}`)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          {row.original.status === 'pending_approval' && (
            <>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleApprove(row.original.id)}
              >
                <CheckCircle className="h-4 w-4 text-green-500" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleReject(row.original.id)}
              >
                <XCircle className="h-4 w-4 text-red-500" />
              </Button>
            </>
          )}
        </div>
      ),
    },
  ]

  const handleApprove = (id) => {
    setLoans(loans.map((l) => (l.id === id ? { ...l, status: 'active' } : l)))
    toast.success('Loan approved successfully')
  }

  const handleReject = (id) => {
    setLoans(loans.map((l) => (l.id === id ? { ...l, status: 'rejected' } : l)))
    toast.error('Loan rejected')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Loan Origination</h1>
          <p className="text-muted-foreground">Manage loan applications and approvals</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Loan Application
        </Button>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 border rounded-lg">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-yellow-500" />
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold">
                {loans.filter((l) => l.status === 'pending_approval').length}
              </p>
            </div>
          </div>
        </div>
        <div className="p-4 border rounded-lg">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <div>
              <p className="text-sm text-muted-foreground">Active</p>
              <p className="text-2xl font-bold">
                {loans.filter((l) => l.status === 'active').length}
              </p>
            </div>
          </div>
        </div>
        <div className="p-4 border rounded-lg">
          <div className="flex items-center gap-2">
            <XCircle className="h-5 w-5 text-red-500" />
            <div>
              <p className="text-sm text-muted-foreground">Overdue</p>
              <p className="text-2xl font-bold">
                {loans.filter((l) => l.status === 'overdue').length}
              </p>
            </div>
          </div>
        </div>
        <div className="p-4 border rounded-lg">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-blue-500" />
            <div>
              <p className="text-sm text-muted-foreground">Closed</p>
              <p className="text-2xl font-bold">
                {loans.filter((l) => l.status === 'closed').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Table columns={columns} data={loans} searchPlaceholder="Search loans..." />
    </div>
  )
}
