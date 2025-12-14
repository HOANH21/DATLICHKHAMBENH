import { useEffect, useState } from 'react';
import bacSiApi from '@/api/bacSiApi';

const TestAPI = () => {
    const [logs, setLogs] = useState<string[]>([]);
    const [data, setData] = useState<any>(null);

    const addLog = (message: string) => {
        console.log(message);
        setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
    };

    useEffect(() => {
        testAPI();
    }, []);

    const testAPI = async () => {
        try {
            addLog('🔄 Bắt đầu gọi API...');

            const response: any = await bacSiApi.layDanhSach();

            addLog(`📦 Nhận được response: ${typeof response}`);
            addLog(`✅ Response.success: ${response?.success}`);
            addLog(`📊 Response.data type: ${typeof response?.data}`);
            addLog(`📊 Response.data isArray: ${Array.isArray(response?.data)}`);
            addLog(`🔢 Số lượng: ${response?.data?.length || 0}`);

            setData(response);

        } catch (error: any) {
            addLog(`❌ LỖI: ${error.message}`);
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
                <h1 className="text-2xl font-bold mb-4">🧪 Test API Bác Sĩ</h1>

                <button
                    onClick={testAPI}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 mb-4"
                >
                    🔄 Test Lại
                </button>

                <div className="mb-6">
                    <h2 className="text-lg font-semibold mb-2">📝 Logs:</h2>
                    <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm max-h-96 overflow-y-auto">
                        {logs.map((log, i) => (
                            <div key={i}>{log}</div>
                        ))}
                    </div>
                </div>

                {data && (
                    <div>
                        <h2 className="text-lg font-semibold mb-2">📦 Response Data:</h2>
                        <pre className="bg-gray-100 p-4 rounded overflow-x-auto text-xs">
                            {JSON.stringify(data, null, 2)}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TestAPI;
