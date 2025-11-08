
// serverless/create-checkout-session.js
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
module.exports = async (req, res) => {
  try {
    const { priceId, successUrl, cancelUrl } = req.body || {};
    if (!priceId) return res.status(400).json({ error: 'priceId required' });
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment', // use 'subscription' for recurring
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl || 'https://your-site/success',
      cancel_url: cancelUrl || 'https://your-site/cancel',
    });
    res.status(200).json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
