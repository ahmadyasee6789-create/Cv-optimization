"""Create cover letters table.

Revision ID: d41f6a2c9b18
Revises: c8a7d1e4f920
"""
from alembic import op
import sqlalchemy as sa

revision = "d41f6a2c9b18"
down_revision = "c8a7d1e4f920"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "cover_letters",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("resume_id", sa.Integer(), nullable=False),
        sa.Column("job_title", sa.String(length=255), nullable=True),
        sa.Column("company_name", sa.String(length=255), nullable=True),
        sa.Column("tone", sa.String(length=50), nullable=False, server_default="professional"),
        sa.Column("length", sa.String(length=50), nullable=False, server_default="standard"),
        sa.Column("content", sa.Text(), nullable=False),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.Column("updated_at", sa.DateTime(), nullable=False),
        sa.ForeignKeyConstraint(["resume_id"], ["resumes.id"], ondelete="CASCADE"),
    )
    op.create_index("ix_cover_letters_id", "cover_letters", ["id"])
    op.create_index("ix_cover_letters_resume_id", "cover_letters", ["resume_id"])


def downgrade() -> None:
    op.drop_index("ix_cover_letters_resume_id", table_name="cover_letters")
    op.drop_index("ix_cover_letters_id", table_name="cover_letters")
    op.drop_table("cover_letters")
