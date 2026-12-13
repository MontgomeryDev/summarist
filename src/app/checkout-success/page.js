import Link from "next/link";
import { AiOutlineCheckCircle } from "react-icons/ai";

export default function CheckoutSuccessPage() {
  return (
    <main className="checkout-success">
      <div className="checkout-success__card">
        <AiOutlineCheckCircle
          className="checkout-success__icon"
        />

        <h1>Thank you for subscribing!</h1>

        <p>
          Your checkout has been completed.
          We are waiting for confirmation of
          your subscription.
        </p>

        <Link
          href="/settings"
          className="checkout-success__button"
        >
          View subscription
        </Link>

        <Link
          href="/for-you"
          className="checkout-success__link"
        >
          Return to For You
        </Link>
      </div>
    </main>
  );
}