
'use client';

import { useEffect, useState } from 'react';
import { browserSupabase } from '@/lib/supabase-browser';

type AnyRow = Record<string, any>;

const blankRelease = {
  title: '',
  slug: '',
  release_type: 'single',
  release_date: '',
  timezone: 'Asia/Tehran',
  description: '',
  cover_url: '',
  spotify_url: '',
  soundcloud_url: '',
  youtube_url: '',
  status: 'upcoming',
  countdown_enabled: true,
  coming_soon_label: 'به‌زودی منتشر می‌شود',
  sort_order: 0,
};

const blankPage = {
  title: '',
  slug: '',
  content: '',
  hero_image: '',
  layout: 'standard',
  published: false,
  sort_order: 0,
};

function localInZone(iso: string, zone: string) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: zone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(iso)).replace(' ', 'T');
}

function dateInZone(local: string, zone: string) {
  const [d, t] = local.split('T');
  const [y, m, day] = d.split('-').map(Number);
  const [hh, mm] = t.split(':').map(Number);

  const desired = Date.UTC(y, m - 1, day, hh, mm);
  let guess = desired;

  for (let i = 0; i < 3; i++) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: zone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date(guess));

    const get = (k: string) =>
      Number(parts.find(p => p.type === k)?.value);

    const represented = Date.UTC(
      get('year'),
      get('month') - 1,
      get('day'),
      get('hour'),
      get('minute')
    );

    guess += desired - represented;
  }

  return new Date(guess).toISOString();
}

async function upload(file: File) {
  const f = new FormData();
  f.append('file', file);

  const r = await fetch('/api/upload', {
    method: 'POST',
    body: f,
  });

  const j = await r.json();

  if (!r.ok) throw new Error(j.error);

  return j.url;
}

