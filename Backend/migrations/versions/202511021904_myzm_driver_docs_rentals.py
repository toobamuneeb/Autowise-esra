
"""driver_docs rentals inspections

Revision ID: 202511021904_myzm
Revises: 
Create Date: 2025-11-02T19:04:21.630486
"""
from alembic import op
import sqlalchemy as sa

revision = "202511021904_myzm"
down_revision = None
branch_labels = None
depends_on = None

def upgrade() -> None:
    op.create_table('driver_docs',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', sa.UUID(as_uuid=True), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('doc_type', sa.String(length=64), nullable=False),
        sa.Column('key', sa.String(length=255), nullable=False),
        sa.Column('url', sa.String(length=512), nullable=False),
        sa.Column('verified_at', sa.DateTime(timezone=True)),
        sa.Column('uploaded_at', sa.DateTime(timezone=True), server_default=sa.text('CURRENT_TIMESTAMP'))
    )
    op.create_table('rentals',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True),
        sa.Column('booking_id', sa.UUID(as_uuid=True), sa.ForeignKey('bookings.id')),
        sa.Column('vehicle_id', sa.UUID(as_uuid=True), sa.ForeignKey('vehicles.id'), nullable=False),
        sa.Column('user_id', sa.UUID(as_uuid=True), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('pickup_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('return_at', sa.DateTime(timezone=True)),
        sa.Column('pickup_location', sa.String(), nullable=False),
        sa.Column('return_location', sa.String()),
        sa.Column('status', sa.String(length=16), server_default='reserved')
    )
    op.create_table('rental_inspections',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True),
        sa.Column('rental_id', sa.UUID(as_uuid=True), sa.ForeignKey('rentals.id'), nullable=False),
        sa.Column('type', sa.String(length=16), nullable=False),
        sa.Column('photos', sa.JSON()),
        sa.Column('notes', sa.String()),
        sa.Column('mileage', sa.Integer()),
        sa.Column('fuel_pct', sa.Integer()),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('CURRENT_TIMESTAMP'))
    )

def downgrade() -> None:
    op.drop_table('rental_inspections')
    op.drop_table('rentals')
    op.drop_table('driver_docs')
