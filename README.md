
# Summarist

A responsive, full-stack book summary and audio streaming
application built with Next.js, Firebase, Redux Toolkit,
and Stripe.

Summarist allows users to discover books, read summaries,
listen to audio content, and unlock premium features through
subscription plans.

Developed by Dillon Montgomery as part of the Frontend
Simplified Advanced Virtual Internship.

## Live Demo

https://summarist-wxp2.vercel.app

Select "Login as a Guest" to explore the application without
creating an account.

> This application is a portfolio demonstration. Stripe
> payments operate exclusively in sandbox mode. Do not
> enter real payment information.

## Technologies Used

### Frontend

- Next.js (App Router)
- React
- JavaScript (ES6+)
- CSS3
- Redux Toolkit
- React Redux
- React Icons
- Axios

### Backend and Services

- Next.js API Route Handlers
- Firebase Authentication
- Firebase Firestore
- Firebase Admin SDK
- Stripe Checkout
- Stripe Customer Portal
- Stripe Webhooks
- REST API integration

### Development and Deployment

- Git
- GitHub
- Vercel
- ESLint
- Stripe CLI

## Features

### Authentication

- Email and password registration
- Email and password login
- Guest login
- Global authentication modal
- Persistent authentication state
- Authentication error handling
- Firebase token verification

### Book Discovery

- Selected book recommendations
- Recommended and suggested book collections
- Dynamic book details pages
- Premium book indicators
- Search by book title or author
- Debounced search requests
- Skeleton loading states

### Audio Player

- Dynamic audio playback
- Play and pause controls
- Skip forward and backward
- Interactive progress slider
- Dynamic audio duration
- Book summary display
- Responsive player layout

### Subscription Management

- Monthly Premium subscription
- Annual Premium Plus subscription
- Seven-day annual trial for eligible new subscribers
- Stripe-hosted Checkout
- Stripe Customer Portal
- Subscription cancellation
- Real-time subscription synchronization
- Returning subscriber trial restrictions
- Duplicate Checkout protection
- Guest payment restrictions
- Premium player access restrictions

### User Interface

- Responsive desktop, tablet, and mobile layouts
- Collapsible mobile sidebar
- Shared dashboard navigation
- Dynamic user settings
- Interactive subscription plan selection
- FAQ accordion
- Loading and error states

## Subscription Plans

| Feature | Basic | Premium | Premium Plus |
| --- | --- | --- | --- |
| Browse books | Yes | Yes | Yes |
| Search books | Yes | Yes | Yes |
| Free book summaries | Yes | Yes | Yes |
| Free audio content | Yes | Yes | Yes |
| Premium books | No | Yes | Yes |
| Price | Free | $9.99/month | $59.99/year |
| Free trial | N/A | None | 7 days for eligible users |

All prices are demonstration prices using Stripe sandbox.

## Application Architecture

The application uses Next.js App Router for frontend
navigation and backend API endpoints.

Firebase Authentication manages user identity, while
Redux Toolkit maintains global authentication and
subscription state.

Stripe processes sandbox subscription transactions.
Verified webhook events synchronize subscription records
with Firestore. Firestore listeners update the user's
subscription state in the application.

```mermaid
flowchart TD
    A[Next.js Frontend] --> B[Firebase Authentication]
    A --> C[Redux Toolkit]
    A --> D[Book REST API]
    A --> E[Next.js API Routes]
    E --> F[Stripe Checkout]
    E --> G[Stripe Customer Portal]
    F --> H[Stripe Webhooks]
    G --> H
    H --> I[Webhook API Route]
    I --> J[Firebase Admin SDK]
    J --> K[Firestore]
    K --> C
```

## Project Structure

