import { useState } from 'react';

export default function LeadCalculator() {
  const [step, setStep] = useState(1);
  const [isCalculating, setIsCalculating] = useState(false);
  const [formData, setFormData] = useState({
    type: '',
    style: '',
    size: 50,
    phone: '',
    name: '',
  });

  // Data Pilihan Visual
  const propertyTypes = [
    { id: 'rumah', label: 'Rumah Tinggal', icon: '🏠' },
    { id: 'apartemen', label: 'Apartemen', icon: '🏢' },
    { id: 'komersial', label: 'Cafe / Komersial', icon: '☕' },
  ];

  const designStyles = [
    { id: 'japandi', label: 'Japandi', desc: 'Hangat & Natural' },
    { id: 'minimalis', label: 'Modern Minimalis', desc: 'Bersih & Fungsional' },
    { id: 'industrial', label: 'Industrial', desc: 'Raw & Maskulin' },
  ];

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleCalculate = () => {
    setIsCalculating(true);
    // Efek loading dramatis selama 2 detik sebelum minta nomor WA
    setTimeout(() => {
      setIsCalculating(false);
      setStep(4);
    }, 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Terima kasih ${formData.name}! Estimasi detail untuk ${formData.type} bergaya ${formData.style} telah dikirim ke ${formData.phone}.`
    );
    setStep(1); // Reset form
    setFormData({ type: '', style: '', size: 50, phone: '', name: '' });
  };

  return (
    <div
      id="kalkulator"
      className="mx-auto max-w-2xl rounded-[2.5rem] border border-stone-200 bg-white/80 p-8 shadow-xl shadow-stone-200/50 backdrop-blur-xl"
    >
      {/* Progress Bar */}
      <div className="mb-8 flex gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full transition-all duration-500 ${
              step >= i ? 'bg-emerald-600' : 'bg-stone-100'
            }`}
          />
        ))}
      </div>

      <div className="flex min-h-80 flex-col justify-center">
        {/* STEP 1: Pilih Tipe Properti */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <h3 className="mb-6 text-center text-2xl font-bold text-stone-900">
              Apa yang ingin Anda renovasi?
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {propertyTypes.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setFormData({ ...formData, type: item.label });
                    handleNext();
                  }}
                  className="group rounded-2xl border-2 border-stone-100 p-6 text-center transition-all hover:border-emerald-500 hover:bg-emerald-50"
                >
                  <div className="mb-3 text-4xl transition-transform group-hover:scale-110">
                    {item.icon}
                  </div>
                  <div className="font-semibold text-stone-800">{item.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Pilih Gaya Desain */}
        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <h3 className="mb-6 text-center text-2xl font-bold text-stone-900">
              Pilih gaya desain impian Anda.
            </h3>
            <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {designStyles.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setFormData({ ...formData, style: item.label });
                    handleNext();
                  }}
                  className="rounded-2xl border-2 border-stone-100 p-5 text-left transition-all hover:border-emerald-500 hover:bg-emerald-50"
                >
                  <div className="mb-1 font-bold text-stone-900">{item.label}</div>
                  <div className="text-sm text-stone-500">{item.desc}</div>
                </button>
              ))}
            </div>
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-sm font-medium text-stone-400 hover:text-stone-700"
            >
              ← Kembali
            </button>
          </div>
        )}

        {/* STEP 3: Luas Area & Loading */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-right-8 flex flex-col items-center duration-500">
            {isCalculating ? (
              <div className="flex flex-col items-center justify-center py-10">
                <div className="mb-4 h-16 w-16 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-600"></div>
                <p className="animate-pulse text-lg font-bold text-stone-900">
                  Menghitung material & biaya tukang...
                </p>
                <p className="text-sm text-stone-500">
                  Menyesuaikan dengan harga material terbaru di Bandung
                </p>
              </div>
            ) : (
              <div className="w-full">
                <h3 className="mb-2 text-center text-2xl font-bold text-stone-900">
                  Berapa perkiraan luas areanya?
                </h3>
                <p className="mb-8 text-center text-stone-500">
                  Geser slider untuk menyesuaikan ukuran (m²)
                </p>

                <div className="mb-8 rounded-3xl border border-stone-100 bg-stone-50 p-8">
                  <div className="mb-4 flex items-end justify-between">
                    <span className="font-medium text-stone-500">Luas Area</span>
                    <span className="text-4xl font-extrabold text-emerald-700">
                      {formData.size} <span className="text-lg text-stone-400">m²</span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="500"
                    step="5"
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    className="h-3 w-full cursor-pointer appearance-none rounded-lg bg-stone-200 accent-emerald-600"
                  />
                  <div className="mt-2 flex justify-between text-xs text-stone-400">
                    <span>20 m²</span>
                    <span>500 m²</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button
                    onClick={handleBack}
                    className="text-sm font-medium text-stone-400 hover:text-stone-700"
                  >
                    ← Kembali
                  </button>
                  <button
                    onClick={handleCalculate}
                    className="rounded-xl bg-emerald-700 px-8 py-3 font-bold text-white shadow-lg shadow-emerald-700/20 transition-colors hover:bg-emerald-800"
                  >
                    Hitung Estimasi
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: Lead Capture (Pengumpulan Data) */}
        {step === 4 && (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600">
                🎉
              </div>
              <h3 className="mb-2 text-2xl font-bold text-stone-900">Estimasi Berhasil Dibuat!</h3>
              <p className="mx-auto max-w-sm text-sm text-stone-600">
                Rincian biaya untuk{' '}
                <strong>
                  {formData.type} ({formData.size}m²)
                </strong>{' '}
                bergaya <strong>{formData.style}</strong> sudah siap. Ke mana kami harus mengirimkan
                PDF-nya?
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Nama Lengkap Anda"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border-2 border-stone-100 bg-stone-50/50 px-4 py-3 text-stone-900 transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 focus:outline-none"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Nomor WhatsApp"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border-2 border-stone-100 bg-stone-50/50 px-4 py-3 text-stone-900 transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 px-6 py-4 font-bold text-white transition-colors hover:bg-stone-800"
              >
                <span>Kirim Rincian ke WhatsApp Saya</span>
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  ></path>
                </svg>
              </button>
              <p className="mt-4 text-center text-xs text-stone-400">
                Kami menjaga privasi Anda. 100% bebas spam.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
