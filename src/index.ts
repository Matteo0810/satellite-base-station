import "./core/env.js"

import mqtt from "mqtt";
import http from "http";
import express from "express";

import { Server } from "socket.io";

import logger from "./core/logger.js";

const app = express();
const server = http.createServer(app);
const port = process.env.APP_PORT || 3000;

const mqttClient = mqtt.connect(process.env.BROKER_SERVER!, {
    clientId: process.env.BROKER_CLIENT_ID
});
const io = new Server(server, {
  cors: { origin: process.env.SOCKET_ORIGINS!.split(',') }
});

mqttClient.on("connect", () => {
    logger.info('Connected to MQTT');
    const topic = process.env.BROKER_TOPIC!
    mqttClient.subscribe(topic, err => {
        if(err) {
            throw err;
        }
        logger.info(`Subscribed to topic: ${topic}`);
    });
});

mqttClient.on("message", (_, msg) => {
  const data = JSON.parse(msg.toString());
  io.emit("telemetry", data);
});

server.listen(port);