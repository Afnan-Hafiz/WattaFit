import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shirt, Bookmark, Sparkles, Plus, ArrowRight } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ClothingCard from '../components/ClothingCard';
import OutfitCard from '../components/OutfitCard';

export default function DashboardPage() {
  const [clothes, setClothes] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [dailyOutfit, setDailyOutfit] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [clothesRes, outfitsRes] = await Promise.all([
          api.get('/clothes'),
          api.get('/outfits'),
        ]);
        const items = clothesRes.data.items || [];
        const saved = outfitsRes.data.outfits || [];
        setClothes(items);
        setOutfits(saved);

        if (items.length >= 2) {
          try {
            const genRes = await api.post('/outfits/generate', {
              occasion: 'Casual',
              style: 'Minimalist',
            });
            setDailyOutfit(genRes.data.outfits?.[0] || null);
          } catch {
            // Ignore if wardrobe lacks required categories
          }
        }
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  return (
    <DashboardLayout
      title="Your Wardrobe Studio"
      subtitle="Overview of your digital closet, daily fit, and saved looks."
      action={
        <Link
          to="/generator"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#66745B] hover:bg-[#55614B] text-white text-sm font-medium rounded-md transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          Generate Outfit
        </Link>
      }
    >
      {loading ? (
        <LoadingSpinner size="lg" label="Loading your studio..." />
      ) : (
        <div className="space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-[#E9E8E4] rounded-lg p-5">
              <div className="flex items-center justify-between text-[#858585] mb-2">
                <span className="text-xs font-medium uppercase tracking-wider">Wardrobe Items</span>
                <Shirt className="w-4 h-4 text-[#66745B]" />
              </div>
              <p className="font-editorial text-3xl font-semibold text-[#242424]">{clothes.length}</p>
            </div>

            <div className="bg-white border border-[#E9E8E4] rounded-lg p-5">
              <div className="flex items-center justify-between text-[#858585] mb-2">
                <span className="text-xs font-medium uppercase tracking-wider">Saved Outfits</span>
                <Bookmark className="w-4 h-4 text-[#66745B]" />
              </div>
              <p className="font-editorial text-3xl font-semibold text-[#242424]">{outfits.length}</p>
            </div>

            <Link
              to="/wardrobe"
              className="bg-[#242424] text-white rounded-lg p-5 flex flex-col justify-between hover:bg-[#3a3a3a] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-white/70">Quick Action</span>
                <Plus className="w-4 h-4" />
              </div>
              <p className="text-base font-medium mt-2">Add New Clothing</p>
            </Link>
          </div>

          {/* Daily Outfit Recommendation */}
          {dailyOutfit && (
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-editorial text-xl font-semibold text-[#242424]">
                  Daily Outfit Recommendation
                </h2>
                <Link to="/generator" className="text-xs font-medium text-[#66745B] inline-flex items-center gap-1 hover:underline">
                  Customize <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <OutfitCard outfit={dailyOutfit} />
            </section>
          )}

          {/* Recently Added Clothing */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-editorial text-xl font-semibold text-[#242424]">
                Recently Added Clothing
              </h2>
              <Link to="/wardrobe" className="text-xs font-medium text-[#66745B] inline-flex items-center gap-1 hover:underline">
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            {clothes.length === 0 ? (
              <div className="bg-white border border-[#E9E8E4] rounded-lg p-8 text-center">
                <p className="text-sm text-[#858585] mb-4">
                  Your digital wardrobe is empty. Upload your first piece to get started.
                </p>
                <Link
                  to="/wardrobe"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#242424] text-white text-sm font-medium rounded-md"
                >
                  Go to My Wardrobe
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {clothes.slice(0, 4).map((item) => (
                  <ClothingCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </DashboardLayout>
  );
}
