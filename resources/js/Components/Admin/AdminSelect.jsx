import { ChevronDown } from 'lucide-react';

export default function AdminSelect({ className = '', wrapperClassName = '', children, ...props }) {
    return (
        <div className={'relative ' + wrapperClassName}>
            <select
                {...props}
                className={
                    'block w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-3.5 pr-10 text-sm text-gray-800 shadow-sm focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-0 ' +
                    className
                }
            >
                {children}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        </div>
    );
}
