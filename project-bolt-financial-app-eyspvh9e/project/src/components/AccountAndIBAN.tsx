import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Eye, EyeOff, Building2, CreditCard, Globe, Shield } from 'lucide-react';

export const AccountAndIBAN: React.FC = () => {
  const [showBalance, setShowBalance] = useState(true);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const accountDetails = {
    accountNumber: 'AE070331234567890123456',
    iban: 'AE070331234567890123456',
    swiftCode: 'TRADAEAD',
    bankName: 'TradeHub Bank',
    balance: 125847.32,
    currency: 'AED',
    accountType: 'Business Current Account',
    status: 'Active'
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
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
          <h2 className="text-3xl font-bold text-light-text dark:text-dark-text font-editorial">الحساب والآيبان</h2>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">تفاصيل حسابك التجاري ومعلومات التحويل</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowBalance(!showBalance)}
          className="p-3 bg-light-glass dark:bg-dark-glass rounded-full hover:bg-lime-accent/10 transition-colors duration-300"
        >
          {showBalance ? (
            <Eye className="w-5 h-5 text-light-text dark:text-dark-text" />
          ) : (
            <EyeOff className="w-5 h-5 text-light-text dark:text-dark-text" />
          )}
        </motion.button>
      </motion.div>

      {/* Account Balance Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gradient-to-br from-light-surface to-light-glass dark:from-dark-surface dark:to-dark-glass border border-light-border dark:border-dark-border rounded-2xl p-8 shadow-glass relative overflow-hidden transition-colors duration-300"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-lime-accent/5 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Building2 className="w-8 h-8 text-lime-accent" />
              <div>
                <p className="text-light-text-secondary dark:text-dark-text-secondary text-sm">رصيد الحساب الحالي</p>
                <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{accountDetails.accountType}</p>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
              accountDetails.status === 'Active' 
                ? 'bg-lime-accent/20 text-lime-accent' 
                : 'bg-red-500/20 text-red-400'
            }`}>
              {accountDetails.status === 'Active' ? 'نشط' : 'غير نشط'}
            </div>
          </div>
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, type: "spring" }}
            className="flex items-baseline space-x-2 mb-4"
          >
            <span className="text-4xl font-bold text-lime-accent font-editorial">
              {showBalance ? `${accountDetails.balance.toLocaleString()}` : '••••••••'}
            </span>
            <span className="text-lg text-light-text-secondary dark:text-dark-text-secondary">{accountDetails.currency}</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Account Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* IBAN Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 hover:border-lime-accent/30 transition-all hover:shadow-glow duration-300"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Globe className="w-6 h-6 text-lime-accent" />
            <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial">معلومات الآيبان</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">رقم الآيبان</label>
              <div className="flex items-center space-x-2 bg-light-glass dark:bg-dark-glass rounded-lg p-3">
                <span className="font-mono text-light-text dark:text-dark-text flex-1">{accountDetails.iban}</span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCopy(accountDetails.iban, 'iban')}
                  className="p-2 hover:bg-lime-accent/10 rounded-lg transition-colors"
                >
                  <Copy className={`w-4 h-4 ${copiedField === 'iban' ? 'text-lime-accent' : 'text-light-text-secondary dark:text-dark-text-secondary'}`} />
                </motion.button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">كود السويفت</label>
              <div className="flex items-center space-x-2 bg-light-glass dark:bg-dark-glass rounded-lg p-3">
                <span className="font-mono text-light-text dark:text-dark-text flex-1">{accountDetails.swiftCode}</span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCopy(accountDetails.swiftCode, 'swift')}
                  className="p-2 hover:bg-lime-accent/10 rounded-lg transition-colors"
                >
                  <Copy className={`w-4 h-4 ${copiedField === 'swift' ? 'text-lime-accent' : 'text-light-text-secondary dark:text-dark-text-secondary'}`} />
                </motion.button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">اسم البنك</label>
              <div className="bg-light-glass dark:bg-dark-glass rounded-lg p-3">
                <span className="text-light-text dark:text-dark-text">{accountDetails.bankName}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Account Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 hover:border-lime-accent/30 transition-all hover:shadow-glow duration-300"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-6 h-6 text-lime-accent" />
            <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial">خدمات الحساب</h3>
          </div>
          
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-lg hover:bg-lime-accent/10 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <CreditCard className="w-5 h-5 text-lime-accent" />
                <span className="text-light-text dark:text-dark-text">فتح حساب جديد</span>
              </div>
              <span className="text-light-text-secondary dark:text-dark-text-secondary">←</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-lg hover:bg-lime-accent/10 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <Building2 className="w-5 h-5 text-lime-accent" />
                <span className="text-light-text dark:text-dark-text">ترقية نوع الحساب</span>
              </div>
              <span className="text-light-text-secondary dark:text-dark-text-secondary">←</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-lg hover:bg-lime-accent/10 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-lime-accent" />
                <span className="text-light-text dark:text-dark-text">إعدادات الأمان</span>
              </div>
              <span className="text-light-text-secondary dark:text-dark-text-secondary">←</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-r from-light-surface/80 to-light-glass dark:from-dark-surface/80 dark:to-dark-glass border border-light-border dark:border-dark-border rounded-2xl p-6 shadow-glass transition-colors duration-300"
      >
        <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">إجراءات سريعة</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-lime-accent text-light-base dark:text-dark-base px-6 py-3 rounded-xl font-medium hover:shadow-glow transition-all"
          >
            تحويل أموال
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border px-6 py-3 rounded-xl hover:border-lime-accent/30 transition-all"
          >
            طلب كشف حساب
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border px-6 py-3 rounded-xl hover:border-lime-accent/30 transition-all"
          >
            تعبئة الحساب
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};