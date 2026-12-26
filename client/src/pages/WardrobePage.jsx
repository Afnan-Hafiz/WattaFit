import { useEffect, useState, useCallback } from 'react';
import { Plus, Shirt } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { CATEGORIES, STYLES } from '../utils/constants';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ClothingCard from '../components/ClothingCard';
import UploadModal from '../components/UploadModal';
import ConfirmationModal from '../components/ConfirmationModal';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';

export default function WardrobePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [style, setStyle] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { addToast } = useToast();

  const fetchClothes = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (category !== 'All') params.category = category;
      if (style !== 'All') params.style = style;
      if (search.trim()) params.search = search.trim();

      const { data } = await api.get('/clothes', { params });
      setItems(data.items || []);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [category, style, search, addToast]);

  useEffect(() => {
    const timer = setTimeout(fetchClothes, 200);
    return () => clearTimeout(timer);
  }, [fetchClothes]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.delete(`/clothes/${deleteTarget.id}`);
      addToast('Item removed from your wardrobe.');
      setDeleteTarget(null);
      fetchClothes();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout
      title="My Digital Wardrobe"
      subtitle="Upload, organize, and manage every piece you own."
      action={
        <button
          onClick={() => { setEditingItem(null); setModalOpen(true); }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Clothing
        </button>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <SearchBar value={search} onChange={setSearch} />
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="px-3.5 py-2 bg-white border border-[#E9E8E4] rounded-md text-sm text-[#242424] focus:outline-none focus:border-[#66745B]"
          >
            <option value="All">All Styles</option>
            {STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <CategoryFilter categories={CATEGORIES} selected={category} onSelect={setCategory} />

        {loading ? (
          <LoadingSpinner size="lg" label="Loading wardrobe..." />
        ) : items.length === 0 ? (
          <EmptyState
            icon={Shirt}
            title="No clothing items found"
            description="Upload photos of your tops, bottoms, outerwear, and footwear to start generating outfits."
            action={
              <button
                onClick={() => { setEditingItem(null); setModalOpen(true); }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#66745B] text-white text-sm font-medium rounded-md"
              >
                <Plus className="w-4 h-4" /> Add Your First Item
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((item) => (
              <ClothingCard
                key={item.id}
                item={item}
                onEdit={(it) => { setEditingItem(it); setModalOpen(true); }}
                onDelete={(it) => setDeleteTarget(it)}
              />
            ))}
          </div>
        )}
      </div>

      <UploadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSaved={fetchClothes}
        editingItem={editingItem}
      />

      <ConfirmationModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Clothing Item"
        message={`Are you sure you want to remove "${deleteTarget?.name}" from your wardrobe?`}
        confirmLabel="Delete"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardLayout>
  );
}
