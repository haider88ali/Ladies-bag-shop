import MainLayout from '../Layouts/MainLayout';
import Seo from '../Components/Seo';

export default function Contact() {
    return (
        <MainLayout>
            <Seo title="Contact Us - Order Support & WhatsApp Help" description="Get in touch with ZENUXRY for order support, product questions or WhatsApp chat." />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <h1 className="text-3xl font-semibold text-gray-700 mb-10">Contact Us</h1>

                <div className="space-y-12">
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-wide text-gray-800 mb-4">
                            How can I contact ZENUXRY customer service department?
                        </h2>
                        <p className="text-gray-600 mb-4">
                            You can contact us with any questions related to online sales through the following channels:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-gray-600 mb-4">
                            <li>UAN: <a href="tel:+923713015233" className="underline hover:text-primary-dark">+92 371 3015233</a></li>
                            <li>Email: <a href="mailto:zenuxrycollection@gmail.com" className="underline hover:text-primary-dark">zenuxrycollection@gmail.com</a></li>
                            <li>You can also connect with us via Facebook, Instagram, and WhatsApp</li>
                        </ul>
                        <p className="text-gray-600">Customer Service Department Hours: Monday to Sunday - 10:00 AM to 10:00 PM PST</p>
                    </div>

                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-wide text-gray-800 mb-4">
                            How can I file an online / store complaint?
                        </h2>
                        <p className="text-gray-600 mb-4">You can contact our Customer Service department via the channels below:</p>
                        <ul className="list-disc list-inside space-y-2 text-gray-600 mb-4">
                            <li>UAN: <a href="tel:+923713015233" className="underline hover:text-primary-dark">+92 371 3015233</a></li>
                            <li>Email: <a href="mailto:zenuxrycollection@gmail.com" className="underline hover:text-primary-dark">zenuxrycollection@gmail.com</a></li>
                        </ul>
                        <p className="text-gray-600">
                            You can send us your suggestions using any of the contact mediums mentioned above. We would be happy to receive your comments and suggestions for future improvements.
                        </p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
