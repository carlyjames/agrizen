'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Edit,
  AlertCircle,
  CheckCircle
} from 'lucide-react'
import api from '@/lib/axios'
import { toast } from 'sonner'

const ProfileSkeleton = () => (
  <div className="space-y-6">
    <Skeleton className="h-48 w-full" />
    <Skeleton className="h-64 w-full" />
  </div>
)

const Page = () => {
  const [profile, setProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchProfile = async () => {
    setIsLoading(true)
    try {
      const response = await api.get('/profile')
      const profileData = response.data.data || response.data
      console.log('Profile data:', profileData)
      setProfile(profileData)
    } catch (error) {
      console.error('Error fetching profile:', error)
      toast.error('Failed to load profile')
      setProfile(null)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <ProfileSkeleton />
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <AlertCircle className="h-12 w-12 text-gray-400 mb-4" />
              <p className="text-lg text-gray-600 mb-4">Failed to load profile</p>
              <Button onClick={fetchProfile}>Retry</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Profile</h1>
            <p className="text-sm text-gray-600 mt-1">
              View and manage your profile information
            </p>
          </div>

        </div>

        {/* Profile Header Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-6">
              <div className="h-24 w-24 rounded-full bg-green-100 flex items-center justify-center">
                <User className="h-12 w-12 text-green-700" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">
                    {profile.fullName || profile.name || 'N/A'}
                  </h2>
                  <Badge className="bg-green-100 text-green-800 capitalize">
                    {profile.role || 'Farmer'}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">{profile.email || 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span className="text-sm">{profile.phone || profile.phoneNumber || 'N/A'}</span>
                  </div>
                  {profile.state && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{profile.state}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Full Name</p>
                <p className="text-base">{profile.fullName || profile.name || 'N/A'}</p>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Email Address</p>
                <p className="text-base">{profile.email || 'N/A'}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Phone Number</p>
                <p className="text-base">{profile.phone || profile.phoneNumber || 'N/A'}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">State</p>
                <p className="text-base">{profile.state || 'N/A'}</p>
              </div>

              {profile.nationalId && (
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">National ID</p>
                  <p className="text-base">{profile.nationalId}</p>
                </div>
              )}

              {profile.role && (
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Role</p>
                  <p className="text-base capitalize">{profile.role}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Account Information */}
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {profile.id && (
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">User ID</p>
                  <p className="text-xs break-all text-gray-700">{profile.id}</p>
                </div>
              )}

              {profile.createdAt && (
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Member Since</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <p className="text-base">{formatDate(profile.createdAt)}</p>
                  </div>
                </div>
              )}

              {profile.updatedAt && (
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Last Updated</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <p className="text-base">{formatDate(profile.updatedAt)}</p>
                  </div>
                </div>
              )}

              {profile.status && (
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Account Status</p>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <p className="text-base capitalize">{profile.status}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Additional Information */}
        {(profile.farmSize || profile.location || profile.crops) && (
          <Card>
            <CardHeader>
              <CardTitle>Farming Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profile.farmSize && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Farm Size</p>
                    <p className="text-base">{profile.farmSize}</p>
                  </div>
                )}

                {profile.location && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Farm Location</p>
                    <p className="text-base">{profile.location}</p>
                  </div>
                )}

                {profile.crops && (
                  <div className="md:col-span-2">
                    <p className="text-sm font-medium text-gray-600 mb-1">Crops</p>
                    <p className="text-base">{profile.crops}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default Page