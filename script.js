let ticketCount = 1;
const ticketPrice = 10000;

function updateTickets(change) {
    ticketCount = Math.max(1, ticketCount + change);
    document.getElementById('ticketCount').textContent = ticketCount;
    const total = ticketCount * ticketPrice;
    document.getElementById('totalAmount').textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

function initiatePayment() {
    const totalAmount = ticketCount * ticketPrice;
    
    // Simulasi DANA Payment
    if (confirm(`Bayar Rp ${totalAmount.toLocaleString('id-ID')} untuk ${ticketCount} tiket?`)) {
        // Di sini akan integrasi dengan DANA Business API
        showPaymentSuccess();
    }
}

function showPaymentSuccess() {
    alert(`✅ Pembayaran berhasil!\n\nSimpan bukti pembayaran ini:\n📱 No. DANA: 0859-7118-8876\n🎫 Tiket: ${ticketCount} pcs\n💰 Total: Rp ${(ticketCount * ticketPrice).toLocaleString('id-ID')}\n\nTunjukkan ke petugas di lokasi!`);
    
    // Reset counter
    ticketCount = 1;
    updateTickets(0);
}

// Auto update total on load
updateTickets(0);

// Service Worker untuk PWA (opsional)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
}