import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, Filter, Search, Eye, Award, Shield } from 'lucide-react';

interface Document {
  id: string;
  type: 'statement' | 'certificate' | 'tax-document';
  title: string;
  description: string;
  date: string;
  period?: string;
  size: string;
  status: 'ready' | 'processing' | 'expired';
  downloadUrl?: string;
}

const documents: Document[] = [
  {
    id: '1',
    type: 'statement',
    title: 'كشف حساب شهري',
    description: 'كشف مفصل لجميع المعاملات والأرصدة',
    date: '2024-01-01',
    period: 'ديسمبر 2023',
    size: '2.4 MB',
    status: 'ready',
    downloadUrl: '#'
  },
  {
    id: '2',
    type: 'certificate',
    title: 'شهادة رصيد',
    description: 'شهادة رسمية بالرصيد الحالي للحساب',
    date: '2024-01-15',
    size: '1.1 MB',
    status: 'ready',
    downloadUrl: '#'
  },
  {
    id: '3',
    type: 'tax-document',
    title: 'إقرار ضريبي',
    description: 'مستند ضريبي للسنة المالية 2023',
    date: '2024-01-10',
    period: '2023',
    size: '3.2 MB',
    status: 'processing'
  },
  {
    id: '4',
    type: 'statement',
    title: 'كشف حساب ربع سنوي',
    description: 'ملخص المعاملات للربع الأخير',
    date: '2023-12-31',
    period: 'Q4 2023',
    size: '4.1 MB',
    status: 'ready',
    downloadUrl: '#'
  },
  {
    id: '5',
    type: 'certificate',
    title: 'شهادة عدم ممانعة',
    description: 'شهادة عدم ممانعة للمعاملات التجارية',
    date: '2023-11-20',
    size: '0.8 MB',
    status: 'expired'
  }
];

const documentTypes = [
  { id: 'all', label: 'جميع المستندات', icon: FileText },
  { id: 'statement', label: 'كشوف الحساب', icon: FileText },
  { id: 'certificate', label: 'الشهادات', icon: Award },
  { id: 'tax-document', label: 'المستندات الضريبية', icon: Shield }
];

export const StatementsAndCertificates: React.FC = () => {
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready':
        return 'bg-lime-accent/20 text-lime-accent';
      case 'processing':
        return 'bg-orange-500/20 text-orange-400';
      case 'expired':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ready':
        return 'جاهز للتحميل';
      case 'processing':
        return 'قيد المعالجة';
      case 'expired':
        return 'منتهي الصلاحية';
      default:
        return 'غير معروف';
    }
  };

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'statement':
        return FileText;
      case 'certificate':
        return Award;
      case 'tax-document':
        return Shield;
      default:
        return FileText;
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesType = selectedType === 'all' || doc.type === selectedType;
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-light-text dark:text-dark-text font-editorial">الكشوف والشهادات</h2>
        <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">استخراج وتحميل كشوف الحساب والشهادات الرسمية</p>
      </motion.div>

      {/* Quick Request Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gradient-to-r from-light-surface/80 to-light-glass dark:from-dark-surface/80 dark:to-dark-glass border border-light-border dark:border-dark-border rounded-2xl p-6 shadow-glass transition-colors duration-300"
      >
        <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">طلب مستند جديد</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex flex-col items-center space-y-2 p-4 bg-light-glass dark:bg-dark-glass rounded-xl hover:bg-lime-accent/10 transition-colors"
          >
            <FileText className="w-8 h-8 text-lime-accent" />
            <span className="text-sm font-medium text-light-text dark:text-dark-text">كشف حساب</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex flex-col items-center space-y-2 p-4 bg-light-glass dark:bg-dark-glass rounded-xl hover:bg-lime-accent/10 transition-colors"
          >
            <Award className="w-8 h-8 text-lime-accent" />
            <span className="text-sm font-medium text-light-text dark:text-dark-text">شهادة رصيد</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex flex-col items-center space-y-2 p-4 bg-light-glass dark:bg-dark-glass rounded-xl hover:bg-lime-accent/10 transition-colors"
          >
            <Shield className="w-8 h-8 text-lime-accent" />
            <span className="text-sm font-medium text-light-text dark:text-dark-text">شهادة عدم ممانعة</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex flex-col items-center space-y-2 p-4 bg-light-glass dark:bg-dark-glass rounded-xl hover:bg-lime-accent/10 transition-colors"
          >
            <FileText className="w-8 h-8 text-lime-accent" />
            <span className="text-sm font-medium text-light-text dark:text-dark-text">مستند ضريبي</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-6">
          {/* Document Type Filter */}
          <div className="flex items-center space-x-2 overflow-x-auto">
            {documentTypes.map((type) => (
              <motion.button
                key={type.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedType(type.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  selectedType === type.id
                    ? 'bg-lime-accent/20 text-lime-accent border border-lime-accent/30'
                    : 'bg-light-glass dark:bg-dark-glass text-light-text dark:text-dark-text hover:bg-lime-accent/10'
                }`}
              >
                <type.icon className="w-4 h-4" />
                <span className="text-sm">{type.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
            <input
              type="text"
              placeholder="البحث في المستندات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300"
            />
          </div>
        </div>
      </motion.div>

      {/* Documents List */}
      <div className="space-y-4">
        {filteredDocuments.map((document, index) => {
          const DocumentIcon = getDocumentIcon(document.type);
          return (
            <motion.div
              key={document.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 hover:border-lime-accent/30 transition-all hover:shadow-glow duration-300"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-lime-accent/10 rounded-full">
                    <DocumentIcon className="w-6 h-6 text-lime-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial">{document.title}</h3>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">{document.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                        {new Date(document.date).toLocaleDateString('ar-AE')}
                      </span>
                      {document.period && (
                        <>
                          <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">•</span>
                          <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{document.period}</span>
                        </>
                      )}
                      <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">•</span>
                      <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{document.size}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(document.status)}`}>
                    {getStatusText(document.status)}
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    {document.status === 'ready' && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-light-glass dark:bg-dark-glass rounded-lg hover:bg-lime-accent/10 transition-colors"
                        >
                          <Eye className="w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-lime-accent/10 text-lime-accent rounded-lg hover:bg-lime-accent/20 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                        </motion.button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Custom Request Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-r from-light-surface/80 to-light-glass dark:from-dark-surface/80 dark:to-dark-glass border border-light-border dark:border-dark-border rounded-2xl p-6 shadow-glass transition-colors duration-300"
      >
        <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">طلب مستند مخصص</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">نوع المستند</label>
              <select className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300">
                <option value="">اختر نوع المستند</option>
                <option value="statement">كشف حساب</option>
                <option value="certificate">شهادة رصيد</option>
                <option value="tax-document">مستند ضريبي</option>
                <option value="other">أخرى</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">من تاريخ</label>
              <input
                type="date"
                className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">الغرض من الاستخدام</label>
              <input
                type="text"
                placeholder="مثال: للمراجعة الضريبية"
                className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300"
              />
            </div>
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">إلى تاريخ</label>
              <input
                type="date"
                className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-lime-accent text-light-base dark:text-dark-base px-6 py-3 rounded-xl font-medium hover:shadow-glow transition-all"
          >
            إرسال الطلب
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};