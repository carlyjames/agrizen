import { AlertModal } from '../ui/alert-modal';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from '../ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Edit, MoreHorizontal, Trash, Ban, CircleCheckBig, UserRoundXIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from '../ui/use-toast';
import { cn } from '../../lib/utils';
import { handleDeactivate, handleActivate, handleDelete, handleSuspend, updateAdminStatus } from './cell-actions';

export const CellAction = ({ phone_number, status, name, entityType, refetch, onStatusChange }) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [reasonModalOpen, setReasonModalOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [actionType, setActionType] = useState('');
  const [header, setHeader] = useState('');
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const router = useRouter();

  // Normalize status to handle both boolean and string values
  const normalizeStatus = (status) => {
    if (typeof status === 'boolean') {
      return status ? 'ACTIVE' : 'INACTIVE';
    }
    if (typeof status === 'string') {
      return status.toUpperCase();
    }
    return 'INACTIVE';
  };

  const currentStatus = normalizeStatus(status);

  const invalidateAllRelatedQueries = async (entityType, action) => {
    const queries = [];

    queries.push([entityType]);

    if (entityType === 'seller') {
      queries.push(['sellers']);
      queries.push(['seller-list']);
      queries.push(['seller-data']);
      queries.push(['active-sellers']);
      queries.push(['inactive-sellers']);
    } else if (entityType === 'admin') {
      queries.push(['admins']);
      queries.push(['admin-list']);
      queries.push(['admin-data']);
      queries.push(['active-admins']);
      queries.push(['inactive-admins']);
    }

    queries.push(['dashboard-stats']);
    queries.push(['user-metrics']);
    queries.push(['status-counts']);
    queries.push(['recent-activities']);

    try {
      await Promise.all(
        queries.map(queryKey =>
          queryClient.invalidateQueries({ queryKey })
        )
      );

      const criticalQueries = [[entityType], [`${entityType}s`], ['dashboard-stats']];
      await Promise.all(
        criticalQueries.map(queryKey =>
          queryClient.refetchQueries({
            queryKey,
            type: 'active'
          })
        )
      );

      console.log(`Successfully invalidated queries after ${action} for ${entityType}`);
    } catch (error) {
      // console.error('Error invalidating queries:', error);
    }
  };

  const deactivateEntity = async (phone_number, reason) => {
    setLoading(true);
    let result;
    try {
      if (entityType === 'seller') {
        result = await handleDeactivate(phone_number, reason);
      } else if (entityType === 'admin') {
        result = await updateAdminStatus(phone_number, false, reason);
      }
      if (result?.status === 'success') {
        await invalidateAllRelatedQueries(entityType, 'Deactivate');
        // Call the onStatusChange prop if provided
        if (onStatusChange) {
          onStatusChange(false);
        }
        // Call refetch if provided
        if (refetch) {
          refetch();
        }
        router.refresh();
        toast({ 
          description: result.message || 'User deactivated successfully', 
          variant: 'default' 
        });
      } else {
        toast({ 
          description: result?.message || 'Failed to deactivate user', 
          variant: 'destructive' 
        });
      }
    } catch (error) {
      // console.error('Error deactivating entity:', error);
      toast({ 
        description: 'An unexpected error occurred. Please try again.', 
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }
    return result;
  };

  // Enhanced function to handle activating the entity
  const activateEntity = async (phone_number, reason) => {
    setLoading(true);
    let result;

    try {
      if (entityType === 'seller') {
        result = await handleActivate(phone_number, reason);
      } else if (entityType === 'admin') {
        result = await updateAdminStatus(phone_number, true, reason);
      }

      if (result?.status === 'success') {
        await invalidateAllRelatedQueries(entityType, 'Activate');
        // Call the onStatusChange prop if provided
        if (onStatusChange) {
          onStatusChange(true);
        }
        // Call refetch if provided
        if (refetch) {
          refetch();
        }
        router.refresh();
        toast({ 
          description: result.message || 'User activated successfully', 
          variant: 'default' 
        });
      } else {
        toast({ 
          description: result?.message || 'Failed to activate user', 
          variant: 'destructive' 
        });
      }
    } catch (error) {
      // console.error('Error activating entity:', error);
      toast({ 
        description: 'An unexpected error occurred. Please try again.', 
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }

    return result;
  };

  // Enhanced function to handle suspending the entity with reason
  const suspendEntity = async (phone_number, reason) => {
    setLoading(true);
    let result;

    try {
      if (entityType === 'seller') {
        result = await handleSuspend(phone_number, reason);
      } else if (entityType === 'admin') {
        result = await updateAdminStatus(phone_number, false, reason, 'suspend');
      }

      if (result?.status === 'success') {
        await invalidateAllRelatedQueries(entityType, 'Suspend');
        // Call the onStatusChange prop if provided
        if (onStatusChange) {
          onStatusChange(false);
        }
        // Call refetch if provided
        if (refetch) {
          refetch();
        }
        router.refresh();
        toast({ 
          description: result.message || 'User suspended successfully', 
          variant: 'default' 
        });
      } else {
        toast({ 
          description: result?.message || 'Failed to suspend user', 
          variant: 'destructive' 
        });
      }
    } catch (error) {
      // console.error('Error suspending entity:', error);
      toast({ 
        description: 'An unexpected error occurred. Please try again.', 
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }

    return result;
  };

  // Enhanced function to handle deleting a seller
  const deleteEntity = async (phone_number) => {
    setLoading(true);
    let result;

    try {
      if (entityType === 'seller') {
        result = await handleDelete(phone_number);

        if (result?.status === 'success') {
          await invalidateAllRelatedQueries(entityType, 'Delete');
          // Call refetch if provided
          if (refetch) {
            refetch();
          }
          router.refresh();
          toast({ 
            description: result.message || 'User deleted successfully', 
            variant: 'default' 
          });
        } else {
          toast({ 
            description: result?.message || 'Failed to delete user', 
            variant: 'destructive' 
          });
        }
      }
    } catch (error) {
      // console.error('Error deleting entity:', error);
      toast({ 
        description: 'An unexpected error occurred. Please try again.', 
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }

    return result;
  };

  // Handle simple confirmation for actions that don't need reasons
  const onSimpleConfirm = async () => {
    try {
      if (actionType === 'Delete' && entityType === 'seller') {
        await deleteEntity(phone_number);
      }
    } catch (error) {
      toast({ 
        description: 'An unexpected error occurred', 
        variant: 'destructive' 
      });
    } finally {
      setOpen(false);
    }
  };

  // Handle confirmation for actions that require reasons
  const onReasonConfirm = async () => {
    if (!reason.trim()) {
      toast({ 
        description: 'Please provide a reason', 
        variant: 'destructive' 
      });
      return;
    }

    try {
      let result;
      if (actionType === 'Deactivate') {
        result = await deactivateEntity(phone_number, reason.trim());
      } else if (actionType === 'Activate') {
        result = await activateEntity(phone_number, reason.trim());
      } else if (actionType === 'Suspend') {
        result = await suspendEntity(phone_number, reason.trim());
      }
    } catch (error) {
      toast({ 
        description: 'An unexpected error occurred', 
        variant: 'destructive' 
      });
    } finally {
      setReasonModalOpen(false);
      setReason('');
    }
  };

  const onReasonClose = () => {
    setReasonModalOpen(false);
    setReason('');
  };

  const actionRequiresReason = (action) => {
    return ['Activate', 'Deactivate', 'Suspend'].includes(action);
  };

  const getActionButtonProps = (action) => {
    switch (action) {
      case 'Activate':
        return { text: 'Activate Account', className: 'bg-green hover:bg-green' };
      case 'Deactivate':
        return { text: 'Deactivate Account', className: 'bg-red hover:bg-red' };
      case 'Suspend':
        return { text: 'Suspend Account', className: 'bg-orange-600 hover:bg-orange-700' };
      default:
        return { text: 'Confirm Action', className: 'bg-gray-600 hover:bg-gray-700' };
    }
  };

  const getActionIcon = (action) => {
    switch (action) {
      case 'Activate':
        return <CircleCheckBig className="h-5 w-5 text-green" />;
      case 'Deactivate':
        return <Ban className="h-5 w-5 text-red" />;
      case 'Suspend':
        return <UserRoundXIcon className="h-5 w-5 text-orange-600" />;
      default:
        return null;
    }
  };

  return (
    <>
      <AlertModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={onSimpleConfirm}
        loading={loading}
        actionType={actionType}
        header={header}
        entityType={entityType}
      />

      {/* Reason Modal for actions that require reasons */}
      <Dialog open={reasonModalOpen} onOpenChange={setReasonModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {getActionIcon(actionType)}
              {actionType} User Account
            </DialogTitle>
            <DialogDescription>
              You are about to {actionType.toLowerCase()} <strong>{name}</strong>&apos;s account. 
              Please provide a reason for this action.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="action-reason" className="text-sm font-medium">
                Reason for {actionType} <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="action-reason"
                placeholder={`Please explain why this account is being ${actionType.toLowerCase()}...`}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="min-h-[100px] resize-none"
                maxLength={500}
              />
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>{reason.length}/500</span>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onReasonClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={onReasonConfirm}
              disabled={loading || !reason.trim()}
              className={getActionButtonProps(actionType).className}
            >
              {loading ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Processing...
                </>
              ) : (
                getActionButtonProps(actionType).text
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0" disabled={loading}>
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          
          {/* Show appropriate action based on current status */}
          {currentStatus === 'ACTIVE' && (
            <>
              <DropdownMenuItem
                onClick={() => {
                  setActionType('Deactivate');
                  setReasonModalOpen(true);
                }}
                disabled={loading}
                className="text-gray focus:text-red"
              >
                <Ban className="mr-2 h-4 w-4" /> Deactivate
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setActionType('Suspend');
                  setReasonModalOpen(true);
                }}
                disabled={loading}
                className="text-gray focus:text-orange-600"
              >
                <UserRoundXIcon className="mr-2 h-4 w-4" /> Suspend
              </DropdownMenuItem>
            </>
          )}
          
          {(currentStatus === 'INACTIVE' || currentStatus === 'DEACTIVATED' || currentStatus === 'SUSPENDED') && (
            <DropdownMenuItem
              onClick={() => {
                setActionType('Activate');
                setReasonModalOpen(true);
              }}
              disabled={loading}
              className="text-green focus:text-green"
            >
              <CircleCheckBig className="mr-2 h-4 w-4" /> Activate
            </DropdownMenuItem>
          )}
          
          {/* Delete option only for sellers and only when not active */}
          {entityType === 'seller' && currentStatus !== 'ACTIVE' && (
            <DropdownMenuItem
              onClick={() => {
                setActionType('Delete');
                setOpen(true);
                setHeader(`You are about to permanently delete ${name}'s account. This action cannot be undone. Do you want to proceed?`);
              }}
              disabled={loading}
              className="text-red focus:text-red"
            >
              <Trash className="mr-2 h-4 w-4" /> Delete
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};