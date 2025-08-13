import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, CheckCircle, AlertCircle, DollarSign, Calendar, FileText, Building2 } from 'lucide-react';

interface TradeFinanceProduct {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  minAmount: number;
  maxAmount: number;
  interestRate: string;
  processingTime: string;
  requirements: string[];
  status: 'available' | 'coming-soon';
}

interface Application {
  id: string;
  productName: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected' | 'processing';
  applicationDate: string;
  expectedDecision: string;
  reference: string;
}

const tradeFinanceProducts: TradeFinanceProduct[] = [
  {
    id: 'letter-of-credit',
    name: 'خطاب الاعتماد',
    description: 'ضمان دفع للمعاملات التجارية الدولية مع الحماية الكاملة للطرفين',
    icon: FileText,
    minAmount: 10000,
    maxAmount: 5000000,
    interestRate: '3.5% - 6.5%',
    processingTime: '3-5 أيام عمل',
    requirements: ['سجل تجاري ساري', 'كشف حساب 6 أشهر', 'عقد التوريد', 'فاتورة أولية'],
    status: 'available'
  },
  {
    id: 'trade-guarantee',
    name: 'ضمان تجاري',
    description: 'ضمانات الأداء والدفع المقدم للمشاريع والعقود التجارية',
    icon: Building2,
    minAmount: 5000,
    maxAmount: 2000000,
    interestRate: '2% - 4%',
    processingTime: '2-3 أيام عمل',
    requirements: ['سجل تجاري', 'القوائم المالية', 'تفاصيل العقد', 'ضمانات إضافية'],
    status: 'available'
  },
  {
    id: 'invoice-financing',
    name: 'تمويل الفواتير',
    description: 'تمويل فوري للفواتير المعتمدة مع إمكانية الحصول على السيولة فوراً',
    icon: DollarSign,
    minAmount: 1000,
    maxAmount: 500000,
    interestRate: '8% - 12%',
    processingTime: '24-48 ساعة',
    requirements: ['فاتورة معتمدة', 'عقد مع العميل', 'سجل ائتماني جيد'],
    status: 'available'
  },
  {
    id: 'supply-chain',
    name: 'تمويل سلسلة التوريد',
    description: 'حلول تمويل شاملة لسلسلة التوريد والمخزون',
    icon: TrendingUp,
    minAmount: 50000,
    maxAmount: 10000000,
    interestRate: '4% - 8%',
    processingTime: '5-7 أيام عمل',
    requirements: ['دراسة جدوى', 'عقود التوريد', 'تأمين المخزون', 'ضمانات عقارية'],
    status: 'coming-soon'
  }
];

const applications: Application[] = [
  {
    id: '1',
    productName: 'خطاب الاعتماد',
    amount: 250000,
    currency: 'AED',
    status: 'approved',
    applicationDate: '2024-01-10',
    expectedDecision: '2024-01-15',
    reference: 'LC2024001'
  },
  {
    id: '2',
    productName: 'تمويل الفواتير',
    amount: 75000,
    currency: 'USD',
    status: 'processing',
    applicationDate: '2024-01-12',
    expectedDecision: '2024-01-16',
    reference: 'IF2024002'
  },
  {
    id: '3',
    productName: 'ضمان تجاري',
    amount: 150000,
    currency: 'AED',
    status: 'pending',
    applicationDate: '2024-01-14',
    expectedDecision: '2024-01-18',
    reference: 'TG2024003'
  }
];

