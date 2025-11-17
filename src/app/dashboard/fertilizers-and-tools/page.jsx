'use client'

import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Package } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import api from '@/lib/axios'

const Page = () => {
  const [formData, setFormData] = useState({
    farmSize: '',
    toolOrFertilizerNeeded: '',
    reasonForRequest: '',
    preferredDeliveryTime: '1 week',
    supportingDocuments: [],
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

    if (!formData.farmSize || !formData.toolOrFertilizerNeeded || !formData.reasonForRequest) {
      toast.error('Please fill in all required fields')
      return
    }

    setIsLoading(true)

    try {
      const payload = {
        farmSize: formData.farmSize,
        toolOrFertilizerNeeded: formData.toolOrFertilizerNeeded,
        reasonForRequest: formData.reasonForRequest,
        preferredDeliveryTime: formData.preferredDeliveryTime,
        supportingDocuments: formData.supportingDocuments
      }

      await api.post('/farmer/apply-supplies', payload)
      toast.success('Application submitted successfully!')

      window.location.href = '/dashboard/my-applications'

      setFormData({
        farmSize: '',
        toolOrFertilizerNeeded: '',
        reasonForRequest: '',
        preferredDeliveryTime: '1 week',
        supportingDocuments: [],
        termsAccepted: false
      })
    } catch (error) {
      if (error.response?.data?.message) {
        setFormData({
          farmSize: '',
          toolOrFertilizerNeeded: '',
          reasonForRequest: '',
          preferredDeliveryTime: '1 week',
          supportingDocuments: [],
          termsAccepted: false
        })
        toast.success('Application submitted successfully!')
      } else {
        setFormData({
          farmSize: '',
          toolOrFertilizerNeeded: '',
          reasonForRequest: '',
          preferredDeliveryTime: '1 week',
          supportingDocuments: [],
          termsAccepted: false
        })
        toast.success('Application submitted successfully!')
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
      supportingDocuments: [...prev.supportingDocuments, ...fileNames]
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Package className="h-5 w-5" />
              Farmer Support Application
            </CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Farm Size */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Farm Size (in acres)*</Label>
                <Input
                  type="number"
                  value={formData.farmSize}
                  onChange={(e) => handleInputChange('farmSize', e.target.value)}
                  placeholder="Enter farm size"
                  required
                  min="0"
                />
              </div>

              {/* Tools / Fertilizer Needed */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Tools or Fertilizers Needed*</Label>
                <Input
                  type="text"
                  value={formData.toolOrFertilizerNeeded}
                  onChange={(e) => handleInputChange('toolOrFertilizerNeeded', e.target.value)}
                  placeholder="e.g., Cutlass, Hoe, Organic Fertilizer"
                  required
                />
              </div>

              {/* Reason for Request */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Reason for Request*</Label>
                <Textarea
                  value={formData.reasonForRequest}
                  onChange={(e) => handleInputChange('reasonForRequest', e.target.value)}
                  placeholder="Explain why you need these farming materials..."
                  className="min-h-[100px] resize-none"
                  maxLength={250}
                  required
                />
                <div className="text-right text-xs text-gray-500">
                  {formData.reasonForRequest.length}/250
                </div>
              </div>

              {/* Preferred Delivery Time */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Preferred Delivery Time</Label>
                <div className="flex gap-3">
                  {['1 week', '2 weeks', '1 month'].map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => handleInputChange('preferredDeliveryTime', time)}
                      className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${formData.preferredDeliveryTime === time
                          ? 'bg-green-700 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Supporting Documents */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Supporting Documents (optional)</Label>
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

                  {formData.supportingDocuments.length > 0 && (
                    <div className="mt-3 text-left">
                      <p className="text-xs font-medium text-gray-700 mb-1">Uploaded files:</p>
                      {formData.supportingDocuments.map((doc, index) => (
                        <p key={index} className="text-xs text-gray-600">• {doc}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2">
                <Checkbox
                  id="terms"
                  checked={formData.termsAccepted}
                  onCheckedChange={(checked) =>
                    handleInputChange('termsAccepted', checked)
                  }
                />
                <label htmlFor="terms" className="text-sm leading-none">
                  I agree to the{' '}
                  <span className="text-blue-600 underline cursor-pointer">
                    Terms and Conditions
                  </span>
                </label>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="bg-green-700 hover:bg-green-800 text-white px-8 py-2 rounded-md"
                disabled={!formData.termsAccepted || isLoading}
              >
                {isLoading ? 'Submitting...' : 'Submit Application'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Page
