import AdminLabel from '@/Components/Admin/AdminLabel';
import AdminInput from '@/Components/Admin/AdminInput';
import InputError from '@/Components/InputError';
import AdminButton from '@/Components/AdminButton';
import ImageDropzone from '@/Components/ImageDropzone';
import { Link } from '@inertiajs/react';

function Card({ title, children }) {
    return (
        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-4">
                <h2 className="font-semibold text-gray-800">{title}</h2>
            </div>
            <div className="p-6">{children}</div>
        </div>
    );
}

export default function BannerForm({ data, setData, errors, processing, onSubmit, submitLabel }) {
    const isPromo = data.position === 'promo';
    const isOffer = data.position === 'offer';

    return (
        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Live preview */}
            <div className="lg:col-span-1">
                {isOffer ? (
                    <div className="sticky top-24 overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5">
                        <div className="relative bg-gray-100">
                            {data.image ? (
                                <img src={data.image} alt="" className="w-full h-auto" />
                            ) : (
                                <div className="flex aspect-[16/9] items-center justify-center text-sm text-gray-400">No image yet</div>
                            )}
                            <div className="absolute inset-x-0 bottom-0 p-5">
                                <span className="inline-flex items-center gap-1.5 bg-primary-dark text-white px-4 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.15em]">
                                    {data.cta_text || 'Shop Now'}
                                </span>
                            </div>
                        </div>
                        <p className="p-3 text-center text-[10px] uppercase tracking-wider text-gray-400">Shown full-width exactly as uploaded — only the button overlays it.</p>
                    </div>
                ) : isPromo ? (
                    <div className="sticky top-24 rounded-2xl p-6 shadow-sm ring-1 ring-black/5 text-center" style={{ backgroundColor: data.bg_color || '#F4E4E1' }}>
                        {data.tag && (
                            <p className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-2">{data.tag}</p>
                        )}
                        <h3 className="font-display text-2xl font-semibold text-gray-900 mb-2">{data.title || 'Banner Title'}</h3>
                        {data.subtitle && <p className="text-sm text-gray-600 mb-4">{data.subtitle}</p>}
                        <span className="inline-flex items-center gap-2 border border-primary-dark text-primary-dark px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em]">
                            {data.cta_text || 'Shop Now'}
                        </span>
                        {(data.images || []).length > 0 && (
                            <div className="mt-6 grid gap-3" style={{ gridTemplateColumns: `repeat(${data.images.length}, 1fr)` }}>
                                {data.images.map((img, i) => (
                                    <img key={i} src={img} alt="" className="w-full aspect-square object-contain" style={{ mixBlendMode: 'multiply' }} />
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    // Mirrors the real homepage hero: text on the left, photo on the right.
                    <div className="sticky top-24 rounded-2xl p-6 shadow-sm ring-1 ring-black/5 overflow-hidden" style={{ backgroundColor: data.bg_color || '#F4E4E1' }}>
                        <div className="flex items-center gap-4">
                            <div className="flex-1 min-w-0">
                                {data.tag && (
                                    <p className="text-accent text-[10px] font-semibold uppercase tracking-[0.2em] mb-2 truncate">{data.tag}</p>
                                )}
                                <h3 className="font-display text-lg font-semibold text-gray-900 mb-2 leading-tight">{data.title || 'Banner Title'}</h3>
                                {data.subtitle && <p className="text-xs text-gray-600 mb-4 line-clamp-2">{data.subtitle}</p>}
                                <span className="inline-flex items-center gap-1.5 border border-primary-dark text-primary-dark px-4 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.15em]">
                                    {data.cta_text || 'Shop Now'}
                                </span>
                            </div>
                            <div className="relative flex-1 h-48 shrink-0">
                                {data.image && (
                                    <img src={data.image} alt="" className="absolute inset-0 m-auto h-full w-full object-contain" style={{ mixBlendMode: 'multiply' }} />
                                )}
                            </div>
                        </div>
                        <p className="mt-4 text-center text-[10px] uppercase tracking-wider text-gray-400">Preview — homepage hero is full-width &amp; full-height</p>
                    </div>
                )}
            </div>

            {/* Form fields */}
            <div className="space-y-6 lg:col-span-2">
                {isPromo ? (
                    <Card title="Collage Photos (2-3 recommended)">
                        <ImageDropzone
                            images={data.images || []}
                            onChange={(images) => setData('images', images)}
                            uploadRoute="admin.banners.upload-image"
                        />
                        <p className="mt-2 text-xs text-gray-400">
                            Shot on a plain white background works best — photos blend into the strip's background color automatically.
                        </p>
                        <InputError message={errors.images} className="mt-2" />
                    </Card>
                ) : isOffer ? (
                    <Card title="Offer Banner Photo">
                        <ImageDropzone
                            images={data.image ? [data.image] : []}
                            onChange={(images) => setData('image', images[images.length - 1] || '')}
                            uploadRoute="admin.banners.upload-image"
                        />
                        <p className="mt-2 text-xs text-gray-400">
                            Shown full-width/full-bleed with your title overlaid at the bottom — any photo works here.
                        </p>
                        <InputError message={errors.image} className="mt-2" />
                    </Card>
                ) : (
                    <Card title="Banner Photo">
                        <ImageDropzone
                            images={data.image ? [data.image] : []}
                            onChange={(images) => setData('image', images[images.length - 1] || '')}
                            uploadRoute="admin.banners.upload-image"
                        />
                        <p className="mt-2 text-xs text-gray-400">
                            Use a photo shot on a plain white background — it blends into the banner's background color automatically.
                        </p>
                        <InputError message={errors.image} className="mt-2" />
                    </Card>
                )}

                <Card title="Banner Content">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <AdminLabel htmlFor="position" value="Section" />
                            <select
                                id="position"
                                value={data.position || 'hero'}
                                onChange={(e) => setData('position', e.target.value)}
                                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-primary-dark focus:ring-1 focus:ring-primary-dark"
                            >
                                <option value="hero">Homepage Hero Slider</option>
                                <option value="promo">Sale / Promo Strip</option>
                                <option value="offer">Offer Banner (e.g. free gift)</option>
                            </select>
                            <InputError message={errors.position} className="mt-2" />
                        </div>

                        {!isOffer && (
                            <div>
                                <AdminLabel htmlFor="tag" value="Tag (small label above title)" />
                                <AdminInput
                                    id="tag"
                                    placeholder="e.g. New Collection 2026"
                                    value={data.tag || ''}
                                    onChange={(e) => setData('tag', e.target.value)}
                                />
                                <InputError message={errors.tag} className="mt-2" />
                            </div>
                        )}

                        {!isOffer && (
                            <div>
                                <AdminLabel htmlFor="bg_color" value="Background Color" />
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={data.bg_color || '#F4E4E1'}
                                        onChange={(e) => setData('bg_color', e.target.value)}
                                        className="h-9 w-9 shrink-0 cursor-pointer rounded-lg border border-gray-200 p-0.5"
                                    />
                                    <AdminInput
                                        id="bg_color"
                                        value={data.bg_color || ''}
                                        onChange={(e) => setData('bg_color', e.target.value)}
                                    />
                                </div>
                                <InputError message={errors.bg_color} className="mt-2" />
                            </div>
                        )}

                        {isOffer ? (
                            <div className="sm:col-span-2">
                                <AdminLabel htmlFor="title" value="Internal Label (optional, used as image alt text)" />
                                <AdminInput
                                    id="title"
                                    placeholder="e.g. Free Silk Stole Offer"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                />
                                <InputError message={errors.title} className="mt-2" />
                            </div>
                        ) : (
                            <>
                                <div className="sm:col-span-2">
                                    <AdminLabel htmlFor="title" value="Title" />
                                    <AdminInput
                                        id="title"
                                        placeholder="e.g. Bag Energy, Elevated"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                    />
                                    <InputError message={errors.title} className="mt-2" />
                                </div>

                                <div className="sm:col-span-2">
                                    <AdminLabel htmlFor="subtitle" value="Subtitle" />
                                    <AdminInput
                                        id="subtitle"
                                        placeholder="Short supporting line under the title"
                                        value={data.subtitle || ''}
                                        onChange={(e) => setData('subtitle', e.target.value)}
                                    />
                                    <InputError message={errors.subtitle} className="mt-2" />
                                </div>
                            </>
                        )}

                        <div>
                            <AdminLabel htmlFor="cta_text" value="Button Text" />
                            <AdminInput
                                id="cta_text"
                                placeholder="Shop Now"
                                value={data.cta_text || ''}
                                onChange={(e) => setData('cta_text', e.target.value)}
                            />
                            <InputError message={errors.cta_text} className="mt-2" />
                        </div>

                        <div>
                            <AdminLabel htmlFor="href" value="Button Link" />
                            <AdminInput
                                id="href"
                                placeholder="/shop"
                                value={data.href || ''}
                                onChange={(e) => setData('href', e.target.value)}
                            />
                            <InputError message={errors.href} className="mt-2" />
                        </div>

                        <div>
                            <AdminLabel htmlFor="sort_order" value="Order (lower shows first)" />
                            <AdminInput
                                id="sort_order"
                                type="number"
                                value={data.sort_order ?? 0}
                                onChange={(e) => setData('sort_order', e.target.value)}
                            />
                            <InputError message={errors.sort_order} className="mt-2" />
                        </div>

                        <div className="flex items-end">
                            <label className="flex items-center gap-2 text-sm text-gray-700">
                                <input
                                    type="checkbox"
                                    checked={data.is_active}
                                    onChange={(e) => setData('is_active', e.target.checked)}
                                    className="rounded border border-gray-300 text-orange-500 focus:ring-orange-500"
                                />
                                Show on homepage
                            </label>
                        </div>
                    </div>
                </Card>

                <div className="flex justify-end gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                    <Link
                        href={route('admin.banners.index')}
                        className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-200"
                    >
                        Cancel
                    </Link>
                    <AdminButton disabled={processing}>{submitLabel}</AdminButton>
                </div>
            </div>
        </form>
    );
}
