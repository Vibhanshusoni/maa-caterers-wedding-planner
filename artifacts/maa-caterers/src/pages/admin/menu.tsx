import React, { useState } from 'react';
import { useListMenuCategories, useCreateMenuCategory, useUpdateMenuCategory, useDeleteMenuCategory, useCreateMenuItem, useUpdateMenuItem, useDeleteMenuItem } from '@workspace/api-client-react';
import { AdminLayout } from './dashboard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Plus, Edit2, Trash2, CheckCircle, XCircle } from 'lucide-react';
import type { MenuCategory, MenuItem } from '@workspace/api-client-react';

export default function AdminMenu() {
  const { toast } = useToast();
  const { data: categories, isLoading, refetch } = useListMenuCategories();
  
  const createCategory = useCreateMenuCategory();
  const updateCategory = useUpdateMenuCategory();
  const deleteCategory = useDeleteMenuCategory();
  
  const createItem = useCreateMenuItem();
  const updateItem = useUpdateMenuItem();
  const deleteItem = useDeleteMenuItem();

  const [newCatNameEn, setNewCatNameEn] = useState('');
  const [newCatNameHi, setNewCatNameHi] = useState('');
  
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const handleCreateCategory = async () => {
    if (!newCatNameEn) return;
    try {
      await createCategory.mutateAsync({ data: { nameEn: newCatNameEn, nameHi: newCatNameHi || newCatNameEn, sortOrder: 0 } });
      setNewCatNameEn('');
      setNewCatNameHi('');
      refetch();
      toast({ title: 'Category Created' });
    } catch (e) {
      toast({ title: 'Error', variant: 'destructive' });
    }
  };

  const handleToggleItemStatus = async (item: MenuItem) => {
    try {
      await updateItem.mutateAsync({ id: item.id, data: { enabled: !item.enabled } });
      refetch();
    } catch (e) {
      toast({ title: 'Error', variant: 'destructive' });
    }
  };

  const handleDeleteItem = async (id: number) => {
    try {
      await deleteItem.mutateAsync({ id });
      refetch();
      toast({ title: 'Item Deleted' });
    } catch (e) {
      toast({ title: 'Error', variant: 'destructive' });
    }
  };

  if (isLoading) {
    return <AdminLayout><div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div></AdminLayout>;
  }

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-serif font-bold text-primary">Menu Management</h1>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gold-shimmer"><Plus className="w-4 h-4 mr-2" /> Add Category</Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">New Category</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Name (English)</Label>
                  <Input value={newCatNameEn} onChange={e => setNewCatNameEn(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Name (Hindi)</Label>
                  <Input value={newCatNameHi} onChange={e => setNewCatNameHi(e.target.value)} />
                </div>
                <Button onClick={handleCreateCategory} disabled={createCategory.isPending} className="w-full">
                  Create Category
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-6">
          {categories?.map(category => (
            <div key={category.id} className="bg-card border border-border/50 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/50">
                <h2 className="text-xl font-serif font-bold text-foreground">
                  {category.nameEn} <span className="text-muted-foreground text-sm font-sans ml-2">({category.nameHi})</span>
                </h2>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="border-primary/50 text-primary">
                      <Plus className="w-4 h-4 mr-2" /> Add Dish
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card border-border">
                    <DialogHeader>
                      <DialogTitle className="text-foreground">Add Dish to {category.nameEn}</DialogTitle>
                    </DialogHeader>
                    {/* Simplified Add Item Form - you'd normally extract this to a component */}
                    <div className="space-y-4 pt-4">
                      <p className="text-sm text-muted-foreground">Select 'Edit' on existing items for full management.</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items?.map(item => (
                  <div key={item.id} className="p-4 rounded-lg border border-border/50 bg-background/50 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-foreground">{item.nameEn}</h3>
                        <button onClick={() => handleToggleItemStatus(item)} className={item.enabled ? "text-green-500" : "text-muted-foreground"}>
                          {item.enabled ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{item.nameHi}</p>
                    </div>
                    <div className="flex items-center gap-2 justify-end pt-2 border-t border-border/50">
                      <Button variant="ghost" size="sm" className="h-8 px-2" onClick={() => setEditingItem(item)}>
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 px-2 text-destructive hover:text-destructive" onClick={() => handleDeleteItem(item.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {(!category.items || category.items.length === 0) && (
                  <div className="col-span-full py-8 text-center text-muted-foreground bg-background/30 rounded-lg border border-dashed border-border/50">
                    No dishes in this category yet.
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