export const TradeFinance: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [applicationAmount, setApplicationAmount] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-lime-accent/20 text-lime-accent';
      case 'processing':
        return 'bg-blue-500/20 text-blue-400';
      case 'pending':
        return 'bg-orange-500/20 text-orange-400';
      case 'rejected':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved':
        return 'موافق عليه';
      case 'processing':
        return 'قيد المعالجة';
      case 'pending':
        return 'في الانتظار';
      case 'rejected':
        return 'مرفوض';
      default:
        return 'غير معروف';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-lime-accent" />;
      case 'processing':
        return <Clock className="w-5 h-5 text-blue-400" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-orange-400" />;
      case 'rejected':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-light-text dark:text-dark-text font-editorial">التمويل التجاري</h2>
        <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">حلول تمويل متقدمة للأعمال التجارية والمشاريع</p>
      </motion.div>

      {/* Trade Finance Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {tradeFinanceProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => product.status === 'available' && setSelectedProduct(product.id)}
            className={`bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-all duration-300 cursor-pointer ${
              product.status === 'available' 
                ? 'hover:border-lime-accent/30 hover:shadow-glow' 
                : 'opacity-60 cursor-not-allowed'
            } ${selectedProduct === product.id ? 'border-lime-accent/50 bg-lime-accent/5' : ''}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-lime-accent/10 rounded-full">
                  <product.icon className="w-6 h-6 text-lime-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial">{product.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    product.status === 'available' 
                      ? 'bg-lime-accent/20 text-lime-accent' 
                      : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {product.status === 'available' ? 'متاح' : 'قريباً'}
                  </span>
                </div>
              </div>
              {selectedProduct === product.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-6 h-6 bg-lime-accent rounded-full flex items-center justify-center"
                >
                  <CheckCircle className="w-4 h-4 text-light-base dark:text-dark-base" />
                </motion.div>
              )}
            </div>

            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-4">{product.description}</p>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-light-text-secondary dark:text-dark-text-secondary">الحد الأدنى:</span>
                  <p className="text-light-text dark:text-dark-text font-medium">{product.minAmount.toLocaleString()} AED</p>
                </div>
                <div>
                  <span className="text-light-text-secondary dark:text-dark-text-secondary">الحد الأقصى:</span>
                  <p className="text-light-text dark:text-dark-text font-medium">{product.maxAmount.toLocaleString()} AED</p>
                </div>
                <div>
                  <span className="text-light-text-secondary dark:text-dark-text-secondary">معدل الفائدة:</span>
                  <p className="text-lime-accent font-medium">{product.interestRate}</p>
                </div>
                <div>
                  <span className="text-light-text-secondary dark:text-dark-text-secondary">وقت المعالجة:</span>
                  <p className="text-light-text dark:text-dark-text font-medium">{product.processingTime}</p>
                </div>
              </div>

              <div>
                <span className="text-light-text-secondary dark:text-dark-text-secondary text-sm">المتطلبات:</span>
                <ul className="mt-2 space-y-1">
                  {product.requirements.slice(0, 2).map((req, idx) => (
                    <li key={idx} className="text-xs text-light-text dark:text-dark-text flex items-center space-x-2">
                      <div className="w-1 h-1 bg-lime-accent rounded-full" />
                      <span>{req}</span>
                    </li>
                  ))}
                  {product.requirements.length > 2 && (
                    <li className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                      +{product.requirements.length - 2} متطلبات أخرى
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Application Form */}
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-light-surface/80 to-light-glass dark:from-dark-surface/80 dark:to-dark-glass border border-light-border dark:border-dark-border rounded-2xl p-6 shadow-glass transition-colors duration-300"
        >
          <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">طلب تمويل جديد</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">نوع التمويل</label>
                <input
                  type="text"
                  value={tradeFinanceProducts.find(p => p.id === selectedProduct)?.name || ''}
                  readOnly
                  className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text"
                />
              </div>
              <div>
                <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">المبلغ المطلوب</label>
                <input
                  type="number"
                  value={applicationAmount}
                  onChange={(e) => setApplicationAmount(e.target.value)}
                  placeholder="أدخل المبلغ"
                  className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">العملة</label>
                <select className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300">
                  <option value="AED">درهم إماراتي (AED)</option>
                  <option value="USD">دولار أمريكي (USD)</option>
                  <option value="EUR">يورو (EUR)</option>
                </select>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">الغرض من التمويل</label>
                <textarea
                  placeholder="اشرح الغرض من التمويل والمشروع"
                  rows={3}
                  className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">تاريخ الحاجة للتمويل</label>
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
      )}

      {/* Current Applications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-2xl p-6 shadow-glass transition-colors duration-300"
      >
        <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">طلبات التمويل الحالية</h3>
        <div className="space-y-4">
          {applications.map((application, index) => (
            <motion.div
              key={application.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl hover:bg-lime-accent/5 transition-colors"
            >
              <div className="flex items-center space-x-4">
                {getStatusIcon(application.status)}
                <div>
                  <p className="font-medium text-light-text dark:text-dark-text">{application.productName}</p>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {application.reference} • {new Date(application.applicationDate).toLocaleDateString('ar-AE')}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lime-accent">
                  {application.amount.toLocaleString()} {application.currency}
                </p>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                    {getStatusText(application.status)}
                  </span>
                </div>
                <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-1">
                  القرار المتوقع: {new Date(application.expectedDecision).toLocaleDateString('ar-AE')}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};