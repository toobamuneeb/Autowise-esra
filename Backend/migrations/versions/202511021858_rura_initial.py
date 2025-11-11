
"""initial

Revision ID: 202511021858_rura
Revises: 
Create Date: 2025-11-02T18:58:55.107779

"""
from alembic import op
import sqlalchemy as sa
import uuid

# revision identifiers, used by Alembic.
revision = "202511021858_rura"
down_revision = None
branch_labels = None
depends_on = None

def upgrade() -> None:
    op.create_table('users',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True, default=uuid.uuid4),
        sa.Column('email', sa.String(length=255), nullable=False, unique=True),
        sa.Column('phone', sa.String(length=64)),
        sa.Column('password_hash', sa.String(length=255), nullable=False),
        sa.Column('first_name', sa.String(length=100)),
        sa.Column('last_name', sa.String(length=100)),
        sa.Column('role', sa.String(length=20), nullable=False, server_default='TENANT'),
        sa.Column('status', sa.String(length=20), nullable=False, server_default='active'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('CURRENT_TIMESTAMP'))
    )

    op.create_table('vehicles',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True, default=uuid.uuid4),
        sa.Column('vin', sa.String(length=64), unique=True),
        sa.Column('plate', sa.String(length=32), unique=True),
        sa.Column('type', sa.String(length=16), nullable=False),
        sa.Column('category', sa.String(length=32), nullable=False),
        sa.Column('make', sa.String(length=64)),
        sa.Column('model', sa.String(length=64)),
        sa.Column('year', sa.Integer),
        sa.Column('capacity', sa.Integer, server_default='4'),
        sa.Column('ada_capable', sa.Boolean, server_default=sa.text('false')),
        sa.Column('status', sa.String(length=16), server_default='active'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('CURRENT_TIMESTAMP'))
    )

    op.create_table('bookings',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True, default=uuid.uuid4),
        sa.Column('requested_by_user_id', sa.UUID(as_uuid=True), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('service_type', sa.String(length=32), nullable=False),
        sa.Column('pickup_at', sa.DateTime(timezone=True)),
        sa.Column('pickup_address', sa.String()),
        sa.Column('pickup_lat', sa.Float()),
        sa.Column('pickup_lng', sa.Float()),
        sa.Column('dropoff_address', sa.String()),
        sa.Column('dropoff_lat', sa.Float()),
        sa.Column('dropoff_lng', sa.Float()),
        sa.Column('passengers', sa.Integer, server_default='1'),
        sa.Column('vehicle_category', sa.String(length=32)),
        sa.Column('ada_required', sa.Boolean, server_default=sa.text('false')),
        sa.Column('status', sa.String(length=16), server_default='pending'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('CURRENT_TIMESTAMP'))
    )

    op.create_table('rides',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True, default=uuid.uuid4),
        sa.Column('booking_id', sa.UUID(as_uuid=True), sa.ForeignKey('bookings.id'), nullable=False),
        sa.Column('driver_id', sa.UUID(as_uuid=True), sa.ForeignKey('users.id')),
        sa.Column('vehicle_id', sa.UUID(as_uuid=True), sa.ForeignKey('vehicles.id')),
        sa.Column('state', sa.String(length=32), server_default='assigned'),
        sa.Column('start_at', sa.DateTime(timezone=True)),
        sa.Column('end_at', sa.DateTime(timezone=True)),
        sa.Column('distance_km', sa.Float()),
        sa.Column('duration_s', sa.Float())
    )

    op.create_table('support_tickets',
        sa.Column('id', sa.UUID(as_uuid=True), primary_key=True, default=uuid.uuid4),
        sa.Column('created_by_user_id', sa.UUID(as_uuid=True), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('subject', sa.String(length=200), nullable=False),
        sa.Column('body', sa.Text(), nullable=False),
        sa.Column('status', sa.String(length=20), server_default='open'),
        sa.Column('priority', sa.String(length=20), server_default='normal'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('CURRENT_TIMESTAMP'))
    )
def downgrade() -> None:
    op.drop_table('support_tickets')
    op.drop_table('rides')
    op.drop_table('bookings')
    op.drop_table('vehicles')
    op.drop_table('users')
