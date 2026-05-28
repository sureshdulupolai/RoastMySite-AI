# app/routes/reports.py

import random
from typing import List
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.user import User
from app.models.report import Report
from app.routes.auth import get_current_user
from app.schemas.report import (
    ReportAnalyzeRequest, 
    ReportResponse, 
    ReportHistoryItem, 
    CompareRequest, 
    CompareResponse
)
from app.services.gemini import roast_website_with_gemini, battle_websites_with_gemini

# Define reports APIRouter
router = APIRouter(prefix="/reports", tags=["Scans & Audits"])

# Dynamic list of premium developer screenshots to wow the user in the UI
UNSPLASH_MOCKUPS = [
    "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&h=380&q=80",
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&h=380&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&h=380&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&h=380&q=80"
]

@router.post("/analyze", response_model=ReportResponse, status_code=status.HTTP_200_OK)
async def analyze_url(
    payload: ReportAnalyzeRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Scan a URL using Gemini AI, calculate credit usage, store in database and return detailed analysis.
    """
    url = payload.url.strip().lower()
    if not url:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A valid website URL or domain name is required."
        )

    # Check user credits
    if current_user.credits_remaining <= 0:
        raise HTTPException(
            status_code=status.HTTP_402_PAYMENT_REQUIRED,
            detail="You have exhausted your scanning credits. Please upgrade to Premium."
        )

    # Check for previous score of this domain by the same user to compute improvement
    previous_report = db.query(Report).filter(
        Report.user_id == current_user.id,
        Report.url == url
    ).order_by(Report.scanned_at.desc()).first()

    previous_score = previous_report.score if previous_report else 0

    # Call Gemini to perform live website roasting
    ai_data = await roast_website_with_gemini(url)
    if not ai_data:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="The Gemini AI Roast engine encountered a problem. Please check your API key."
        )

    # Deduct credits
    current_user.credits_remaining -= 1
    current_user.credit_usage += 1

    # Extract score and compute improvement string
    score = ai_data.get("score", 70)
    diff = score - previous_score
    improvement = f"+{diff}" if diff >= 0 else str(diff)

    # Select random realistic screenshot
    screenshot_url = random.choice(UNSPLASH_MOCKUPS)

    # Create new scan Report record
    new_report = Report(
        user_id=current_user.id,
        url=url,
        score=score,
        previous_score=previous_score,
        mood=ai_data.get("mood", "Dynamic Design"),
        roast=ai_data.get("roast", "No roast generated."),
        screenshot=screenshot_url,
        seo_issues=ai_data.get("seoIssues", []),
        fixed_issues=ai_data.get("fixedIssues", []),
        regressions=ai_data.get("regressions", []),
        ux_issues=ai_data.get("uxIssues", []),
        responsive_issues=ai_data.get("responsiveIssues", []),
        colors=ai_data.get("colors", []),
        typography=ai_data.get("typography", {}),
        performance=ai_data.get("performance", {})
    )

    db.add(new_report)
    db.commit()
    db.refresh(new_report)

    # Build response payload mapping correctly
    return ReportResponse(
        id=new_report.id,
        url=new_report.url,
        score=new_report.score,
        previousScore=new_report.previous_score,
        improvement=improvement,
        scannedAt=new_report.scanned_at.isoformat() + "Z",
        mood=new_report.mood,
        roast=new_report.roast,
        screenshot=new_report.screenshot,
        seoIssues=new_report.seo_issues,
        fixedIssues=new_report.fixed_issues,
        regressions=new_report.regressions,
        uxIssues=new_report.ux_issues,
        responsiveIssues=new_report.responsive_issues,
        colors=new_report.colors,
        typography=new_report.typography,
        performance=new_report.performance
    )


@router.get("/history", response_model=List[ReportHistoryItem])
async def get_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Retrieve scanning history of the authenticated user.
    """
    reports = db.query(Report).filter(
        Report.user_id == current_user.id
    ).order_by(Report.scanned_at.desc()).all()

    history_list = []
    for r in reports:
        history_list.append(
            ReportHistoryItem(
                id=r.id,
                url=r.url,
                score=r.score,
                previousScore=r.previous_score,
                mood=r.mood or "Analyzing",
                scannedAt=r.scanned_at.isoformat() + "Z"
            )
        )
    return history_list


@router.get("/details", response_model=ReportResponse)
async def get_report_details(
    url: str = Query(..., description="The website URL to fetch details for"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Fetch details of the latest audit conducted on a specific domain by the user.
    """
    url_clean = url.strip().lower()
    report = db.query(Report).filter(
        Report.user_id == current_user.id,
        Report.url == url_clean
    ).order_by(Report.scanned_at.desc()).first()

    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"No scan history found for the domain '{url_clean}'."
        )

    diff = report.score - report.previous_score
    improvement = f"+{diff}" if diff >= 0 else str(diff)

    return ReportResponse(
        id=report.id,
        url=report.url,
        score=report.score,
        previousScore=report.previous_score,
        improvement=improvement,
        scannedAt=report.scanned_at.isoformat() + "Z",
        mood=report.mood or "Unknown",
        roast=report.roast or "No roast details.",
        screenshot=report.screenshot,
        seoIssues=report.seo_issues,
        fixedIssues=report.fixed_issues,
        regressions=report.regressions,
        uxIssues=report.ux_issues,
        responsiveIssues=report.responsive_issues,
        colors=report.colors,
        typography=report.typography,
        performance=report.performance
    )


@router.delete("/{id}")
async def delete_report(
    id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Delete a scan report record.
    """
    report = db.query(Report).filter(
        Report.id == id,
        Report.user_id == current_user.id
    ).first()

    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="The requested report does not exist or access is forbidden."
        )

    db.delete(report)
    db.commit()

    return {"success": True, "message": "Report deleted successfully."}


@router.post("/compare", response_model=CompareResponse)
async def compare_websites(
    payload: CompareRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Compare two domains and wage a sarcastic design battle using Gemini AI.
    Charges 1 credit.
    """
    urlA = payload.urlA.strip().lower()
    urlB = payload.urlB.strip().lower()

    if not urlA or not urlB:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Both comparison URLs are required."
        )

    if current_user.credits_remaining <= 0:
        raise HTTPException(
            status_code=status.HTTP_402_PAYMENT_REQUIRED,
            detail="Insufficient credits. Please upgrade."
        )

    # Perform Google Gemini battle comparison
    battle_data = await battle_websites_with_gemini(urlA, urlB)
    if not battle_data:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="The Gemini AI Battle engine failed to compare domains. Check API configurations."
        )

    # Deduct credits
    current_user.credits_remaining -= 1
    current_user.credit_usage += 1
    db.commit()

    return CompareResponse(
        urlA=urlA,
        urlB=urlB,
        scoreA=battle_data.get("scoreA", 70),
        scoreB=battle_data.get("scoreB", 70),
        winner=battle_data.get("winner", urlA),
        verdict=battle_data.get("verdict", "The battle has ended in a silent tie."),
        comparisonGrid=battle_data.get("comparisonGrid", [])
    )
