"""Require every resume to have an owner.

Revision ID: c8a7d1e4f920
Revises: 0205b062fce1
"""
from alembic import op
import sqlalchemy as sa

revision = "c8a7d1e4f920"
down_revision = "0205b062fce1"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("resumes", sa.Column("user_id", sa.Integer(), nullable=True))
    op.create_index("ix_resumes_user_id", "resumes", ["user_id"])
    op.create_foreign_key(
        "fk_resumes_user_id_users", "resumes", "users", ["user_id"], ["id"]
    )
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
    op.alter_column("resumes", "user_id", nullable=False)


def downgrade() -> None:
    op.drop_constraint("fk_resumes_user_id_users", "resumes", type_="foreignkey")
    op.drop_index("ix_resumes_user_id", table_name="resumes")
    op.drop_column("resumes", "user_id")
