
"""payments and wallet

Revision ID: 202511021901_dmjc
Revises: 
Create Date: 2025-11-02T19:01:32.247606

"""
from alembic import op
import sqlalchemy as sa
import uuid

# revision identifiers, used by Alembic.
revision = "202511021901_dmjc"
down_revision = None
branch_labels = None
depends_on = None

def upgrade() -> None:
    op.create_table('wallet_accounts',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True, default=uuid.uuid4),
        sa.Column('owner_user_id', sa.UUID(as_uuid=True), nullable=True),
        sa.Column('balance_cents', sa.Integer, nullable=False, server_default='0'),
        sa.Column('currency', sa.String(length=8), nullable=False, server_default='usd')
    )
    op.create_table('wallet_transactions',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True, default=uuid.uuid4),
        sa.Column('account_id', sa.UUID(as_uuid=True), sa.ForeignKey('wallet_accounts.id'), nullable=False),
        sa.Column('type', sa.String(length=16), nullable=False),
        sa.Column('amount_cents', sa.Integer, nullable=False),
        sa.Column('currency', sa.String(length=8), nullable=False, server_default='usd'),
        sa.Column('ref_table', sa.String(length=64)),
        sa.Column('ref_id', sa.String(length=64)),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('CURRENT_TIMESTAMP'))
    )
    op.create_table('payments',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True, default=uuid.uuid4),
        sa.Column('booking_id', sa.UUID(as_uuid=True), sa.ForeignKey('bookings.id'), nullable=True),
        sa.Column('provider', sa.String(length=16), nullable=False, server_default='stripe'),
        sa.Column('payment_intent_id', sa.String(length=128)),
        sa.Column('amount_cents', sa.Integer, nullable=False),
        sa.Column('currency', sa.String(length=8), nullable=False, server_default='usd'),
        sa.Column('status', sa.String(length=20), nullable=False, server_default='created'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('CURRENT_TIMESTAMP'))
    )

def downgrade() -> None:
    op.drop_table('payments')
    op.drop_table('wallet_transactions')
    op.drop_table('wallet_accounts')
