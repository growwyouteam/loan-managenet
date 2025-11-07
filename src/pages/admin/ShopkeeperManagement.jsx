import { useState } from 'react'
import { Plus, Edit, Eye, Mail, CheckCircle, XCircle } from 'lucide-react'
import { toast } from 'react-toastify'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import { useForm } from 'react-hook-form'
import { mockShopkeepers } from '../../api/mockData'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'

export default function ShopkeeperManagement() {
  const [shopkeepers, setShopkeepers] = useState(mockShopkeepers)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [viewingShopkeeper, setViewingShopkeeper] = useState(null)
  const [editingShopkeeper, setEditingShopkeeper] = useState(null)

  const { register, handleSubmit, reset, setValue } = useForm()

  const columns = [
    {
      accessorKey: 'id',
      header: 'ID',
    },
    {
      accessorKey: 'name',
      header: 'Shop Name',
    },
    {
      accessorKey: 'owner',
      header: 'Owner',
    },
    {
      accessorKey: 'phone',
      header: 'Phone',
    },
    {
      accessorKey: 'kycStatus',
      header: 'KYC Status',
      cell: ({ row }) => (
        <Badge
          variant={
            row.original.kycStatus === 'verified'
              ? 'success'
              : row.original.kycStatus === 'pending'
              ? 'warning'
              : 'destructive'
          }
        >
          {row.original.kycStatus}
        </Badge>
      ),
    },
    {
      accessorKey: 'activeLoans',
      header: 'Active Loans',
    },
    {
      accessorKey: 'creditLimit',
      header: 'Credit Limit',
      cell: ({ row }) => `₹${row.original.creditLimit.toLocaleString()}`,
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setViewingShopkeeper(row.original)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEdit(row.original)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          {row.original.kycStatus === 'pending' && (
            <>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleKYCAction(row.original.id, 'verified')}
              >
                <CheckCircle className="h-4 w-4 text-green-500" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleKYCAction(row.original.id, 'rejected')}
              >
                <XCircle className="h-4 w-4 text-red-500" />
              </Button>
            </>
          )}
        </div>
      ),
    },
  ]

  const handleEdit = (shopkeeper) => {
    setEditingShopkeeper(shopkeeper)
    setValue('name', shopkeeper.name)
    setValue('owner', shopkeeper.owner)
    setValue('email', shopkeeper.email)
    setValue('phone', shopkeeper.phone)
    setValue('creditLimit', shopkeeper.creditLimit)
    setIsModalOpen(true)
  }

  const handleKYCAction = (id, status) => {
    setShopkeepers(
      shopkeepers.map((s) => (s.id === id ? { ...s, kycStatus: status } : s))
    )
    toast.success(`KYC ${status === 'verified' ? 'approved' : 'rejected'} successfully`)
  }

  const onSubmit = (data) => {
    if (editingShopkeeper) {
      setShopkeepers(
        shopkeepers.map((s) =>
          s.id === editingShopkeeper.id ? { ...s, ...data } : s
        )
      )
      toast.success('Shopkeeper updated successfully')
    } else {
      setShopkeepers([
        ...shopkeepers,
        {
          id: shopkeepers.length + 1,
          ...data,
          kycStatus: 'pending',
          totalLoans: 0,
          activeLoans: 0,
          availableCredit: data.creditLimit,
          status: 'active',
        },
      ])
      toast.success('Shopkeeper created successfully')
    }
    setIsModalOpen(false)
    setEditingShopkeeper(null)
    reset()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Shopkeeper Management</h1>
          <p className="text-muted-foreground">Manage merchant accounts and credit limits</p>
        </div>
        <Button
          onClick={() => {
            setEditingShopkeeper(null)
            reset()
            setIsModalOpen(true)
          }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Shopkeeper
        </Button>
      </div>

      <Table columns={columns} data={shopkeepers} searchPlaceholder="Search shopkeepers..." />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingShopkeeper(null)
          reset()
        }}
        title={editingShopkeeper ? 'Edit Shopkeeper' : 'Add New Shopkeeper'}
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit(onSubmit)}>
              {editingShopkeeper ? 'Update' : 'Create'}
            </Button>
          </>
        }
      >
        <form className="space-y-4">
          <div>
            <label className="text-sm font-medium">Shop Name</label>
            <Input {...register('name')} placeholder="Enter shop name" />
          </div>
          <div>
            <label className="text-sm font-medium">Owner Name</label>
            <Input {...register('owner')} placeholder="Enter owner name" />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input {...register('email')} type="email" placeholder="Enter email" />
          </div>
          <div>
            <label className="text-sm font-medium">Phone</label>
            <Input {...register('phone')} placeholder="Enter phone number" />
          </div>
          <div>
            <label className="text-sm font-medium">Credit Limit</label>
            <Input
              {...register('creditLimit')}
              type="number"
              placeholder="Enter credit limit"
            />
          </div>
        </form>
      </Modal>

      {/* View Details Modal */}
      <Modal
        isOpen={!!viewingShopkeeper}
        onClose={() => setViewingShopkeeper(null)}
        title="Shopkeeper Details"
        size="lg"
      >
        {viewingShopkeeper && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Shop Name</p>
                <p className="font-medium">{viewingShopkeeper.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Owner</p>
                <p className="font-medium">{viewingShopkeeper.owner}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{viewingShopkeeper.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{viewingShopkeeper.phone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">KYC Status</p>
                <Badge
                  variant={
                    viewingShopkeeper.kycStatus === 'verified' ? 'success' : 'warning'
                  }
                >
                  {viewingShopkeeper.kycStatus}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge variant="success">{viewingShopkeeper.status}</Badge>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Total Loans</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{viewingShopkeeper.totalLoans}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Active Loans</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{viewingShopkeeper.activeLoans}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Credit Limit</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">
                    ₹{viewingShopkeeper.creditLimit.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
