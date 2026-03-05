const QRCode = require('qrcode');
const path = require('path');

// URL locale pour tester
const cvUrl = 'http://localhost:3001/cv-marcel.pdf'; // Remplacez par l'URL de votre CV en ligne des que je l'aurai mis en ligne

QRCode.toFile(
  path.join(__dirname, 'public', 'qr-cv.png'),
  cvUrl,
  {
    width: 300,
    margin: 2,
    color: { dark: '#000000', light: '#FFFFFF' }
  },
  (err) => {
    if (err) {
      console.error('Erreur:', err);
    } else {
      console.log('QR code généré : public/qr-cv.png');
    }
    process.exit();
  }
);
