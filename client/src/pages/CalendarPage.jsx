import { useEffect, useState, useCallback } from 'react';
import { Calendar as CalendarIcon, Plus, Trash2 } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function CalendarPage() {
  const [schedules, setSchedules] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [outfitId, setOutfitId] = useState('');
  const [scheduledDate, setScheduledDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { addToast } = useToast();

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [calRes, outRes] = await Promise.all([
        api.get('/calendar'),
        api.get('/outfits'),
      ]);
      setSchedules(calRes.data.schedules || []);
      const saved = outRes.data.outfits || [];
      setOutfits(saved);
      if (saved.length > 0 && !outfitId) setOutfitId(saved[0].id);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast, outfitId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSchedule = async (e) => {
    e.preventDefault();
    if (!outfitId) return addToast('Please save an outfit first.', 'error');
    setSubmitting(true);
    try {
      await api.post('/calendar', { outfitId, scheduledDate, notes });
      addToast('Outfit scheduled.');
      setNotes('');
      loadData();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/calendar/${id}`);
      addToast('Removed from calendar.');
      loadData();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <DashboardLayout
      title="Outfit Calendar"
      subtitle="Plan your weekly and monthly outfits ahead of time."
    >
      <div className="grid lg:grid-cols-12 gap-8">
        <form
          onSubmit={handleSchedule}
          className="lg:col-span-4 bg-white border border-[#E9E8E4] rounded-lg p-6 h-fit space-y-4"
        >
          <h2 className="font-editorial text-lg font-semibold text-[#242424]">Assign Outfit</h2>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1">Date</label>
            <input
              type="date"
              required
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1">Saved Outfit</label>
            <select
              value={outfitId}
              onChange={(e) => setOutfitId(e.target.value)}
              className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            >
              {outfits.length === 0 ? (
                <option value="">No saved outfits available</option>
              ) : (
                outfits.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name} ({o.occasion})
                  </option>
                ))
              )}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1">Notes (Optional)</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Client presentation"
              className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || outfits.length === 0}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            {submitting ? 'Scheduling...' : 'Schedule Outfit'}
          </button>
        </form>

        <div className="lg:col-span-8">
          {loading ? (
            <LoadingSpinner size="lg" label="Loading your calendar..." />
          ) : schedules.length === 0 ? (
            <EmptyState
              icon={CalendarIcon}
              title="No outfits scheduled yet"
              description="Assign a saved outfit to a date on the left to plan your week."
            />
          ) : (
            <div className="space-y-3">
              {schedules.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-white border border-[#E9E8E4] rounded-lg p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-medium text-[#66745B]">
                      {new Date(entry.scheduledDate).toLocaleDateString(undefined, {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                    <h3 className="text-base font-medium text-[#242424] mt-0.5">
                      {entry.outfit?.name}
                    </h3>
                    {entry.notes && (
                      <p className="text-xs text-[#858585] mt-0.5">{entry.notes}</p>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(entry.id)}
                    className="p-2 text-[#858585] hover:text-red-600 transition-colors"
                    title="Remove from calendar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
