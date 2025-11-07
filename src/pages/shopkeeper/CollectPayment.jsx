import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import { DollarSign, CreditCard, Smartphone, Wallet } from 'lucide-react'
import { db } from '../../lib/db'

export default function CollectPayment() {
  const [selectedLoan, setSelectedLoan] = useState(null)
  const { register, handleSubmit, reset } = useForm()

  const loans = [
    { id: 'LN001', customer: 'Priya Patel', dueAmount: 4442, status: 'due' },
    { id: 'LN002', customer: 'Vikram Singh', dueAmount: 4850, status: 'overdue' },
  ]

  const onSubmit = async (data) => {
    try {
      // Save to IndexedDB for offline support
      await db.payments.add({
        ...data,
        timestamp: new Date().toISOString(),
        synced: false,
      })
      
      toast.success('Payment recorded successfully!')
      reset()
      setSelectedLoan(null)
    } catch (error) {
      toast.error('Failed to record payment')
    }
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header - Mobile Optimized */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Collect Payment
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mt-1">Record customer payments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Payment Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Record Payment</CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 md:space-y-4">
                <div>
                  <label className="text-xs md:text-sm font-semibold">Select Loan</label>
                <Select
                  {...register('loanId')}
                  onChange={(e) => {
                    const loan = loans.find((l) => l.id === e.target.value)
                    setSelectedLoan(loan)
                  }}
                >
                  <option value="">Select loan</option>
                  {loans.map((loan) => (
                    <option key={loan.id} value={loan.id}>
                      {loan.id} - {loan.customer}
                    </option>
                  ))}
                </Select>
              </div>

                {selectedLoan && (
                  <div className="p-4 md:p-5 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg">
                    <p className="text-xs md:text-sm text-white/90 font-medium">Due Amount</p>
                    <p className="text-3xl md:text-4xl font-bold text-white mt-1">₹{selectedLoan.dueAmount.toLocaleString()}</p>
                  </div>
                )}

                <div>
                  <label className="text-xs md:text-sm font-semibold">Payment Amount</label>
                <Input {...register('amount')} type="number" placeholder="Enter amount" />
              </div>

                <div>
                  <label className="text-xs md:text-sm font-semibold">Payment Method</label>
                <Select {...register('method')}>
                  <option value="cash">Cash</option>
                  <option value="upi">UPI</option>
                  <option value="card">Card</option>
                  <option value="wallet">Wallet</option>
                </Select>
              </div>

                <div>
                  <label className="text-xs md:text-sm font-semibold">Transaction ID (Optional)</label>
                <Input {...register('transactionId')} placeholder="Enter transaction ID" />
              </div>

                <Button type="submit" className="w-full h-12 md:h-10 text-sm font-semibold shadow-lg">
                  Record Payment
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Payment Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4 md:space-y-6"
        >
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Payment Methods</CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6">
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="p-4 md:p-5 border-2 border-green-200 dark:border-green-800 rounded-xl text-center hover:bg-green-50 dark:hover:bg-green-900/20 cursor-pointer transition-colors">
                  <DollarSign className="h-7 w-7 md:h-8 md:w-8 mx-auto mb-2 text-green-500" />
                  <p className="text-sm md:text-base font-semibold">Cash</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="p-4 md:p-5 border-2 border-blue-200 dark:border-blue-800 rounded-xl text-center hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer transition-colors">
                  <Smartphone className="h-7 w-7 md:h-8 md:w-8 mx-auto mb-2 text-blue-500" />
                  <p className="text-sm md:text-base font-semibold">UPI</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="p-4 md:p-5 border-2 border-purple-200 dark:border-purple-800 rounded-xl text-center hover:bg-purple-50 dark:hover:bg-purple-900/20 cursor-pointer transition-colors">
                  <CreditCard className="h-7 w-7 md:h-8 md:w-8 mx-auto mb-2 text-purple-500" />
                  <p className="text-sm md:text-base font-semibold">Card</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="p-4 md:p-5 border-2 border-orange-200 dark:border-orange-800 rounded-xl text-center hover:bg-orange-50 dark:hover:bg-orange-900/20 cursor-pointer transition-colors">
                  <Wallet className="h-7 w-7 md:h-8 md:w-8 mx-auto mb-2 text-orange-500" />
                  <p className="text-sm md:text-base font-semibold">Wallet</p>
                </motion.div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Today's Collections</CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6">
              <div className="text-center p-5 md:p-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg">
                <p className="text-xs md:text-sm text-white/90 font-medium">Total Collected</p>
                <p className="text-4xl md:text-5xl font-bold text-white mt-2">₹45,000</p>
                <p className="text-xs md:text-sm text-white/90 mt-2 font-medium">12 payments</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
