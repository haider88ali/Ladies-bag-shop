import { forwardRef } from 'react';

export default forwardRef(function AdminInput({ className = '', ...props }, ref) {
    return (
        <input
            {...props}
            ref={ref}
            className={
                'block w-full rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-0 ' +
                className
            }
        />
    );
});
