import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Plus, Eye, EyeOff, Lock, Unlock, Settings, Trash2 } from 'lucide-react';

interface VirtualCard {
  id: string;
  name: string;
  number: string;
  expiryDate: string;
  cvv: string;
  balance: number;
  currency: string;
  status: 'active' | 'frozen' | 'expired';
  type: 'single-use' | 'multi-use';
  limit: number;
  spent: number;
}

const virtualCards: VirtualCard[] = [
  {
    id: '1',
    name: 'بطاقة المشتريات الرئيسية',
    number: '4532 1234 5678 9012',
    expiryDate: '12/26',
    cvv: '123',
    balance: 5000,
    currency: 'AED',
    status: 'active',
    type: 'multi-use',
    limit: 10000,
    spent: 2340
  },
  {
    id: '2',
    name: 'بطاقة الإعلانات الرقمية',
    number: '4532 9876 5432 1098',
    expiryDate: '08/25',
    cvv: '456',
    balance: 1500,
    currency: 'USD',
    status: 'active',
    type: 'multi-use',
    limit: 3000,
    spent: 890
  },
  {
    id: '3',
    name: 'بطاقة لمرة واحدة',
    number: '4532 5555 4444 3333',
    expiryDate: '03/24',
    cvv: '789',
    balance: 0,
    currency: 'AED',
    status: 'expired',
    type: 'single-use',
    limit: 500,
    spent: 500
  }
];

export const VirtualCards: React.FC = () => {
  const [showCardDetails, setShowCardDetails] = useState<{ [key: string]: boolean }>({});
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const toggleCardDetails = (cardId: string) => {
    setShowCardDetails(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-lime-accent/20 text-lime-accent';
      case 'frozen':
        return 'bg-blue-500/20 text-blue-400';
      case 'expired':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'نشطة';
      case 'frozen':
        return 'مجمدة';
      case 'expired':
        return 'منتهية الصلاحية';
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
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-3xl font-bold text-light-text dark:text-dark-text font-editorial">البطاقات الافتراضية</h2>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">إدارة بطاقاتك الافتراضية للمدفوعات الآمنة</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 bg-lime-accent text-light-base dark:text-dark-base px-4 py-2 rounded-xl font-medium hover:shadow-glow transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>إنشاء بطاقة جديدة</span>
        </motion.button>
      </motion.div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {virtualCards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-gradient-to-br from-light-surface to-light-glass dark:from-dark-surface dark:to-dark-glass border border-light-border dark:border-dark-border rounded-2xl p-6 hover:border-lime-accent/30 transition-all hover:shadow-glow duration-300 relative overflow-hidden"
          >
            {/* Card Background Pattern */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-lime-accent/5 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-lime-accent/3 rounded-full blur-xl" />
            
            <div className="relative">
              {/* Card Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <CreditCard className="w-6 h-6 text-lime-accent" />
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(card.status)}`}>
                    {getStatusText(card.status)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleCardDetails(card.id)}
                    className="p-2 hover:bg-light-glass dark:hover:bg-dark-glass rounded-lg transition-colors"
                  >
                    {showCardDetails[card.id] ? (
                      <EyeOff className="w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
                    ) : (
                      <Eye className="w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
                    )}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 hover:bg-light-glass dark:hover:bg-dark-glass rounded-lg transition-colors"
                  >
                    <Settings className="w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
                  </motion.button>
                </div>
              </div>

              {/* Card Name */}
              <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial mb-4">{card.name}</h3>

              {/* Card Number */}
              <div className="mb-4">
                <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mb-1">رقم البطاقة</p>
                <p className="font-mono text-light-text dark:text-dark-text text-lg">
                  {showCardDetails[card.id] ? card.number : '•••• •••• •••• ••••'}
                </p>
              </div>

              {/* Card Details */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mb-1">تاريخ الانتهاء</p>
                  <p className="font-mono text-light-text dark:text-dark-text">
                    {showCardDetails[card.id] ? card.expiryDate : '••/••'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mb-1">CVV</p>
                  <p className="font-mono text-light-text dark:text-dark-text">
                    {showCardDetails[card.id] ? card.cvv : '•••'}
                  </p>
                </div>
              </div>

              {/* Balance and Limit */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">الرصيد المتاح</span>
                  <span className="font-bold text-lime-accent">{card.balance.toLocaleString()} {card.currency}</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-light-text-secondary dark:text-dark-text-secondary">المستخدم</span>
                    <span className="text-light-text dark:text-dark-text">{card.spent.toLocaleString()} / {card.limit.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-light-glass dark:bg-dark-glass rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(card.spent / card.limit) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                      className="h-2 bg-lime-accent rounded-full opacity-70"
                    />
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-light-border dark:border-dark-border">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 flex items-center justify-center space-x-2 bg-light-glass dark:bg-dark-glass px-3 py-2 rounded-lg hover:bg-lime-accent/10 transition-colors text-sm"
                >
                  {card.status === 'active' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                  <span>{card.status === 'active' ? 'تجميد' : 'إلغاء التجميد'}</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create New Card Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-r from-light-surface/80 to-light-glass dark:from-dark-surface/80 dark:to-dark-glass border border-light-border dark:border-dark-border rounded-2xl p-6 shadow-glass transition-colors duration-300"
      >
        <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">إنشاء بطاقة جديدة</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">اسم البطاقة</label>
              <input
                type="text"
                placeholder="مثال: بطاقة المشتريات الشهرية"
                className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300"
              />
            </div>
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">نوع البطاقة</label>
              <select className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300">
                <option value="multi-use">متعددة الاستخدام</option>
                <option value="single-use">لمرة واحدة</option>
              </select>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">الحد الأقصى للإنفاق</label>
              <input
                type="number"
                placeholder="5000"
                className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300"
              />
            </div>
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">العملة</label>
              <select className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-3 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50 transition-colors duration-300">
                <option value="AED">درهم إماراتي (AED)</option>
                <option value="USD">دولار أمريكي (USD)</option>
                <option value="EUR">يورو (EUR)</option>
                <option value="GBP">جنيه إسترليني (GBP)</option>
              </select>
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-lime-accent text-light-base dark:text-dark-base px-6 py-3 rounded-xl font-medium hover:shadow-glow transition-all"
          >
            إنشاء البطاقة
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};