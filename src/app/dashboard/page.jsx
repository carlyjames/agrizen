"use client";

import React, { useEffect, useState, useRef } from 'react';
import PageContainer from '../../components/Layout/PageContainer';
import withAuth from '@/lib/withAuth';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Tabs, TabsContent } from '../../components/ui/tabs';
import { useFarmerData } from '@/hooks/useFarmer';
import { useAdmin } from '@/hooks/useAdmin';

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
  const { totalLoans, generalLoans } = data;
  
  // Extract loan data correctly from the nested structure
  const loanData = totalLoans?.data?.[0] || {};
  const loanAmount = parseFloat(loanData.totalLoanAmount) || 0;
  const loanCount = parseInt(loanData.totalLoanCount) || 0;
  const loanStatus = loanData.status || 'N/A';

  const generalLoanCount = generalLoans?.meta?.total
  
  console.log('Extracted loan data:', { loanAmount, loanCount, loanStatus });
  console.log('Extracted general data:', { generalLoanCount });

  switch (role) {
    case 'admin':
      return [
        { 
          title: 'Total Farmers', 
          count: 3, 
          icon: <Users className='text-blue-500' />, 
          icon_bg: 'bg-blue-100' 
        },
        { 
          title: 'Total Loans', 
          count: generalLoanCount, 
          amount: loanAmount,
          icon: <Package className='text-[#1D6502]' />, 
          icon_bg: 'bg-[#1D6502]/10' 
        },
      ];
    case 'farmer':
      return [
        {
          title: 'Loan Status',
          amount: loanAmount,
          count: loanCount,
          status: loanStatus,
          icon: <Sprout className='text-[#1D6502]' />,
          icon_bg: 'bg-[#1D6502]/10',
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

  const { totalLoans, totalLoansLoading } = useFarmerData();
    const { generalLoans, generalLoansLoading } = useAdmin();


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

    if (user.role === 'farmer' && totalLoansLoading) {
      console.log('Still loading loans...');
      return;
    }
    if (user.role === 'admin' && generalLoansLoading) {
      console.log('Still loading loans...');
      return;
    }

    console.log('Total loans data:', totalLoans);

    const metricsData = {
      totalLoans: totalLoans,
      generalLoans: generalLoans,

    };

    const updatedMetrics = getMetricsByRole(user.role, metricsData);
    console.log('Updated metrics:', updatedMetrics);

    // Only update if metrics actually changed
    if (JSON.stringify(updatedMetrics) !== JSON.stringify(prevMetricsRef.current)) {
      prevMetricsRef.current = updatedMetrics;
      setMetrics(updatedMetrics);
    }
  }, [user?.role, isMounted, totalLoans, totalLoansLoading, generalLoans]);

  const getSkeletonCount = (role) => {
    switch (role) {
      case 'admin':
        return 2;
      case 'farmer':
        return 1;
      default:
        return 4;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount || 0)
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      'pending': { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Pending' },
      'approved': { bg: 'bg-green-100', text: 'text-green-700', label: 'Approved' },
      'rejected': { bg: 'bg-red-100', text: 'text-red-700', label: 'Rejected' },
      'disbursed': { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Disbursed' },
    };

    const config = statusConfig[status?.toLowerCase()] || { 
      bg: 'bg-gray-100', 
      text: 'text-gray-700', 
      label: status || 'N/A' 
    };

    return (
      <Badge className={`${config.bg} ${config.text} hover:${config.bg}`}>
        {config.label}
      </Badge>
    );
  };

  const isLoading = !isMounted || !user || (user?.role === 'farmer' && totalLoansLoading)|| (user?.role === 'admin' && generalLoansLoading);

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
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{metric.title}</span>
                          {metric.status && getStatusBadge(metric.status)}
                        </div>
                        {user?.role === 'farmer' && (
                        <h1 className="text-3xl font-bold">{formatCurrency(metric.amount)}</h1>
                        )}
                        {metric.count > 0 && (
                          <span className="text-sm text-muted-foreground font-normal">
                            {metric.count} 
                          </span>
                        )}
                      </CardTitle>
                      <div className={`p-3 rounded-full ${metric.icon_bg} h-max w-max`}>
                        {metric.icon}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {metric.url && (
                        <Link href={metric.url} className='block w-full'>
                          <Button className='w-full bg-gray-200 hover:bg-gray-300 text-black'>
                            View Details
                          </Button>
                        </Link>
                      )}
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
                  <Card className='bg-[#1D6502] hover:bg-[#1D6502]/90 transition-colors cursor-pointer'>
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
                <Link href='/dashboard/apply'>
                  <Card className='bg-[#1D6502] hover:bg-[#1D6502]/90 transition-colors cursor-pointer'>
                    <CardHeader>
                      <CardTitle className='flex items-center gap-2 text-white font-bold'>
                        <Users className='h-5 w-5' /> Manage all farmers
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-white">
                      View all manage all farmers
                    </CardContent>
                  </Card>
                </Link>

                <Link href='/dashboard/my-loans'>
                  <Card className='bg-yellow-400 hover:bg-yellow-500 transition-colors cursor-pointer'>
                    <CardHeader>
                      <CardTitle className='flex items-center gap-2 text-black font-bold'>
                        <Search className='h-5 w-5' /> Manage Loan applications
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-black">
                      View and mange loan applications
                    </CardContent>
                  </Card>
                </Link>
              </div>
            )}

          </TabsContent>
        </Tabs>
      </div>
    </PageContainer>
  );
}

export default withAuth(Page);