const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  brokers: [""],
  ssl: true,
  sasl: {
    mechanism: "plain",
    username: "",
    password: "",
  },
});

const producer = kafka.producer();

async function run(params) {
  await producer.connect();
  await producer.send({
    topic: "",
    messages: [{ value: "Hello from kafkajs and Everny Hubs" }],
  });
  console.log("Messages sent");
  await producer.disconnect();
}
