import { useState, FormEvent, ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  BedDouble,
  Check,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  BookingInquiry,
  HotelContent,
  RoomItem,
  ReviewItem,
  deleteInquiryFromServer,
  fetchInquiriesFromServer,
  saveHotelContentToServer,
  resetHotelContent,
} from '../data/hotelContent';

interface AdminPageProps {
  content: HotelContent;
  onUpdate: (next: HotelContent) => void;
}

type TabKey =
  | 'general'
  | 'hero'
  | 'rooms'
  | 'services'
  | 'reviews'
  | 'faqs'
  | 'inquiries'
  | 'security'
  | 'backup';

const TABS: { key: TabKey; label: string; icon: typeof Settings }[] = [
  { key: 'general', label: 'General & Contacto', icon: Settings },
  { key: 'hero', label: 'Portada & Esencia', icon: ImageIcon },
  { key: 'rooms', label: 'Habitaciones & Fotos', icon: BedDouble },
  { key: 'services', label: 'Servicios', icon: Layers },
  { key: 'reviews', label: 'Reseñas', icon: Star },
  { key: 'faqs', label: 'Preguntas Frecuentes', icon: HelpCircle },
  { key: 'inquiries', label: 'Consultas (SQL)', icon: MessageSquare },
  { key: 'security', label: 'Seguridad', icon: Lock },
  { key: 'backup', label: 'Respaldos JSON', icon: Download },
];

/**
 * Optimize uploaded image only if needed, preserving original quality when size/dimensions are already web-friendly
 */
