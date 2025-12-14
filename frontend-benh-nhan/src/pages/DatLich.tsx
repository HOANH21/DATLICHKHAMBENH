import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, RefreshCw, Heart, Briefcase } from 'lucide-react';
import DatLichKhamBenh from './DatLichKham';
import TaiKham from './TaiKham';
import KhamDinhKy from './KhamDinhKy';
import KhamXinViec from './KhamXinViec'; // ✅ Import KhamXinViec

const DatLich = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const tabParam = searchParams.get('tab') as 'kham-benh' | 'tai-kham' | 'dinh-ki' | 'xin-viec' | null;
    const [activeTab, setActiveTab] = useState<'kham-benh' | 'tai-kham' | 'dinh-ki' | 'xin-viec'>(tabParam || 'kham-benh');

    // ✅ Sync URL param với active tab
    useEffect(() => {
        if (tabParam && ['kham-benh', 'tai-kham', 'dinh-ki', 'xin-viec'].includes(tabParam)) {
            setActiveTab(tabParam);
        }
    }, [tabParam]);

    // ✅ Update URL khi đổi tab
    const handleTabChange = (tab: 'kham-benh' | 'tai-kham' | 'dinh-ki' | 'xin-viec') => {
        setActiveTab(tab);
        setSearchParams({ tab });
    };

    const tabs = [
        {
            id: 'kham-benh',
            label: 'Khám Bệnh',
            icon: Calendar,
            bgColor: 'bg-primary-50',
            activeColor: 'bg-gradient-to-br from-primary-cyan to-primary-light',
            textColor: 'text-primary-dark',
            iconColor: 'text-primary-teal'
        },
        {
            id: 'tai-kham',
            label: 'Tái Khám',
            icon: RefreshCw,
            bgColor: 'bg-primary-50',
            activeColor: 'bg-gradient-to-br from-primary-cyan to-primary-light',
            textColor: 'text-primary-dark',
            iconColor: 'text-primary-teal'
        },
        {
            id: 'dinh-ki',
            label: 'Khám Định Kỳ',
            icon: Heart,
            bgColor: 'bg-primary-50',
            activeColor: 'bg-gradient-to-br from-primary-cyan to-primary-light',
            textColor: 'text-primary-dark',
            iconColor: 'text-primary-teal'
        },
        {
            id: 'xin-viec',
            label: 'Khám Xin Việc',
            icon: Briefcase,
            bgColor: 'bg-primary-50',
            activeColor: 'bg-gradient-to-br from-primary-cyan to-primary-light',
            textColor: 'text-primary-dark',
            iconColor: 'text-primary-teal'
        }
    ];

    const currentTab = tabs.find(t => t.id === activeTab);

    return (
        <div className="max-w-5xl mx-auto">
            {/* Clean Minimal Tabs */}
            <div className="mb-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => handleTabChange(tab.id as any)}
                                className={`group p-6 rounded-2xl transition-all duration-300 border-2 ${isActive
                                    ? `${tab.activeColor} border-blue-200 shadow-sm`
                                    : `bg-white border-gray-100 hover:border-blue-100 hover:${tab.bgColor}`
                                    }`}
                            >
                                <div className="flex flex-col items-center gap-3">
                                    <div className={`rounded-full p-3 transition-all ${isActive ? 'bg-white' : 'bg-blue-50/50'
                                        }`}>
                                        <Icon className={`h-7 w-7 ${isActive ? tab.iconColor : 'text-gray-400'}`} />
                                    </div>
                                    <div className={`font-medium text-base text-center ${isActive ? tab.textColor : 'text-gray-500'
                                        }`}>
                                        {tab.label}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Tab Content */}
            <div className="animate-fadeIn">
                {activeTab === 'kham-benh' && <DatLichKhamBenh />}
                {activeTab === 'tai-kham' && <TaiKham />}
                {activeTab === 'dinh-ki' && <KhamDinhKy />}
                {activeTab === 'xin-viec' && <KhamXinViec />} {/* ✅ Hiển thị KhamXinViec */}
            </div>
        </div>
    );
};

export default DatLich;
