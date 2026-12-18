import MainLayout from '../Layouts/MainLayout';
import Seo from '../Components/Seo';

const sections = [
    {
        title: 'Orders & Payment',
        body: 'All prices are listed in Pkr and are inclusive of applicable taxes unless stated otherwise. We currently accept Cash on Delivery (COD) — payment is collected by the delivery agent when your order arrives. We reserve the right to cancel any order due to stock unavailability, pricing errors, or suspected fraudulent activity.',
    },
    {
        title: 'Shipping & Delivery',
        body: 'Orders are typically processed within 1–3 business days and delivered within 3–7 business days depending on your location within Pakistan. Delivery within Lahore is free. If you enter a city other than Lahore at checkout, delivery charges will be added to your order total. The charges are shown in your order summary before you place the order. Delivery timelines are estimates and may vary due to courier delays or circumstances beyond our control.',
    },
    {
        title: 'Returns & Exchanges',
        body: 'We accept returns within 7 days of delivery, provided the item is unused, in its original condition, and with all tags and packaging intact. To start a return, contact us on WhatsApp or email with your order number. Refunds for COD orders are issued via bank transfer once the returned item is received and inspected.',
    },
    {
        title: 'Product Accuracy',
        body: 'We make every effort to display our products and their colors as accurately as possible. However, actual colors may vary slightly depending on your screen settings and lighting conditions used in photography.',
    },
    {
        title: 'Account Responsibility',
        body: 'If you create an account with us, you are responsible for maintaining the confidentiality of your login details and for all activity under your account.',
    },
    {
        title: 'Changes to These Terms',
        body: 'We may update these Terms & Conditions from time to time. Continued use of the site after changes are posted constitutes acceptance of the revised terms.',
    },
];

export default function Terms() {
    return (
        <MainLayout>
            <Seo title="Terms & Conditions - Orders & Shipping" description="Read ZENUXRY's terms and conditions for orders, payment, shipping and returns." />
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <h1 className="text-3xl font-semibold text-gray-700 mb-3">Terms &amp; Conditions</h1>
                <p className="text-gray-500 mb-10">
                    These terms govern your use of the ZENUXRY website and any purchases made through it. By placing an order with us, you agree to the terms below.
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
                    Questions about these terms? Reach us at{' '}
                    <a href="mailto:zenuxrycollection@gmail.com" className="underline hover:text-primary-dark">zenuxrycollection@gmail.com</a>.
                </p>
            </div>
        </MainLayout>
    );
}
