import { useState } from 'react'
import { CheckCircle, XCircle, Eye } from 'lucide-react'
import { toast } from 'react-toastify'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'

export default function KYCVerification() {
  const [kycRequests, setKycRequests] = useState([
    { id: 1, name: 'Priya Patel', type: 'Borrower', documents: 'Aadhaar, PAN', status: 'pending' },
    { id: 2, name: 'Sharma Mobiles', type: 'Shopkeeper', documents: 'GST, PAN', status: 'pending' },
  ])

  const columns = [
    { accessorKey: 'id', header: 'ID' },
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'type', header: 'Type' },
    { accessorKey: 'documents', header: 'Documents' },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge variant={row.original.status === 'verified' ? 'success' : 'warning'}>
          {row.original.status}
        </Badge>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleVerify(row.original.id, 'verified')}
          >
            <CheckCircle className="h-4 w-4 text-green-500" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleVerify(row.original.id, 'rejected')}
          >
            <XCircle className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      ),
    },
  ]

  const handleVerify = (id, status) => {
    setKycRequests(kycRequests.map((k) => (k.id === id ? { ...k, status } : k)))
    toast.success(`KYC ${status}`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">KYC Verification</h1>
        <p className="text-muted-foreground">Review and verify customer documents</p>
      </div>
      <Table columns={columns} data={kycRequests} />
    </div>
  )
}
