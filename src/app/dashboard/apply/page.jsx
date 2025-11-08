'use client'

import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CreditCard } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import api from '@/lib/axios'

const Page = () => {
  const [formData, setFormData] = useState({
    amount: '',
    purposeOfLoan: '',
    repaymentDuration: '1 - week',
    preferredPaymentMethod: '1 - week',
    collateralDocuments: [],
    termsAccepted: false
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.termsAccepted) {
      toast.error('Please accept the terms and conditions')
      return
    }

    if (!formData.amount || !formData.purposeOfLoan) {
      toast.error('Please fill in all required fields')
      return
    }

    setIsLoading(true)

    try {
      const payload = {
        amount: parseInt(formData.amount),
        purposeOfLoan: formData.purposeOfLoan,
        repaymentDuration: formData.repaymentDuration,
        preferredPaymentMethod: formData.preferredPaymentMethod,
        collateralDocuments: formData.collateralDocuments
      }

      const response = await api.post('/loan', payload)
      toast.success('Loan application submitted successfully!')
      window.location.href = '/dashboard/my-loans'
      // Reset form
      setFormData({
        amount: '',
        purposeOfLoan: '',
        repaymentDuration: '1 - week',
        preferredPaymentMethod: '1 - week',
        collateralDocuments: [],
        termsAccepted: false
      })
    } catch (error) {
      if (error.response?.data?.data && Array.isArray(error.response.data.data)) {
        error.response.data.data.forEach((err) => {
          if (err.message && Array.isArray(err.message)) {
            err.message.forEach((msg) => toast.error(msg))
          }
        })
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message)
      } else {
        toast.error('Failed to submit loan application')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleDocumentUpload = (e) => {
    const files = Array.from(e.target.files || [])
    const fileNames = files.map(file => file.name)
    setFormData(prev => ({
      ...prev,
      collateralDocuments: [...prev.collateralDocuments, ...fileNames]
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <CreditCard className="h-5 w-5" />
              Loan Application Form
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Amount */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Loan Amount (₦)*
                </Label>
                <Input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => handleInputChange('amount', e.target.value)}
                  placeholder="Enter loan amount"
                  required
                  min="0"
                />
              </div>

              {/* Purpose of Loan */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Purpose of Loan / Expected Use*
                </Label>
                <Textarea
                  value={formData.purposeOfLoan}
                  onChange={(e) => handleInputChange('purposeOfLoan', e.target.value)}
                  placeholder="Enter purpose of loan..."
                  className="min-h-[100px] resize-none"
                  maxLength={250}
                  required
                />
                <div className="text-right text-xs text-gray-500">
                  {formData.purposeOfLoan.length}/250
                </div>
              </div>

              {/* Repayment Duration */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Repayment Duration</Label>
                <div className="flex gap-3">
                  {['1 - week', '1 - Month', 'Otherwise?'].map((duration) => (
                    <button
                      key={duration}
                      type="button"
                      onClick={() => handleInputChange('repaymentDuration', duration)}
                      className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                        formData.repaymentDuration === duration
                          ? 'bg-green-700 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {duration}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferred Payment Method */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Preferred Payment Method
                </Label>
                <p className="text-sm text-gray-600">Bank Transfer</p>
              </div>

              {/* Collateral Documents */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Collateral Documents (Optional)
                </Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    id="documents"
                    multiple
                    onChange={handleDocumentUpload}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  />
                  <label
                    htmlFor="documents"
                    className="cursor-pointer text-sm text-gray-600 hover:text-gray-900"
                  >
                    Click to upload documents
                  </label>
                  {formData.collateralDocuments.length > 0 && (
                    <div className="mt-3 text-left">
                      <p className="text-xs font-medium text-gray-700 mb-1">
                        Uploaded files:
                      </p>
                      {formData.collateralDocuments.map((doc, index) => (
                        <p key={index} className="text-xs text-gray-600">
                          • {doc}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Preferred Delivery Date */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Preferred Delivery Date
                </Label>
                <div className="flex gap-3">
                  {['1 - week', '1 - Month', 'Otherwise?'].map((date) => (
                    <button
                      key={date}
                      type="button"
                      onClick={() => handleInputChange('preferredPaymentMethod', date)}
                      className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                        formData.preferredPaymentMethod === date
                          ? 'bg-green-700 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-start gap-2">
                <Checkbox
                  id="terms"
                  checked={formData.termsAccepted}
                  onCheckedChange={(checked) => 
                    handleInputChange('termsAccepted', checked)
                  }
                />
                <label
                  htmlFor="terms"
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  I have read all{' '}
                  <span className="text-blue-600 underline cursor-pointer">
                    Terms and Conditions
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="bg-green-700 hover:bg-green-800 text-white px-8 py-2 rounded-md"
                disabled={!formData.termsAccepted || isLoading}
              >
                {isLoading ? 'Submitting...' : 'Submit'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Page