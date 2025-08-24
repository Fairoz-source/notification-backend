const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("insyd_db", "fairoz", "fairoz1234", {
  host: "localhost",
  dialect: "mysql",
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySQL connected successfully.");
  } catch (error) {
    console.error("Unable to connect to MySQL:", error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
