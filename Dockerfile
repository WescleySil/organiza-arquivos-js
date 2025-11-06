FROM node:20-slim

WORKDIR /usr/src/app
COPY index.js .

RUN mkdir -p /data

WORKDIR /data

CMD ["node", "/usr/src/app/index.js"]