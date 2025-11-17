'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { 
  DollarSign, 
  CreditCard,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Trash2,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import api from '@/lib/axios'
import { toast } from 'sonner'
import Link from 'next/link'
import PageContainer from '@/components/Layout/PageContainer'

const LoansSkeleton = () => (
  <div className="space-y-4">
    {[1, 2, 3].map((i) => (
      <Skeleton key={i} className="h-32 w-full" />
    ))}
  </div>
)

const Page = () => {
  const router = useRouter()
  
  const [loans, setLoans] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedLoan, setSelectedLoan] = useState(null)
  const [actionType, setActionType] = useState(null) // 'approve', 'reject', 'delete'
  const [isActionLoading, setIsActionLoading] = useState(false)

  const fetchLoans = async () => {
    setIsLoading(true)
    try {
      const response = await api.get('/loan')
      const loansArray = response.data.data || []
      console.log('Loans data:', loansArray)
      setLoans(loansArray)
    } catch (error) {
      console.error('Error fetching loans:', error)
      toast.error('Failed to load loans')
      setLoans([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchLoans()
  }, [])

  const handleApprove = async (loanId) => {
    setIsActionLoading(true)
    try {
      await api.patch(`/loan/${loanId}/approve`)
      toast.success('Loan approved successfully')
      fetchLoans() // Refresh the list
      setSelectedLoan(null)
    } catch (error) {
      console.error('Error approving loan:', error)
      if (error.response?.data?.message) {
        toast.error(error.response.data.message)
      } else {
        toast.error('Failed to approve loan')
      }
    } finally {
      setIsActionLoading(false)
    }
  }

  const handleReject = async (loanId) => {
    setIsActionLoading(true)
    try {
      await api.patch(`/loan/${loanId}/reject`)
      toast.success('Loan rejected successfully')
      fetchLoans() // Refresh the list
      setSelectedLoan(null)
    } catch (error) {
      console.error('Error rejecting loan:', error)
      if (error.response?.data?.message) {
        toast.error(error.response.data.message)
      } else {
        toast.error('Failed to reject loan')
      }
    } finally {
      setIsActionLoading(false)
    }
  }

  const handleDelete = async (loanId) => {
    setIsActionLoading(true)
    try {
      await api.delete(`/loan/${loanId}`)
      toast.success('Loan deleted successfully')
      fetchLoans() // Refresh the list
      setSelectedLoan(null)
    } catch (error) {
      console.error('Error deleting loan:', error)
      if (error.response?.data?.message) {
        toast.error(error.response.data.message)
      } else {
        toast.error('Failed to delete loan')
      }
    } finally {
      setIsActionLoading(false)
    }
  }

  const openConfirmDialog = (loan, action) => {
    setSelectedLoan(loan)
    setActionType(action)
  }

  const closeConfirmDialog = () => {
    setSelectedLoan(null)
    setActionType(null)
  }

  const confirmAction = () => {
    if (!selectedLoan) return

    switch (actionType) {
      case 'approve':
        handleApprove(selectedLoan.id)
        break
      case 'reject':
        handleReject(selectedLoan.id)
        break
      case 'delete':
        handleDelete(selectedLoan.id)
        break
      default:
        closeConfirmDialog()
    }
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: <Clock className="h-3 w-3" /> },
      approved: { color: 'bg-green-100 text-green-800', icon: <CheckCircle className="h-3 w-3" /> },
      rejected: { color: 'bg-red-100 text-red-800', icon: <XCircle className="h-3 w-3" /> },
      disbursed: { color: 'bg-blue-100 text-blue-800', icon: <CheckCircle className="h-3 w-3" /> },
      completed: { color: 'bg-purple-100 text-purple-800', icon: <CheckCircle className="h-3 w-3" /> },
      default: { color: 'bg-gray-100 text-gray-800', icon: <AlertCircle className="h-3 w-3" /> }
    }

    const config = statusConfig[status?.toLowerCase()] || statusConfig.default
    
    return (
      <Badge className={`${config.color} flex items-center gap-1 capitalize`}>
        {config.icon}
        {status}
      </Badge>
    )
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  // Get loan statistics
  const stats = {
    total: loans.length,
    pending: loans.filter(l => l.status === 'pending').length,
    approved: loans.filter(l => l.status === 'approved').length,
    rejected: loans.filter(l => l.status === 'rejected').length,
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <LoansSkeleton />
        </div>
      </div>
    )
  }

  return (
    <PageContainer scrollable={true} className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Loan Management</h1>
            <p className="text-sm text-gray-600 mt-1">
              Review and manage all loan applications
            </p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Loans</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <CreditCard className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-2xl font-bold">{stats.pending}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Approved</p>
                  <p className="text-2xl font-bold">{stats.approved}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Rejected</p>
                  <p className="text-2xl font-bold">{stats.rejected}</p>
                </div>
                <XCircle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Loans List */}
        {loans.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <AlertCircle className="h-12 w-12 text-gray-400 mb-4" />
              <p className="text-lg text-gray-600 mb-2">No loans found</p>
              <p className="text-sm text-gray-500">
                Loan applications will appear here
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {loans.map((loan) => (
              <Card key={loan.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">
                            {formatCurrency(loan.amount)}
                          </h3>
                          {getStatusBadge(loan.status)}
                        </div>
                        <p className="text-xs text-gray-600 mb-3">
                          ID: {loan.id}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs text-gray-500">Purpose</p>
                            <p className="text-sm font-medium">
                              {loan.purposeOfLoan || 'Not specified'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Repayment Duration</p>
                            <p className="text-sm font-medium">
                              {loan.repaymentDuration || 'N/A'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Farmer ID</p>
                            <p className="text-xs font-medium break-all">
                              {loan.user.fullName || 'N/A'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Applied On</p>
                            <p className="text-sm font-medium">
                              {loan.createdAt ? formatDate(loan.createdAt) : 'N/A'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 flex-wrap">
                      {loan.status === 'pending' && (
                        <>
                          <Button variant="default" size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => openConfirmDialog(loan, 'approve')} >
                            Approve
                          </Button>

                          <Button variant="destructive" size="sm" onClick={() => openConfirmDialog(loan, 'reject')} >
                            Reject
                          </Button>
                        </>
                      )}

                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => openConfirmDialog(loan, 'delete')} >
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Confirmation Dialog */}
        <AlertDialog open={!!selectedLoan} onOpenChange={closeConfirmDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {actionType === 'approve' && 'Approve Loan Application'}
                {actionType === 'reject' && 'Reject Loan Application'}
                {actionType === 'delete' && 'Delete Loan Application'}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {actionType === 'approve' && (
                  <>
                    Are you sure you want to approve this loan application for{' '}
                    <strong>{formatCurrency(selectedLoan?.amount || 0)}</strong>?
                    This action will notify the farmer.
                  </>
                )}
                {actionType === 'reject' && (
                  <>
                    Are you sure you want to reject this loan application for{' '}
                    <strong>{formatCurrency(selectedLoan?.amount || 0)}</strong>?
                    The farmer will be notified of the rejection.
                  </>
                )}
                {actionType === 'delete' && (
                  <>
                    Are you sure you want to delete this loan application? This action cannot be undone.
                  </>
                )}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isActionLoading}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmAction}
                disabled={isActionLoading}
                className={
                  actionType === 'approve'
                    ? 'bg-green-600 hover:bg-green-700'
                    : actionType === 'reject' || actionType === 'delete'
                    ? 'bg-red-600 hover:bg-red-700'
                    : ''
                }
              >
                {isActionLoading ? 'Processing...' : 'Confirm'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </PageContainer >
  )
}

export default Page