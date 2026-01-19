# Stripe Integration Setup Guide

## Overview

This project includes full Stripe payment integration for processing insurance premium payments, policy quotes, and other transactions.

**Account Email:** `maximuseneca@gmail.com`

## Architecture

```
Frontend (React + TypeScript)
    ↓
@stripe/react-stripe-js & @stripe/stripe-js
    ↓
Backend (Ruby on Rails/Sinatra)
    ↓
Stripe Ruby Gem
    ↓
Stripe API
```

## Frontend Setup

### Environment Configuration

Add these variables to your `.env` file:

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
VITE_STRIPE_ACCOUNT_EMAIL=maximuseneca@gmail.com
```

To get your Stripe keys:
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Sign in with `maximuseneca@gmail.com`
3. Navigate to Developers → API Keys
4. Copy the **Publishable Key** (starts with `pk_test_` or `pk_live_`)
5. Keep the **Secret Key** safe for Ruby backend

### Frontend Dependencies

The following packages are installed:
- `@stripe/react-stripe-js` - React wrapper for Stripe.js
- `@stripe/stripe-js` - Stripe JavaScript library

No additional npm install needed.

## Backend Setup (Ruby)

### 1. Install Stripe Ruby Gem

Add to your `Gemfile`:

```ruby
gem 'stripe', '~> 12.0'
```

Then run:
```bash
bundle install
```

### 2. Configure Stripe in Rails

Create `config/initializers/stripe.rb`:

```ruby
Stripe.api_key = ENV['STRIPE_SECRET_KEY']
Stripe.api_version = '2024-01-01' # Latest stable version

# Optional: Configure for webhooks
Stripe.log_level = :info if Rails.env.development?
```

### 3. Environment Variables (.env)

```env
STRIPE_PUBLIC_KEY=pk_test_your_publishable_key_here
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

## API Endpoints (Ruby Backend)

Your Ruby backend needs to implement these endpoints:

### Create Payment Intent
```ruby
POST /api/payments/create-intent

Body:
{
  "amount": 5000,
  "currency": "usd",
  "policyId": "policy_123",
  "description": "Premium Payment",
  "savePaymentMethod": true
}

Response:
{
  "id": "pi_1234567890",
  "clientSecret": "pi_1234567890_secret_xyz",
  "amount": 5000,
  "currency": "usd",
  "status": "requires_payment_method"
}
```

### Example Ruby Implementation (Rails):

```ruby
# app/controllers/api/payments_controller.rb

class Api::PaymentsController < ApplicationController
  def create_intent
    begin
      intent = Stripe::PaymentIntent.create(
        amount: payment_params[:amount],
        currency: payment_params[:currency] || 'usd',
        payment_method_types: ['card'],
        metadata: {
          policyId: payment_params[:policyId],
          userId: current_user.id
        }
      )

      render json: {
        id: intent.id,
        clientSecret: intent.client_secret,
        amount: intent.amount,
        currency: intent.currency,
        status: intent.status
      }
    rescue Stripe::CardError => e
      render json: { error: e.message }, status: :unprocessable_entity
    end
  end

  def confirm_payment
    intent_id = payment_params[:paymentIntentId]
    
    begin
      intent = Stripe::PaymentIntent.retrieve(intent_id)
      
      # Create payment record in your database
      payment = Payment.create!(
        stripe_payment_intent_id: intent.id,
        amount: intent.amount,
        currency: intent.currency,
        status: intent.status,
        user: current_user
      )

      render json: { success: true, payment: payment }
    rescue Stripe::InvalidRequestError => e
      render json: { error: e.message }, status: :not_found
    end
  end

  private

  def payment_params
    params.require(:payment).permit(:amount, :currency, :policyId, :paymentMethodId, :savePaymentMethod)
  end
end
```

### Payment Methods

```ruby
# List payment methods for a customer
GET /api/payments/methods

# Attach payment method
POST /api/payments/methods/attach
Body: { "paymentMethodId": "pm_1234567890" }

# Detach payment method
POST /api/payments/methods/detach
Body: { "paymentMethodId": "pm_1234567890" }

# Set default payment method
POST /api/payments/methods/default
Body: { "paymentMethodId": "pm_1234567890" }
```

### Example Ruby Implementation (Sinatra):

```ruby
# Sinatra equivalent
require 'stripe'
require 'json'

Stripe.api_key = ENV['STRIPE_SECRET_KEY']

post '/api/payments/create-intent' do
  data = JSON.parse(request.body.read)
  
  begin
    intent = Stripe::PaymentIntent.create(
      amount: data['amount'],
      currency: data['currency'] || 'usd',
      payment_method_types: ['card'],
      metadata: {
        policyId: data['policyId']
      }
    )
    
    { 
      id: intent.id,
      clientSecret: intent.client_secret,
      amount: intent.amount,
      currency: intent.currency,
      status: intent.status
    }.to_json
  rescue Stripe::CardError => e
    status 422
    { error: e.message }.to_json
  end
end
```

