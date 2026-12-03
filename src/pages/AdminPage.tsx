import { useState, FormEvent, ChangeEvent } from 'react';
import {
  HotelContent,
  saveHotelContent,
  resetHotelContent,
} from '../data/hotelContent';

interface AdminPageProps {
  content: HotelContent;
  onUpdate: (next: HotelContent) => void;
}

type TabKey = 'general' | 'hero' | 'rooms' | 'faqs' | 'security' | 'backup';

export function AdminPage({ content, onUpdate }: AdminPageProps) {
  const [auth, setAuth] = useState(
    () => sessionStorage.getItem('mirasoles_admin_auth') === 'true'
  );
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState<TabKey>('general');
  const [draft, setDraft] = useState<HotelContent>(content);
  const [toast, setToast] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const expected = content.security?.adminPassword || 'mirasoles2026';
    if (password.trim() === expected) {
      sessionStorage.setItem('mirasoles_admin_auth', 'true');
      setAuth(true);
      setLoginError('');
      setDraft(content);
    } else {
      setLoginError('Contraseña incorrecta.');
    }
  };

  const persist = (next: HotelContent, msg = 'Cambios guardados en tiempo real.') => {
    setDraft(next);
    saveHotelContent(next);
    onUpdate(next);
    notify(msg);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mirasoles-contenido.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('Respaldo JSON descargado.');
  };

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        persist(parsed, 'Respaldo JSON importado correctamente.');
      } catch {
        notify('El archivo JSON no es válido.');
      }
    };
    reader.readAsText(file);
  };

  if (!auth) {
    return (
      <main className="pt-28 pb-20 px-6 bg-alabaster min-h-screen flex items-center justify-center">
        <form
          onSubmit={handleLogin}
          className="bg-white border border-hairline max-w-sm w-full p-8 space-y-6"
        >
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-[0.22em] text-bronze font-semibold block">
              Panel de Control CMS
            </span>
            <h1 className="font-serif text-3xl text-charcoal">Hotel Mirasoles</h1>
          </div>

          <div>
            <label
              htmlFor="admin-pass"
              className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-2"
            >
              Contraseña
            </label>
            <input
              id="admin-pass"
              type="password"
              required
              placeholder="Clave por defecto: mirasoles2026"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-hairline focus:border-bronze py-2 text-sm text-charcoal focus:outline-none"
            />
          </div>

          {loginError && <p className="text-xs text-red-700 font-medium">{loginError}</p>}

          <button
            type="submit"
            className="w-full bg-obsidian hover:bg-bronze text-alabaster py-3 text-[11px] uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
          >
            Ingresar al CMS
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-20 px-6 bg-alabaster min-h-screen">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-hairline">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-bronze font-semibold block">
              CMS Integrado (localStorage)
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Administración de Contenido
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem('mirasoles_admin_auth');
              setAuth(false);
            }}
            className="text-xs uppercase tracking-[0.18em] text-stone-ink hover:text-charcoal border border-hairline px-4 py-2 self-start cursor-pointer"
          >
            Cerrar sesión
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2">
            {(
              [
                ['general', 'General & Contacto'],
                ['hero', 'Portada & Hero'],
                ['rooms', 'Habitaciones'],
                ['faqs', 'Preguntas Frecuentes'],
                ['security', 'Seguridad'],
                ['backup', 'Respaldos JSON'],
              ] as [TabKey, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`text-left px-4 py-2.5 text-xs uppercase tracking-[0.14em] font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  tab === key
                    ? 'bg-obsidian text-alabaster border-obsidian'
                    : 'bg-white text-stone-ink border-hairline hover:text-charcoal'
                }`}
              >
                {label}
              </button>
            ))}
          </aside>

          <section className="lg:col-span-9 bg-white border border-hairline p-6 sm:p-8">
            {tab === 'general' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  persist(draft);
                }}
                className="space-y-5"
              >
                <h2 className="font-serif text-2xl text-charcoal pb-3 border-b border-hairline">
                  Datos Generales & Contacto
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                      Nombre del Hotel
                    </label>
                    <input
                      type="text"
                      value={draft.hotel.name}
                      onChange={(e) =>
                        setDraft({ ...draft, hotel: { ...draft.hotel, name: e.target.value } })
                      }
                      className="w-full border border-hairline px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                      Dirección
                    </label>
                    <input
                      type="text"
                      value={draft.hotel.address}
                      onChange={(e) =>
                        setDraft({ ...draft, hotel: { ...draft.hotel, address: e.target.value } })
                      }
                      className="w-full border border-hairline px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                      Check-in
                    </label>
                    <input
                      type="text"
                      value={draft.hotel.checkIn}
                      onChange={(e) =>
                        setDraft({ ...draft, hotel: { ...draft.hotel, checkIn: e.target.value } })
                      }
                      className="w-full border border-hairline px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                      Check-out
                    </label>
                    <input
                      type="text"
                      value={draft.hotel.checkOut}
                      onChange={(e) =>
                        setDraft({ ...draft, hotel: { ...draft.hotel, checkOut: e.target.value } })
                      }
                      className="w-full border border-hairline px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                      WhatsApp API (solo números)
                    </label>
                    <input
                      type="text"
                      value={draft.contact.whatsappNumber}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, whatsappNumber: e.target.value },
                        })
                      }
                      className="w-full border border-hairline px-3 py-2 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                      Email Oficial
                    </label>
                    <input
                      type="email"
                      value={draft.contact.email}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, email: e.target.value },
                        })
                      }
                      className="w-full border border-hairline px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-medium cursor-pointer"
                >
                  Guardar cambios
                </button>
              </form>
            )}

            {tab === 'hero' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  persist(draft);
                }}
                className="space-y-5"
              >
                <h2 className="font-serif text-2xl text-charcoal pb-3 border-b border-hairline">
                  Portada Principal (Hero)
                </h2>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                    Etiqueta Superior
                  </label>
                  <input
                    type="text"
                    value={draft.hero.badge}
                    onChange={(e) =>
                      setDraft({ ...draft, hero: { ...draft.hero, badge: e.target.value } })
                    }
                    className="w-full border border-hairline px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                    Subtítulo Hero
                  </label>
                  <textarea
                    rows={3}
                    value={draft.hero.subtitle}
                    onChange={(e) =>
                      setDraft({ ...draft, hero: { ...draft.hero, subtitle: e.target.value } })
                    }
                    className="w-full border border-hairline px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                    Imagen Hero (URL)
                  </label>
                  <input
                    type="text"
                    value={draft.hero.imageUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, hero: { ...draft.hero, imageUrl: e.target.value } })
                    }
                    className="w-full border border-hairline px-3 py-2 text-sm font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-medium cursor-pointer"
                >
                  Guardar portada
                </button>
              </form>
            )}

            {tab === 'rooms' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl text-charcoal pb-3 border-b border-hairline">
                  Tarifas y Habitaciones
                </h2>
                {draft.rooms.map((room, idx) => (
                  <div key={room.id} className="p-4 border border-hairline space-y-3 bg-alabaster/40">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1">
                          Nombre
                        </label>
                        <input
                          type="text"
                          value={room.name}
                          onChange={(e) => {
                            const rooms = [...draft.rooms];
                            rooms[idx] = { ...room, name: e.target.value };
                            setDraft({ ...draft, rooms });
                          }}
                          className="w-full border border-hairline bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1">
                          Tarifa por noche
                        </label>
                        <input
                          type="text"
                          value={room.priceFrom}
                          onChange={(e) => {
                            const rooms = [...draft.rooms];
                            rooms[idx] = { ...room, priceFrom: e.target.value };
                            setDraft({ ...draft, rooms });
                          }}
                          className="w-full border border-hairline bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1">
                        Descripción
                      </label>
                      <textarea
                        rows={2}
                        value={room.description}
                        onChange={(e) => {
                          const rooms = [...draft.rooms];
                          rooms[idx] = { ...room, description: e.target.value };
                          setDraft({ ...draft, rooms });
                        }}
                        className="w-full border border-hairline bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => persist(draft)}
                  className="bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-medium cursor-pointer"
                >
                  Guardar habitaciones
                </button>
              </div>
            )}

            {tab === 'faqs' && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl text-charcoal pb-3 border-b border-hairline">
                  Preguntas Frecuentes
                </h2>
                {draft.faqs.map((faq, idx) => (
                  <div key={idx} className="p-4 border border-hairline space-y-3 bg-alabaster/40">
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const faqs = [...draft.faqs];
                        faqs[idx] = { ...faq, q: e.target.value };
                        setDraft({ ...draft, faqs });
                      }}
                      className="w-full border border-hairline bg-white px-3 py-2 text-sm font-medium"
                    />
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const faqs = [...draft.faqs];
                        faqs[idx] = { ...faq, a: e.target.value };
                        setDraft({ ...draft, faqs });
                      }}
                      className="w-full border border-hairline bg-white px-3 py-2 text-sm"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => persist(draft)}
                  className="bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-medium cursor-pointer"
                >
                  Guardar FAQs
                </button>
              </div>
            )}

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
                    'Contraseña actualizada.'
                  );
                  setNewPass('');
                  setConfirmPass('');
                }}
                className="space-y-5 max-w-sm"
              >
                <h2 className="font-serif text-2xl text-charcoal pb-3 border-b border-hairline">
                  Seguridad del Panel
                </h2>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                    Nueva contraseña
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="w-full border border-hairline px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-stone-ink mb-1.5">
                    Confirmar contraseña
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    className="w-full border border-hairline px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-obsidian hover:bg-bronze text-alabaster px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-medium cursor-pointer"
                >
                  Actualizar contraseña
                </button>
              </form>
            )}

            {tab === 'backup' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl text-charcoal pb-3 border-b border-hairline">
                  Respaldos JSON & Restauración
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={handleExport}
                    className="p-5 border border-hairline bg-alabaster text-left hover:border-bronze transition-colors cursor-pointer"
                  >
                    <span className="font-serif text-xl text-charcoal block">Exportar JSON</span>
                    <span className="text-xs text-stone-ink">
                      Descargar copia de seguridad (mirasoles-contenido.json)
                    </span>
                  </button>

                  <label className="p-5 border border-hairline bg-alabaster text-left hover:border-bronze transition-colors cursor-pointer block">
                    <span className="font-serif text-xl text-charcoal block">Importar JSON</span>
                    <span className="text-xs text-stone-ink block mb-2">
                      Restaurar desde un archivo previo
                    </span>
                    <input type="file" accept=".json" onChange={handleImport} className="text-xs" />
                  </label>
                </div>

                <div className="pt-4 border-t border-hairline">
                  <button
                    type="button"
                    onClick={() => {
                      const reset = resetHotelContent();
                      setDraft(reset);
                      onUpdate(reset);
                      notify('Valores de fábrica restablecidos.');
                    }}
                    className="text-xs text-red-700 hover:underline cursor-pointer"
                  >
                    Restablecer valores originales de fábrica
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-obsidian text-alabaster px-5 py-3 text-xs tracking-wide shadow-xl border border-bronze/40">
          {toast}
        </div>
      )}
    </main>
  );
}
