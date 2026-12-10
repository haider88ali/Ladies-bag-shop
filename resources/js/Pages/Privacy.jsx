import MainLayout from '../Layouts/MainLayout';
import Seo from '../Components/Seo';

const sections = [
    {
        title: 'Information We Collect',
        body: 'When you create an account, place an order, or contact us, we collect information such as your name, phone number, email address, and shipping address. We also collect order details (items, quantities, payment method) needed to fulfill your purchase.',
    },
    {
        title: 'How We Use Your Information',
        body: 'We use your information to process and deliver orders, communicate order updates (including via WhatsApp), respond to customer service requests, and improve our products and website experience.',
    },
    {
        title: 'Sharing of Information',
        body: 'We do not sell your personal information. We only share necessary details — such as your name, phone number, and address — with our delivery/courier partners to fulfill orders, and with payment processors when applicable.',
    },
    {
        title: 'Cookies',
        body: 'Our website may use cookies to keep you signed in, remember items in your cart, and understand how visitors use our site. You can disable cookies in your browser, though some features may not work correctly as a result.',
    },
    {
        title: 'Data Security',
        body: 'We take reasonable technical and organizational measures to protect your personal information from unauthorized access, loss, or misuse.',
    },
    {
        title: 'Your Rights',
        body: 'You may request access to, correction of, or deletion of your personal data at any time by contacting us using the details below.',
    },
    {
        title: 'Changes to This Policy',
        body: 'We may update this Privacy Policy from time to time. Any changes will be posted on this page.',
    },
];

export default function Privacy() {
    return (
        <MainLayout>
            <Seo title="Privacy Policy - How We Protect Your Data" description="Learn how ZENUXRY collects, uses and protects your personal information." />
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <h1 className="text-3xl font-semibold text-gray-700 mb-3">Privacy Policy</h1>
                <p className="text-gray-500 mb-10">
                    This Privacy Policy explains how ZENUXRY collects, uses, and protects your personal information when you use our website.
                </p>

                <div className="space-y-10">
                    {sections.map((s) => (
                        <div key={s.title}>
                            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-800 mb-3">{s.title}</h2>
                            <p className="text-gray-600 leading-relaxed">{s.body}</p>
                        </div>
                    ))}
                </div>

                <p className="text-gray-500 mt-12 text-sm">
                    Questions about this policy? Reach us at{' '}
                    <a href="mailto:zenuxrycollection@gmail.com" className="underline hover:text-primary-dark">zenuxrycollection@gmail.com</a>.
                </p>
            </div>
        </MainLayout>
    );
}