```text
src/
├── app/
│   ├── (dashboard)/
│   │   ├── book/[id]/
│   │   ├── for-you/
│   │   ├── player/[id]/
│   │   ├── settings/
│   │   └── layout.js
│   ├── api/
│   │   ├── checkout/
│   │   ├── portal/
│   │   └── webhook/
│   ├── checkout-success/
│   ├── choose-plan/
│   ├── layout.js
│   ├── page.js
│   └── style.css
├── components/
│   ├── auth/
│   ├── books/
│   ├── dashboard/
│   ├── home/
│   ├── player/
│   ├── providers/
│   ├── subscription/
│   └── ui/
├── constants/
├── hooks/
├── lib/
├── redux/
├── services/
└── utils/
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | /api/checkout | Creates or reuses a Checkout session |
| POST | /api/portal | Creates a billing portal session |
| POST | /api/webhook | Processes signed Stripe events |

## Getting Started

### Prerequisites

- Node.js
- npm
- Firebase project
- Stripe sandbox account
- Git

### Installation

Clone this repository using its GitHub clone URL.

Navigate into the project directory and install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root and
configure the required environment variables.

### Environment Variables

```dotenv
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

NEXT_PUBLIC_GUEST_EMAIL=
NEXT_PUBLIC_GUEST_PASSWORD=
GUEST_EMAIL=

FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

STRIPE_SECRET_KEY=
STRIPE_MONTHLY_PRICE_ID=
STRIPE_YEARLY_PRICE_ID=
STRIPE_WEBHOOK_SECRET=

APP_URL=http://localhost:3000
```

Use dedicated public demo credentials for the guest account.

Never commit private environment variables, Firebase
service account credentials, or Stripe secret keys.

Enable email/password authentication in Firebase, create
a Firestore database, configure appropriate security rules,
and create monthly and annual recurring prices in Stripe
sandbox before testing subscriptions.

### Run Locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Local Stripe Webhook Testing

Authenticate the Stripe CLI to your sandbox account and run:

```bash
stripe listen --events checkout.session.completed,customer.subscription.created,customer.subscription.updated,customer.subscription.deleted --forward-to localhost:3000/api/webhook
```

Use the signing secret generated by the CLI for local
webhook testing.

### Production Build

```bash
npm run lint
npm run build
npm run start
```

## Security Considerations

- Server-only Firebase Admin and Stripe credentials
- Firebase ID token verification for billing endpoints
- Stripe webhook signature verification
- User-specific Firestore subscription read permissions
- Server-controlled subscription document writes
- Transaction-based Checkout reservations
- Guest billing restrictions
- Environment variable protection

This is an educational portfolio project rather than a
commercial production service. Premium access is enforced
within the application, while the supplied book API is
public. Additional hardening would be required before
processing live payments.

## Deployment

The application is deployed on Vercel with GitHub
integration.

The deployed environment uses Firebase Authentication,
Firestore, Stripe sandbox, and a dedicated HTTPS webhook
endpoint.

## Testing

The application has been manually tested for:

- Responsive desktop and mobile layouts
- User registration and authentication
- Guest account functionality
- Book API integration
- Search functionality
- Audio playback
- Subscription purchases in Stripe sandbox
- Subscription cancellation
- Billing portal access
- Premium access restrictions
- Webhook synchronization
- Production builds and deployment

## Future Improvements

- Google authentication
- Password reset functionality
- Personal book library
- Finished book tracking
- Audio playback history
- Automated integration and end-to-end tests
- Expanded billing failure and recovery handling
- Additional accessibility improvements

## What I Learned

This project strengthened my understanding of:

- Building full-stack applications with Next.js
- Managing global state with Redux Toolkit
- Integrating third-party REST APIs
- Implementing Firebase authentication
- Managing real-time Firestore data
- Building subscription payment workflows
- Processing and validating Stripe webhooks
- Protecting server-side credentials
- Designing responsive user interfaces
- Deploying applications with Vercel
- Debugging complex application workflows

## Author

Dillon Montgomery

Front-End Developer | Montgomery Dev

## Acknowledgments

- Frontend Simplified Advanced Virtual Internship
- Summarist reference application and provided assets
- Next.js
- Firebase
- Stripe
- Vercel
