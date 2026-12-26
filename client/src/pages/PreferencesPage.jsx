import { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { STYLES, COLORS, OCCASIONS } from '../utils/constants';
import LoadingSpinner from '../components/LoadingSpinner';

const FITS = ['Slim', 'Regular', 'Relaxed', 'Oversized'];

export default function PreferencesPage() {
  const [prefs, setPrefs] = useState({
    preferredStyles: [],
    favoriteColors: [],
    avoidedColors: [],
    preferredFit: 'Regular',
    preferredOccasions: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    api.get('/preferences')
      .then(({ data }) => {
        if (data.preferences) setPrefs(data.preferences);
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleItem = (field, value) => {
    setPrefs((prev) => {
      const list = prev[field] || [];
      const exists = list.includes(value);
      return {
        ...prev,
        [field]: exists ? list.filter((i) => i !== value) : [...list, value],
      };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/preferences', prefs);
      addToast('Style preferences saved.');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout
      title="Style Preferences"
      subtitle="Personalize how WattaFit scores and recommends outfits for you."
    >
      {loading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <form onSubmit={handleSave} className="bg-white border border-[#E9E8E4] rounded-lg p-6 max-w-3xl space-y-6">
          <div>
            <h3 className="text-sm font-medium text-[#242424] mb-3">Preferred Aesthetics</h3>
            <div className="flex flex-wrap gap-2">
              {STYLES.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => toggleItem('preferredStyles', s)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    prefs.preferredStyles?.includes(s)
                      ? 'bg-[#242424] text-white border-[#242424]'
                      : 'bg-[#F8F7F4] text-[#858585] border-[#E9E8E4]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#242424] mb-3">Favorite Colors</h3>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => toggleItem('favoriteColors', c)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    prefs.favoriteColors?.includes(c)
                      ? 'bg-[#66745B] text-white border-[#66745B]'
                      : 'bg-[#F8F7F4] text-[#858585] border-[#E9E8E4]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#242424] mb-3">Colors to Avoid</h3>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => toggleItem('avoidedColors', c)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    prefs.avoidedColors?.includes(c)
                      ? 'bg-red-600 text-white border-red-600'
                      : 'bg-[#F8F7F4] text-[#858585] border-[#E9E8E4]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#242424] mb-3">Preferred Fit</h3>
            <div className="flex flex-wrap gap-2">
              {FITS.map((fit) => (
                <button
                  type="button"
                  key={fit}
                  onClick={() => setPrefs({ ...prefs, preferredFit: fit })}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    prefs.preferredFit === fit
                      ? 'bg-[#242424] text-white border-[#242424]'
                      : 'bg-[#F8F7F4] text-[#858585] border-[#E9E8E4]'
                  }`}
                >
                  {fit}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#242424] mb-3">Frequent Occasions</h3>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS.map((occ) => (
                <button
                  type="button"
                  key={occ}
                  onClick={() => toggleItem('preferredOccasions', occ)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    prefs.preferredOccasions?.includes(occ)
                      ? 'bg-[#242424] text-white border-[#242424]'
                      : 'bg-[#F8F7F4] text-[#858585] border-[#E9E8E4]'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E9E8E4]">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Preferences'}
            </button>
          </div>
        </form>
      )}
    </DashboardLayout>
  );
}
