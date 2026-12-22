# بوصلة الاقتصاد — صورة ثابتة فقط، بلا أسرار وبلا قاعدة بيانات
# Economic Compass static image only: no secrets, no database.
FROM nginx:alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html 404.html manifest.webmanifest sw.js README.md LICENSE NOTICE /usr/share/nginx/html/
COPY assets/app.js assets/style.css assets/logo.jpg /usr/share/nginx/html/assets/
COPY data/data.json data/licensed-history-embedded.csv /usr/share/nginx/html/data/
COPY python/economic_compass.py python/README-AR.md /usr/share/nginx/html/python/
EXPOSE 80
