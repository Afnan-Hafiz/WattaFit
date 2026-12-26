import { useEffect, useState, useCallback } from 'react';
import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import OutfitCard from '../components/OutfitCard';
import ConfirmationModal from '../components/ConfirmationModal';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function SavedOutfitsPage() {
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { addToast } = useToast();

  const fetchOutfits = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/outfits');
      setOutfits(data.outfits || []);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchOutfits();
  }, [fetchOutfits]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.delete(`/outfits/${deleteTarget.id}`);
      addToast('Outfit deleted.');
      setDeleteTarget(null);
      fetchOutfits();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout
      title="Saved Outfits"
      subtitle="Your curated collection of favorite wardrobe combinations."
    >
      {loading ? (
        <LoadingSpinner size="lg" label="Loading saved outfits..." />
      ) : outfits.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No saved outfits yet"
          description="Generate outfits in the AI Outfit Generator and save your favorites here."
          action={
            <Link
              to="/generator"
              className="px-4 py-2 bg-[#66745B] text-white text-sm font-medium rounded-md"
            >
              Open Outfit Generator
            </Link>
          }
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {outfits.map((outfit) => (
            <OutfitCard
              key={outfit.id}
              outfit={outfit}
              isSaved
              onDelete={(o) => setDeleteTarget(o)}
            />
          ))}
        </div>
      )}

      <ConfirmationModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Saved Outfit"
        message={`Remove "${deleteTarget?.name}" from your saved outfits?`}
        confirmLabel="Delete"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardLayout>
  );
}
