import express from 'express';
import axios from 'axios';

const app = express();
app.use(express.json());

// معلومات API
app.get('/', (req, res) => {
  res.json({
    name: 'Spotify Downloader API',
    version: '1.0.0',
    endpoints: {
      download: '/api/spotify?url=SPOTIFY_URL',
      health: '/health'
    },
    example: '/api/spotify?url=https://open.spotify.com/track/xxxxx'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Endpoint التنزيل
app.get('/api/spotify', async (req, res) => {
  try {
    const { url } = req.query;

    // التحقق من الرابط
    if (!url) {
      return res.status(400).json({
        success: false,
        error: 'الرجاء إدخال رابط Spotify',
        example: '/api/spotify?url=https://open.spotify.com/track/xxxxx'
      });
    }

    if (!url.includes('open.spotify.com')) {
      return res.status(400).json({
        success: false,
        error: 'الرابط غير صحيح! يجب أن يكون رابط Spotify'
      });
    }

    console.log('📥 Request received for:', url);

    // استدعاء Spotify API مباشرة
    console.log('🎵 Fetching from Spotify API...');
    
    const apiResponse = await axios({
      method: 'POST',
      url: 'https://sssspotify.com/api/download/get-url',
      data: { url },
      headers: {
        'accept': 'application/json, text/plain, */*',
        'accept-language': 'ar,en-US;q=0.9,en;q=0.8',
        'content-type': 'application/json',
        'origin': 'https://sssspotify.com',
        'referer': 'https://sssspotify.com/ar',
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Google Chrome";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin'
      },
      timeout: 60000,
      validateStatus: () => true
    });

    console.log('📊 API Response status:', apiResponse.status);

    const data = apiResponse.data;

    // معالجة الرابط
    if (data && data.originalVideoUrl) {
      const downloadUrl = data.originalVideoUrl.startsWith('http') 
        ? data.originalVideoUrl 
        : `https://sssspotify.com${data.originalVideoUrl}`;
      
      console.log('✅ Download link obtained');

      return res.json({
        success: true,
        data: {
          title: data.title || 'Unknown',
          artist: data.authorName || 'Unknown Artist',
          cover: data.coverUrl || null,
          downloadUrl: downloadUrl,
          sourceUrl: url
        }
      });

    } else {
      throw new Error('No download link in response');
    }

  } catch (error) {
    console.error('❌ Primary API failed:', error.message);

    // محاولة API بديل (Fabdl)
    try {
      console.log('🔄 Trying alternative API: Fabdl...');
      
      const fabdlRes = await axios.get(
        `https://api.fabdl.com/spotify/get?url=${encodeURIComponent(req.query.url)}`,
        {
          headers: { 'User-Agent': 'Mozilla/5.0' },
          timeout: 40000
        }
      );

      if (fabdlRes.data && fabdlRes.data.result) {
        const data = fabdlRes.data.result;
        
        const downloadRes = await axios.get(
          `https://api.fabdl.com/spotify/mp3-convert-task/${data.gid}/${data.id}`,
          {
            headers: { 'User-Agent': 'Mozilla/5.0' },
            timeout: 40000
          }
        );

        if (downloadRes.data && downloadRes.data.result && downloadRes.data.result.download_url) {
          console.log('✅ Alternative API worked');
          
          return res.json({
            success: true,
            source: 'fabdl',
            data: {
              title: data.name,
              artist: data.artists,
              cover: data.image,
              downloadUrl: downloadRes.data.result.download_url,
              sourceUrl: req.query.url
            }
          });
        }
      }

      throw new Error('Alternative API failed');

    } catch (altError) {
      console.error('❌ Alternative API also failed:', altError.message);
      
      return res.status(500).json({
        success: false,
        error: 'فشل التحميل من جميع المصادر',
        details: {
          primary: error.message,
          alternative: altError.message
        },
        suggestions: [
          'تحقق من صحة الرابط',
          'حاول مرة أخرى بعد دقيقة',
          'تأكد أن الأغنية متاحة في منطقتك'
        ]
      });
    }
  }
});

// معالجة الأخطاء 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'الصفحة غير موجودة',
    availableEndpoints: {
      root: '/',
      download: '/api/spotify?url=SPOTIFY_URL',
      health: '/health'
    }
  });
});

// معالجة الأخطاء العامة
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: 'خطأ في الخادم',
    message: err.message
  });
});

const PORT = process.env.PORT || 3000;

// للتشغيل المحلي
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

// للتصدير على Vercel
export default app;