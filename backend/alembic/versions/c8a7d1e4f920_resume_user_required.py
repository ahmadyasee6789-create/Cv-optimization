"""Require every resume to have an owner.

Revision ID: c8a7d1e4f920
Revises: 6ec1c134f476
"""
from alembic import op
import sqlalchemy as sa

revision = "c8a7d1e4f920"
down_revision = "6ec1c134f476"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute("""
        DO $$
        DECLARE orphan_count integer;
        BEGIN
            SELECT count(*) INTO orphan_count FROM resumes WHERE user_id IS NULL;
            IF orphan_count > 0 THEN
                RAISE EXCEPTION
                    'Cannot require resume owners: % existing resume(s) have no user_id. Assign each resume to its rightful users.id, or explicitly archive/delete those rows, then rerun alembic upgrade head.',
                    orphan_count;
            END IF;
        END $$;
    """)
    op.alter_column("resumes", "user_id", existing_type=sa.Integer(), nullable=False)


def downgrade() -> None:
    op.alter_column("resumes", "user_id", existing_type=sa.Integer(), nullable=True)
