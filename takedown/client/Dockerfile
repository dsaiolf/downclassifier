FROM node:24-alpine
WORKDIR /app
COPY server.js ./
RUN echo '{"type":"module"}' > package.json
USER node
ENV PORT=3000
EXPOSE 3000
CMD ["node", "server.js"]
