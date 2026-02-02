import { useState } from 'react';
import { Settings, Store, Receipt, Save } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { StoreSettings, DEFAULT_SETTINGS } from '@/types/pos';

export function SettingsPage() {
  const [settings, setSettings] = useLocalStorage<StoreSettings>('lv_settings', DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <h1 className="text-2xl font-black text-foreground flex items-center gap-3">
        <Settings className="text-primary" />
        الإعدادات
      </h1>

      {/* Store Info */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <Store className="h-5 w-5 text-primary" />
          معلومات المتجر
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-muted-foreground mb-2">اسم المتجر</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={settings.storeName}
              onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-2">العملة</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={settings.currency}
              onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-2">رقم الهاتف</label>
            <input
              type="tel"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={settings.storePhone}
              onChange={(e) => setSettings({ ...settings, storePhone: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={settings.storeEmail}
              onChange={(e) => setSettings({ ...settings, storeEmail: e.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-muted-foreground mb-2">العنوان</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={settings.storeAddress}
              onChange={(e) => setSettings({ ...settings, storeAddress: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Invoice Settings */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <Receipt className="h-5 w-5 text-primary" />
          إعدادات الفاتورة
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-muted-foreground mb-2">نسبة الضريبة (%)</label>
            <input
              type="number"
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground"
              value={settings.taxRate}
              onChange={(e) => setSettings({ ...settings, taxRate: parseFloat(e.target.value) || 0 })}
            />
          </div>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="autoPrint"
              className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
              checked={settings.autoPrint}
              onChange={(e) => setSettings({ ...settings, autoPrint: e.target.checked })}
            />
            <label htmlFor="autoPrint" className="text-foreground">
              طباعة الفاتورة تلقائياً بعد كل عملية
            </label>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className={`px-6 py-3 font-bold rounded-xl flex items-center gap-2 transition-all ${
          saved 
            ? 'bg-green-500 text-white' 
            : 'bg-primary text-primary-foreground hover:shadow-lg'
        }`}
      >
        <Save className="h-4 w-4" />
        {saved ? 'تم الحفظ ✓' : 'حفظ الإعدادات'}
      </button>
    </div>
  );
}
