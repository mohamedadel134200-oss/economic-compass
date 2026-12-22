# بوصلة الاقتصاد — صورة ثابتة فقط، بلا أسرار وبلا قاعدة بيانات
# Economic Compass static image only: no secrets, no database.
FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html 404.html manifest.webmanifest sw.js README.md LICENSE NOTICE /usr/share/nginx/html/
COPY assets/app.js assets/style.css assets/logo.jpg assets/icon-192.png assets/icon-512.png assets/icon-maskable-512.png assets/apple-touch-icon.png /usr/share/nginx/html/assets/
COPY data/data.json data/licensed-history-embedded.csv data/forecast-core.json data/forecast-core.csv /usr/share/nginx/html/data/
COPY data/public-updates/ /usr/share/nginx/html/data/public-updates/
COPY python/economic_compass.py python/test_economic_compass.py python/README-AR.md /usr/share/nginx/html/python/
EXPOSE 80
