import { useEffect, useState } from 'react';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { getTransactionById } from '../api/api';

const formatMoney = (amount) => `${Number(amount || 0).toLocaleString('en-US')} SDG`;

export default function Receipt() {
  const { id } = useParams();
  const [receipt, setReceipt] = useState(() => (id ? undefined : null));

  useEffect(() => {
    if (!id) return;

    let active = true;
    getTransactionById(id)
      .then((data) => {
        if (active) setReceipt(data);
      })
      .catch(() => {
        if (active) setReceipt(null);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const loading = id && receipt === undefined;

  if (loading) {
    return <div className="p-6 text-sm text-slate-500">Loading receipt...</div>;
  }

  if (!receipt) {
    return (
      <div className="mx-auto max-w-xl p-5">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Receipt not found</h2>
        </div>
      </div>
    );
  }

  const isSuccess = receipt.status === 'SUCCEEDED';

  return (
    <div className="mx-auto max-w-xl p-5">
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-full ${isSuccess ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
            <CheckCircle2 size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{isSuccess ? 'Payment successful' : 'Payment failed'}</h2>
          </div>
        </div>

        <div className="mt-6 space-y-4 text-sm text-slate-600">
          <div className="flex justify-between border-b border-slate-100 pb-3">
            <span>Amount</span>
            <span className="font-semibold text-slate-900">{formatMoney(receipt.amount)}</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-3">
            <span>Type</span>
            <span className="font-semibold text-slate-900">{receipt.type}</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-3">
            <span>Time</span>
            <span className="font-semibold text-slate-900">{new Date(receipt.createdAt).toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Status</span>
            <span className={`font-semibold ${isSuccess ? 'text-emerald-700' : 'text-red-700'}`}>{receipt.status}</span>
          </div>
          {receipt.type === 'USER_TRANSFER' && (
            <>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span>Direction</span>
                <span className="font-semibold text-slate-900">{receipt.direction}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span>Counterparty</span>
                <span className="font-semibold text-slate-900">{receipt.counterparty}</span>
              </div>
            </>
          )}
          <div className="flex justify-between">
            <span>Operation number</span>
            <span className={receipt.id}>{receipt.id}</span>
          </div>
        </div>

        <Link
          to="/transactions"
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-300"
        >
          <ArrowLeft size={16} />
          Back to transactions
        </Link>
      </div>
    </div>
  );
}
