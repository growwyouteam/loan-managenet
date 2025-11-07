import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'react-toastify'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Textarea from '../../components/ui/Textarea'
import { Calculator, CheckCircle } from 'lucide-react'

const loanSchema = z.object({
  customerName: z.string().min(2, 'Name is required'),
  customerPhone: z.string().min(10, 'Valid phone number required'),
  customerEmail: z.string().email('Valid email required'),
  loanAmount: z.string().min(1, 'Amount is required'),
  tenure: z.string().min(1, 'Tenure is required'),
  purpose: z.string().min(5, 'Purpose is required'),
})

export default function ApplyLoan() {
  const [emi, setEmi] = useState(null)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loanSchema),
  })

  const amount = watch('loanAmount')
  const tenure = watch('tenure')

  const calculateEMI = () => {
    if (amount && tenure) {
      const principal = parseFloat(amount)
      const months = parseInt(tenure)
      const rate = 12 / 12 / 100 // 12% annual rate
      const emiValue = (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1)
      setEmi(Math.round(emiValue))
    }
  }

  const onSubmit = (data) => {
    console.log('Loan Application:', data)
    toast.success('Loan application submitted successfully!')
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header - Mobile Optimized */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
          Apply for Loan
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mt-1">Create a new loan application</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Loan Application Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2"
        >
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Loan Application Form</CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 md:space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label className="text-xs md:text-sm font-semibold">Customer Name *</label>
                    <Input {...register('customerName')} placeholder="Enter customer name" />
                    {errors.customerName && (
                      <p className="text-sm text-destructive mt-1">{errors.customerName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs md:text-sm font-semibold">Phone Number *</label>
                    <Input {...register('customerPhone')} placeholder="Enter phone number" />
                    {errors.customerPhone && (
                      <p className="text-sm text-destructive mt-1">{errors.customerPhone.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-xs md:text-sm font-semibold">Email *</label>
                  <Input {...register('customerEmail')} type="email" placeholder="Enter email" />
                  {errors.customerEmail && (
                    <p className="text-sm text-destructive mt-1">{errors.customerEmail.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label className="text-xs md:text-sm font-semibold">Loan Amount *</label>
                    <Input
                      {...register('loanAmount')}
                      type="number"
                      placeholder="Enter amount"
                      onChange={(e) => {
                        register('loanAmount').onChange(e)
                        calculateEMI()
                      }}
                    />
                    {errors.loanAmount && (
                      <p className="text-sm text-destructive mt-1">{errors.loanAmount.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs md:text-sm font-semibold">Tenure (months) *</label>
                    <Select
                      {...register('tenure')}
                      onChange={(e) => {
                        register('tenure').onChange(e)
                        calculateEMI()
                      }}
                    >
                      <option value="">Select tenure</option>
                      <option value="3">3 months</option>
                      <option value="6">6 months</option>
                      <option value="12">12 months</option>
                      <option value="24">24 months</option>
                      <option value="36">36 months</option>
                    </Select>
                    {errors.tenure && (
                      <p className="text-sm text-destructive mt-1">{errors.tenure.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-xs md:text-sm font-semibold">Loan Purpose *</label>
                  <Textarea {...register('purpose')} placeholder="Enter loan purpose" rows={3} />
                  {errors.purpose && (
                    <p className="text-sm text-destructive mt-1">{errors.purpose.message}</p>
                  )}
                </div>

                {/* Mobile: Stack buttons */}
                <div className="flex flex-col md:flex-row gap-2 md:gap-3">
                  <Button type="submit" className="flex-1 h-12 md:h-10 text-sm font-semibold shadow-lg">
                    Submit Application
                  </Button>
                  <Button type="button" variant="outline" onClick={calculateEMI} className="h-12 md:h-10 text-sm font-semibold">
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate EMI
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* EMI Calculator & Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4 md:space-y-6"
        >
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">EMI Calculator</CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6">
              {emi ? (
                <div className="space-y-3 md:space-y-4">
                  <div className="text-center p-5 md:p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                    <p className="text-xs md:text-sm text-white/90 font-medium">Monthly EMI</p>
                    <p className="text-3xl md:text-4xl font-bold text-white mt-2">₹{emi.toLocaleString()}</p>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Principal Amount</span>
                      <span className="font-medium">₹{parseFloat(amount || 0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Interest Rate</span>
                      <span className="font-medium">12% p.a.</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tenure</span>
                      <span className="font-medium">{tenure} months</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="text-muted-foreground">Total Payable</span>
                      <span className="font-bold">₹{(emi * parseInt(tenure || 0)).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  Enter loan amount and tenure to calculate EMI
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Eligibility Criteria</CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6">
              <ul className="space-y-2 md:space-y-3 text-xs md:text-sm">
                <li className="flex items-start gap-2 md:gap-3">
                  <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Valid KYC documents</span>
                </li>
                <li className="flex items-start gap-2 md:gap-3">
                  <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Minimum age 21 years</span>
                </li>
                <li className="flex items-start gap-2 md:gap-3">
                  <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Regular income proof</span>
                </li>
                <li className="flex items-start gap-2 md:gap-3">
                  <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Good credit score</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
