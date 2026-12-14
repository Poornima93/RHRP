const form = document.querySelector('#registration-form');
const result = document.querySelector('#card-result');
const errorBox = document.querySelector('#form-error');
let participant = null;
const brandLogo = new Image();
brandLogo.src = new URL('assets/rhrp-logo.png', document.baseURI).href;

function makeRegistrationId() {
  const date = new Date();
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `RHRP-27${month}${day}-${suffix}`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  errorBox.hidden = true;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const phone = String(data.get('phone') || '').replace(/\D/g, '');
  const whatsapp = String(data.get('whatsapp') || '').replace(/\D/g, '');
  if (!/^[6-9]\d{9}$/.test(phone) || (whatsapp && !/^[6-9]\d{9}$/.test(whatsapp))) {
    errorBox.textContent = 'कृपया सही 10 अंकों का भारतीय मोबाइल नंबर भरें।';
    errorBox.hidden = false;
    return;
  }

  participant = {
    name: String(data.get('fullName')).trim(),
    phone,
    whatsapp: whatsapp || phone,
    district: String(data.get('district')).trim(),
    registrationId: makeRegistrationId(),
  };
  document.querySelector('#card-name').textContent = participant.name;
  document.querySelector('#card-id').textContent = participant.registrationId;
  document.querySelector('#card-district').textContent = participant.district;
  result.hidden = false;
  result.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

document.querySelector('#download-card').addEventListener('click', async () => {
  if (!participant) return;
  await document.fonts.ready;
  await brandLogo.decode().catch(() => {});
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 700;
  const ctx = canvas.getContext('2d');
  const bg = ctx.createLinearGradient(0, 0, 1200, 700);
  bg.addColorStop(0, '#3b0a0a');
  bg.addColorStop(1, '#7f1d1d');
  roundedRect(ctx, 4, 4, 1192, 692, 24);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = '#d4a017';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#ffffff08';
  ctx.beginPath();
  ctx.arc(1100, 270, 190, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'left';
  if (brandLogo.naturalWidth) ctx.drawImage(brandLogo, 60, 34, 58, 58);
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 30px Hind, sans-serif';
  ctx.fillText('राष्ट्रीय हिन्दू रक्षा परिषद', 132, 63);
  ctx.fillStyle = '#fcd34d';
  ctx.font = '400 19px Hind, sans-serif';
  ctx.fillText('योगक्षेमो नः कल्पताम्', 132, 93);
  ctx.textAlign = 'right';
  ctx.strokeStyle = '#d4a01780';
  ctx.lineWidth = 2;
  roundedRect(ctx, 1010, 42, 125, 42, 14);
  ctx.stroke();
  ctx.fillStyle = '#fcd34d';
  ctx.font = '500 19px Hind, sans-serif';
  ctx.fillText('सहभागी', 1115, 70);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fed7aa';
  ctx.font = '400 20px Hind, sans-serif';
  ctx.fillText('निःशुल्क सहभागिता कार्ड', 70, 220);
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 54px Hind, sans-serif';
  ctx.fillText(participant.name, 70, 302, 1040);
  ctx.fillStyle = '#f1bda8';
  ctx.font = '400 18px Hind, sans-serif';
  ctx.fillText('पंजीकरण संख्या', 70, 385);
  ctx.fillText('जनपद', 380, 385);
  ctx.fillStyle = '#ffffff';
  ctx.font = '500 24px Hind, sans-serif';
  ctx.fillText(participant.registrationId, 70, 425);
  ctx.fillText(participant.district, 380, 425);
  ctx.strokeStyle = '#ffffff45';
  ctx.beginPath();
  ctx.moveTo(70, 510);
  ctx.lineTo(1130, 510);
  ctx.stroke();
  ctx.fillStyle = '#fcd34d';
  ctx.font = '500 22px Hind, sans-serif';
  ctx.fillText('२४ जनवरी २०२७', 70, 560);
  ctx.textAlign = 'right';
  ctx.fillText('जनेश्वर मिश्र पार्क, लखनऊ', 1130, 560);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5d7c8';
  ctx.font = '400 17px Hind, sans-serif';
  ctx.fillText('एक जाति · एक समाज · एक सनातन', 600, 635);

  canvas.toBlob((blob) => {
    if (!blob) {
      errorBox.textContent = 'कार्ड डाउनलोड नहीं हो सका। कृपया फिर प्रयास करें।';
      errorBox.hidden = false;
      return;
    }
    const link = document.createElement('a');
    link.download = `${participant.registrationId}.png`;
    link.href = URL.createObjectURL(blob);
    link.click();
    URL.revokeObjectURL(link.href);
  }, 'image/png');
});

document.querySelector('#share-whatsapp').addEventListener('click', () => {
  if (!participant) return;
  const message = `नमस्ते! सामाजिक समरसता महायज्ञ 2027 के लिए मेरा सहभागिता पंजीकरण तैयार है।\nनाम: ${participant.name}\nपंजीकरण संख्या: ${participant.registrationId}\nदिनांक: 24 जनवरी 2027\nस्थान: जनेश्वर मिश्र पार्क, लखनऊ\n\nमेरा सहभागिता कार्ड इस संदेश के साथ संलग्न है।`;
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

