
from fastapi import APIRouter, HTTPException
import stripe, os

router = APIRouter()
stripe.api_key = os.getenv("STRIPE_SECRET", "sk_test_XXXX")

@router.post("/intent")
def create_intent(amount_cents: int, currency: str = "usd"):
    try:
        intent = stripe.PaymentIntent.create(amount=amount_cents, currency=currency, automatic_payment_methods={"enabled": True})
        return {"client_secret": intent.client_secret, "id": intent.id}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
