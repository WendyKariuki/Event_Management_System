import { useState } from 'react';

function Payment({ onClose, onConfirm, selectedTickets, totalPrice, isSubmitting = false }) {
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onConfirm(paymentMethod);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h3 className="text-xl font-semibold text-gray-900">Confirm Payment</h3>
          <button
            type="button"
            className="rounded p-2 text-gray-500 hover:bg-gray-100"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <form className="space-y-6 px-6 py-5" onSubmit={handleSubmit}>
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700">Payment Method</p>
            <label className="flex items-center gap-3 rounded-lg border p-3">
              <input
                checked={paymentMethod === 'Credit Card'}
                name="payment_method"
                onChange={() => setPaymentMethod('Credit Card')}
                type="radio"
              />
              <span>Credit Card</span>
            </label>
            <label className="flex items-center gap-3 rounded-lg border p-3">
              <input
                checked={paymentMethod === 'M-Pesa'}
                name="payment_method"
                onChange={() => setPaymentMethod('M-Pesa')}
                type="radio"
              />
              <span>M-Pesa</span>
            </label>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <h4 className="mb-3 text-lg font-semibold text-gray-900">Order Summary</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {selectedTickets.map((ticket) => (
                <li key={ticket.id}>
                  {ticket.ticket_type} x {ticket.quantity} @ $ {ticket.ticket_price}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-lg font-bold text-gray-900">Total: $ {totalPrice}</p>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? 'Processing...' : 'Confirm and Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Payment;