export default function Admin() {
  const [tab, setTab] = useState('releases');
  const [releases, setReleases] = useState<AnyRow[]>([]);
  const [pages, setPages] = useState<AnyRow[]>([]);
  const [settings, setSettings] = useState<AnyRow>({});
  const [backgroundImage, setپس‌زمینهImage] = useState('');
  const [release, setRelease] = useState<AnyRow>(blankRelease);
  const [page, setPage] = useState<AnyRow>(blankPage);
  const [editRelease, setویرایشRelease] = useState<string | null>(null);
  const [editPage, setویرایشPage] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    const [r, p, s] = await Promise.all([
      fetch('/api/admin/releases'),
      fetch('/api/admin/pages'),
      fetch('/api/admin/settings'),
    ]);

    if (r.ok) setReleases(await r.json());
    if (p.ok) setPages(await p.json());
    if (s.ok) {
      const nextSettings = await s.json();
      setSettings(nextSettings);
      setپس‌زمینهImage(nextSettings.background_image_url || '');
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function saveRelease(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg('');

    try {
      const body = {
        title: release.title,
        slug: String(release.slug || '').trim(),
        type: String(release.release_type).toLowerCase(),
        release_at: dateInZone(
          release.release_date,
          release.timezone || 'Asia/Tehran'
        ),
        release_timezone: release.timezone || 'Asia/Tehran',
        description: release.description,
        cover_url: release.cover_url,
        spotify_url: release.spotify_url,
        soundcloud_url: release.soundcloud_url,
        youtube_url: release.youtube_url,
        status: release.status,
        countdown_enabled: release.countdown_enabled,
        coming_soon_label: release.coming_soon_label,
        sort_order: Number(release.sort_order) || 0,
      };

      const res = await fetch('/api/admin/releases', {
        method: editRelease ? 'PATCH' : 'POST',
        headers: { 'محتوا-نوع اثر': 'application/json' },
        body: JSON.stringify(
          editRelease ? { id: editRelease, ...body } : body
        ),
      });

      const j = await res.json();
      if (!res.ok) throw new Error(j.error);

      setRelease(blankRelease);
      setویرایشRelease(null);
      await load();
      setMsg('اثر ذخیره شد.');
    } catch (e) {
      setMsg((e as Error).message);
    }

    setBusy(false);
  }

  async function savePage(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg('');

    try {
      const {
        hero_image,
        published,
        ...pageFields
      } = page;

      const body = {
        ...pageFields,
        hero_image_url: hero_image,
        is_published: published,
        sort_order: Number(page.sort_order) || 0,
      };

      const res = await fetch('/api/admin/pages', {
        method: editPage ? 'PATCH' : 'POST',
        headers: { 'محتوا-نوع اثر': 'application/json' },
        body: JSON.stringify(
          editPage ? { id: editPage, ...body } : body
        ),
      });

      const j = await res.json();
      if (!res.ok) throw new Error(j.error);

      setPage(blankPage);
      setویرایشPage(null);
      await load();
      setMsg('صفحه ذخیره شد.');
    } catch (e) {
      setMsg((e as Error).message);
    }

    setBusy(false);
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg('');

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'محتوا-نوع اثر': 'application/json' },
        body: JSON.stringify(settings),
      });

      const j = await res.json();

      if (!res.ok) throw new Error(j.error);

      setMsg('تنظیمات سایت ذخیره شد.');
      await load();
    } catch (e) {
      setMsg((e as Error).message);
    }

    setBusy(false);
  }

  async function saveپس‌زمینه(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg('');

    try {
      const res = await fetch('/api/admin/background', {
        method: 'PATCH',
        headers: { 'محتوا-نوع اثر': 'application/json' },
        body: JSON.stringify({ background_image_url: backgroundImage }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error);

      setSettings((current) => ({
        ...current,
        background_image_url: j.background_image_url || '',
      }));
      setMsg('پس‌زمینه draft saved. The live website appearance is unchanged.');
    } catch (e) {
      setMsg((e as Error).message);
    }

    setBusy(false);
  }

  async function remove(kind: 'releases' | 'pages', id: string) {
    if (!confirm('حذف this item? This cannot be undone.')) return;

    const r = await fetch('/api/admin/' + kind, {
      method: 'DELETE',
      headers: { 'محتوا-نوع اثر': 'application/json' },
      body: JSON.stringify({ id }),
    });

    const j = await r.json();

    if (!r.ok) {
      setMsg(j.error);
    } else {
      setMsg('حذفd.');
      await load();
    }
  }

  async function signOut() {
    await browserSupabase().auth.signOut();
    location.href = '/admin/login';
  }

  // Image upload and preview.
  // Remove option is enabled only for artist profile image.
  function fileField(
    label: string,
    key: string,
    value: string,
    onChange: (v: string) => void,
    allowRemove = false
  ) {
    return (
      <div className="block">
        <label className="block text-xs text-zinc-400">
          {label}

          <input
            className="input mt-2"
            type="file"
            accept="image/*"
            onChange={async e => {
              const f = e.target.files?.[0];
              if (!f) return;

              try {
                const url = await upload(f);
                onChange(url);
                setMsg('تصویر بارگذاری شد.');
              } catch (err) {
                setMsg((err as Error).message);
              }
            }}
          />
        </label>

        {value && (
          <div className="mt-3 flex items-start gap-3">
            <img
              src={value}
              alt={label}
              className="h-24 w-24 object-cover border border-zinc-700"
            />

            {allowRemove && (
              <button
                type="button"
                className="btn btn-dark text-red-400"
                onClick={() => {
                  onChange('');
                  setMsg(
                    'تصویر حذف شد. برای ثبت تغییرات ذخیره را بزنید.'
                  );
                }}
              >
                REMOVE IMAGE
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <main className="admin-shell">
      <header className="border-b border-zinc-800 px-6 py-5 flex items-center justify-between">
        <div>
          <div className="eyebrow">Private control room</div>
          <div className="display text-2xl tracking-widest">
            رد هود / مدیریت
          </div>
        </div>

        <div className="flex gap-3">
          <a href="/" className="btn btn-dark">مشاهده سایت</a>
          <button onClick={signOut} className="btn btn-dark">
            خروج از حساب
          </button>
        </div>
      </header>

      <div className="max-w-[1500px] mx-auto px-5 py-8 grid lg:grid-cols-[220px_1fr] gap-8">
        <aside className="flex lg:flex-col gap-2 overflow-x-auto">
          {[
            ['releases', 'آثار موسیقی'],
            ['pages', 'صفحات سایت'],
            ['settings', 'هویت سایت'],
            ['background', 'پس‌زمینه'],
          ].map(([k, v]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`text-left px-4 py-3 text-xs tracking-widest uppercase whitespace-nowrap ${
                tab === k
                  ? 'bg-white text-black'
                  : 'border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {v}
            </button>
          ))}
        </aside>

        <section className="min-w-0">
          {msg && (
            <div className="mb-5 border border-zinc-700 p-3 text-sm text-zinc-300">
              {msg}
            </div>
          )}

          {tab === 'releases' && (
            <div className="grid xl:grid-cols-[1fr_1fr] gap-6">
              <div className="admin-card">
                <div className="eyebrow mb-2">مدیریت آثار</div>

                <h1 className="display text-4xl mb-6">
                  {editRelease ? 'ویرایش اثر' : 'افزودن اثر'}
                </h1>

                <form onSubmit={saveRelease} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className="text-xs text-zinc-400">
                      عنوان
                      <input
                        className="input mt-2"
                        value={release.title}
                        onChange={e => setRelease({
                          ...release,
                          title: e.target.value,
                        })}
                        required
                      />
                    </label>

                    <label className="text-xs text-zinc-400">
                      شناسه نشانی
                      <input
                        className="input mt-2"
                        value={release.slug}
                        onChange={e => setRelease({
                          ...release,
                          slug: e.target.value,
                        })}
                        placeholder="track-name"
                        required
                      />
                    </label>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className="text-xs text-zinc-400">
                      نوع اثر
                      <select
                        className="input mt-2"
                        value={release.release_type}
                        onChange={e => setRelease({
                          ...release,
                          release_type: e.target.value,
                        })}
                      >
                        <option value="single">تک‌آهنگ</option>
                        <option value="ep">مینی‌آلبوم</option>
                        <option value="album">آلبوم</option>
                      </select>
                    </label>

                    <label className="text-xs text-zinc-400">
                      وضعیت
                      <select
                        className="input mt-2"
                        value={release.status}
                        onChange={e => setRelease({
                          ...release,
                          status: e.target.value,
                        })}
                      >
                        <option value="upcoming">در انتظار انتشار</option>
                        <option value="released">منتشرشده</option>
                      </select>
                    </label>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className="text-xs text-zinc-400">
                      تاریخ و ساعت انتشار
                      <input
                        className="input mt-2"
                        type="datetime-local"
                        value={release.release_date ? release.release_date.slice(0, 16) : ''}
                        onChange={e => setRelease({
                          ...release,
                          release_date: e.target.value,
                        })}
                        required
                      />
                    </label>

                    <label className="text-xs text-zinc-400">
                      منطقه زمانی
                      <input
                        className="input mt-2"
                        value={release.timezone}
                        onChange={e => setRelease({
                          ...release,
                          timezone: e.target.value,
                        })}
                        placeholder="Europe/Berlin"
                      />
                    </label>
                  </div>

                  <label className="text-xs text-zinc-400 block">
                    توضیحات
                    <textarea
                      className="input mt-2 min-h-24"
                      value={release.description}
                      onChange={e => setRelease({
                        ...release,
                        description: e.target.value,
                      })}
                    />
                  </label>

                  {fileField(
                    'تصویر جلد اثر',
                    'cover_url',
                    release.cover_url,
                    v => setRelease({ ...release, cover_url: v })
                  )}

                  <div className="grid sm:grid-cols-2 gap-3">
                    {(['spotify_url', 'soundcloud_url', 'youtube_url'] as const).map(k => (
                      <label key={k} className="text-xs text-zinc-400">
                        {k.replace('_url', '').toUpperCase()} URL
                        <input
                          className="input mt-2"
                          value={release[k]}
                          onChange={e => setRelease({
                            ...release,
                            [k]: e.target.value,
                          })}
                        />
                      </label>
                    ))}
                  </div>

                  <label className="text-xs text-zinc-400 block">
                    متن پیش از انتشار
                    <input
                      className="input mt-2"
                      value={release.coming_soon_label}
                      onChange={e => setRelease({
                        ...release,
                        coming_soon_label: e.target.value,
                      })}
                    />
                  </label>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={!!release.countdown_enabled}
                      onChange={e => setRelease({
                        ...release,
                        countdown_enabled: e.target.checked,
                      })}
                    />
                    <span className="text-xs text-zinc-400">
                      فعال‌سازی شمارش معکوس
                    </span>
                  </div>

                  <label className="text-xs text-zinc-400 block">
                    ترتیب نمایش
                    <input
                      className="input mt-2"
                      type="number"
                      value={release.sort_order}
                      onChange={e => setRelease({
                        ...release,
                        sort_order: e.target.value,
                      })}
                    />
                  </label>

                  <div className="flex gap-2">
                    <button disabled={busy} className="btn">
                      {busy ? 'در حال ذخیره...' : 'ذخیره اثر'}
                    </button>

                    {editRelease && (
                      <button
                        type="button"
                        className="btn btn-dark"
                        onClick={() => {
                          setRelease(blankRelease);
                          setویرایشRelease(null);
                        }}
                      >
                        لغو
                      </button>
                    )}
                  </div>
                </form>
              </div>

              <div className="space-y-3">
                <div className="eyebrow">منتشرشده / زمان‌بندی‌شده</div>

                {releases.map(x => (
                  <div
                    key={x.id}
                    className="admin-card flex gap-4 items-center"
                  >
                    <div className="w-16 h-16 bg-zinc-800 shrink-0">
                      {x.cover_url && (
                        <img
                          src={x.cover_url}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="font-bold">{x.title}</div>
                      <div className="text-[10px] text-zinc-500 mt-1">
                        {x.type} · {x.status} · {new Date(x.release_at).toLocaleString()}
                      </div>
                    </div>

                    <button
                      className="text-xs text-zinc-300"
                      onClick={() => {
                        setRelease({
                          ...x,
                          release_type: String(x.type || 'single').toLowerCase(),
                          release_date: localInZone(
                            x.release_at,
                            x.release_timezone || 'Asia/Tehran'
                          ),
                          timezone: x.release_timezone || 'Asia/Tehran',
                        });
                        setویرایشRelease(x.id);
                      }}
                    >
                      ویرایش
                    </button>

                    <button
                      className="text-xs text-red-400"
                      onClick={() => remove('releases', x.id)}
                    >
                      حذف
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'pages' && (
            <div className="grid xl:grid-cols-2 gap-6">
              <div className="admin-card">
                <div className="eyebrow mb-2">مدیریت صفحات</div>

                <h2 className="display text-4xl mb-6">
                  {editPage ? 'ویرایش صفحه' : 'ساخت صفحه'}
                </h2>

                <form onSubmit={savePage} className="space-y-4">
                  <label className="text-xs text-zinc-400 block">
                    عنوان صفحه
                    <input
                      className="input mt-2"
                      value={page.title}
                      onChange={e => setPage({
                        ...page,
                        title: e.target.value,
                      })}
                      required
                    />
                  </label>

                  <label className="text-xs text-zinc-400 block">
                    شناسه نشانی
                    <input
                      className="input mt-2"
                      value={page.slug}
                      onChange={e => setPage({
                        ...page,
                        slug: e.target.value,
                      })}
                      placeholder="about-me"
                      required
                    />
                  </label>

                  <label className="text-xs text-zinc-400 block">
                    چیدمان
                    <select
                      className="input mt-2"
                      value={page.layout || 'standard'}
                      onChange={e => setPage({
                        ...page,
                        layout: e.target.value,
                      })}
                    >
                      <option value="standard">استاندارد / متن‌محور</option>
                      <option value="wide">عریض / تحریریه‌ای</option>
                      <option value="split">دو بخشی</option>
                      <option value="immersive">تمام‌صفحه</option>
                    </select>
                  </label>

                  <label className="text-xs text-zinc-400 block">
                    محتوا
                    <textarea
                      className="input mt-2 min-h-56"
                      value={page.content}
                      onChange={e => setPage({
                        ...page,
                        content: e.target.value,
                      })}
                    />
                  </label>

                  {fileField(
                    'تصویر اصلی',
                    'hero_image',
                    page.hero_image,
                    v => setPage({ ...page, hero_image: v })
                  )}

                  <label className="flex gap-3 items-center text-xs text-zinc-400">
                    <input
                      type="checkbox"
                      checked={!!page.published}
                      onChange={e => setPage({
                        ...page,
                        published: e.target.checked,
                      })}
                    />
                    انتشار (افزودن به فهرست)
                  </label>

                  <label className="text-xs text-zinc-400 block">
                    ترتیب نمایش در فهرست
                    <input
                      className="input mt-2"
                      type="number"
                      value={page.sort_order}
                      onChange={e => setPage({
                        ...page,
                        sort_order: e.target.value,
                      })}
                    />
                  </label>

                  <div className="flex gap-2">
                    <button className="btn">ذخیره صفحه</button>

                    {editPage && (
                      <button
                        type="button"
                        className="btn btn-dark"
                        onClick={() => {
                          setPage(blankPage);
                          setویرایشPage(null);
                        }}
                      >
                        لغو
                      </button>
                    )}
                  </div>
                </form>
              </div>

              <div className="space-y-3">
                <div className="eyebrow">صفحات شما</div>

                {pages.map(x => (
                  <div
                    key={x.id}
                    className="admin-card flex items-center gap-3"
                  >
                    <div className="flex-1">
                      <div>{x.title}</div>
                      <div className="text-[10px] text-zinc-500">
                        /{x.slug} · {x.is_published ? 'Published' : 'پیش‌نویس'}
                      </div>
                    </div>

                    <button
                      className="text-xs"
                      onClick={() => {
                        setPage({
                          ...x,
                          hero_image: x.hero_image_url || '',
                          published: !!x.is_published,
                        });
                        setویرایشPage(x.id);
                      }}
                    >
                      ویرایش
                    </button>

                    <button
                      className="text-xs text-red-400"
                      onClick={() => remove('pages', x.id)}
                    >
                      حذف
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <form
              onSubmit={saveSettings}
              className="admin-card max-w-3xl space-y-5"
            >
              <div className="eyebrow">
                پروفایل هنرمند و پیوندها
              </div>

              <h2 className="display text-4xl">هویت سایت</h2>

              <label className="text-xs text-zinc-400 block">
                نام هنرمند
                <input
                  className="input mt-2"
                  value={settings.site_name || 'RED HOOD'}
                  onChange={e => setSettings({
                    ...settings,
                    site_name: e.target.value,
                  })}
                />
              </label>

              <label className="text-xs text-zinc-400 block">
                زندگی‌نامه
                <textarea
                  className="input mt-2 min-h-28"
                  value={settings.bio || ''}
                  onChange={e => setSettings({
                    ...settings,
                    bio: e.target.value,
                  })}
                />
              </label>

              {fileField(
                'تصویر پروفایل هنرمند',
                'profile_image',
                settings.profile_image || '',
                v => setSettings({
                  ...settings,
                  profile_image: v || null,
                }),
                true
              )}

              {fileField(
                'نشان سایت',
                'logo_url',
                settings.logo_url || '',
                v => setSettings({
                  ...settings,
                  logo_url: v,
                })
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                {(['spotify_url', 'soundcloud_url', 'instagram_url', 'youtube_url'] as const).map(k => (
                  <label key={k} className="text-xs text-zinc-400">
                    {k.replace('_url', '').toUpperCase()} URL
                    <input
                      className="input mt-2"
                      value={settings[k] || ''}
                      onChange={e => setSettings({
                        ...settings,
                        [k]: e.target.value,
                      })}
                    />
                  </label>
                ))}
              </div>

              <label className="text-xs text-zinc-400 block">
                اثر منتخب
                <select
                  className="input mt-2"
                  value={settings.featured_release_id || ''}
                  onChange={e => setSettings({
                    ...settings,
                    featured_release_id: e.target.value || null,
                  })}
                >
                  <option value="">خودکار / جدیدترین اثر</option>
                  {releases.map(x => (
                    <option key={x.id} value={x.id}>
                      {x.title}
                    </option>
                  ))}
                </select>
              </label>

              <button className="btn" disabled={busy}>
                {busy ? 'در حال ذخیره...' : 'ذخیره تنظیمات سایت'}
              </button>
            </form>
          )}

          {tab === 'background' && (
            <form
              onSubmit={saveپس‌زمینه}
              className="admin-card max-w-3xl space-y-5"
            >
              <div className="eyebrow">مدیریت ظاهر</div>
              <h2 className="display text-4xl">مدیریت پس‌زمینه</h2>
              <p className="text-sm leading-6 text-zinc-400">
                تصویر را بارگذاری کنید تا پیش‌نمایش آن را ببینید و برای به‌روزرسانی آینده به‌صورت پیش‌نویس ذخیره کنید. ظاهر سایت فعلاً تغییر نمی‌کند.
              </p>

              {fileField(
                'پس‌زمینه image',
                'background_image_url',
                backgroundImage,
                setپس‌زمینهImage,
                true
              )}

              <div className="border border-zinc-800 p-4 text-xs leading-6 text-zinc-500">
                فقط پیش‌نویس. این تصویر برای استفاده در آینده ذخیره می‌شود و ذخیره یا حذف آن پس‌زمینه سایت عمومی را تغییر نمی‌دهد.
              </div>

              <button className="btn" disabled={busy}>
                {busy ? 'در حال ذخیره...' : 'ذخیره پیش‌نویس پس‌زمینه'}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
