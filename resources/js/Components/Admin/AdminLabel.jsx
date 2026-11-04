export default function AdminLabel({ value, className = '', children, ...props }) {
    return (
        <label
            {...props}
            className={'mb-1.5 block text-sm font-medium text-gray-700 ' + className}
        >
            {value ?? children}
        </label>
    );
}
