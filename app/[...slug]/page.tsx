import { TabsContainer } from '@/components/tabs';

interface PageProps {
    params: Promise<{ slug: string[] }>;
}

export default async function DynamicPage({ params }: PageProps) {
    const { slug } = await params;
    const pageName = slug.join('/');

    return (
        <div className="min-h-screen bg-gray-50">
            <TabsContainer />

            <div className="container mx-auto px-4 py-8">
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">{pageName}</h1>
                    <div className="space-y-4 text-gray-600">
                        <p>This is a dynamic page for: <strong>{pageName}</strong></p>
                        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                            <h3 className="text-lg font-semibold text-blue-800 mb-2">Page Content</h3>
                            <p className="text-blue-600">
                                This page was dynamically created. You can add any content here.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
