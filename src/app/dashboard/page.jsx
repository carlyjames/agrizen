"use client";

import React, { useEffect, useState, useRef } from 'react';
import PageContainer from '../../components/Layout/PageContainer';
import withAuth from '@/lib/withAuth';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Tabs, TabsContent } from '../../components/ui/tabs';
import { useFarmerData } from '@/hooks/useFarmer';

import {
  Users, ShoppingBasket, Sprout, TrendingUp,
  Package, Calendar, MapPin, DollarSign,
  Plus,
  Phone,
  Download,
  Search,
  Grid
} from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const MetricSkeleton = () => (
  <Card>
    <div className="animate-pulse">
      <div className="p-2 m-2">
        <div className="h-8 w-8 rounded-full bg-gray-200" />
      </div>
      <CardHeader className="pb-2">
        <div className="h-4 w-24 bg-gray-200 rounded" />
      </CardHeader>
      <CardContent>
        <div className="h-8 w-16 bg-gray-200 rounded" />
      </CardContent>
    </div>
  </Card>
);

const getMetricsByRole = (role, data = {}) => {
  const { loans } = data;

  switch (role) {
    case 'admin':
      return [
        { title: 'Total Farmers', count: 0, icon: <Users className='text-blue-500' />, icon_bg: 'bg-blue-100' },
        { title: 'Total Loans', count: 0, icon: <Package className='text-[#1D6502]' />, icon_bg: 'bg-[#1D6502]/10' },
      ];
    case 'farmer':
      return [
        {
          title: 'Loan Status',
          amount: '₦50,000',
          count: loans?.length || 0,
          icon: <Sprout className='text-[#1D6502]' />,
          icon_bg: 'bg-[#1D6502]/10',
          progress: 65, // This should come from API
          totalAmount: 100000,
          paidAmount: 65000,
          url: '/dashboard/my-loans'
        },
      ];
    default:
      return [];
  }
};

