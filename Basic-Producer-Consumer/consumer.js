const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  brokers: ["<NAMESPACE>.servicebus.windows.net:9093"],
  ssl: true,
  sasl: {
    mechanism: "plain",
    username: "$ConnectionString",
    password:
      "Endpoint=sb://<NAMESPACE>.servicebus.windows.net/;SharedAccessKeyName=RootManageSharedAccessKey;SharedAccessKey=<YOUR_KEY>",
  },
});
const consumer = kafka.consumer({ groupId: "" });
async function run(params) {
  await consumer.connect();
  await consumer.subscribe({ topic: "", fromBeginning: true });
  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log(`Recieved Messages : ${message.value.toString()}`);
    },
  });
}

run().catch(console.error);
