// const Contact = require('../models/Contact');
// exports.get = async (req, res) => {
//   let contact = await Contact.findOne();
//   if (!contact) contact = await Contact.create({ address: 'Karachi, Pakistan', phone: '+92 300 1234567', email: 'info@crezia.com', mapEmbed: '<iframe src="https://www.google.com/maps/embed?pb=..." width="100%" height="400" style="border:0;" allowfullscreen="" loading="lazy"></iframe>' });
//   res.json(contact);
// };
// exports.update = async (req, res) => res.json(await Contact.findOneAndUpdate({}, req.body, { upsert: true, new: true }));

const Contact = require('../models/Contact');
const Inquiry = require('../models/Inquiry');   // Reuse Inquiry model for contact messages

exports.get = async (req, res) => {
  let contact = await Contact.findOne();
  if (!contact) {
    contact = await Contact.create({
      address: 'Karachi, Pakistan',
      phone: '+92 300 1234567',
      email: 'info@crezia.com',
      mapEmbed: '<iframe src="https://www.google.com/maps/embed?pb=..." width="100%" height="400" style="border:0;" allowfullscreen="" loading="lazy"></iframe>'
    });
  }
  res.json(contact);
};

exports.update = async (req, res) => {
  const contact = await Contact.findOneAndUpdate({}, req.body, { upsert: true, new: true });
  res.json(contact);
};

// NEW: Handle Contact Form Submission from visitors
exports.submitContact = async (req, res) => {
  const { name, email, message } = req.body;

  try {
    // Save as Inquiry so admin can see it in dashboard
    await Inquiry.create({
      packageTitle: 'Contact Form Submission',
      formData: { name, email, message },
      paymentStatus: 'not-required'
    });

    res.json({ msg: 'Message received successfully. We will contact you soon!' });
  } catch (err) {
    res.status(500).json({ msg: 'Failed to send message' });
  }
};