function compressImageToDataUrl(
  file: File,
  maxWidth = 1800,
  quality = 0.88,
  skipBelowBytes = 800_000
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer el archivo.'));
    reader.onload = () => {
      const originalDataUrl = String(reader.result);
      const img = new Image();
      img.onerror = () => reject(new Error('Formato de imagen no compatible.'));
      img.onload = () => {
        if (img.width <= maxWidth && file.size <= skipBelowBytes) {
          resolve(originalDataUrl);
          return;
        }
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas no disponible.'));
          return;
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = originalDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function AdminPage({ content, onUpdate }: AdminPageProps) {
  const [auth, setAuth] = useState(
    () => sessionStorage.getItem('mirasoles_admin_auth') === 'true'
  );
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState<TabKey>('general');
  const [draft, setDraft] = useState<HotelContent>(content);
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [newRoomImgUrl, setNewRoomImgUrl] = useState<Record<string, string>>({});
  const [newAmenity, setNewAmenity] = useState<Record<string, string>>({});
  const [inquiries, setInquiries] = useState<BookingInquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  const loadInquiries = async (passOverride?: string) => {
    const pass =
      passOverride ||
      sessionStorage.getItem('mirasoles_admin_pass') ||
      content.security?.adminPassword ||
      'mirasoles2026';
    setLoadingInquiries(true);
    const list = await fetchInquiriesFromServer(pass);
    setInquiries(list);
    setLoadingInquiries(false);
  };

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const updateDraft = (next: HotelContent) => {
    setDraft(next);
    setDirty(true);
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const expected = content.security?.adminPassword || 'mirasoles2026';
    if (password.trim() === expected) {
      sessionStorage.setItem('mirasoles_admin_auth', 'true');
      sessionStorage.setItem('mirasoles_admin_pass', password.trim());
      setAuth(true);
      setLoginError('');
      setDraft(content);
      setDirty(false);
      loadInquiries(password.trim());
    } else {
      setLoginError('Contraseña incorrecta. Por defecto: mirasoles2026');
    }
  };

  const persist = async (next: HotelContent, msg = 'Cambios publicados en PostgreSQL.') => {
    const adminPass =
      sessionStorage.getItem('mirasoles_admin_pass') ||
      content.security?.adminPassword ||
      'mirasoles2026';
    const result = await saveHotelContentToServer(next, adminPass);
    if (!result.ok && !result.offline) {
      notify(result.error || 'Error guardando en PostgreSQL.');
      return;
    }
    if (next.security?.adminPassword) {
      sessionStorage.setItem('mirasoles_admin_pass', next.security.adminPassword);
    }
    setDraft(next);
    setDirty(false);
    onUpdate(next);
    notify(result.offline ? 'Guardado local (API SQL solo en Vercel).' : msg);
  };

  const handleUploadSingleImage = async (
    e: ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 2400, 0.92, 1_500_000);
      onResult(dataUrl);
      notify('Foto cargada en alta calidad. Tocá Guardar para publicar.');
    } catch {
      notify('No se pudo procesar la imagen seleccionada.');
    }
  };

  const handleUploadRoomImages = async (
    e: ChangeEvent<HTMLInputElement>,
    roomIndex: number
  ) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;
    try {
      const compressed = await Promise.all(
        files.map((f) => compressImageToDataUrl(f, 1800, 0.88, 800_000))
      );
      const rooms = [...draft.rooms];
      const target = rooms[roomIndex];
      rooms[roomIndex] = { ...target, images: [...target.images, ...compressed] };
      updateDraft({ ...draft, rooms });
      notify(
        `${compressed.length} ${compressed.length === 1 ? 'foto agregada' : 'fotos agregadas'}. Tocá Guardar para publicar.`
      );
    } catch {
      notify('No se pudieron procesar una o más imágenes.');
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mirasoles-contenido.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('Respaldo mirasoles-contenido.json descargado.');
  };

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        persist(parsed, 'Respaldo JSON importado y aplicado.');
      } catch {
        notify('El archivo JSON no es válido.');
      }
    };
    reader.readAsText(file);
  };

  const addRoom = () => {
    const newRoom: RoomItem = {
      id: `hab-${Date.now()}`,
      name: 'Nueva Categoría',
      category: 'Categoría · 2 Huéspedes',
      capacity: 2,
      capacityText: 'Hasta 2 personas',
      bedConfig: '1 Cama Matrimonial',
      area: '24 m²',
      description: 'Descripción de la nueva habitación.',
      priceFrom: '$ 60.000',
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
      ],
      amenities: ['Sommier de alta densidad', 'TV pantalla plana con cable', 'Wi-Fi fibra óptica'],
    };
    updateDraft({ ...draft, rooms: [...draft.rooms, newRoom] });
    notify('Habitación agregada al borrador. Tocá Guardar para publicar.');
  };

  const addReview = () => {
    const item: ReviewItem = {
      id: `rev-${Date.now()}`,
      quote: 'Excelente estadía, muy buena atención y desayuno muy completo.',
      author: 'Nuevo Huésped',
      origin: 'Buenos Aires',
      stayType: 'Estadía · Temporada',
      rating: '5.0 / 5',
    };
    updateDraft({ ...draft, reviews: [...draft.reviews, item] });
  };

  if (!auth) {
    return (
      <main className="pt-28 pb-20 px-6 bg-alabaster min-h-screen flex items-center justify-center">
        <form
          onSubmit={handleLogin}
          className="bg-white border border-hairline rounded-xl shadow-sm max-w-md w-full p-8 sm:p-10 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-bronze font-semibold block">
              Panel de Control CMS
            </span>
            <h1 className="font-serif text-4xl text-charcoal">Hotel Los Mirasoles</h1>
            <p className="text-xs text-stone-ink leading-relaxed">
              Administrá textos, tarifas, galerías de fotos, servicios y reseñas en tiempo real.
            </p>
          </div>

          <div>
            <label
              htmlFor="admin-pass"
              className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-2"
            >
              Contraseña de Administrador
            </label>
            <div className="relative">
              <input
                id="admin-pass"
                type={showPass ? 'text' : 'password'}
                required
                placeholder="Clave por defecto: mirasoles2026"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-hairline rounded-md focus:border-bronze px-3.5 py-2.5 pr-10 text-sm text-charcoal bg-alabaster/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-ink hover:text-charcoal cursor-pointer"
                aria-label="Mostrar u ocultar contraseña"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {loginError && <p className="text-xs text-red-700 font-medium">{loginError}</p>}

          <button
            type="submit"
            className="w-full rounded-md bg-obsidian hover:bg-bronze text-alabaster py-3 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
          >
            Ingresar al Panel CMS
          </button>

          <div className="pt-3 border-t border-hairline text-center">
            <Link to="/" className="text-xs text-stone-ink hover:text-bronze transition-colors">
              &larr; Volver al sitio público
            </Link>
          </div>
        </form>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-20 px-4 sm:px-6 bg-alabaster min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Admin Bar + KPI Strip */}
        <div className="bg-obsidian text-alabaster rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-bronze font-semibold">
                Mirasoles CMS · v{draft.version}
              </span>
              {dirty && (
                <span className="text-[10px] uppercase tracking-wider bg-bronze/20 text-[#DFC49F] border border-bronze/40 px-2.5 py-0.5 rounded-full">
                  Cambios sin guardar
                </span>
              )}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-alabaster">
              Administración de Contenido
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => persist(draft)}
              className="inline-flex items-center gap-2 rounded-md bg-bronze hover:bg-bronze-dark text-white px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Publicar cambios</span>
            </button>

            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 hover:border-white/40 text-alabaster px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] font-medium transition-colors"
            >
              <span>Ver sitio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem('mirasoles_admin_auth');
                setAuth(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 hover:border-red-400/50 text-alabaster/70 hover:text-red-300 px-3.5 py-2.5 text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Salir</span>
            </button>
          </div>
        </div>

        {/* 4 Summary KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-hairline rounded-xl p-4 sm:p-5">
            <span className="text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold block">
              Habitaciones
            </span>
            <p className="font-sans font-semibold text-2xl text-charcoal mt-1">
              {draft.rooms.length} categorías
            </p>
          </div>
          <div className="bg-white border border-hairline rounded-xl p-4 sm:p-5">
            <span className="text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold block">
              Servicios
            </span>
            <p className="font-sans font-semibold text-2xl text-charcoal mt-1">
              {draft.services.length} activos
            </p>
          </div>
          <div className="bg-white border border-hairline rounded-xl p-4 sm:p-5">
            <span className="text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold block">
              Reseñas
            </span>
            <p className="font-sans font-semibold text-2xl text-charcoal mt-1">
              {draft.reviews.length} publicadas
            </p>
          </div>
          <div className="bg-white border border-hairline rounded-xl p-4 sm:p-5">
            <span className="text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold block">
              Base de Datos SQL
            </span>
            <p className="font-sans font-semibold text-sm text-emerald-700 mt-2 flex items-center gap-1.5">
              <Check className="w-4 h-4" />
              <span>PostgreSQL (Neon SQL)</span>
            </p>
          </div>
        </div>

        {/* Sidebar Tabs + Content Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-3 bg-white border border-hairline rounded-xl p-2.5 flex flex-row lg:flex-col gap-1 overflow-x-auto">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => {
                    setTab(t.key);
                    if (t.key === 'inquiries') loadInquiries();
                  }}
                  className={`flex items-center gap-3 text-left px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-obsidian text-alabaster'
                      : 'text-stone-ink hover:text-charcoal hover:bg-alabaster'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-bronze' : ''}`} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </aside>

          <section className="lg:col-span-9 bg-white border border-hairline rounded-xl p-6 sm:p-8">
            {/* TAB 1: GENERAL & CONTACTO */}
            {tab === 'general' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  persist(draft);
                }}
                className="space-y-6"
              >
                <div className="pb-4 border-b border-hairline">
                  <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                    Información General & Contacto
                  </h2>
                  <p className="text-xs text-stone-ink mt-1">
                    Se refleja automáticamente en el Navbar, Cotizador, WhatsApp y Footer.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                      Nombre del Hotel
                    </label>
                    <input
                      type="text"
                      value={draft.hotel.name}
                      onChange={(e) =>
                        updateDraft({ ...draft, hotel: { ...draft.hotel, name: e.target.value } })
                      }
                      className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                      Dirección Postal
                    </label>
                    <input
                      type="text"
                      value={draft.hotel.address}
                      onChange={(e) =>
                        updateDraft({
                          ...draft,
                          hotel: { ...draft.hotel, address: e.target.value },
                        })
                      }
                      className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                      Horario Check-in
                    </label>
                    <input
                      type="text"
                      value={draft.hotel.checkIn}
                      onChange={(e) =>
                        updateDraft({
                          ...draft,
                          hotel: { ...draft.hotel, checkIn: e.target.value },
                        })
                      }
                      className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                      Horario Check-out
                    </label>
                    <input
                      type="text"
                      value={draft.hotel.checkOut}
                      onChange={(e) =>
                        updateDraft({
                          ...draft,
                          hotel: { ...draft.hotel, checkOut: e.target.value },
                        })
                      }
                      className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                      Horario Desayuno Buffet
                    </label>
                    <input
                      type="text"
                      value={draft.hotel.breakfastHours}
                      onChange={(e) =>
                        updateDraft({
                          ...draft,
                          hotel: { ...draft.hotel, breakfastHours: e.target.value },
                        })
                      }
                      className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                      WhatsApp API (solo números)
                    </label>
                    <input
                      type="text"
                      value={draft.contact.whatsappNumber}
                      onChange={(e) =>
                        updateDraft({
                          ...draft,
                          contact: { ...draft.contact, whatsappNumber: e.target.value },
                        })
                      }
                      className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                      WhatsApp Visible
                    </label>
                    <input
                      type="text"
                      value={draft.contact.whatsappDisplay}
                      onChange={(e) =>
                        updateDraft({
                          ...draft,
                          contact: { ...draft.contact, whatsappDisplay: e.target.value },
                        })
                      }
                      className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                      Email Oficial
                    </label>
                    <input
                      type="email"
                      value={draft.contact.email}
                      onChange={(e) =>
                        updateDraft({
                          ...draft,
                          contact: { ...draft.contact, email: e.target.value },
                        })
                      }
                      className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                    Google Maps Embed URL
                  </label>
                  <input
                    type="text"
                    value={draft.hotel.mapEmbedUrl}
                    onChange={(e) =>
                      updateDraft({
                        ...draft,
                        hotel: { ...draft.hotel, mapEmbedUrl: e.target.value },
                      })
                    }
                    className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-xs font-mono"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Guardar General & Contacto</span>
                  </button>
                </div>
              </form>
            )}

            {/* TAB 2: PORTADA & ESENCIA */}
            {tab === 'hero' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  persist(draft);
                }}
                className="space-y-6"
              >
                <div className="pb-4 border-b border-hairline">
                  <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                    Portada Principal & Sección Esencia
                  </h2>
                  <p className="text-xs text-stone-ink mt-1">
                    Previsualizá las imágenes y editá los titulares de entrada.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-8 space-y-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                        Etiqueta Superior Hero
                      </label>
                      <input
                        type="text"
                        value={draft.hero.badge}
                        onChange={(e) =>
                          updateDraft({ ...draft, hero: { ...draft.hero, badge: e.target.value } })
                        }
                        className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                          Título (Inicio)
                        </label>
                        <input
                          type="text"
                          value={draft.hero.titlePrefix}
                          onChange={(e) =>
                            updateDraft({
                              ...draft,
                              hero: { ...draft.hero, titlePrefix: e.target.value },
                            })
                          }
                          className="w-full border border-hairline rounded-md px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.16em] text-bronze mb-1">
                          Palabra Cursiva
                        </label>
                        <input
                          type="text"
                          value={draft.hero.titleItalic}
                          onChange={(e) =>
                            updateDraft({
                              ...draft,
                              hero: { ...draft.hero, titleItalic: e.target.value },
                            })
                          }
                          className="w-full border border-hairline rounded-md px-3 py-2 text-sm italic"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                          Título (Cierre)
                        </label>
                        <input
                          type="text"
                          value={draft.hero.titleSuffix}
                          onChange={(e) =>
                            updateDraft({
                              ...draft,
                              hero: { ...draft.hero, titleSuffix: e.target.value },
                            })
                          }
                          className="w-full border border-hairline rounded-md px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                        Subtítulo Hero
                      </label>
                      <textarea
                        rows={2}
                        value={draft.hero.subtitle}
                        onChange={(e) =>
                          updateDraft({
                            ...draft,
                            hero: { ...draft.hero, subtitle: e.target.value },
                          })
                        }
                        className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                        Imagen de Portada (URL o subir desde dispositivo)
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={draft.hero.imageUrl}
                          onChange={(e) =>
                            updateDraft({
                              ...draft,
                              hero: { ...draft.hero, imageUrl: e.target.value },
                            })
                          }
                          className="flex-1 min-w-0 border border-hairline rounded-md px-3.5 py-2.5 text-xs font-mono"
                        />
                        <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-charcoal bg-alabaster hover:bg-obsidian hover:text-alabaster text-xs font-medium transition-colors cursor-pointer whitespace-nowrap">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Subir foto</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleUploadSingleImage(e, (url) =>
                                updateDraft({ ...draft, hero: { ...draft.hero, imageUrl: url } })
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-4 space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold block">
                      Vista Previa Hero
                    </span>
                    <div className="aspect-[16/10] rounded-lg overflow-hidden border border-hairline bg-sand">
                      <img
                        src={draft.hero.imageUrl}
                        alt="Preview Hero"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-hairline space-y-4">
                  <h3 className="font-sans font-semibold text-sm uppercase tracking-[0.16em] text-charcoal">
                    Sección Esencia (Texto & 2 Fotos)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                        Foto Principal Esencia (URL o archivo)
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={draft.essence.primaryImage}
                          onChange={(e) =>
                            updateDraft({
                              ...draft,
                              essence: { ...draft.essence, primaryImage: e.target.value },
                            })
                          }
                          className="flex-1 min-w-0 border border-hairline rounded-md px-3 py-2 text-xs font-mono"
                        />
                        <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-hairline bg-alabaster hover:border-charcoal text-xs font-medium cursor-pointer whitespace-nowrap">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Subir</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleUploadSingleImage(e, (url) =>
                                updateDraft({
                                  ...draft,
                                  essence: { ...draft.essence, primaryImage: url },
                                })
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                        Foto Detalle Superpuesta (URL o archivo)
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={draft.essence.detailImage}
                          onChange={(e) =>
                            updateDraft({
                              ...draft,
                              essence: { ...draft.essence, detailImage: e.target.value },
                            })
                          }
                          className="flex-1 min-w-0 border border-hairline rounded-md px-3 py-2 text-xs font-mono"
                        />
                        <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-hairline bg-alabaster hover:border-charcoal text-xs font-medium cursor-pointer whitespace-nowrap">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Subir</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleUploadSingleImage(e, (url) =>
                                updateDraft({
                                  ...draft,
                                  essence: { ...draft.essence, detailImage: url },
                                })
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                      Párrafo Principal
                    </label>
                    <textarea
                      rows={2}
                      value={draft.essence.body}
                      onChange={(e) =>
                        updateDraft({
                          ...draft,
                          essence: { ...draft.essence, body: e.target.value },
                        })
                      }
                      className="w-full border border-hairline rounded-md px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Guardar Portada & Esencia</span>
                  </button>
                </div>
              </form>
            )}

            {/* TAB 3: HABITACIONES & GALERÍAS */}
            {tab === 'rooms' && (
              <div className="space-y-6">
                <div className="pb-4 border-b border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Habitaciones, Tarifas & Galerías
                    </h2>
                    <p className="text-xs text-stone-ink mt-1">
                      Gestioná precios, amenities y fotos de cada categoría.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addRoom}
                    className="inline-flex items-center gap-1.5 rounded-md border border-charcoal hover:bg-obsidian hover:text-alabaster px-4 py-2 text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Agregar habitación</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {draft.rooms.map((room, idx) => (
                    <div
                      key={room.id}
                      className="p-5 sm:p-6 border border-hairline rounded-xl space-y-5 bg-alabaster/40"
                    >
                      <div className="flex items-center justify-between gap-4 border-b border-hairline pb-3">
                        <span className="font-sans font-semibold text-base text-charcoal">
                          {room.name}
                        </span>
                        {draft.rooms.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const rooms = draft.rooms.filter((_, i) => i !== idx);
                              updateDraft({ ...draft, rooms });
                            }}
                            className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Eliminar</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                            Nombre
                          </label>
                          <input
                            type="text"
                            value={room.name}
                            onChange={(e) => {
                              const rooms = [...draft.rooms];
                              rooms[idx] = { ...room, name: e.target.value };
                              updateDraft({ ...draft, rooms });
                            }}
                            className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                            Tarifa por noche
                          </label>
                          <input
                            type="text"
                            value={room.priceFrom}
                            onChange={(e) => {
                              const rooms = [...draft.rooms];
                              rooms[idx] = { ...room, priceFrom: e.target.value };
                              updateDraft({ ...draft, rooms });
                            }}
                            className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-sm font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                            Capacidad / Superficie
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="number"
                              min={1}
                              max={8}
                              value={room.capacity}
                              onChange={(e) => {
                                const rooms = [...draft.rooms];
                                rooms[idx] = { ...room, capacity: Number(e.target.value) || 2 };
                                updateDraft({ ...draft, rooms });
                              }}
                              className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-sm"
                            />
                            <input
                              type="text"
                              value={room.area}
                              onChange={(e) => {
                                const rooms = [...draft.rooms];
                                rooms[idx] = { ...room, area: e.target.value };
                                updateDraft({ ...draft, rooms });
                              }}
                              className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-sm"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                            Configuración de Camas
                          </label>
                          <input
                            type="text"
                            value={room.bedConfig}
                            onChange={(e) => {
                              const rooms = [...draft.rooms];
                              rooms[idx] = { ...room, bedConfig: e.target.value };
                              updateDraft({ ...draft, rooms });
                            }}
                            className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                            Etiqueta Categoría
                          </label>
                          <input
                            type="text"
                            value={room.category}
                            onChange={(e) => {
                              const rooms = [...draft.rooms];
                              rooms[idx] = { ...room, category: e.target.value };
                              updateDraft({ ...draft, rooms });
                            }}
                            className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink mb-1">
                          Descripción
                        </label>
                        <textarea
                          rows={2}
                          value={room.description}
                          onChange={(e) => {
                            const rooms = [...draft.rooms];
                            rooms[idx] = { ...room, description: e.target.value };
                            updateDraft({ ...draft, rooms });
                          }}
                          className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-sm"
                        />
                      </div>

                      {/* Visual Photo Gallery Manager */}
                      <div className="space-y-3 pt-2 border-t border-hairline/70">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink font-semibold">
                            Galería de Fotos ({room.images.length})
                          </span>
                          <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md bg-obsidian hover:bg-bronze text-white text-xs font-medium transition-colors cursor-pointer self-start sm:self-auto">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Subir desde PC / Celular</span>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              className="hidden"
                              onChange={(e) => handleUploadRoomImages(e, idx)}
                            />
                          </label>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {room.images.map((imgUrl, imgIdx) => (
                            <div
                              key={imgUrl.slice(0, 60) + imgIdx}
                              className="relative aspect-[16/10] rounded-md overflow-hidden border border-hairline bg-sand group"
                            >
                              <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() => {
                                  const rooms = [...draft.rooms];
                                  rooms[idx] = {
                                    ...room,
                                    images: room.images.filter((_, j) => j !== imgIdx),
                                  };
                                  updateDraft({ ...draft, rooms });
                                }}
                                aria-label="Quitar foto"
                                className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-obsidian/85 text-white flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            placeholder="O pegá una URL (https://... o /media/...)"
                            value={newRoomImgUrl[room.id] || ''}
                            onChange={(e) =>
                              setNewRoomImgUrl({ ...newRoomImgUrl, [room.id]: e.target.value })
                            }
                            className="flex-1 min-w-0 border border-hairline rounded-md bg-white px-3 py-2 text-xs font-mono"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const url = (newRoomImgUrl[room.id] || '').trim();
                              if (!url) return;
                              const rooms = [...draft.rooms];
                              rooms[idx] = { ...room, images: [...room.images, url] };
                              updateDraft({ ...draft, rooms });
                              setNewRoomImgUrl({ ...newRoomImgUrl, [room.id]: '' });
                            }}
                            className="px-4 py-2 rounded-md border border-charcoal bg-white hover:bg-obsidian hover:text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                          >
                            + Agregar URL
                          </button>
                        </div>
                      </div>

                      {/* Amenities Chips Manager */}
                      <div className="space-y-2 pt-2 border-t border-hairline/70">
                        <span className="block text-[10px] uppercase tracking-[0.16em] text-stone-ink font-semibold">
                          Amenities
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {room.amenities.map((am, amIdx) => (
                            <span
                              key={am + amIdx}
                              className="inline-flex items-center gap-1.5 bg-white border border-hairline rounded-full px-3 py-1 text-xs text-charcoal"
                            >
                              <span>{am}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  const rooms = [...draft.rooms];
                                  rooms[idx] = {
                                    ...room,
                                    amenities: room.amenities.filter((_, j) => j !== amIdx),
                                  };
                                  updateDraft({ ...draft, rooms });
                                }}
                                className="text-stone-ink hover:text-red-700 cursor-pointer"
                              >
                                &times;
                              </button>
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2 max-w-md">
                          <input
                            type="text"
                            placeholder="Nueva amenidad (ej: Caja de seguridad)"
                            value={newAmenity[room.id] || ''}
                            onChange={(e) =>
                              setNewAmenity({ ...newAmenity, [room.id]: e.target.value })
                            }
                            className="flex-1 border border-hairline rounded-md bg-white px-3 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const val = (newAmenity[room.id] || '').trim();
                              if (!val) return;
                              const rooms = [...draft.rooms];
                              rooms[idx] = { ...room, amenities: [...room.amenities, val] };
                              updateDraft({ ...draft, rooms });
                              setNewAmenity({ ...newAmenity, [room.id]: '' });
                            }}
                            className="px-3.5 py-1.5 rounded-md border border-hairline bg-white hover:border-charcoal text-xs font-medium cursor-pointer"
                          >
                            + Agregar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => persist(draft)}
                    className="inline-flex items-center gap-2 rounded-md bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Guardar Habitaciones</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: SERVICIOS */}
            {tab === 'services' && (
              <div className="space-y-6">
                <div className="pb-4 border-b border-hairline">
                  <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                    Servicios & Comodidades
                  </h2>
                  <p className="text-xs text-stone-ink mt-1">
                    Editá los 6 servicios mostrados en la sección interactiva.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {draft.services.map((svc, idx) => (
                    <div
                      key={svc.id}
                      className="p-4 border border-hairline rounded-xl space-y-3 bg-alabaster/40"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-bronze">{svc.number}</span>
                        <input
                          type="text"
                          value={svc.badge}
                          onChange={(e) => {
                            const services = [...draft.services];
                            services[idx] = { ...svc, badge: e.target.value };
                            updateDraft({ ...draft, services });
                          }}
                          className="border border-hairline rounded px-2 py-1 text-[11px] bg-white w-32 text-right"
                        />
                      </div>
                      <input
                        type="text"
                        value={svc.title}
                        onChange={(e) => {
                          const services = [...draft.services];
                          services[idx] = { ...svc, title: e.target.value };
                          updateDraft({ ...draft, services });
                        }}
                        className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-sm font-semibold"
                      />
                      <input
                        type="text"
                        value={svc.subtitle}
                        onChange={(e) => {
                          const services = [...draft.services];
                          services[idx] = { ...svc, subtitle: e.target.value };
                          updateDraft({ ...draft, services });
                        }}
                        className="w-full border border-hairline rounded-md bg-white px-3 py-1.5 text-xs text-stone-ink"
                      />
                      <textarea
                        rows={2}
                        value={svc.description}
                        onChange={(e) => {
                          const services = [...draft.services];
                          services[idx] = { ...svc, description: e.target.value };
                          updateDraft({ ...draft, services });
                        }}
                        className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => persist(draft)}
                    className="inline-flex items-center gap-2 rounded-md bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Guardar Servicios</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 5: RESEÑAS */}
            {tab === 'reviews' && (
              <div className="space-y-6">
                <div className="pb-4 border-b border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Reseñas de Huéspedes
                    </h2>
                    <p className="text-xs text-stone-ink mt-1">
                      Se muestran en el carrusel de Experiencias Reales.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addReview}
                    className="inline-flex items-center gap-1.5 rounded-md border border-charcoal hover:bg-obsidian hover:text-alabaster px-4 py-2 text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Agregar reseña</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {draft.reviews.map((rev, idx) => (
                    <div
                      key={rev.id}
                      className="p-4 border border-hairline rounded-xl space-y-3 bg-alabaster/40"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <input
                          type="text"
                          value={rev.author}
                          placeholder="Autor"
                          onChange={(e) => {
                            const reviews = [...draft.reviews];
                            reviews[idx] = { ...rev, author: e.target.value };
                            updateDraft({ ...draft, reviews });
                          }}
                          className="border border-hairline rounded-md bg-white px-3 py-2 text-xs font-semibold"
                        />
                        <input
                          type="text"
                          value={rev.origin}
                          placeholder="Ciudad"
                          onChange={(e) => {
                            const reviews = [...draft.reviews];
                            reviews[idx] = { ...rev, origin: e.target.value };
                            updateDraft({ ...draft, reviews });
                          }}
                          className="border border-hairline rounded-md bg-white px-3 py-2 text-xs"
                        />
                        <input
                          type="text"
                          value={rev.stayType}
                          placeholder="Estadía"
                          onChange={(e) => {
                            const reviews = [...draft.reviews];
                            reviews[idx] = { ...rev, stayType: e.target.value };
                            updateDraft({ ...draft, reviews });
                          }}
                          className="border border-hairline rounded-md bg-white px-3 py-2 text-xs"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={rev.rating}
                            onChange={(e) => {
                              const reviews = [...draft.reviews];
                              reviews[idx] = { ...rev, rating: e.target.value };
                              updateDraft({ ...draft, reviews });
                            }}
                            className="flex-1 border border-hairline rounded-md bg-white px-3 py-2 text-xs font-semibold"
                          />
                          {draft.reviews.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                updateDraft({
                                  ...draft,
                                  reviews: draft.reviews.filter((_, j) => j !== idx),
                                })
                              }
                              className="px-2.5 text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                              aria-label="Eliminar reseña"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                      <textarea
                        rows={2}
                        value={rev.quote}
                        onChange={(e) => {
                          const reviews = [...draft.reviews];
                          reviews[idx] = { ...rev, quote: e.target.value };
                          updateDraft({ ...draft, reviews });
                        }}
                        className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => persist(draft)}
                    className="inline-flex items-center gap-2 rounded-md bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Guardar Reseñas</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 6: FAQS */}
            {tab === 'faqs' && (
              <div className="space-y-5">
                <div className="pb-4 border-b border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                    Preguntas Frecuentes
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft({
                        ...draft,
                        faqs: [
                          ...draft.faqs,
                          { q: 'Nueva pregunta frecuente', a: 'Respuesta para el huésped.' },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-charcoal hover:bg-obsidian hover:text-alabaster px-4 py-2 text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Agregar pregunta</span>
                  </button>
                </div>

                {draft.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-4 border border-hairline rounded-xl space-y-3 bg-alabaster/40"
                  >
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={faq.q}
                        onChange={(e) => {
                          const faqs = [...draft.faqs];
                          faqs[idx] = { ...faq, q: e.target.value };
                          updateDraft({ ...draft, faqs });
                        }}
                        className="flex-1 border border-hairline rounded-md bg-white px-3 py-2 text-sm font-medium"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft({
                            ...draft,
                            faqs: draft.faqs.filter((_, j) => j !== idx),
                          })
                        }
                        className="px-2.5 text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                        aria-label="Eliminar pregunta"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const faqs = [...draft.faqs];
                        faqs[idx] = { ...faq, a: e.target.value };
                        updateDraft({ ...draft, faqs });
                      }}
                      className="w-full border border-hairline rounded-md bg-white px-3 py-2 text-sm"
                    />
                  </div>
                ))}

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => persist(draft)}
                    className="inline-flex items-center gap-2 rounded-md bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Guardar FAQs</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 7: CONSULTAS SQL */}
            {tab === 'inquiries' && (
              <div className="space-y-5">
                <div className="pb-4 border-b border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Historial de Consultas (Neon SQL)
                    </h2>
                    <p className="text-xs text-stone-ink mt-1">
                      Consultas enviadas desde el Hero y el Cotizador antes de abrir WhatsApp.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => loadInquiries()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-charcoal hover:bg-obsidian hover:text-alabaster px-4 py-2 text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer self-start"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Actualizar</span>
                  </button>
                </div>

                {loadingInquiries ? (
                  <p className="text-xs text-stone-ink py-6">Cargando consultas desde PostgreSQL...</p>
                ) : inquiries.length === 0 ? (
                  <div className="p-6 border border-hairline rounded-xl bg-alabaster/40 text-xs text-stone-ink">
                    Todavía no hay consultas registradas en la base de datos. Cuando un huésped consulte desde el Hero o `/reservas`, aparecerán acá automáticamente.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="p-4 border border-hairline rounded-xl bg-alabaster/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-sans font-semibold text-sm text-charcoal">
                              {inq.guestName}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-hairline text-bronze font-semibold">
                              {inq.source}
                            </span>
                            {inq.parking && (
                              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-hairline text-charcoal">
                                Con cochera
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-stone-ink">
                            {inq.checkIn} &rarr; {inq.checkOut} ({inq.nights}{' '}
                            {inq.nights === 1 ? 'noche' : 'noches'}) · {inq.roomName} · {inq.adults}{' '}
                            adultos{inq.children > 0 ? ` + ${inq.children} menores` : ''}
                          </p>
                          {inq.comments && (
                            <p className="text-xs text-charcoal/80 italic">“{inq.comments}”</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            const pass =
                              sessionStorage.getItem('mirasoles_admin_pass') ||
                              content.security?.adminPassword ||
                              'mirasoles2026';
                            const ok = await deleteInquiryFromServer(inq.id, pass);
                            if (ok) {
                              setInquiries((prev) => prev.filter((x) => x.id !== inq.id));
                              notify('Consulta eliminada.');
                            }
                          }}
                          className="text-xs text-red-700 hover:underline inline-flex items-center gap-1 self-start sm:self-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Eliminar</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 8: SEGURIDAD */}
            {tab === 'security' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newPass.length < 6 || newPass !== confirmPass) {
                    notify('Las contraseñas deben coincidir y tener al menos 6 caracteres.');
                    return;
                  }
                  persist(
                    { ...draft, security: { adminPassword: newPass } },
                    'Contraseña actualizada correctamente.'
                  );
                  setNewPass('');
                  setConfirmPass('');
                }}
                className="space-y-5 max-w-md"
              >
                <div className="pb-4 border-b border-hairline">
                  <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                    Seguridad del Panel
                  </h2>
                  <p className="text-xs text-stone-ink mt-1">
                    Clave inicial por defecto: <strong>mirasoles2026</strong>
                  </p>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                    Nueva contraseña
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold mb-1.5">
                    Confirmar contraseña
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    className="w-full border border-hairline rounded-md px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Actualizar contraseña</span>
                </button>
              </form>
            )}

            {/* TAB 8: RESPALDOS JSON */}
            {tab === 'backup' && (
              <div className="space-y-6">
                <div className="pb-4 border-b border-hairline">
                  <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                    Respaldos JSON & Restauración
                  </h2>
                  <p className="text-xs text-stone-ink mt-1">
                    Exportá todo el contenido del hotel para resguardarlo o migrarlo entre dispositivos.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={handleExport}
                    className="p-6 border border-hairline rounded-xl bg-alabaster text-left hover:border-bronze transition-colors cursor-pointer space-y-2"
                  >
                    <Download className="w-5 h-5 text-bronze" />
                    <span className="font-sans font-semibold text-base text-charcoal block">
                      Exportar Backup JSON
                    </span>
                    <span className="text-xs text-stone-ink block">
                      Descarga automática de <code>mirasoles-contenido.json</code>
                    </span>
                  </button>

                  <label className="p-6 border border-hairline rounded-xl bg-alabaster text-left hover:border-bronze transition-colors cursor-pointer space-y-2 block">
                    <Upload className="w-5 h-5 text-bronze" />
                    <span className="font-sans font-semibold text-base text-charcoal block">
                      Importar Backup JSON
                    </span>
                    <span className="text-xs text-stone-ink block">
                      Seleccioná un archivo <code>.json</code> para restaurar
                    </span>
                    <input type="file" accept=".json" onChange={handleImport} className="text-xs pt-1" />
                  </label>
                </div>

                <div className="pt-4 border-t border-hairline flex items-center justify-between">
                  <span className="text-xs text-stone-ink">
                    ¿Querés volver a los textos e imágenes originales?
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const reset = resetHotelContent();
                      setDraft(reset);
                      setDirty(false);
                      onUpdate(reset);
                      notify('Valores originales de fábrica restablecidos.');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-red-700 font-medium hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restablecer valores de fábrica</span>
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-obsidian text-alabaster px-5 py-3 rounded-md text-xs tracking-wide shadow-xl border border-bronze/40 flex items-center gap-2">
          <Check className="w-4 h-4 text-bronze" />
          <span>{toast}</span>
        </div>
      )}
    </main>
  );
}
