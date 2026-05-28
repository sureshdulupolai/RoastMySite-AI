# app/schemas/report.py

from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class ReportAnalyzeRequest(BaseModel):
    """
    Validate incoming website URL analysis request payload.
    """
    url: str = Field(..., description="The website domain name or URL to analyze (e.g. apple.com)")

class ReportResponse(BaseModel):
    """
    Detailed site roast and UX/SEO audit response schema matching the Axios handbook exactly.
    """
    id: str
    url: str
    score: int
    previousScore: int = Field(default=0, alias="previousScore")
    improvement: str = Field(default="+0")
    scannedAt: str = Field(..., alias="scannedAt")
    mood: str
    roast: str
    screenshot: Optional[str] = None
    seoIssues: List[Dict[str, Any]] = Field(default=[], alias="seoIssues")
    fixedIssues: List[Dict[str, Any]] = Field(default=[], alias="fixedIssues")
    regressions: List[Dict[str, Any]] = Field(default=[], alias="regressions")
    uxIssues: List[Dict[str, Any]] = Field(default=[], alias="uxIssues")
    responsiveIssues: List[Dict[str, Any]] = Field(default=[], alias="responsiveIssues")
    colors: List[Dict[str, Any]] = Field(default=[], alias="colors")
    typography: Dict[str, Any] = Field(default={}, alias="typography")
    performance: Dict[str, Any] = Field(default={}, alias="performance")

    class Config:
        populate_by_name = True

class ReportHistoryItem(BaseModel):
    """
    Validate item model represented in the user dashboard scan list.
    """
    id: str
    url: str
    score: int
    previousScore: int = Field(..., alias="previousScore")
    mood: str
    scannedAt: str = Field(..., alias="scannedAt")

    class Config:
        populate_by_name = True

class CompareRequest(BaseModel):
    """
    Validate two domains comparison battle request payload.
    """
    urlA: str = Field(..., description="First domain URL (e.g., apple.com)")
    urlB: str = Field(..., description="Second domain URL (e.g., google.com)")

class CompareResponse(BaseModel):
    """
    SaaS domain comparison battle detailed results.
    """
    urlA: str
    urlB: str
    scoreA: int
    scoreB: int
    winner: str
    verdict: str
    comparisonGrid: List[Dict[str, Any]] = Field(..., alias="comparisonGrid")

    class Config:
        populate_by_name = True
