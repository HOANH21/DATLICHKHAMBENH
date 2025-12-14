import { useEffect, useState } from 'react';
import axios from 'axios';

const TestAPI = () => {
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<any>(null);

    useEffect(() => {
        testAPI();
    }, []);

    const testAPI = async () => {
        try {
            const token = localStorage.getItem('admin_token');
            console.log('🔑 Token:', token?.substring(0, 30) + '...');

            if (!token) {
                setError('Không có token trong localStorage');
                return;
            }

            console.log('📡 Calling API...');
            const response = await axios.get('http://localhost:5000/api/truong-khoa/bac-si', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            console.log('✅ Response:', response);
            setResult(response.data);
        } catch (err: any) {
            console.error('❌ Error:', err);
            console.error('❌ Error response:', err.response);
            setError({
                message: err.message,
                status: err.response?.status,
                data: err.response?.data
            });
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Test API</h1>

            <button
                onClick={testAPI}
                className="mb-4 px-4 py-2 bg-blue-600 text-white rounded"
            >
                Test lại
            </button>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    <h3 className="font-bold">Error:</h3>
                    <pre className="text-sm overflow-auto">
                        {JSON.stringify(error, null, 2)}
                    </pre>
                </div>
            )}

            {result && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                    <h3 className="font-bold">Success:</h3>
                    <pre className="text-sm overflow-auto max-h-96">
                        {JSON.stringify(result, null, 2)}
                    </pre>
                </div>
            )}
        </div>
    );
};

export default TestAPI;
