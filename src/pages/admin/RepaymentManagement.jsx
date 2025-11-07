import { useState } from 'react'
import Table from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { mockRepayments } from '../../api/mockData'

export default function RepaymentManagement() {
  const [repayments] = useState(mockRepayments)

  const columns = [
    { accessorKey: 'id', header: 'ID' },
    { accessorKey: 'loanId', header: 'Loan ID' },
    { accessorKey: 'borrower', header: 'Borrower' },
    {
      accessorKey: 'amount',
      header: 'Amount',
      cell: ({ row }) => `₹${row.original.amount.toLocaleString()}`,
    },
    { accessorKey: 'dueDate', header: 'Due Date' },
    {
      accessorKey: 'paymentDate',
      header: 'Payment Date',
      cell: ({ row }) => row.original.paymentDate || '-',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge variant={row.original.status === 'paid' ? 'success' : 'warning'}>
          {row.original.status}
        </Badge>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: () => <Button size="sm">Record Payment</Button>,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Repayment Management</h1>
        <p className="text-muted-foreground">Track and manage loan repayments</p>
      </div>
      <Table columns={columns} data={repayments} />
    </div>
  )
}
