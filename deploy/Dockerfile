# بوصلة الاقتصاد — صورة ثابتة فقط، بلا أسرار وبلا قاعدة بيانات
# Economic Compass static image only: no secrets, no database.
FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html 404.html manifest.webmanifest sw.js README.md LICENSE NOTICE TRACKB-MODEL-COMPETITION-AR.md V88-CHANGELOG-AR.md V88-TRACKA-CHANGELOG-AR.md V88-TRACKB-CHANGELOG-AR.md V88-TRACKC-CHANGELOG-AR.md V88-TRACKD-CHANGELOG-AR.md V89-CHANGELOG-AR.md V90-CHANGELOG-AR.md V90.1-CHANGELOG-AR.md V91-CHANGELOG-AR.md V92-CHANGELOG-AR.md V93-CHANGELOG-AR.md V94-CHANGELOG-AR.md V95-CHANGELOG-AR.md V96-CHANGELOG-AR.md V97-CHANGELOG-AR.md V98-CHANGELOG-AR.md V99-CHANGELOG-AR.md V100-DESIGN-SYSTEM-AR.md V101-CHANGELOG-AR.md V102-CHANGELOG-AR.md V102-ACCURACY-PROTOCOL-AR.md V103-CHANGELOG-AR.md V104-CHANGELOG-AR.md V105-CHANGELOG-AR.md V91-MULTIVARIATE-AR.md V91-TRACKB-AUDIT-AR.md V90-DATA-SOURCES-AR.md V90-USER-TEST-PROTOCOL-AR.md V90-PERMISSION-REQUESTS-AR.md SECURITY.md NO-FORGETTING-LEDGER-AR.md P0-DEFINITIONS-UNAPPROVED-AR.md UPDATE-ACTIVATION-OWNER-AR.md /usr/share/nginx/html/
COPY assets/app.js assets/style.css assets/logo.jpg assets/icon-192.png assets/icon-512.png assets/icon-maskable-512.png assets/apple-touch-icon.png /usr/share/nginx/html/assets/
COPY data/data.json data/licensed-history-embedded.csv data/forecast-core.json data/forecast-core.csv data/trackb-model-competition.json data/multivariate-v91.json /usr/share/nginx/html/data/
COPY data/public-updates/ /usr/share/nginx/html/data/public-updates/
COPY python/economic_compass.py python/test_economic_compass.py python/README-AR.md python/run_trackb_competition.py python/requirements-trackb.txt /usr/share/nginx/html/python/
EXPOSE 80
