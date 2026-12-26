import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { OCCASIONS, STYLES } from '../utils/constants';
import OutfitCard from '../components/OutfitCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

export default function GeneratorPage() {
  const [wardrobe, setWardrobe] = useState([]);
  const [occasion, setOccasion] = useState('Casual');
  const [style, setStyle] = useState('Minimalist');
  const [anchorItemId, setAnchorItemId] = useState('');
  const [weather, setWeather] = useState('');
  const [outfits, setOutfits] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [savingId, setSavingId] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    api.get('/clothes').then(({ data }) => setWardrobe(data.items || [])).catch(() => {});
  }, []);

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setGenerating(true);
    try {
      const excludeCombinations = outfits.map((o) => o.items.map((i) => i.id));
      const { data } = await api.post('/outfits/generate', {
        occasion,
        style,
        anchorItemId: anchorItemId || null,
        weather: weather || null,
        excludeCombinations,
      });
      setOutfits(data.outfits || []);
      if (data.message) addToast(data.message, 'error');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveOutfit = async (outfit) => {
    setSavingId(outfit.tempId);
    try {
      await api.post('/outfits/save', {
        name: outfit.name,
        occasion: outfit.occasion,
        style: outfit.style,
        explanation: outfit.explanation,
        clothingItemIds: outfit.items.map((i) => i.id),
      });
      addToast('Outfit saved to your collection.');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <DashboardLayout
      title="AI Outfit Generator"
      subtitle="Curated combinations built strictly from clothes you already own."
    >
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Controls */}
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-4 bg-white border border-[#E9E8E4] rounded-lg p-6 h-fit space-y-5"
        >
          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1.5">Occasion</label>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            >
              {OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1.5">Preferred Style</label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            >
              {STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1.5">
              Build Around Item (Optional)
            </label>
            <select
              value={anchorItemId}
              onChange={(e) => setAnchorItemId(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            >
              <option value="">Any item from wardrobe</option>
              {wardrobe.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.category})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1.5">
              Weather / Temperature (Optional)
            </label>
            <select
              value={weather}
              onChange={(e) => setWeather(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            >
              <option value="">Any weather</option>
              <option value="Warm / Sunny">Warm / Sunny</option>
              <option value="Mild / Breezy">Mild / Breezy</option>
              <option value="Cool / Rainy">Cool / Rainy</option>
              <option value="Cold / Winter">Cold / Winter</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={generating}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md transition-colors disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {generating ? 'Curating Outfits...' : 'Generate Outfits'}
          </button>
        </form>

        {/* Results */}
        <div className="lg:col-span-8 space-y-5">
          {generating ? (
            <LoadingSpinner size="lg" label="Analyzing color harmony, patterns, and style..." />
          ) : outfits.length === 0 ? (
            <EmptyState
              icon={Sparkles}
              title="Ready to style your wardrobe"
              description="Select your occasion and preferred style, then click Generate Outfits to see combinations from your closet."
            />
          ) : (
            outfits.map((outfit) => (
              <OutfitCard
                key={outfit.tempId}
                outfit={outfit}
                onSave={handleSaveOutfit}
                onRegenerate={() => handleGenerate()}
                saving={savingId === outfit.tempId}
              />
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
