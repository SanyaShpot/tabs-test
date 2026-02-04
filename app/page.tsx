import { TabsContainer } from '@/components/tabs';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <TabsContainer />

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Home</h1>
          <div className="space-y-4 text-gray-600">
            <p>Welcome to the application.</p>
            <p>Select a tab above to navigate between different pages, or click the <strong>"+"</strong> button to add a new tab.</p>
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">Instructions</h3>
              <ul className="list-disc pl-6 space-y-1 text-blue-600">
                <li>Single-click a tab to open the page</li>
                <li>Hold and drag a tab to reorder</li>
                <li>Right-click a tab to Pin, Rename, or Close</li>
                <li>Close buttons (×) turn red when you hover over them</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
