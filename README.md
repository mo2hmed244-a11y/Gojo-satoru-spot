# 🎵 Spotify Downloader API

API بسيط لتحميل الأغاني من Spotify باستخدام Express.js

## 🚀 الرفع على Vercel

### طريقة 1: من GitHub مباشرة

1. ارفع المشروع على GitHub
2. اذهب إلى [Vercel](https://vercel.com)
3. اضغط **New Project**
4. استورد مشروعك من GitHub
5. اضغط **Deploy**

### طريقة 2: باستخدام Vercel CLI

```bash
# تثبيت Vercel CLI
npm i -g vercel

# الرفع
vercel
```

## 📡 استخدام API

### الرابط الرئيسي
```
GET https://your-project.vercel.app/
```

### تنزيل أغنية
```
GET /api/spotify?url=SPOTIFY_URL
```

### مثال
```
https://your-project.vercel.app/api/spotify?url=https://open.spotify.com/track/3n3Ppam7vgaVa1iaRUc9Lp
```

## 📥 استجابة ناجحة

```json
{
  "success": true,
  "data": {
    "title": "Blinding Lights",
    "artist": "The Weeknd",
    "cover": "https://...",
    "downloadUrl": "https://...",
    "sourceUrl": "https://open.spotify.com/..."
  }
}
```

## ❌ استجابة فاشلة

```json
{
  "success": false,
  "error": "فشل التحميل من جميع المصادر",
  "suggestions": [
    "تحقق من صحة الرابط",
    "حاول مرة أخرى بعد دقيقة"
  ]
}
```

## 🔧 التشغيل المحلي

```bash
# تثبيت المكتبات
npm install

# تشغيل السيرفر
npm start
```

افتح المتصفح على: `http://localhost:3000`

## 📋 Endpoints

| Endpoint | الوصف |
|----------|-------|
| `GET /` | معلومات API |
| `GET /api/spotify?url=URL` | تنزيل أغنية |
| `GET /health` | فحص الصحة |

## 🛠️ التقنيات المستخدمة

- **Express.js** - إطار الويب
- **Axios** - طلبات HTTP
- **Vercel** - الاستضافة

## 📝 ملاحظات

- يدعم روابط Spotify فقط
- يستخدم API رئيسي وبديل
- معالجة أخطاء شاملة

## 📄 الترخيص

MIT License

---

صنع بـ ❤️ للمجتمع العربي