import { useState } from 'react'
import { Plus, Edit, Eye } from 'lucide-react'
import { toast } from 'react-toastify'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import { mockBorrowers } from '../../api/mockData'

export default function BorrowerManagement() {
  const [borrowers] = useState(mockBorrowers)
  const [viewingBorrower, setViewingBorrower] = useState(null)

  const columns = [
    { accessorKey: 'id', header: 'ID' },
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'phone', header: 'Phone' },
    { accessorKey: 'email', header: 'Email' },
    {
      accessorKey: 'kycStatus',
      header: 'KYC',
      cell: ({ row }) => (
        <Badge variant={row.original.kycStatus === 'verified' ? 'success' : 'warning'}>
          {row.original.kycStatus}
        </Badge>
      ),
    },
    {
      accessorKey: 'creditScore',
      header: 'Credit Score',
      cell: ({ row }) => (
        <Badge variant={row.original.creditScore > 700 ? 'success' : 'warning'}>
          {row.original.creditScore}
        </Badge>
      ),
    },
    { accessorKey: 'activeLoans', header: 'Active Loans' },
    {
      accessorKey: 'totalBorrowed',
      header: 'Total Borrowed',
      cell: ({ row }) => `₹${row.original.totalBorrowed.toLocaleString()}`,
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <Button size="sm" variant="outline" onClick={() => setViewingBorrower(row.original)}>
          <Eye className="h-4 w-4" />
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Borrower Management</h1>
          <p className="text-muted-foreground">Manage customer profiles and loan history</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Borrower
        </Button>
      </div>

      <Table columns={columns} data={borrowers} searchPlaceholder="Search borrowers..." />

      <Modal
        isOpen={!!viewingBorrower}
        onClose={() => setViewingBorrower(null)}
        title="Borrower Details"
        size="lg"
      >
        {viewingBorrower && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-medium">{viewingBorrower.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{viewingBorrower.phone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{viewingBorrower.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Address</p>
                <p className="font-medium">{viewingBorrower.address}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Credit Score</p>
                <p className="font-medium text-2xl">{viewingBorrower.creditScore}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">KYC Status</p>
                <Badge variant="success">{viewingBorrower.kycStatus}</Badge>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div>
                <p className="text-sm text-muted-foreground">Total Loans</p>
                <p className="text-xl font-bold">{viewingBorrower.totalLoans}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Borrowed</p>
                <p className="text-xl font-bold">₹{viewingBorrower.totalBorrowed.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Repaid</p>
                <p className="text-xl font-bold">₹{viewingBorrower.totalRepaid.toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
