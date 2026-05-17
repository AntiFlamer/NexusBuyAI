const responseDelayMs = 520;

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export async function createPreviewResponse(message) {
  await wait(responseDelayMs);

  if (message.length < 3) {
    throw new Error("Analiz için daha açıklayıcı bir ürün veya kategori gir.");
  }

  // TODO: Stream server responses once the analysis endpoint exposes partial agent output.
  return "Öncelik sırası: fiyat avantajı, stok güveni ve yorum kalitesi. Şu an en güçlü aday Vision X1; marjı yüksek, stok baskısı düşük ve faydalı yorum oranı rakiplerine göre daha dengeli.";
}
