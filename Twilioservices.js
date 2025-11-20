// // twilioService.js
// const twilio = require('twilio');

// const accountSid = 'AC2c4c5019d1412c64f245095fc5e3d0ab'; // Your Account SID from Twilio Console
// const authToken = '12d87dabcb59eadcc092b91474b0868d';   // Your Auth Token from Twilio Console
 
// const client = new twilio(accountSid, authToken);

// const sendOtp = (phoneNumber, otp) => {
//   return client.messages.create({
//     body: `Your OTP is ${otp}`,  // The message content
//     from: '+18773681991', // Your Twilio Phone Number
//     to: phoneNumber                // Recipient's Phone Number
//   });
// };

// module.exports = sendOtp;