function Page() {
  const [user, setUser] = useState(null);
  const [metrics, setMetrics] = useState([]);
  const [isMounted, setIsMounted] = useState(false);
  const prevMetricsRef = useRef([]);

  const { loans, loansLoading } = useFarmerData();

  // Load user from localStorage
  useEffect(() => {
    setIsMounted(true);
    try {
      const userDetails = localStorage.getItem('user');
      if (userDetails) {
        const parsedData = JSON.parse(userDetails);
        setUser(parsedData);
        console.log('User details loaded:', parsedData);
      }
    } catch (error) {
      console.error('Error parsing user details:', error);
    }
  }, []);

  // Update metrics when data changes
  useEffect(() => {
    if (!user?.role || !isMounted) return;

    // Check if we're still loading data for farmers
    if (user.role === 'farmer' && loansLoading) {
      console.log('Still loading loans...');
      return;
    }

    const metricsData = {
      loans: user.role === 'farmer' ? loans : null,
    };

    console.log('Metrics data:', metricsData);

    const updatedMetrics = getMetricsByRole(user.role, metricsData);
    console.log('Updated metrics:', updatedMetrics);

    // Only update if metrics actually changed
    if (JSON.stringify(updatedMetrics) !== JSON.stringify(prevMetricsRef.current)) {
      prevMetricsRef.current = updatedMetrics;
      setMetrics(updatedMetrics);
    }
  }, [user?.role, isMounted, loans, loansLoading]);

  const getSkeletonCount = (role) => {
    switch (role) {
      case 'admin':
        return 4;
      case 'farmer':
        return 1;
      default:
        return 4;
    }
  };

  const isLoading = !isMounted || !user || (user?.role === 'farmer' && loansLoading);

  return (
    <PageContainer scrollable={true}>
      <div className="space-y-2">
        {user?.role === 'farmer' && (
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Welcome back, {user?.fullName || user?.name || 'Farmer'}!
            </h2>
            <p className="text-muted-foreground">
              Here's an overview of your farm activities
            </p>
          </div>
        )}

        {user?.role === 'admin' && (
          <div>
            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
              {user?.fullName || user?.name || 'Admin'}
              <Badge className='bg-[#1D6502]/10 text-[#1D6502]'>
                {user?.role}
              </Badge>
            </h2>
            <p className="text-muted-foreground">
              Manage agricultural programs and farmers
            </p>
          </div>
        )}

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsContent value="overview" className="space-y-4">
            <div className="gap-4 flex flex-col">
              {isLoading ? (
                Array(getSkeletonCount(user?.role)).fill(0).map((_, index) => (
                  <MetricSkeleton key={index} />
                ))
              ) : (
                metrics.map((metric, index) => (
                  <Card key={index} className={`${metric.bg || ''}`}>
                    <CardHeader className="flex flex-row w-full items-center justify-between space-y-0 pb-2 gap-2">
                      <CardTitle className="font-medium flex flex-col gap-2 text-xl">
                        <span className="text-sm text-muted-foreground">{metric.title}</span>
                        <h1 className="text-3xl font-bold">{metric.amount || metric.count}</h1>
                      </CardTitle>
                      <div className={`p-3 rounded-full ${metric.icon_bg} h-max w-max`}>
                        {metric.icon}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {metric.progress !== undefined && (
                        <div className='flex flex-col items-start gap-2'>
                          <p className="text-sm font-medium">Remaining balance</p>
                          <div className='w-full bg-gray-200 h-4 rounded-full overflow-hidden'>
                            <div
                              className='bg-[#1D6502] h-full transition-all duration-300 ease-in-out'
                              style={{ width: `${metric.progress}%` }}
                            />
                          </div>
                          <div className='w-full flex justify-between text-sm'>
                            <span className="text-muted-foreground">{metric.progress}% paid</span>
                            <span className='text-[#1D6502] font-medium'>On Track</span>
                          </div>
                        </div>
                      )}


                      <Link href={metric.url || '#'} className='block w-full'>
                        <Button className='w-full bg-gray-200 hover:bg-gray-300 text-black'>
                          View Details
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            <div className='flex items-center gap-2 text-lg font-bold'>
              <Grid /> <span className='font-bold text-lg'>Quick Actions</span>
            </div>
            {user?.role === 'farmer' && (
              <div className="grid gap-4 md:grid-cols-2">
                <Link href='/dashboard/apply'>
                  <Card className='bg-[#1D6502] hover:bg-[#1D6502] transition-colors cursor-pointer'>
                    <CardHeader>
                      <CardTitle className='flex items-center gap-2 text-white font-bold'>
                        <Plus className='h-5 w-5' /> New Application
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-white">
                      Apply for loans and subsidies to support your farming activities.
                    </CardContent>
                  </Card>
                </Link>

                <Link href='/dashboard/my-loans'>
                  <Card className='bg-yellow-400 hover:bg-yellow-500 transition-colors cursor-pointer'>
                    <CardHeader>
                      <CardTitle className='flex items-center gap-2 text-black font-bold'>
                        <Search className='h-5 w-5' />Track Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-black">
                      Check the status of your applications and requests.
                    </CardContent>
                  </Card>
                </Link>

                <Card className='bg-gray-100 border-2 border-gray-300 hover:border-gray-400 transition-colors cursor-pointer'>
                  <CardHeader>
                    <CardTitle className='flex items-center gap-2 font-bold'>
                      <Download className='h-5 w-5' />Download Forms
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    Get application forms for various programs.
                  </CardContent>
                </Card>

                <Card className='bg-gray-100 border-2 border-gray-300 hover:border-gray-400 transition-colors cursor-pointer'>
                  <CardHeader>
                    <CardTitle className='flex items-center gap-2 font-bold'>
                      <Phone className='h-5 w-5' />Contact Support
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    Get help and support for your farming needs.
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Admin-specific content */}
            {user?.role === 'admin' && (
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Farmer Registrations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      No recent registrations
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Pending Approvals</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      No pending approvals
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}


          </TabsContent>
        </Tabs>
      </div>
    </PageContainer>
  );
}

export default withAuth(Page);