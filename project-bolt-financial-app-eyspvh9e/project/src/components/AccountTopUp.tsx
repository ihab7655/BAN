import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Building2, Users, CreditCard, ArrowRight, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface TopUpMethod {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  processingTime: string;
  fees: string;
  minAmount: number;
  maxAmount: number;
  status: 'available' | 'maintenance' | 'coming-soon';
}

const topUpMethods: TopUpMethod[] = [
  {
    id: 'western-union',
    name: 'ويسترن يونيون',
    icon: Wallet,
    description: 'تحويل سريع وآمن من أي فرع ويسترن يونيون حول العالم',
    processingTime: 'فوري - 30 دقيقة',
    fees: '2.5% + 15 AED',
    minAmount: 100,
    maxAmount: 50000,
    status: 'available'
  },
  {
    id: 'agents',
    name: 'شبكة الوكلاء',
    icon: Users,
    description: 'تعبئة نقدية من خلال شبكة وكلائنا المعتمدين',
    processingTime: 'فوري - 15 دقيقة',
    fees: '1.5% + 10 AED',
    minAmount: 50,
    maxAmount: 25000,
    status: 'available'
  },
  {
    id: 'bank-transfer',
    name: 'تحويل بنكي',
    icon: Building2,
    description: 'تحويل من حسابك البنكي المحلي أو الدولي',
    processingTime: '1-3 أيام عمل',
    fees: '0.5% (حد أدنى 5 AED)',
    minAmount: 500,
    maxAmount: 100000,
    status: 'available'
  },
  {
    id: 'debit-card',
    name: 'بطاقة الخصم',
    icon: CreditCard,
    description: 'تعبئة فورية باستخدام بطاقة الخصم الخاصة بك',
    processingTime: 'فوري',
    fees: '2% + 5 AED',
    minAmount: 25,
    maxAmount: 10000,
    status: 'maintenance'
  }
];

const recentTopUps = [
  {
    id: '1',
    method: 'ويسترن يونيون',
    amount: 5000,
    currency: 'AED',
    status: 'completed',
    date: '2024-01-15',
    reference: 'WU123456789'
  },
  {
    id: '2',
    method: 'تحويل بنكي',
    amount: 15000,
    currency: 'AED',
    status: 'pending',
    date: '2024-01-14',
    reference: 'BT987654321'
  },
  {
    id: '3',
    method: 'شبكة الوكلاء',
    amount: 2500,
    currency: 'AED',
    status: 'completed',
    date: '2024-01-12',
    reference: 'AG456789123'
  }
];

export const AccountTopUp: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [amount, setAmount] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-lime-accent/20 text-lime-accent';
      case 'maintenance':
        return 'bg-orange-500/20 text-orange-400';
      case 'coming-soon':
        return 'bg-blue-500/20 text-blue-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'متاح';
      case 'maintenance':
        return 'صيانة';
      case 'coming-soon':
        return 'قريباً';
      default:
        return 'غير معروف';
    }
  };

  const getTransactionStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-lime-accent" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-orange-400" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getTransactionStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'مكتملة';
      case 'pending':
        return 'قيد المعالجة';
      case 'failed':
        return 'فشلت';
      default:
        return 'غير معروف';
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
        <h2 className="text-3xl font-bold text-light-text dark:text-dark-text font-editorial">تعبئة الحساب</h2>
        <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">اختر الطريقة المناسبة لتعبئة حسابك</p>
      </motion.div>

      {/* Top-up Methods Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {topUpMethods.map((method, index) => (
          <motion.div
            key={method.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => method.status === 'available' && setSelectedMethod(method.id)}
            className={`bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-all duration-300 cursor-pointer ${
              method.status === 'available' 
                ? 'hover:border-lime-accent/30 hover:shadow-glow' 
                : 'opacity-60 cursor-not-allowed'
            } ${selectedMethod === method.id ? 'border-lime-accent/50 bg-lime-accent/5' : ''}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-lime-accent/10 rounded-full">
                  <method.icon className="w-6 h-6 text-lime-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial">{method.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(method.status)}`}>
                    {getStatusText(method.status)}
                  </span>
                </div>
              </div>
              {selectedMethod === method.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-6 h-6 bg-lime-accent rounded-full flex items-center justify-center"
                >
                  <CheckCircle className="w-4 h-4 text-light-base dark:text-dark-base" />
                </motion.div>
              )}
            </div>

            <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm mb-4">{method.description}</p>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">وقت المعالجة:</span>
                <span className="text-light-text dark:text-dark-text font-medium">{method.processingTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">الرسوم:</span>
                <span className="text-light-text dark:text-dark-text font-medium">{method.fees}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">الحد الأدنى/الأقصى:</span>
                <span className="text-light-text dark:text-dark-text font-medium">
                  {method.minAmount.toLocaleString()} - {method.maxAmount.toLocaleString()} AED
                </span>
              </div>
            </div>

            {method.status === 'available' && (
              <div className="flex items-center justify-end mt-4 pt-4 border-t border-light-border dark:border-dark-border">
                <ArrowRight className="w-5 h-5 text-lime-accent" />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Amount Input Section */}
      {selectedMethod && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-light-surface/80 to-light-glass dark:from-dark-surface/80 dark:to-dark-glass border border-light-border dark:border-dark-border rounded-2xl p-6 shadow-glass transition-colors duration-300"
        >
          <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">تفاصيل التعبئة</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">المبلغ</label>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="أدخل المبلغ"
                  className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 pr-12 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300"
                />
                <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-light-text-secondary dark:text-dark-text-secondary">AED</span>
              </div>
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
          <div className="flex justify-end mt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-lime-accent text-light-base dark:text-dark-base px-6 py-3 rounded-xl font-medium hover:shadow-glow transition-all"
            >
              متابعة التعبئة
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Recent Top-ups */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-2xl p-6 shadow-glass transition-colors duration-300"
      >
        <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">عمليات التعبئة الأخيرة</h3>
        <div className="space-y-4">
          {recentTopUps.map((topup, index) => (
            <motion.div
              key={topup.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl hover:bg-lime-accent/5 transition-colors"
            >
              <div className="flex items-center space-x-4">
                {getTransactionStatusIcon(topup.status)}
                <div>
                  <p className="font-medium text-light-text dark:text-dark-text">{topup.method}</p>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {topup.reference} • {topup.date}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lime-accent">+{topup.amount.toLocaleString()} {topup.currency}</p>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                  {getTransactionStatusText(topup.status)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};