import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { Invoice, PaymentStatus, PaymentMethod } from '../../types';
import { CheckCircle, AlertCircle, Smartphone, CreditCard, Banknote, Clock, ArrowRight, Download, Upload, Check } from 'lucide-react';
import { Modal } from '../../components/ui/Modal';

export const ParentPayments: React.FC = () => {
  const { user } = useAuth();
  const { invoices, students, markInvoicePaid } = useData();
  const child = students.find(s => s.parentId === user?.id) || students[0];
  
  // Filter invoices for this parent's child
  const myInvoices = invoices.filter(inv => inv.studentId === child.id);
  const overdueTotal = myInvoices.filter(i => i.status === PaymentStatus.OVERDUE).reduce((sum, i) => sum + i.amount, 0);
  const pendingTotal = myInvoices.filter(i => i.status === PaymentStatus.PENDING).reduce((sum, i) => sum + i.amount, 0);

  // Modal State
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.MPESA);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // M-Pesa State
  const [phoneNumber, setPhoneNumber] = useState('2547');

  const handlePayClick = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsPayModalOpen(true);
    setShowSuccess(false);
    setPaymentMethod(PaymentMethod.MPESA);
  };

  const processPayment = () => {
    if (!selectedInvoice) return;
    setIsProcessing(true);

    // Simulate API delay
    setTimeout(() => {
        setIsProcessing(false);
        setShowSuccess(true);
        markInvoicePaid(selectedInvoice.id);
        setTimeout(() => {
            setIsPayModalOpen(false);
            setShowSuccess(false);
        }, 2000);
    }, 2000);
  };

  const getStatusColor = (status: PaymentStatus) => {
    switch(status) {
        case PaymentStatus.PAID: return 'bg-green-100 text-green-800 border-green-200';
        case PaymentStatus.PENDING: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case PaymentStatus.OVERDUE: return 'bg-orange-100 text-orange-800 border-orange-200';
        default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      
      {/* Header Summary */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute right-0 top-0 w-64 h-64 bg-yellow-500 rounded-full mix-blend-overlay opacity-10 filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
                <p className="text-slate-400 font-medium mb-1 uppercase tracking-wider text-xs">Total Outstanding</p>
                <h1 className="text-4xl font-bold text-white mb-4">KES {(overdueTotal + pendingTotal).toLocaleString()}</h1>
                <div className="flex gap-4">
                     {overdueTotal > 0 && (
                         <span className="flex items-center gap-2 text-sm font-bold text-orange-400 bg-orange-400/10 px-3 py-1 rounded-full border border-orange-400/20 shadow-sm">
                             <AlertCircle size={16} /> Overdue: {overdueTotal.toLocaleString()}
                         </span>
                     )}
                     {pendingTotal > 0 && (
                         <span className="flex items-center gap-2 text-sm font-bold text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20 shadow-sm">
                             <Clock size={16} /> Pending: {pendingTotal.toLocaleString()}
                         </span>
                     )}
                </div>
            </div>
        </div>

        <div className="md:w-1/3 bg-white rounded-3xl p-8 border border-slate-200 shadow-lg flex flex-col justify-center items-center text-center transform hover:scale-[1.02] transition-transform">
            <div className="bg-green-100 p-4 rounded-full text-green-700 mb-4 shadow-sm">
                <CheckCircle size={32} />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Account Status</h3>
            <p className="text-slate-500 text-sm mt-1">
                {overdueTotal > 0 ? 'Your account requires attention.' : 'You are up to date with payments.'}
            </p>
        </div>
      </div>

      {/* Invoice List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            Invoices & Statements
        </h2>
        {myInvoices.map((invoice) => (
            <Card key={invoice.id} className="border-l-4 group" style={{ borderLeftColor: invoice.status === 'PAID' ? '#15803d' : invoice.status === 'OVERDUE' ? '#c2410c' : '#eab308' }}>
                <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-bold text-slate-900">{invoice.term}</h3>
                            <span className={`px-3 py-0.5 rounded-full text-xs font-bold border ${getStatusColor(invoice.status)}`}>
                                {invoice.status}
                            </span>
                        </div>
                        <p className="text-sm text-slate-500 mb-2">Due Date: {new Date(invoice.dueDate).toLocaleDateString()}</p>
                        <div className="flex gap-2">
                            {invoice.items.map((item, idx) => (
                                <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-3 min-w-[140px]">
                        <span className="text-2xl font-bold text-slate-900">KES {invoice.amount.toLocaleString()}</span>
                        {invoice.status !== PaymentStatus.PAID ? (
                             <Button onClick={() => handlePayClick(invoice)} variant="primary" className="w-full">
                                Pay Now <ArrowRight size={16} className="ml-2" />
                             </Button>
                        ) : (
                            <Button variant="outline" className="w-full text-green-700 border-green-200 bg-green-50 hover:bg-green-100">
                                <Download size={16} className="mr-2" /> Receipt
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>

      {/* Payment Modal */}
      <Modal 
        isOpen={isPayModalOpen} 
        onClose={() => setIsPayModalOpen(false)} 
        title={`Pay Invoice #${selectedInvoice?.id.toUpperCase()}`}
      >
        {!showSuccess ? (
            <div className="space-y-6">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-inner">
                    <div className="flex justify-between text-sm text-slate-500 mb-1">
                        <span>Amount Due</span>
                        <span>Term</span>
                    </div>
                    <div className="flex justify-between font-bold text-slate-900 text-lg">
                        <span>KES {selectedInvoice?.amount.toLocaleString()}</span>
                        <span>{selectedInvoice?.term}</span>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Select Payment Method</label>
                    <div className="grid grid-cols-3 gap-3">
                        <button 
                            onClick={() => setPaymentMethod(PaymentMethod.MPESA)}
                            className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all duration-200 ${
                                paymentMethod === PaymentMethod.MPESA 
                                ? 'border-green-600 bg-green-50 text-green-700 shadow-sm scale-105' 
                                : 'border-slate-200 text-slate-500 hover:border-green-200 hover:bg-slate-50'
                            }`}
                        >
                            <Smartphone size={24} />
                            <span className="text-xs font-bold">M-Pesa</span>
                        </button>
                        <button 
                            onClick={() => setPaymentMethod(PaymentMethod.CHEQUE)}
                            className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all duration-200 ${
                                paymentMethod === PaymentMethod.CHEQUE
                                ? 'border-green-600 bg-green-50 text-green-700 shadow-sm scale-105' 
                                : 'border-slate-200 text-slate-500 hover:border-green-200 hover:bg-slate-50'
                            }`}
                        >
                            <CreditCard size={24} />
                            <span className="text-xs font-bold">Cheque</span>
                        </button>
                        <button 
                            onClick={() => setPaymentMethod(PaymentMethod.CASH)}
                            className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all duration-200 ${
                                paymentMethod === PaymentMethod.CASH
                                ? 'border-green-600 bg-green-50 text-green-700 shadow-sm scale-105' 
                                : 'border-slate-200 text-slate-500 hover:border-green-200 hover:bg-slate-50'
                            }`}
                        >
                            <Banknote size={24} />
                            <span className="text-xs font-bold">Cash</span>
                        </button>
                    </div>
                </div>

                {/* M-PESA Flow */}
                {paymentMethod === PaymentMethod.MPESA && (
                    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                         <div className="bg-green-50 border border-green-100 p-4 rounded-xl flex gap-3 shadow-sm">
                            <div className="bg-green-100 p-2 rounded-lg h-fit">
                                <Smartphone className="text-green-700" size={20} />
                            </div>
                            <div className="text-sm">
                                <p className="font-bold text-green-800">Lipa na M-Pesa Online</p>
                                <p className="text-green-700 mt-1">You will receive an STK push on your phone to authorize the payment.</p>
                            </div>
                         </div>
                         <Input 
                            label="M-Pesa Phone Number" 
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            icon={Smartphone}
                         />
                    </div>
                )}

                {/* Cheque Flow */}
                {paymentMethod === PaymentMethod.CHEQUE && (
                     <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 hover:border-slate-400 transition-all cursor-pointer">
                            <Upload className="text-slate-400 mb-2" size={32} />
                            <p className="font-bold text-slate-700">Upload Cheque Image</p>
                            <p className="text-xs text-slate-400">PNG, JPG or PDF up to 5MB</p>
                        </div>
                        <p className="text-xs text-slate-500 text-center">Admin will verify the cheque within 24 hours.</p>
                     </div>
                )}

                 {/* Cash Flow */}
                 {paymentMethod === PaymentMethod.CASH && (
                     <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                        <div className="bg-yellow-50 border border-yellow-100 p-4 rounded-xl shadow-sm">
                            <h4 className="font-bold text-yellow-800 mb-2">Pay at Administration Office</h4>
                            <p className="text-sm text-yellow-700">Please visit the finance office to pay in cash. Present this Invoice ID:</p>
                            <div className="mt-3 bg-white border-2 border-yellow-200 p-3 rounded-lg font-mono font-bold text-center text-xl tracking-widest text-slate-900 shadow-inner">
                                {selectedInvoice?.id.toUpperCase()}
                            </div>
                        </div>
                     </div>
                )}

                <Button 
                    onClick={processPayment} 
                    isLoading={isProcessing} 
                    className="w-full h-12 text-lg"
                    variant="primary"
                    disabled={paymentMethod === PaymentMethod.CASH}
                >
                    {paymentMethod === PaymentMethod.MPESA ? 'Send STK Push' : paymentMethod === PaymentMethod.CHEQUE ? 'Submit for Verification' : 'Close'}
                </Button>
            </div>
        ) : (
            <div className="flex flex-col items-center justify-center py-8 animate-in fade-in zoom-in-95 duration-500">
                <div className="h-24 w-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-lg animate-bounce">
                    <Check size={48} strokeWidth={4} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Payment Successful!</h3>
                <p className="text-slate-500 mt-2 text-center">Your transaction has been processed. A receipt has been sent to your email.</p>
            </div>
        )}
      </Modal>
    </div>
  );
};
