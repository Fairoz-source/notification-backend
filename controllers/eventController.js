const Event = require("../models/Event");
const Notification = require("../models/Notification");

exports.createEvent = async (req, res) => {
  try {
    const { type, sourceUserId, targetUserId, data } = req.body;

    const event = await Event.create({ type, sourceUserId, targetUserId, data });

    const notification = await Notification.create({
      userId: targetUserId,
      type,
      content: `You have a new ${type} from user ${sourceUserId}`,
    });

    res.status(201).json({ event, notification });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
