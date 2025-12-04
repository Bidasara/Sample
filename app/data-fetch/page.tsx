'use client';

import React, { useState, useEffect } from 'react';
import { Loader, Server, AlertTriangle } from 'lucide-react';

// Define the expected structure of the data fetched from the API
interface FetchedData {
    message: string;
    timestamp: string;
    data: number[];
}

const DataFetchingPage = () => {
    const [data, setData] = useState<FetchedData | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Function to fetch data from the Next.js backend API
    const fetchData = async () => {
        setIsLoading(true);
        setError(null);
        try {
            // Call the local API endpoint defined in app/api/data/route.ts
            const response = await fetch('/api/data', {
                method: 'GET',
                // Important: Next.js API Routes don't need the full URL (e.g., http://localhost:3000)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const result: FetchedData = await response.json();
            setData(result);
        } catch (err) {
            console.error("Fetch error:", err);
            setError("Failed to load data from the server. Check console for details.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-8 flex items-start justify-center">
            <div className="w-full max-w-2xl bg-white shadow-xl rounded-xl p-8">
                <header className="mb-6 border-b pb-4">
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center">
                        <Server className="w-6 h-6 mr-3 text-blue-500" />
                        Full-Stack Data Interaction
                    </h1>
                    <p className="text-gray-500 mt-1">Frontend fetching from local Backend API route: `/api/data`</p>
                </header>

                <main>
                    {isLoading && (
                        <div className="flex items-center justify-center p-8 text-blue-600">
                            <Loader className="w-6 h-6 animate-spin mr-3" />
                            <p>Loading data...</p>
                        </div>
                    )}

                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md flex items-center">
                            <AlertTriangle className="w-5 h-5 mr-3" />
                            {error}
                        </div>
                    )}

                    {data && (
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-gray-700">API Response Details:</h2>
                            
                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                                <p className="text-sm font-mono text-gray-800 break-words">
                                    <span className="font-bold text-green-600">Message:</span> {data.message}
                                </p>
                                <p className="text-sm font-mono text-gray-800 break-words mt-2">
                                    <span className="font-bold text-green-600">Timestamp:</span> {new Date(data.timestamp).toLocaleString()}
                                </p>
                            </div>

                            <div className="p-4 border rounded-lg shadow-sm">
                                <h3 className="font-medium text-gray-700">Processed Data:</h3>
                                <ul className="list-disc list-inside ml-4 mt-2 text-gray-600">
                                    {data.data.map((item, index) => (
                                        <li key={index} className="font-mono">{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}

                    <div className="mt-6">
                        <button
                            onClick={fetchData}
                            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={isLoading}
                        >
                            Refetch Data
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DataFetchingPage;