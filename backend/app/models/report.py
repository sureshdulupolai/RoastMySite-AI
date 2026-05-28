# app/models/report.py

import uuid
from sqlalchemy import Column, String, Integer, DateTime, ForeignKey, JSON
from sqlalchemy.sql import func

from app.database.base import Base

class Report(Base):
    __tablename__ = "reports"

    id = Column(
        String,
        primary_key=True,
        default=lambda: f"rep-{str(uuid.uuid4())[:8]}"
    )

    user_id = Column(
        String,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    url = Column(String, nullable=False)

    score = Column(Integer, default=0)

    previous_score = Column(Integer, default=0)

    mood = Column(String, nullable=True)

    roast = Column(String, nullable=True)

    screenshot = Column(String, nullable=True)

    # Structured lists stored natively as JSON
    seo_issues = Column(JSON, default=list)

    fixed_issues = Column(JSON, default=list)

    regressions = Column(JSON, default=list)

    ux_issues = Column(JSON, default=list)

    responsive_issues = Column(JSON, default=list)

    colors = Column(JSON, default=list)

    # Dict objects stored natively as JSON
    typography = Column(JSON, default=dict)

    performance = Column(JSON, default=dict)

    scanned_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
