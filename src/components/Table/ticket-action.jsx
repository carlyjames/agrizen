import { AlertModal } from '../ui/alert-modal';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from '../ui/dropdown-menu';
import { Edit, MoreHorizontal, Trash } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from '../ui/use-toast';
import { cn } from '../../lib/utils';
import { handleDelete } from './cell-actions';

export const TicketAction = ({ phone_number, name, entityType, id }) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [actionType, setActionType] = useState('');
  const [header, setHeader] = useState('');
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const router = useRouter();

  // Function to invalidate all related queries
  const invalidateAllRelatedQueries = async (entityType, action) => {
    const queries = [];

    // Base entity queries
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

    // Dashboard and statistics queries that might be affected
    queries.push(['dashboard-stats']);
    queries.push(['user-metrics']);
    queries.push(['status-counts']);
    queries.push(['recent-activities']);

    try {
      // Invalidate all queries in parallel
      await Promise.all(
        queries.map(queryKey =>
          queryClient.invalidateQueries({ queryKey })
        )
      );

      // Force immediate refetch for the most critical queries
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
      console.error('Error invalidating queries:', error);
    }
  };

  // Function to handle deleting an entity
  const deleteEntity = async (phone_number) => {
    setLoading(true);
    let result;

    try {
      result = await handleDelete(phone_number, entityType);

      if (result?.status === 'success') {
        await invalidateAllRelatedQueries(entityType, 'Delete');
        router.refresh();
      }
    } catch (error) {
      console.error('Error deleting entity:', error);
      result = { status: 'error', message: 'Failed to delete user. Please try again.' };
    } finally {
      setLoading(false);
    }

    return result;
  };

  const handleEdit = () => {
    try {
      const editPath = `/${entityType}s/edit/${id || phone_number}`;
      router.push(editPath);
    } catch (error) {
      console.error('Error navigating to edit page:', error);
      toast({
        className: cn('top-4 right-4 flex fixed w-[200px] md:top-4 md:right-4'),
        description: 'Failed to navigate to edit page',
        variant: 'destructive',
      });
    }
  };

  // Function to handle confirm button click in the modal
  const onConfirm = async () => {
    let result;

    try {
      if (actionType === 'Delete') {
        result = await deleteEntity(phone_number);
      }

      // Show appropriate toast notification
      if (result?.status === 'success') {
        toast({
          className: cn('top-4 right-4 flex fixed w-[200px] md:top-4 md:right-4'),
          description: result.message || `${actionType} completed successfully`,
          variant: 'default',
        });
      } else if (result?.status === 'error') {
        toast({
          className: cn('top-4 right-4 flex fixed w-[200px] md:top-4 md:right-4'),
          description: result?.message || `Failed to ${actionType.toLowerCase()} user`,
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error in onConfirm:', error);
      toast({
        className: cn('top-4 right-4 flex fixed w-[200px] md:top-4 md:right-4'),
        description: 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setOpen(false);
    }
  };

  return (
    <>
      <AlertModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={onConfirm}
        loading={loading}
        actionType={actionType}
        header={header}
        entityType={entityType}
      />
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0" disabled={loading}>
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          
          {/* Edit action */}
          <DropdownMenuItem
            onClick={handleEdit}
            disabled={loading}
          >
            <Edit className="mr-2 h-4 w-4" /> Edit
          </DropdownMenuItem>
          
          {/* Delete action */}
          <DropdownMenuItem
            onClick={() => {
              setActionType('Delete');
              setOpen(true);
              setHeader(`You are about to delete ${name}'s account. This action cannot be undone. Do you want to proceed?`);
            }}
            disabled={loading}
          >
            <Trash className="mr-2 h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};