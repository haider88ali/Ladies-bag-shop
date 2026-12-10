import { useRef, useState } from 'react';
import { UploadCloud, X } from 'lucide-react';

export default function ImageDropzone({ images = [], onChange, uploadRoute = 'admin.products.upload-image' }) {
    const inputRef = useRef(null);
    const [dragging, setDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState(null);

    async function uploadFiles(files) {
        setError(null);
        setUploading(true);

        try {
            const uploaded = [];
            for (const file of files) {
                const formData = new FormData();
                formData.append('image', file);

                const response = await window.axios.post(
                    route(uploadRoute),
                    formData,
                    { headers: { 'Content-Type': 'multipart/form-data' } },
                );

                uploaded.push(response.data.url);
            }
            onChange([...images, ...uploaded]);
        } catch (e) {
            setError('Upload failed. Please try a smaller image (max 5MB) in JPG, PNG or GIF format.');
        } finally {
            setUploading(false);
        }
    }

    function handleDrop(e) {
        e.preventDefault();
        setDragging(false);
        if (e.dataTransfer.files?.length) {
            uploadFiles(Array.from(e.dataTransfer.files));
        }
    }

    function handleBrowse(e) {
        if (e.target.files?.length) {
            uploadFiles(Array.from(e.target.files));
        }
        e.target.value = '';
    }

    function removeImage(index) {
        onChange(images.filter((_, i) => i !== index));
    }

    return (
        <div>
            <div
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-14 text-center transition ${
                    dragging ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-orange-400'
                }`}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleBrowse}
                />
                <UploadCloud className="h-10 w-10 text-orange-500" />
                <p className="mt-4 text-lg font-semibold text-gray-800">
                    {uploading ? (
                        'Uploading...'
                    ) : (
                        <>
                            Drop your images here, or{' '}
                            <span className="text-orange-500">click to browse</span>
                        </>
                    )}
                </p>
                <p className="mt-1 text-sm text-gray-400">
                    1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
                </p>
            </div>

            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

            {images.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                    {images.map((src, i) => (
                        <div key={i} className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                            <img src={src} alt="" className="h-full w-full object-cover" />
                            <button
                                type="button"
                                onClick={() => removeImage(i)}
                                className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white opacity-0 transition group-hover:opacity-100"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
