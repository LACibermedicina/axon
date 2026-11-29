# axon · frontend estático + reverse proxy interno para /api e /ws (nginx sem privilégios, porta 8080)
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY frontend/ /usr/share/nginx/html/
# pré-comprime as malhas anatômicas para o gzip_static (o nginx entrega o .gz a quem aceita gzip)
USER root
RUN for f in /usr/share/nginx/html/anatomy/*.bin /usr/share/nginx/html/anatomy/anatomy.json; do [ -f "$f" ] && gzip -9 -c "$f" > "$f.gz"; done; true
USER 101
COPY docs/ /usr/share/nginx/html/docs/
COPY site/ /usr/share/nginx/html/site/
EXPOSE 8080