## Frontend Integration

### Using the Stripe Components

```tsx
import { StripeCheckout } from '@components/payments/StripeCheckout'

function PaymentPage() {
  const handleSuccess = (paymentIntentId: string) => {
    console.log('Payment successful:', paymentIntentId)
    // Your backend will have the payment record
  }

  return (
    <StripeCheckout
      policyId="policy_123"
      amount={50000} // Amount in cents ($500.00)
      description="Premium Payment for Policy #ABC123"
      onSuccess={handleSuccess}
    />
  )
}
```

### Using the Hook

```tsx
import { useStripePayments } from '@hooks/useStripePayments'

function PaymentManagement() {
  const { createPayment, confirmPayment, isLoading } = useStripePayments()

  const handlePayment = async () => {
    const intent = await createPayment({
      amount: 50000,
      policyId: 'policy_123',
      description: 'Premium Payment',
    })
  }

  return (
    <button onClick={handlePayment} disabled={isLoading}>
      Pay Now
    </button>
  )
}
```

## Webhook Handling (Ruby)

Set up webhooks to handle async payment events:

```ruby
# config/routes.rb
post '/webhook/stripe' => 'webhooks#stripe'

# app/controllers/webhooks_controller.rb
class WebhooksController < ApplicationController
  skip_before_action :verify_authenticity_token

  def stripe
    payload = request.body.read
    sig_header = request.env['HTTP_STRIPE_SIGNATURE']
    event = nil

    begin
      event = Stripe::Webhook.construct_event(
        payload, sig_header, ENV['STRIPE_WEBHOOK_SECRET']
      )
    rescue JSON::ParserError => e
      head 400
      return
    rescue Stripe::SignatureVerificationError => e
      head 400
      return
    end

    # Handle the event
    case event.type
    when 'payment_intent.succeeded'
      payment_intent = event.data.object
      # Update payment record to succeeded
      Payment.find_by(stripe_payment_intent_id: payment_intent.id).update(status: 'succeeded')
      
    when 'payment_intent.payment_failed'
      payment_intent = event.data.object
      # Update payment record to failed
      Payment.find_by(stripe_payment_intent_id: payment_intent.id).update(status: 'failed')
    end

    head 200
  end
end
```

## Customer Management (Ruby)

Create and manage Stripe customers:

```ruby
# Create customer
customer = Stripe::Customer.create(
  email: user.email,
  name: user.name,
  metadata: {
    userId: user.id
  }
)

# Store customer ID in your database
user.update(stripe_customer_id: customer.id)

# Attach payment method to customer
Stripe::PaymentMethod.attach(
  payment_method_id,
  {customer: stripe_customer_id}
)
```

## Testing

### Test Card Numbers

- Visa: `4242 4242 4242 4242`
- Mastercard: `5555 5555 5555 4444`
- Amex: `3782 822463 10005`
- Use any future expiry date and any 3-digit CVC

### Test API Keys

Use keys starting with `pk_test_` and `sk_test_` for development

## Security Considerations

1. **Never expose Secret Key** - Only use in Ruby backend
2. **Validate amounts** on backend before creating PaymentIntent
3. **Use HTTPS** in production
4. **Verify webhooks** with signature verification
5. **Store PCI-compliant** - Let Stripe handle card data
6. **Rate limit** your payment endpoints
7. **Log transactions** for audit trail

## Deployment

### Environment Variables

Make sure these are set in production:
```env
STRIPE_PUBLIC_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
```

### Configure Webhook Endpoint

1. Go to [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks)
2. Add endpoint: `https://yourdomain.com/webhook/stripe`
3. Select events:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `charge.refunded`
4. Copy webhook signing secret to `STRIPE_WEBHOOK_SECRET`

## References

- [Stripe Ruby Gem Documentation](https://github.com/stripe/stripe-ruby)
- [Stripe PaymentIntent API](https://stripe.com/docs/payments/payment-intents)
- [Stripe Payment Methods](https://stripe.com/docs/payments/payment-methods)
- [Stripe Rails Gem](https://stripe.com/docs/stripe-plugins/rails)
- [Stripe Webhooks](https://stripe.com/docs/webhooks)

## Troubleshooting

### Ruby Gem Installation Error

```bash
bundle install
# or
gem install stripe
```

### API Key Not Found

Check that `STRIPE_SECRET_KEY` is set in environment:
```bash
echo $STRIPE_SECRET_KEY
```

### Webhook Signature Verification Fails

1. Verify webhook secret is correct
2. Check event timestamp (within 5 minutes)
3. Ensure raw request body is used (not parsed JSON)

---

**Backend Stack: Ruby + Stripe Gem ✅**
**Frontend Stack: React + @stripe/stripe-js ✅**
**Ready for development!**

