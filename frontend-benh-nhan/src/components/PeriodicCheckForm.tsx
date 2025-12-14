import React, { useState } from 'react';

type Props = {
    onNext?: (data: { startDate: string; endDate?: string }) => void;
};

const InfoIcon = ({ title }: { title: string }) => (
    <div className="relative inline-block group">
        <span className="sr-only">{title}</span>
        <div className="w-6 h-6 flex items-center justify-center rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold border border-indigo-100" aria-hidden>
            i
        </div>
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-sm text-gray-700 rounded-md shadow-md px-3 py-2 whitespace-nowrap z-10 border border-gray-100">
            {title}
        </div>
    </div>
);

const PeriodicCheckForm: React.FC<Props> = ({ onNext }) => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [touched, setTouched] = useState(false);

    const isValid = !!startDate;

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        setTouched(true);
        if (!isValid) return;
        onNext?.({ startDate, endDate: endDate || undefined });
    };

    return (
        <form onSubmit={submit} className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Khám định kỳ</h3>

            <div className="space-y-5">
                {/* Start date */}
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        Ngày bắt đầu <span className="text-rose-600">*</span>
                        <span className="ml-2 group">
                            <InfoIcon title="Đây là ngày khám định kỳ đầu tiên" />
                        </span>
                    </label>
                    <div className="mt-2">
                        <input
                            type="date"
                            className={`w-full rounded-md border px-3 py-2 bg-white text-sm outline-none focus:ring-2 focus:ring-indigo-200 ${!isValid && touched ? 'border-rose-500' : 'border-gray-200'
                                }`}
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            aria-required
                            aria-invalid={!isValid && touched}
                        />
                        <p className="mt-2 text-xs text-gray-500">Đây là ngày khám định kỳ đầu tiên</p>
                        {!isValid && touched && (
                            <p className="mt-1 text-xs text-rose-600">Vui lòng chọn ngày bắt đầu</p>
                        )}
                    </div>
                </div>

                {/* End date */}
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        Ngày kết thúc <span className="text-gray-400 text-xs">(tùy chọn)</span>
                        <span className="ml-2 group">
                            <InfoIcon title="Nếu để trống hệ thống sẽ tự tạo lịch khám liên tục" />
                        </span>
                    </label>
                    <div className="mt-2">
                        <input
                            type="date"
                            className="w-full rounded-md border border-gray-200 px-3 py-2 bg-white text-sm outline-none focus:ring-2 focus:ring-indigo-200"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                        <p className="mt-2 text-xs text-gray-500">Nếu để trống hệ thống sẽ tự tạo lịch khám liên tục</p>
                    </div>
                </div>

                <div className="pt-2 flex justify-end">
                    <button
                        type="submit"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-white text-sm font-medium shadow-sm ${isValid ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-indigo-300 cursor-not-allowed'
                            }`}
                        disabled={!isValid}
                    >
                        Tiếp theo
                    </button>
                </div>
            </div>
        </form>
    );
};

export default PeriodicCheckForm;
