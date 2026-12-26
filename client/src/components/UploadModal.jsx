import { useState, useEffect } from 'react';
import { X, Upload, Sparkles } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { CATEGORIES, SUBCATEGORIES, PATTERNS, STYLES, SEASONS } from '../utils/constants';

const INITIAL_FORM = {
  name: '',
  category: 'Tops',
  subcategory: 'T-shirts',
  primaryColor: '',
  secondaryColor: '',
  pattern: 'Solid',
  style: 'Casual',
  season: 'All-Season',
  description: '',
};

export default function UploadModal({ isOpen, onClose, onSaved, editingItem = null }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [recognizing, setRecognizing] = useState(false);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    if (editingItem) {
      setForm({
        name: editingItem.name || '',
        category: editingItem.category || 'Tops',
        subcategory: editingItem.subcategory || 'T-shirts',
        primaryColor: editingItem.primaryColor || '',
        secondaryColor: editingItem.secondaryColor || '',
        pattern: editingItem.pattern || 'Solid',
        style: editingItem.style || 'Casual',
        season: editingItem.season || 'All-Season',
        description: editingItem.description || '',
      });
      setPreview(editingItem.imageUrl || '');
      setFile(null);
    } else {
      setForm(INITIAL_FORM);
      setPreview('');
      setFile(null);
    }
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const handleFileChange = async (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowed.includes(selected.type)) {
      return addToast('Only JPG, JPEG, PNG, and WEBP images are supported.', 'error');
    }
    if (selected.size > 5 * 1024 * 1024) {
      return addToast('Image must be smaller than 5MB.', 'error');
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));

    // Attempt AI recognition
    setRecognizing(true);
    try {
      const fd = new FormData();
      fd.append('image', selected);
      const { data } = await api.post('/clothes/recognize', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (data.aiAvailable && data.suggestions) {
        setForm((prev) => ({
          ...prev,
          ...data.suggestions,
          secondaryColor: data.suggestions.secondaryColor || '',
        }));
        addToast('AI detected clothing details. Review and edit before saving.');
      }
    } catch {
      // Fallback silently to manual entry
    } finally {
      setRecognizing(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingItem && !file && !preview) {
      return addToast('Please select an image to upload.', 'error');
    }

    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '') {
          fd.append(key, val);
        }
      });
      if (file) fd.append('image', file);

      if (editingItem) {
        await api.put(`/clothes/${editingItem.id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        addToast('Clothing item updated.');
      } else {
        await api.post('/clothes', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        addToast('Clothing item added to your wardrobe.');
      }
      onSaved();
      onClose();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const subcategories = SUBCATEGORIES[form.category] || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4 overflow-y-auto">
      <div className="bg-white border border-[#E9E8E4] rounded-lg max-w-2xl w-full p-6 my-8">
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E9E8E4]">
          <h2 className="font-editorial text-xl font-semibold text-[#242424]">
            {editingItem ? 'Edit Clothing Item' : 'Add Clothing to Wardrobe'}
          </h2>
          <button onClick={onClose} className="text-[#858585] hover:text-[#242424]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Image Upload */}
          <div>
            <label className="block text-xs font-medium text-[#242424] mb-2">
              Clothing Photo (JPG, PNG, WEBP · Max 5MB)
            </label>
            <div className="flex items-center gap-4">
              {preview ? (
                <div className="relative w-24 h-28 rounded-md overflow-hidden border border-[#E9E8E4] shrink-0">
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  {!editingItem && (
                    <button
                      type="button"
                      onClick={() => { setFile(null); setPreview(''); }}
                      className="absolute top-1 right-1 p-1 bg-white/90 rounded-full text-[#242424]"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ) : null}

              <label className="flex-1 flex flex-col items-center justify-center border border-dashed border-[#D6D4CE] rounded-md p-5 cursor-pointer hover:border-[#66745B] bg-[#F8F7F4] transition-colors">
                <Upload className="w-5 h-5 text-[#66745B] mb-1.5" />
                <span className="text-xs font-medium text-[#242424]">
                  {preview ? 'Replace image' : 'Click to upload image'}
                </span>
                {recognizing && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#66745B] mt-1">
                    <Sparkles className="w-3 h-3 animate-pulse" /> Analyzing with AI...
                  </span>
                )}
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#242424] mb-1">Item Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Black Oversized Tee"
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#242424] mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => {
                  const cat = e.target.value;
                  setForm({ ...form, category: cat, subcategory: SUBCATEGORIES[cat][0] });
                }}
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#242424] mb-1">Subcategory</label>
              <select
                value={form.subcategory}
                onChange={(e) => setForm({ ...form, subcategory: e.target.value })}
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
              >
                {subcategories.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#242424] mb-1">Primary Color</label>
              <input
                type="text"
                required
                value={form.primaryColor}
                onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                placeholder="e.g. Black, Navy, Beige"
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#242424] mb-1">Pattern</label>
              <select
                value={form.pattern}
                onChange={(e) => setForm({ ...form, pattern: e.target.value })}
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
              >
                {PATTERNS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#242424] mb-1">Style</label>
              <select
                value={form.style}
                onChange={(e) => setForm({ ...form, style: e.target.value })}
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
              >
                {STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#242424] mb-1">Season</label>
              <select
                value={form.season}
                onChange={(e) => setForm({ ...form, season: e.target.value })}
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
              >
                {SEASONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#242424] mb-1">Secondary Color (Optional)</label>
              <input
                type="text"
                value={form.secondaryColor}
                onChange={(e) => setForm({ ...form, secondaryColor: e.target.value })}
                placeholder="e.g. White"
                className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#242424] mb-1">Notes (Optional)</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Fit, fabric, or styling notes..."
              className="w-full px-3 py-2 bg-[#F8F7F4] border border-[#E9E8E4] rounded-md text-sm focus:outline-none focus:border-[#66745B]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-[#E9E8E4]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#242424] border border-[#E9E8E4] rounded-md hover:bg-[#F8F7F4]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || recognizing}
              className="px-5 py-2 text-sm font-medium text-white bg-[#242424] hover:bg-[#3a3a3a] rounded-md disabled:opacity-50"
            >
              {saving ? 'Saving...' : editingItem ? 'Save Changes' : 'Add to Wardrobe'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
