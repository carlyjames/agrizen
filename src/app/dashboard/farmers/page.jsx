'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Input } from '@/components/ui/input'
import {
  Users,
  Plus,
  Eye,
  Mail,
  Phone,
  MapPin,
  Search,
  UserPlus,
  Filter
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import api from '@/lib/axios'
import { toast } from 'sonner'
import Link from 'next/link'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const FarmersSkeleton = () => (
  <div className="space-y-4">
    {[1, 2, 3, 4, 5].map((i) => (
      <Skeleton key={i} className="h-16 w-full" />
    ))}
  </div>
)

const Page = () => {
  const router = useRouter()

  const [farmers, setFarmers] = useState([])
  const [filteredFarmers, setFilteredFarmers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  const fetchFarmers = async () => {
    setIsLoading(true)
    try {
      const response = await api.get('/profile/farmers')
      const usersArray = response.data.data || response.data || []
      // Filter only farmers
      const farmersOnly = usersArray.filter(user => user.role?.toLowerCase() === 'farmer')
      console.log('Farmers data:', farmersOnly)
      setFarmers(farmersOnly)
      setFilteredFarmers(farmersOnly)
    } catch (error) {
      console.error('Error fetching farmers:', error)
      toast.error('Failed to load farmers')
      setFarmers([])
      setFilteredFarmers([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchFarmers()
  }, [])

  // Search functionality
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredFarmers(farmers)
      return
    }

    const filtered = farmers.filter(farmer => {
      const searchLower = searchTerm.toLowerCase()
      return (
        farmer.fullName?.toLowerCase().includes(searchLower) ||
        farmer.name?.toLowerCase().includes(searchLower) ||
        farmer.email?.toLowerCase().includes(searchLower) ||
        farmer.phoneNumber?.toLowerCase().includes(searchLower) ||
        farmer.address?.toLowerCase().includes(searchLower)
      )
    })

    setFilteredFarmers(filtered)
  }, [searchTerm, farmers])

  const getGenderBadge = (gender) => {
    const genderLower = gender?.toLowerCase()
    if (genderLower === 'male') {
      return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Male</Badge>
    } else if (genderLower === 'female') {
      return <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-100">Female</Badge>
    }
    return <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Other</Badge>
  }

  // Get farmer statistics
  const stats = {
    total: farmers.length,
    male: farmers.filter(f => f.gender?.toLowerCase() === 'male').length,
    female: farmers.filter(f => f.gender?.toLowerCase() === 'female').length,
    withLoans: farmers.filter(f => f.hasLoans).length, // Assuming this field exists
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <FarmersSkeleton />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">All Farmers</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage and view all registered farmers
            </p>
          </div>

        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Farmers</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <Users className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input type="text" placeholder="Search by name, email, phone, or address..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10"
          />
        </div>

        {/* Farmers Table */}
        {filteredFarmers.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Users className="h-12 w-12 text-gray-400 mb-4" />
              <p className="text-lg text-gray-600 mb-2">
                {searchTerm ? 'No farmers found matching your search' : 'No farmers registered yet'}
              </p>
              <p className="text-sm text-gray-500 mb-4">
                {searchTerm ? 'Try adjusting your search terms' : 'Add your first farmer to get started'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-gray-50">
                  <TableRow>
                    {/* <TableHead className="font-semibold">ID</TableHead> */}
                    <TableHead className="font-semibold">Name</TableHead>
                    <TableHead className="font-semibold">Email</TableHead>
                    <TableHead className="font-semibold">Phone</TableHead>
                    <TableHead className="font-semibold">State</TableHead>
                    <TableHead className="font-semibold">Role</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFarmers.map((farmer) => (
                    <TableRow key={farmer.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {farmer.fullName || farmer.name || 'N/A'}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          {farmer.email || 'N/A'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          {farmer.phone || 'N/A'}
                        </div>
                      </TableCell>
                      <TableCell>
                        {farmer.state || 'N/A'}
                      </TableCell>
                      <TableCell>
                        {farmer.role || 'N/A'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="p-4 border-t bg-gray-50">
              <p className="text-sm text-gray-600">
                Showing {filteredFarmers.length} of {farmers.length} farmer{farmers.length !== 1 ? 's' : ''}
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

export default Page