import AdminLabel from '@/Components/Admin/AdminLabel';
import AdminInput from '@/Components/Admin/AdminInput';
import AdminSelect from '@/Components/Admin/AdminSelect';
import AdminTextarea from '@/Components/Admin/AdminTextarea';
import InputError from '@/Components/InputError';
import AdminButton from '@/Components/AdminButton';
import ImageDropzone from '@/Components/ImageDropzone';
import { Link } from '@inertiajs/react';
import { Tag, X } from 'lucide-react';
import { useState } from 'react';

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

export default function ProductForm({ data, setData, errors, processing, onSubmit, submitLabel, categories = [] }) {
    const [swatch, setSwatch] = useState('#000000');
    const category = categories.find((c) => String(c.id) === String(data.category_id));
    const discount =
        data.original_price && data.price && data.original_price > data.price
            ? Math.round(((data.original_price - data.price) / data.original_price) * 100)
            : null;

    function addSwatch() {
        if (!data.color_variants?.includes(swatch)) {
            setData('color_variants', [...(data.color_variants || []), swatch]);
        }
    }

    function removeSwatch(hex) {
        setData('color_variants', (data.color_variants || []).filter((c) => c !== hex));
    }

    return (
        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Live preview */}
            <div className="lg:col-span-1">
                <div className="sticky top-24 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                    <div className="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                        {data.images?.[0] ? (
                            <img src={data.images[0]} alt="" className="h-full w-full object-cover" />
                        ) : (
                            <span className="text-sm text-gray-400">No image yet</span>
                        )}
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-gray-900">
                        {data.name || 'Product Name'}
                    </h3>
                    {category && (
                        <p className="text-sm text-gray-400">({category.name})</p>
                    )}

                    <div className="mt-3">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Price
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                            {discount && (
                                <span className="text-gray-400 line-through">
                                    ${Number(data.original_price).toFixed(0)}
                                </span>
                            )}
                            <span className="text-xl font-bold text-gray-900">
                                ${data.price ? Number(data.price).toFixed(0) : '0'}
                            </span>
                            {discount && (
                                <span className="text-sm font-medium text-emerald-600">
                                    ({discount}% Off)
                                </span>
                            )}
                        </div>
                    </div>

                    {data.color_variants?.length > 0 && (
                        <div className="mt-4">
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                Colors
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {data.color_variants.map((hex) => (
                                    <span
                                        key={hex}
                                        className="h-7 w-7 rounded-full ring-1 ring-black/10"
                                        style={{ backgroundColor: hex }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    <p className="mt-4 text-sm text-gray-500">
                        Stock: <span className="font-medium text-gray-700">{data.stock || 0}</span>
                    </p>

                    <div className="mt-6 flex gap-3">
                        <AdminButton disabled={processing} className="flex-1">
                            {submitLabel}
                        </AdminButton>
                        <Link
                            href={route('admin.products.index')}
                            className="flex flex-1 items-center justify-center rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-200"
                        >
                            Cancel
                        </Link>
                    </div>
                </div>
            </div>

            {/* Form fields */}
            <div className="space-y-6 lg:col-span-2">
                <Card title="Add Product Photo">
                    <ImageDropzone
                        images={data.images || []}
                        onChange={(images) => setData('images', images)}
                    />
                    <InputError message={errors.images} className="mt-2" />
                </Card>

                <Card title="Product Information">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <AdminLabel htmlFor="name" value="Product Name" />
                            <AdminInput
                                id="name"
                                placeholder="Items Name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        <div>
                            <AdminLabel htmlFor="category_id" value="Product Category" />
                            <AdminSelect
                                id="category_id"
                                value={data.category_id}
                                onChange={(e) => setData('category_id', e.target.value)}
                            >
                                <option value="">Choose a category</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </AdminSelect>
                            <InputError message={errors.category_id} className="mt-2" />
                            {categories.length === 0 && (
                                <p className="mt-1 text-xs text-amber-600">
                                    No categories yet — create one on the Categories page first.
                                </p>
                            )}
                        </div>

                        <div>
                            <AdminLabel htmlFor="color" value="Color Name" />
                            <AdminInput
                                id="color"
                                placeholder="e.g. Cognac"
                                value={data.color}
                                onChange={(e) => setData('color', e.target.value)}
                            />
                            <InputError message={errors.color} className="mt-2" />
                        </div>

                        <div>
                            <AdminLabel htmlFor="stock" value="Stock" />
                            <AdminInput
                                id="stock"
                                type="number"
                                placeholder="Quantity"
                                value={data.stock}
                                onChange={(e) => setData('stock', e.target.value)}
                            />
                            <InputError message={errors.stock} className="mt-2" />
                        </div>

                        <div>
                            <AdminLabel htmlFor="rating" value="Rating (1-5)" />
                            <AdminInput
                                id="rating"
                                type="number"
                                min="1"
                                max="5"
                                value={data.rating}
                                onChange={(e) => setData('rating', e.target.value)}
                            />
                            <InputError message={errors.rating} className="mt-2" />
                        </div>

                        <div>
                            <AdminLabel htmlFor="reviews_count" value="Reviews Count" />
                            <AdminInput
                                id="reviews_count"
                                type="number"
                                value={data.reviews_count}
                                onChange={(e) => setData('reviews_count', e.target.value)}
                            />
                            <InputError message={errors.reviews_count} className="mt-2" />
                        </div>
                    </div>

                    <div className="mt-6">
                        <AdminLabel value="Color Variants" />
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            {(data.color_variants || []).map((hex) => (
                                <span
                                    key={hex}
                                    className="flex items-center gap-1 rounded-full py-1 pl-1 pr-2 text-xs ring-1 ring-gray-200"
                                >
                                    <span
                                        className="h-5 w-5 rounded-full ring-1 ring-black/10"
                                        style={{ backgroundColor: hex }}
                                    />
                                    <button type="button" onClick={() => removeSwatch(hex)}>
                                        <X className="h-3 w-3 text-gray-400 hover:text-red-500" />
                                    </button>
                                </span>
                            ))}
                            <input
                                type="color"
                                value={swatch}
                                onChange={(e) => setSwatch(e.target.value)}
                                className="h-9 w-9 cursor-pointer rounded-lg border border-gray-200 p-0.5"
                            />
                            <button
                                type="button"
                                onClick={addSwatch}
                                className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-200"
                            >
                                Add Color
                            </button>
                        </div>
                    </div>

                    <div className="mt-6">
                        <AdminLabel htmlFor="description" value="Description" />
                        <AdminTextarea
                            id="description"
                            rows={4}
                            placeholder="Short description about the product"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                        <InputError message={errors.description} className="mt-2" />
                    </div>

                    <div className="mt-6 flex flex-wrap gap-6">
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <input
                                type="checkbox"
                                checked={data.is_featured}
                                onChange={(e) => setData('is_featured', e.target.checked)}
                                className="rounded border border-gray-300 text-orange-500 focus:ring-orange-500"
                            />
                            Featured
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <input
                                type="checkbox"
                                checked={data.is_new}
                                onChange={(e) => setData('is_new', e.target.checked)}
                                className="rounded border border-gray-300 text-orange-500 focus:ring-orange-500"
                            />
                            New Arrival
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <input
                                type="checkbox"
                                checked={data.on_sale}
                                onChange={(e) => setData('on_sale', e.target.checked)}
                                className="rounded border border-gray-300 text-orange-500 focus:ring-orange-500"
                            />
                            On Sale
                        </label>
                    </div>
                </Card>

                <Card title="Pricing Details">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <AdminLabel htmlFor="price" value="Price" />
                            <div className="relative">
                                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    $
                                </span>
                                <AdminInput
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    placeholder="000"
                                    className="pl-7"
                                    value={data.price}
                                    onChange={(e) => setData('price', e.target.value)}
                                />
                            </div>
                            <InputError message={errors.price} className="mt-2" />
                        </div>

                        <div>
                            <AdminLabel htmlFor="original_price" value="Original Price (optional)" />
                            <div className="relative">
                                <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <AdminInput
                                    id="original_price"
                                    type="number"
                                    step="0.01"
                                    placeholder="000"
                                    className="pl-9"
                                    value={data.original_price}
                                    onChange={(e) => setData('original_price', e.target.value)}
                                />
                            </div>
                            <InputError message={errors.original_price} className="mt-2" />
                        </div>
                    </div>
                    {discount && (
                        <p className="mt-4 text-sm font-medium text-emerald-600">
                            Customers will see a {discount}% discount badge.
                        </p>
                    )}
                </Card>

                <div className="flex justify-end gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                    <Link
                        href={route('admin.products.index')}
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
